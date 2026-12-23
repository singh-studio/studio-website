(() => {
  const $ = (selector, root = document) => root.querySelector(selector)
  const all = (selector, root = document) => Array.from(root.querySelectorAll(selector))
  const put = (selector, value) => {
    const el = $(selector)
    if (el) el.textContent = value
  }
  const dates = ChapelDates
  const now = dates.auckland(new Date())
  const sunday = dates.thisSunday(now)
  const holidays = dates.holidays(now)
  const calendar = $('#calendar').content

  function service(weeksAgo) {
    const info = dates.sundayInfo(sunday - weeksAgo * 7 * dates.day)
    const row = all('[data-kind="' + info.kind + '"]', calendar)[info.index]
    const speaker = $('[data-speaker]', calendar).dataset.speaker
    const teaLine = info.kind === 'summer' ? 'In summer it’s ice blocks on the lawn if the weather holds.'
      : all('[data-tea]', calendar)[info.tea].textContent
    return {speaker, ...info, ...row?.dataset, summary: row?.textContent, teaLine}
  }

  const current = service(0)
  const plantDay = dates.plantSunday(now)
  const plantInfo = dates.sundayInfo(plantDay)
  const plantTalk = all('[data-kind="' + (plantInfo.kind === 'summer' ? 'summer' : 'term') + '"]', calendar)[
    plantInfo.index ?? 0].dataset
  const friday = dates.youthFriday(now)
  const fridayNear = friday - now.today < 7*dates.day
  const fridayDate = dates.label(friday)
  const christmas = current.kind === 'christmas'
  const notice = $('.notice')
  notice.textContent = notice.dataset[holidays.notice] ||
    `This Sunday, ${current.date}: ${current.speaker} on ${current.reference}.`
  const notices = {
    parish: notice.textContent,
    plant: `This Sunday, ${dates.label(plantDay)}: 4pm in the school hall.`,
    youth: fridayNear ? `This Friday, ${fridayDate}: youth in the hall from 7pm.` : `Youth is back on Friday ${fridayDate}.`
  }
  put('#xmas', holidays.christmas + ' ')
  put('#friday', ', ' + holidays.friday)
  put('#easter', ', ' + holidays.easter)

  const specialFacts = $('#special')
  if (specialFacts && current.kind !== 'term') {
    specialFacts.hidden = false
    put('#special dd', christmas ? '9.30am, 45 minutes. All ages in together.' :
      current.kind === 'summer' ? '10am, about 55 minutes. All ages in together.' :
      '10am. All ages in together, with hot cross buns after.')
    put('#visit-facts div:nth-child(2) dt', 'Usually')
  }

  const menu = $('.menu')
  const toggle = $('summary', menu)
  menu.ontoggle = () => {
    toggle.textContent = menu.open ? 'Close' : 'Menu'
    $('main').inert = $('footer').inert = menu.open
  }
  document.addEventListener('keydown', e => {
    if (menu.open && e.key === 'Escape') {
      menu.open = false
      toggle.focus()
    }
  })
  matchMedia('(min-width: 900px)').onchange = () => { menu.open = false }

  function updateSetup() {
    $('.brand').classList.toggle('long', TIO.value('short').length > 10 || TIO.value('setup') !== 'parish')
    const setup = TIO.value('setup')
    const next = dates.week(now, setup)
    const name = TIO.value('services')[next.index].name.replace(TRYON.short, () => TIO.value('short'))
    put('#upcoming', `Next up: ${name}, ${next.when} at ${next.time}.`)
    notice.textContent = notices[setup]
    all('[data-only]').forEach(el => { el.hidden = !el.dataset.only.split(' ').includes(setup) })
    all('[data-t="services"] li').forEach((row, i) => {
      row.classList.toggle('next', i === next.index)
      $('.status', row).textContent = i === next.index ? 'Next up, ' + next.when :
        next.back.includes(i) ? 'Back in February' : ''
    })
    all('.term').forEach(el => { el.hidden = !dates.paused(now.today) })
    if (current.kind === 'term') put('#kids-line', TIO.value('short') + ' Kids are on in the lounge')
    if (setup === 'parish' && christmas) {
      put('[data-t="time"]', '9.30am')
      all('[data-t="headline"]').forEach(el => { el.textContent = 'Sunday 9.30am' })
      put('[data-t="line"]', TIO.value('short') + ' is a church in ' + TIO.value('town') + '. ' + notice.dataset.christmas)
      $('.hero')?.classList.add('christmas')
    } else $('.hero')?.classList.remove('christmas')
    if (setup === 'youth') all('a[data-t="button"]').forEach(el => {
      el.hash = 'youth'
    })
    // On the home page the way to the form is a scroll, not a reload.
    if ($('#steps')) all('a[href$="index.html#coming"]').forEach(el => el.setAttribute('href', '#coming'))
    fitTime()
  }

  // A typed time has to fit its column, and letters such as p need room under the line.
  function fitTime() {
    const time = $('.hero [data-t="time"]')
    if (!time) return
    $('.hero').classList.toggle('drop', /[gjpqy]/.test(time.textContent))
    $('.hero').classList.toggle('rise', /[bdfhklt]/.test(time.textContent))
    $('.hero').classList.toggle('other', TIO.value('setup') !== 'parish')
    time.style.fontSize = ''
    if (time.scrollWidth > time.clientWidth + 1) {
      time.style.fontSize = parseFloat(getComputedStyle(time).fontSize) * time.clientWidth / time.scrollWidth * .97 + 'px'
    }
  }
  addEventListener('resize', fitTime)
  document.fonts.ready.then(fitTime)
  document.fonts.addEventListener('loadingdone', fitTime)
  updateSetup()
  document.addEventListener('tio:change', updateSetup)

  if ($('#latest')) {
    const last = service(1)
    put('#latest', last.title)
    put('#last-date', last.date)
    put('#byline', `${last.speaker} · ${last.reference} · ${last.minutes} minutes`)
    put('#passage', last.reference)
    if (last.summary) put('#summary', last.summary)
    else if (last.kind !== 'summer') $('#summary').hidden = true
    all('.earlier a').forEach((a,i) => {
      const talk = service(i+2)
      a.textContent = talk.title
      a.hash = talk.index == null ? '' : talk.kind + '-' + talk.index
    })
    all('.play').forEach(button => {
      button.hidden = false
      button.onclick = () => {
        const note = $('.note', button.closest('article, .stack'))
        note.hidden = !note.hidden
        button.setAttribute('aria-expanded', !note.hidden)
      }
    })
    if ($('.filters')) {
      $('.filters').hidden = false
      all('[data-filter]').forEach(button => {
        button.onclick = () => {
          all('[data-filter]').forEach(b => b.setAttribute('aria-pressed', b === button))
          all('[id^="term-"]').forEach(row => {
            row.hidden = !!button.dataset.filter && button.dataset.filter !== row.dataset.person
          })
        }
      })
    }
  }

  // Demo forms never submit, navigate or persist personal details.
  function validate(form, checks) {
    let first
    for (const [name, invalid, target = form.elements[name]] of checks) {
      $('#' + name + '-error').hidden = !invalid
      target.setAttribute('aria-invalid', !!invalid)
      if (invalid && !first) first = target
    }
    first?.focus()
    return !first
  }
  const missing = field => !field.value.trim()
  const invalidEmail = field => !field.validity.valid || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(field.value)
  function success(form, values = {}) {
    const p = document.createElement('p')
    p.className = 'lead success'
    p.tabIndex = -1
    values['first name'] = form.elements.first?.value.trim()
    p.textContent = form.dataset.success.replace(/\{([^}]+)\}/g, (_,key) => values[key])
    form.replaceWith(p)
    p.focus()
  }
  const stepsList = $('#steps')
  const comingBlock = $('#coming')
  const original = stepsList && {
    steps: all(':scope > li', stepsList).map(li => li.cloneNode(true)),
    form: $('#coming form').cloneNode(true),
    choices: all('#choices span').map(span => span.textContent)
  }
  let walkSetup

  function walkthrough(setup) {
    if (walkSetup === setup) return
    walkSetup = setup
    const own = setup !== 'parish' && $('#walk-' + setup)
    const list = own ? Array.from(own.content.children).map(li => li.cloneNode(true)) : original.steps.map(li => li.cloneNode(true))
    stepsList.replaceChildren(...list)
    const form = original.form.cloneNode(true)
    $('#coming > form, #coming > .success').replaceWith(form)
    all('#choices span').forEach((span, i) => { span.textContent = own ? own.dataset[i ? 'access' : 'kids'] : original.choices[i] })
    if (own) form.dataset.success = own.dataset.success
    TIO.apply(stepsList)
    TIO.apply(comingBlock)

    const kids = $('#kids'), access = $('#access'), rail = $('.rail')
    const steps = all(':scope > li', stepsList)
    const last = steps.length - 1
    const clock = m => Math.floor(m/60) % 24 + '.' + String(m%60).padStart(2, '0')
    // The other setups carry their own times; the afternoon ones are written on the 12 hour clock.
    const times = own ? steps.map(li => {
      const [h, m] = $('.clock', li).textContent.split('.').map(Number)
      return (h + 12)*60 + m
    }) : dates.schedule(current.kind)
    const shown = m => own ? (Math.floor(m/60) - 12) + '.' + String(m%60).padStart(2, '0') : clock(m)
    const live = !own ? dates.liveStep(now) : dates.liveIn(times, now, setup === 'youth' ? friday : plantDay)
    const special = !own && current.kind !== 'term'
    const summer = current.kind === 'summer'
    const key = TRYON.slug + '.visit' + (own ? '.' + setup : '')
    let saved
    try { saved = JSON.parse(sessionStorage.getItem(key)) } catch {}
    kids.checked = !!saved?.kids
    access.checked = !!saved?.access
    let index = live >= 0 ? live : steps[saved?.step] ? saved.step : 0
    rail.replaceChildren()
    rail.style.setProperty('--last', last)

    put('#when', setup === 'youth' ? (fridayNear ? 'This Friday' : 'Back on Friday') : 'This Sunday')
    put('#date', setup === 'youth' ? fridayDate : setup === 'plant' ? dates.label(plantDay) : current.date)
    put('[data-fill="speaker"]', plantTalk.speaker)
    put('[data-fill="reference"]', plantTalk.reference)
    put('[data-fill="after"]', dates.firstSunday(plantDay) ? 'Pizza, ordered at five' : 'Tea and something to eat')
    $('#communion').hidden = !!own || !current.communion
    if (!own) {
      put('#speaker', current.speaker)
      put('#reading', current.reference)
      put('#tea', current.teaLine)
      if (current.kind === 'term') put('#kids-line', TIO.value('short') + ' Kids are on in the lounge')
    }
    if (special) {
      put('#kids-line', summer ? 'All ages in together. Activity packs are at the door.' :
        christmas ? 'All ages in together' : 'All ages in together, with hot cross buns after')
      $('h3', steps[3]).textContent = 'Everyone stays in'
      $('.base', steps[3]).textContent = summer ?
        'In summer the children stay in the hall with everyone else, and there are activity packs at the door.' :
        'All ages in together.'
      for (const n of [1,2,3,6]) $('.kids', steps[n])?.remove()
      if (christmas) {
        form.dataset.success = form.dataset.success.replace('9.50', clock(times[1]))
        $('.base',steps[6]).textContent = current.teaLine
      }
    }
    all('[data-slot]', stepsList).forEach(span => { span.textContent = current[span.dataset.slot] })

    function save() {
      try { sessionStorage.setItem(key, JSON.stringify({step:index, kids:kids.checked, access:access.checked})) } catch {}
    }
    const position = i => (times[i] - times[0]) / (times[last] - times[0]) * 100 + '%'
    const tabs = steps.map((step,i) => {
      const button = document.createElement('button')
      step.id = 'step-' + i
      step.setAttribute('role', 'tabpanel')
      step.setAttribute('aria-labelledby', 'tab-' + i)
      step.tabIndex = 0
      button.type = 'button'
      button.id = 'tab-' + i
      button.setAttribute('role','tab')
      button.setAttribute('aria-controls', step.id)
      button.textContent = $('.clock',step).textContent = shown(times[i])
      button.style.setProperty('--position',position(i))
      button.style.setProperty('--index',i)
      button.onclick = () => select(i)
      rail.append(button)
      return button
    })
    if (live >= 0) {
      const badge = document.createElement('strong')
      badge.textContent = 'Happening now'
      $('.step-head',steps[live]).append(badge)
    }
    function preferences() {
      all('.kids', stepsList).forEach(p => { p.hidden = !kids.checked })
      all('.access', stepsList).forEach(p => { p.hidden = !access.checked })
      if (!own) $('.base',steps[3]).hidden = !special && kids.checked
      put('#preferences', [kids,access].filter(box => box.checked).map(box => box.parentElement.textContent).join(' · '))
      save()
    }
    function select(n) {
      index = n
      steps.forEach((step,i) => {
        step.hidden = i !== n
        tabs[i].tabIndex = i === n ? 0 : -1
        tabs[i].setAttribute('aria-selected', i === n)
      })
      const step = steps[n]
      const photo = $('template',step)
      if (photo) photo.replaceWith(photo.content.cloneNode(true))
      rail.style.setProperty('--fill',position(n))
      rail.style.setProperty('--even',n/last*100 + '%')
      $('#back').disabled = !n
      put('#next', n === last ? 'Tell us you’re coming' : 'Next')
      put('#announce', `Step ${n+1} of ${steps.length}, ${shown(times[n])}, ${$('h3',step).textContent}`)
      save()
    }
    openForm = () => {
      const open = $('#coming form')
      if (open) open.hidden = false
      comingBlock.scrollIntoView({block:'center'})
      if (open) open.elements.first.focus({preventScroll:true})
      else $('#coming p').focus()
    }
    rail.onkeydown = e => {
      const n = {ArrowRight:(index+1)%steps.length, ArrowLeft:(index+last)%steps.length, Home:0, End:last}[e.key]
      if (n == null) return
      e.preventDefault()
      select(n)
      tabs[n].focus()
    }
    function advance(n) {
      select(n)
      if (steps[n].getBoundingClientRect().top < 80) {
        steps[n].focus({preventScroll:true})
        steps[n].scrollIntoView({block:'start'})
      } else if (!n) tabs[n].focus()
    }
    $('#back').onclick = () => advance(index-1)
    $('#next').onclick = () => index === last ? openForm() : advance(index+1)
    kids.onchange = access.onchange = preferences
    form.onsubmit = e => {
      e.preventDefault()
      if (validate(form, [['first', missing(form.elements.first)]])) success(form)
    }
    preferences()
    select(index)
    stepsList.classList.add('interactive')
    $('#controls').hidden = $('#choices').hidden = false
  }
  let openForm
  if (stepsList) {
    walkthrough(TIO.value('setup'))
    document.addEventListener('tio:change', () => walkthrough(TIO.value('setup')))
    if (location.hash === '#coming') openForm()
    addEventListener('hashchange', () => { if (location.hash === '#coming') openForm() })
    document.addEventListener('click', e => {
      if (e.target.closest('a[href="#coming"]') && location.hash === '#coming') openForm()
    })
  }

  const contact = $('#contact')
  if (contact) {
    const route = () => $('[data-route="' + contact.elements.route.value + '"]')
    function update() {
      $('#private').hidden = contact.elements.route.value !== 'care'
      put('#reply', route().lastElementChild.textContent)
    }
    function choose() {
      const key = location.hash.slice(1)
      const radio = all('[name="route"]').find(r => r.value === key)
      if (radio) {
        radio.checked = true
        update()
        radio.focus({preventScroll:true})
        $('#write').scrollIntoView()
      }
    }
    contact.onchange = update
    contact.hidden = false
    update()
    choose()
    window.addEventListener('hashchange', choose)
    all('[data-route]').forEach(a => {
      a.onclick = () => { if (location.hash === a.hash) choose() }
    })
  }

  const gift = $('#gift')
  if (gift) {
    const amount = gift.elements.amount
    all('[data-amount]').forEach(button => {
      button.onclick = () => {
        all('[data-amount]').forEach(b => b.setAttribute('aria-pressed', b === button))
        amount.value = button.dataset.amount
        amount.parentElement.hidden = !!amount.value
        if (!amount.value) amount.focus()
      }
    })
    $('#review .link').onclick = () => {
      $('#edit').hidden = false
      $('#review').hidden = true
      $('#gift [aria-pressed="true"]')?.focus()
    }
  }
  all('main form').forEach(form => {
    if (form.closest('#coming')) return
    form.hidden = false
    form.onsubmit = e => {
      e.preventDefault()
      const {first, email, phone, message, amount, frequency} = form.elements
      const checks = first ? [['first',missing(first)]] : []
      if (form === gift) {
        if (!$('#review').hidden) return success(form)
        checks.unshift(['amount',missing(amount) || !amount.validity.valid,
          amount.parentElement.hidden ? $('[data-amount]') : amount])
      }
      if (email) checks.push(['email', (!phone || !missing(email)) && invalidEmail(email)])
      if (phone) checks.push(['reach', missing(email) && !/\d{3}/.test(phone.value.replace(/\D/g,'')),phone],['message',missing(message)])
      if (!validate(form,checks)) return
      if (form === gift) {
        const dollars = '$' + Number(amount.value).toLocaleString('en-NZ',{maximumFractionDigits:2})
        put('#review p', [dollars,frequency.value,'from ' + first.value.trim()].join(', '))
        put('#review .btn', 'Give ' + dollars + ' ' + frequency.value)
        $('#edit').hidden = true
        $('#review').hidden = false
        $('#review p').focus()
      } else if (form === contact) {
        const route = $('[data-route="' + form.elements.route.value + '"]')
        success(form,{who:$('.who',route).textContent, reply:$('.reply',route).textContent})
      } else success(form)
    }
  })
})()
