(()=>{var Sh=Uint8Array.fromBase64||(()=>{for(var i=new Uint8Array(128),t=0;t<64;t++)i[t<26?t+65:t<52?t+71:t<62?t-4:t*4-205]=t;return e=>{for(var n=e.length,s=new Uint8Array((n-(e[n-1]=="=")-(e[n-2]=="="))*3/4|0),r=0,o=0;r<n;){var a=i[e.charCodeAt(r++)],c=i[e.charCodeAt(r++)],l=i[e.charCodeAt(r++)],u=i[e.charCodeAt(r++)];s[o++]=a<<2|c>>4,s[o++]=c<<4|l>>2,s[o++]=l<<6|u}return s}})();var sd=0,yl=1,rd=2;var xo=1,od=2,pr=3,jn=0,We=1,Xe=2,xs=0,mr=1,_s=2,Sl=3,bl=4,ad=5;var vs=100,cd=101,ld=102,ud=103,hd=104,dd=200,fd=201,pd=202,md=203,wl=204,Al=205,gd=206,xd=207,_d=208,vd=209,Md=210,yd=211,Sd=212,bd=213,wd=214,Ta=0,Ea=1,Ra=2,er=3,Ca=4,Pa=5,Ia=6,La=7,Tl=0,Ad=1,Td=2,ti=0,El=1,Rl=2,Cl=3,Pl=4,Il=5,Ll=6,Dl=7;var Nl=300,yi=301,Wi=302,_o=303,vo=304,gi=1e3,Yn=1001,Da=1002,Se=1003,d0=1004;var Ul=1005;var Te=1006,Ed=1007;var Vn=1008;var mn=1009,Fl=1010,Ol=1011,gr=1012,f0=1013,Gn=1014,gn=1015,Ke=1016,p0=1017,m0=1018,Ms=1020,Bl=35902,zl=35899,kl=1021,Vl=1022,sn=1023,Jn=1026,ei=1027,g0=1028,x0=1029,Xi=1030,_0=1031;var v0=1033,Mo=33776,yo=33777,So=33778,bo=33779,M0=35840,y0=35841,S0=35842,b0=35843,w0=36196,A0=37492,T0=37496,E0=37488,R0=37489,wo=37490,C0=37491,P0=37808,I0=37809,L0=37810,D0=37811,N0=37812,U0=37813,F0=37814,O0=37815,B0=37816,z0=37817,k0=37818,V0=37819,G0=37820,H0=37821,W0=36492,X0=36494,q0=36495,Y0=36283,$0=36284,Ao=36285,J0=36286;var $r=2300,Na=2301,ba=2302,pl=2303,ml=2400,gl=2401,xl=2402;var Rd=3200;var Gl=0,Cd=1,Hn="",fn="srgb",ds="srgb-linear",Jr="linear",ce="srgb";var wa=7680;var Pd=519,Id=512,Ld=513,Dd=514,Hl=515,Nd=516,Ud=517,Wl=518,Xl=519,ql=35044;var Ce="300 es",An=2e3,Zr=2001;function Qp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var jp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(jp.Float16Array=Float16Array);function tm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fd(){let i=nr("canvas");return i.style.display="block",i}var bh={},ir=null;function Kr(...i){let t="THREE."+i.shift();ir?ir("log",t,...i):console.log(t,...i)}function Od(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function zt(...i){i=Od(i);let t="THREE."+i.shift();if(ir)ir("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ft(...i){i=Od(i);let t="THREE."+i.shift();if(ir)ir("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function $n(...i){let t=i.join(" ");t in bh||(bh[t]=!0,zt(...i))}function Bd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var zd={[Ta]:Ta,[Ra]:Ia,[Ca]:Ca,[er]:Pa,[Ea]:Ea,[Ia]:Ra,[La]:La,[Pa]:er},Zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vc=Math.PI/180,Ua=180/Math.PI;function ys(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function em(i,t){return(i%t+t)%t}function Gc(i,t,e){return(1-e)*i+e*t}function Z0(i){return Math.pow(2,Math.floor(Math.log2(i)))}function K0(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=K0(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Vd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=K0(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ql=class Ql{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ql.prototype.isVector2=!0;var wt=Ql,Fe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],m=r[o+1],p=r[o+2],_=r[o+3];if(h!==_||c!==d||l!==m||u!==p){let g=c*d+l*m+u*p+h*_;g<0&&(d=-d,m=-m,p=-p,_=-_,g=-g);let x=1-a;if(g<.9995){let S=Math.acos(g),T=Math.sin(S);x=Math.sin(x*S)/T,a=Math.sin(a*S)/T,c=c*x+d*a,l=l*x+m*a,u=u*x+p*a,h=h*x+_*a}else{c=c*x+d*a,l=l*x+m*a,u=u*x+p*a,h=h*x+_*a;let S=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=S,l*=S,u*=S,h*=S}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],d=r[o+1],m=r[o+2],p=r[o+3];return t[e]=a*p+u*h+c*m-l*d,t[e+1]=c*p+u*d+l*h-a*m,t[e+2]=l*p+u*m+a*d-c*h,t[e+3]=u*p-a*h-c*d-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),d=c(n/2),m=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*m*p,this._y=l*m*h-d*u*p,this._z=l*u*p+d*m*h,this._w=l*u*h-d*m*p;break;case"YXZ":this._x=d*u*h+l*m*p,this._y=l*m*h-d*u*p,this._z=l*u*p-d*m*h,this._w=l*u*h+d*m*p;break;case"ZXY":this._x=d*u*h-l*m*p,this._y=l*m*h+d*u*p,this._z=l*u*p+d*m*h,this._w=l*u*h-d*m*p;break;case"ZYX":this._x=d*u*h-l*m*p,this._y=l*m*h+d*u*p,this._z=l*u*p-d*m*h,this._w=l*u*h+d*m*p;break;case"YZX":this._x=d*u*h+l*m*p,this._y=l*m*h+d*u*p,this._z=l*u*p-d*m*h,this._w=l*u*h-d*m*p;break;case"XZY":this._x=d*u*h-l*m*p,this._y=l*m*h-d*u*p,this._z=l*u*p+d*m*h,this._w=l*u*h+d*m*p;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>h){let m=2*Math.sqrt(1+n-a-h);this._w=(u-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>h){let m=2*Math.sqrt(1+a-n-h);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+h-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},jl=class jl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Hc.copy(this).projectOnVector(t),this.sub(Hc)}reflect(t){return this.sub(Hc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};jl.prototype.isVector3=!0;var P=jl,Hc=new P,wh=new Fe,tu=class tu{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],m=n[5],p=n[8],_=s[0],g=s[3],x=s[6],S=s[1],T=s[4],w=s[7],y=s[2],v=s[5],f=s[8];return r[0]=o*_+a*S+c*y,r[3]=o*g+a*T+c*v,r[6]=o*x+a*w+c*f,r[1]=l*_+u*S+h*y,r[4]=l*g+u*T+h*v,r[7]=l*x+u*w+h*f,r[2]=d*_+m*S+p*y,r[5]=d*g+m*T+p*v,r[8]=d*x+m*w+p*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,d=a*c-u*r,m=l*r-o*c,p=e*h+n*d+s*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=h*_,t[1]=(s*l-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(u*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=m*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return $n("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wc.makeScale(t,e)),this}rotate(t){return $n("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wc.makeRotation(-t)),this}translate(t,e){return $n("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};tu.prototype.isMatrix3=!0;var Nt=tu,Wc=new Nt,Ah=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Th=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nm(){let i={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ce&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ce&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hn?Jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ds]:{primaries:t,whitePoint:n,transfer:Jr,toXYZ:Ah,fromXYZ:Th,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:Ah,fromXYZ:Th,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),i}var se=nm();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Us,Fa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Us===void 0&&(Us=nr("canvas")),Us.width=t.width,Us.height=t.height;let s=Us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=nr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=mi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},im=0,sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=ys(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xc(s[o].image)):r.push(Xc(s[o]))}else r=Xc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Xc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var sm=0,qc=new P,nn=class i extends Zn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=Te,o=Vn,a=sn,c=mn,l=i.DEFAULT_ANISOTROPY,u=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=ys(),this.name="",this.source=new sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qc).x}get height(){return this.source.getSize(qc).y}get depth(){return this.source.getSize(qc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gi:t.x=t.x-Math.floor(t.x);break;case Yn:t.x=t.x<0?0:1;break;case Da:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gi:t.y=t.y-Math.floor(t.y);break;case Yn:t.y=t.y<0?0:1;break;case Da:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Nl;nn.DEFAULT_ANISOTROPY=1;var eu=class eu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Qt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],d=c[1],m=c[5],p=c[9],_=c[2],g=c[6],x=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(p+g)<.1&&Math.abs(l+m+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,w=(m+1)/2,y=(x+1)/2,v=(u+d)/4,f=(h+_)/4,M=(p+g)/4;return T>w&&T>y?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=v/n,r=f/n):w>y?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=v/s,r=M/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=f/r,s=M/r),this.set(n,s,r,e),this}let S=Math.sqrt((g-p)*(g-p)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(g-p)/S,this.y=(h-_)/S,this.z=(d-u)/S,this.w=Math.acos((l+m+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};eu.prototype.isVector4=!0;var le=eu,Oa=class extends Zn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Te,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new nn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Te,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new sr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},De=class extends Oa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qr=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ba=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var h0=class h0{constructor(t,e,n,s,r,o,a,c,l,u,h,d,m,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,d,m,p,_,g)}set(t,e,n,s,r,o,a,c,l,u,h,d,m,p,_,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=c,x[2]=l,x[6]=u,x[10]=h,x[14]=d,x[3]=m,x[7]=p,x[11]=_,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new h0().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Fs.setFromMatrixColumn(t,0).length(),r=1/Fs.setFromMatrixColumn(t,1).length(),o=1/Fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,m=o*h,p=a*u,_=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=m+p*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=p+m*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*u,m=c*h,p=l*u,_=l*h;e[0]=d+_*a,e[4]=p*a-m,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=m*a-p,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*u,m=c*h,p=l*u,_=l*h;e[0]=d-_*a,e[4]=-o*h,e[8]=p+m*a,e[1]=m+p*a,e[5]=o*u,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*u,m=o*h,p=a*u,_=a*h;e[0]=c*u,e[4]=p*l-m,e[8]=d*l+_,e[1]=c*h,e[5]=_*l+d,e[9]=m*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,m=o*l,p=a*c,_=a*l;e[0]=c*u,e[4]=_-d*h,e[8]=p*h+m,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=m*h+p,e[10]=d-_*h}else if(t.order==="XZY"){let d=o*c,m=o*l,p=a*c,_=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=d*h+_,e[5]=o*u,e[9]=m*h-p,e[2]=p*h-m,e[6]=a*u,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rm,t,om)}lookAt(t,e,n){let s=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),Fi.crossVectors(n,hn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),Fi.crossVectors(n,hn)),Fi.normalize(),qo.crossVectors(hn,Fi),s[0]=Fi.x,s[4]=qo.x,s[8]=hn.x,s[1]=Fi.y,s[5]=qo.y,s[9]=hn.y,s[2]=Fi.z,s[6]=qo.z,s[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],m=n[13],p=n[2],_=n[6],g=n[10],x=n[14],S=n[3],T=n[7],w=n[11],y=n[15],v=s[0],f=s[4],M=s[8],C=s[12],E=s[1],D=s[5],U=s[9],I=s[13],B=s[2],k=s[6],$=s[10],z=s[14],K=s[3],X=s[7],W=s[11],J=s[15];return r[0]=o*v+a*E+c*B+l*K,r[4]=o*f+a*D+c*k+l*X,r[8]=o*M+a*U+c*$+l*W,r[12]=o*C+a*I+c*z+l*J,r[1]=u*v+h*E+d*B+m*K,r[5]=u*f+h*D+d*k+m*X,r[9]=u*M+h*U+d*$+m*W,r[13]=u*C+h*I+d*z+m*J,r[2]=p*v+_*E+g*B+x*K,r[6]=p*f+_*D+g*k+x*X,r[10]=p*M+_*U+g*$+x*W,r[14]=p*C+_*I+g*z+x*J,r[3]=S*v+T*E+w*B+y*K,r[7]=S*f+T*D+w*k+y*X,r[11]=S*M+T*U+w*$+y*W,r[15]=S*C+T*I+w*z+y*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],d=t[10],m=t[14],p=t[3],_=t[7],g=t[11],x=t[15],S=c*m-l*d,T=a*m-l*h,w=a*d-c*h,y=o*m-l*u,v=o*d-c*u,f=o*h-a*u;return e*(_*S-g*T+x*w)-n*(p*S-g*y+x*v)+s*(p*T-_*y+x*f)-r*(p*w-_*v+g*f)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],u=t[10];return e*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],d=t[10],m=t[11],p=t[12],_=t[13],g=t[14],x=t[15],S=e*a-n*o,T=e*c-s*o,w=e*l-r*o,y=n*c-s*a,v=n*l-r*a,f=s*l-r*c,M=u*_-h*p,C=u*g-d*p,E=u*x-m*p,D=h*g-d*_,U=h*x-m*_,I=d*x-m*g,B=S*I-T*U+w*D+y*E-v*C+f*M;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/B;return t[0]=(a*I-c*U+l*D)*k,t[1]=(s*U-n*I-r*D)*k,t[2]=(_*f-g*v+x*y)*k,t[3]=(d*v-h*f-m*y)*k,t[4]=(c*E-o*I-l*C)*k,t[5]=(e*I-s*E+r*C)*k,t[6]=(g*w-p*f-x*T)*k,t[7]=(u*f-d*w+m*T)*k,t[8]=(o*U-a*E+l*M)*k,t[9]=(n*E-e*U-r*M)*k,t[10]=(p*v-_*w+x*S)*k,t[11]=(h*w-u*v-m*S)*k,t[12]=(a*C-o*D-c*M)*k,t[13]=(e*D-n*C+s*M)*k,t[14]=(_*T-p*y-g*S)*k,t[15]=(u*y-h*T+d*S)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,d=r*l,m=r*u,p=r*h,_=o*u,g=o*h,x=a*h,S=c*l,T=c*u,w=c*h,y=n.x,v=n.y,f=n.z;return s[0]=(1-(_+x))*y,s[1]=(m+w)*y,s[2]=(p-T)*y,s[3]=0,s[4]=(m-w)*v,s[5]=(1-(d+x))*v,s[6]=(g+S)*v,s[7]=0,s[8]=(p+T)*f,s[9]=(g-S)*f,s[10]=(1-(d+_))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Fs.set(s[0],s[1],s[2]).length(),a=Fs.set(s[4],s[5],s[6]).length(),c=Fs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Nn.copy(this);let l=1/o,u=1/a,h=1/c;return Nn.elements[0]*=l,Nn.elements[1]*=l,Nn.elements[2]*=l,Nn.elements[4]*=u,Nn.elements[5]*=u,Nn.elements[6]*=u,Nn.elements[8]*=h,Nn.elements[9]*=h,Nn.elements[10]*=h,e.setFromRotationMatrix(Nn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=An,c=!1){let l=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),m=(n+s)/(n-s),p,_;if(c)p=r/(o-r),_=o*r/(o-r);else if(a===An)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Zr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=An,c=!1){let l=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),m=-(n+s)/(n-s),p,_;if(c)p=1/(o-r),_=o/(o-r);else if(a===An)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Zr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};h0.prototype.isMatrix4=!0;var Jt=h0,Fs=new P,Nn=new Jt,rm=new P(0,0,0),om=new P(1,1,1),Fi=new P,qo=new P,hn=new P,Eh=new Jt,Rh=new Fe,ki=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Eh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rh.setFromEuler(this),this.setFromQuaternion(Rh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ki.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},am=0,Ch=new P,Os=new Fe,ui=new Jt,Yo=new P,Or=new P,cm=new P,lm=new Fe,Ph=new P(1,0,0),Ih=new P(0,1,0),Lh=new P(0,0,1),Dh={type:"added"},um={type:"removed"},Bs={type:"childadded",child:null},Yc={type:"childremoved",child:null},$c=!0,Jc=!0,Tn=class i extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new ki,n=new Fe,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Nt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=$c,this.matrixWorldAutoUpdate=Jc,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.multiply(Os),this}rotateOnWorldAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.premultiply(Os),this}rotateX(t){return this.rotateOnAxis(Ph,t)}rotateY(t){return this.rotateOnAxis(Ih,t)}rotateZ(t){return this.rotateOnAxis(Lh,t)}translateOnAxis(t,e){return Ch.copy(t).applyQuaternion(this.quaternion),this.position.add(Ch.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ph,t)}translateY(t){return this.translateOnAxis(Ih,t)}translateZ(t){return this.translateOnAxis(Lh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Yo.copy(t):Yo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(Or,Yo,this.up):ui.lookAt(Yo,Or,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(ui),this.quaternion.premultiply(Os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dh),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(um),Yc.child=t,this.dispatchEvent(Yc),Yc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dh),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,t,cm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,lm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),m=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$c}static set DEFAULT_MATRIX_AUTO_UPDATE(t){$n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$c=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){$n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jc=t}};Tn.DEFAULT_UP=new P(0,1,0);var Ve=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},hm={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),x=this._getHandJoint(l,_);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),m=.02,p=.005;l.inputState.pinching&&d>m+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=m-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},as={h:0,s:0,l:0};function Zc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=em(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Zc(o,r,t+1/3),this.g=Zc(o,r,t),this.b=Zc(o,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=fn){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){let n=Gd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return se.workingToColorSpace(Je.copy(this),t),Math.round(Qt(Je.r*255,0,255))*65536+Math.round(Qt(Je.g*255,0,255))*256+Math.round(Qt(Je.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(Je.copy(this),e);let n=Je.r,s=Je.g,r=Je.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=fn){se.workingToColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,s=Je.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(as),Un.s===0&&(Un.h=as.h),as.s===0&&(as.h=Un.h);let n=Gc(Un.h,as.h,e),s=Gc(Un.s,as.s,e),r=Gc(Un.l,as.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new ne;ne.NAMES=Gd;var zn=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ki,this.environmentIntensity=1,this.environmentRotation=new ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fn=new P,hi=new P,Kc=new P,di=new P,zs=new P,ks=new P,Nh=new P,Qc=new P,jc=new P,tl=new P,el=new le,nl=new le,il=new le,or=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fn.subVectors(t,e),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fn.subVectors(s,e),hi.subVectors(n,e),Kc.subVectors(t,e);let o=Fn.dot(Fn),a=Fn.dot(hi),c=Fn.dot(Kc),l=hi.dot(hi),u=hi.dot(Kc),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,m=(l*c-a*u)*d,p=(o*u-a*c)*d;return r.set(1-m-p,p,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,di.x),c.addScaledVector(o,di.y),c.addScaledVector(a,di.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return el.setScalar(0),nl.setScalar(0),il.setScalar(0),el.fromBufferAttribute(t,e),nl.fromBufferAttribute(t,n),il.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(el,r.x),o.addScaledVector(nl,r.y),o.addScaledVector(il,r.z),o}static isFrontFacing(t,e,n,s){return Fn.subVectors(n,e),hi.subVectors(t,e),Fn.cross(hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Fn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;zs.subVectors(s,n),ks.subVectors(r,n),Qc.subVectors(t,n);let c=zs.dot(Qc),l=ks.dot(Qc);if(c<=0&&l<=0)return e.copy(n);jc.subVectors(t,s);let u=zs.dot(jc),h=ks.dot(jc);if(u>=0&&h<=u)return e.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),e.copy(n).addScaledVector(zs,o);tl.subVectors(t,r);let m=zs.dot(tl),p=ks.dot(tl);if(p>=0&&m<=p)return e.copy(r);let _=m*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(ks,a);let g=u*p-m*h;if(g<=0&&h-u>=0&&m-p>=0)return Nh.subVectors(r,s),a=(h-u)/(h-u+(m-p)),e.copy(s).addScaledVector(Nh,a);let x=1/(g+_+d);return o=_*x,a=d*x,e.copy(n).addScaledVector(zs,o).addScaledVector(ks,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Kn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,On):On.fromBufferAttribute(r,o),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$o.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$o.copy(n.boundingBox)),$o.applyMatrix4(t.matrixWorld),this.union($o)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Br),Jo.subVectors(this.max,Br),Vs.subVectors(t.a,Br),Gs.subVectors(t.b,Br),Hs.subVectors(t.c,Br),!sl(dm,Vs,Gs,Hs,Jo)))return!1;Oi.subVectors(Gs,Vs),Bi.subVectors(Hs,Gs),cs.subVectors(Vs,Hs);let e=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-cs.z,cs.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,cs.z,0,-cs.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-cs.y,cs.x,0];return sl(e,Vs,Gs,Hs,Jo)?(Zo.crossVectors(Oi,Bi),e=[Zo.x,Zo.y,Zo.z],sl(e,Vs,Gs,Hs,Jo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fi=[new P,new P,new P,new P,new P,new P,new P,new P],On=new P,$o=new Kn,Vs=new P,Gs=new P,Hs=new P,Oi=new P,Bi=new P,cs=new P,Br=new P,Jo=new P,Zo=new P,ls=new P,dm=[1,0,0,0,1,0,0,0,1];function sl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ls.fromArray(i,r);let a=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),c=t.dot(ls),l=e.dot(ls),u=n.dot(ls);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Le=new P,Ko=new wt,fm=0,Ae=class extends Zn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ql,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=t!==void 0?K0(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ko.fromBufferAttribute(this,e),Ko.applyMatrix3(t),this.setXY(e,Ko.x,Ko.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vd(t,this.array)}};var to=class extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var eo=class extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}},pm=new Kn,zr=new P,rl=new P,xi=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):pm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zr.subVectors(t,this.center);let e=zr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(zr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zr.copy(t.center).add(rl)),this.expandByPoint(zr.copy(t.center).sub(rl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},mm=0,wn=new Jt,ol=new Tn,Ws=new P,dn=new Kn,kr=new Kn,Xn=new P,Qo=new P,jo=new P,ue=class i extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qp(t)?eo:to)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Nt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return ol.lookAt(t),ol.updateMatrix(),this.applyMatrix4(ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qo.addVectors(this.boundingBox.min,dn.min),jo.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Qo),this.boundingBox.expandByPoint(jo)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];kr.setFromBufferAttribute(a),this.morphTargetsRelative?(Qo.addVectors(dn.min,kr.min),jo.addVectors(dn.max,kr.max),dn.expandByPoint(Qo),dn.expandByPoint(jo)):(dn.expandByPoint(kr.min),dn.expandByPoint(kr.max))}dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Xn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Xn.fromBufferAttribute(a,l),c&&(Ws.fromBufferAttribute(t,l),Xn.add(Ws)),s=Math.max(s,n.distanceToSquared(Xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ae(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new P,c[C]=new P;let u=new P,h=new P,d=new P,m=new wt,p=new wt,_=new wt,g=new P,x=new P;function S(C,E,D){l[C]=l[E]=l[D]=1,u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,D),m.fromBufferAttribute(r,C),p.fromBufferAttribute(r,E),_.fromBufferAttribute(r,D),h.sub(u),d.sub(u),p.sub(m),_.sub(m);let U=1/(p.x*_.y-_.x*p.y);isFinite(U)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(U),x.copy(d).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(U),a[C].add(g),a[E].add(g),a[D].add(g),c[C].add(x),c[E].add(x),c[D].add(x))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let C=0,E=T.length;C<E;++C){let D=T[C],U=D.start,I=D.count;for(let B=U,k=Math.min(t.count,U+I);B<k;B+=3)S(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let w=new P,y=new P,v=new P,f=new P;function M(C){v.fromBufferAttribute(s,C),f.copy(v);let E=a[C];w.copy(E),w.sub(v.multiplyScalar(v.dot(E))).normalize(),w.lengthSq()===0&&(Math.abs(f.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(f,w).normalize()),y.crossVectors(f,E);let U=y.dot(c[C])<0?-1:1;o.setXYZW(C,w.x,w.y,w.z,U)}for(let C=0,E=n.count;C<E;++C)l[C]&&M(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,u=new P,h=new P;if(t)for(let d=0,m=t.count;d<m;d+=3){let p=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xn.fromBufferAttribute(t,e),Xn.normalize(),t.setXYZ(e,Xn.x,Xn.y,Xn.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),m=0,p=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?m=c[_]*a.data.stride+a.offset:m=c[_]*u;for(let x=0;x<u;x++)d[p++]=l[m++]}return new Ae(d,u,h)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],m=t(d,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let m=l[h];u.push(m.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,m=h.length;d<m;d++)u.push(h[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},za=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ql,this.updateRanges=[],this.version=0,this.uuid=ys()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Uh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Uh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Uh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ys()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var en=new P,no=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?K0(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Kr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Kr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vd(t,this.data.array)}},al=new P,gm=new P,xm=new Nt,Bn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=al.subVectors(n,e).cross(gm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(al),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||xm.getNormalMatrix(t),s=this.coplanarPoint(al).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},_m=0,_i=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=mr,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wl,this.blendDst=Al,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wa,this.stencilZFail=wa,this.stencilZPass=wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Bn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ar=class extends _i{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xs,Vr=new P,qs=new P,Ys=new P,$s=new wt,Gr=new wt,Hd=new Jt,ta=new P,Hr=new P,ea=new P,Fh=new wt,cl=new wt,Oh=new wt,io=class extends Tn{constructor(t=new ar){if(super(),this.isSprite=!0,this.type="Sprite",Xs===void 0){Xs=new ue;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new za(e,5);Xs.setIndex([0,1,2,0,2,3]),Xs.setAttribute("position",new no(n,3,0,!1)),Xs.setAttribute("uv",new no(n,2,3,!1))}this.geometry=Xs,this.material=t,this.center=new wt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ft('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qs.setFromMatrixScale(this.matrixWorld),Hd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ys.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qs.multiplyScalar(-Ys.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;na(ta.set(-.5,-.5,0),Ys,o,qs,s,r),na(Hr.set(.5,-.5,0),Ys,o,qs,s,r),na(ea.set(.5,.5,0),Ys,o,qs,s,r),Fh.set(0,0),cl.set(1,0),Oh.set(1,1);let a=t.ray.intersectTriangle(ta,Hr,ea,!1,Vr);if(a===null&&(na(Hr.set(-.5,.5,0),Ys,o,qs,s,r),cl.set(0,1),a=t.ray.intersectTriangle(ta,ea,Hr,!1,Vr),a===null))return;let c=t.ray.origin.distanceTo(Vr);c<t.near||c>t.far||e.push({distance:c,point:Vr.clone(),uv:or.getInterpolation(Vr,ta,Hr,ea,Fh,cl,Oh,new wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function na(i,t,e,n,s,r){$s.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Gr.x=r*$s.x-s*$s.y,Gr.y=s*$s.x+r*$s.y):Gr.copy($s),i.copy(t),i.x+=Gr.x,i.y+=Gr.y,i.applyMatrix4(Hd)}var pi=new P,ll=new P,ia=new P,sa=new P,so=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ll.copy(t).add(e).multiplyScalar(.5),ia.copy(e).sub(t).normalize(),sa.copy(this.origin).sub(ll);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ia),a=sa.dot(this.direction),c=-sa.dot(ia),l=sa.lengthSq(),u=Math.abs(1-o*o),h,d,m,p;if(u>0)if(h=o*c-a,d=o*a-c,p=r*u,h>=0)if(d>=-p)if(d<=p){let _=1/u;h*=_,d*=_,m=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*c)+l;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),m=-h*h+d*(d+2*c)+l):d<=p?(h=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),m=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ll).addScaledVector(ia,d),m}intersectSphere(t,e){if(t.radius<0)return null;pi.subVectors(t.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=t.x-o.x,d=t.y-o.y,m=t.z-o.z,p=e.x-o.x,_=e.y-o.y,g=e.z-o.z,x=n.x-o.x,S=n.y-o.y,T=n.z-o.z,w=Math.abs(c),y=Math.abs(l),v=Math.abs(u),f,M,C,E,D,U,I,B,k,$,z,K;if(w>=y&&w>=v?(C=c,U=h,k=p,K=x,c>=0?(f=l,M=u,E=d,D=m,I=_,B=g,$=S,z=T):(f=u,M=l,E=m,D=d,I=g,B=_,$=T,z=S)):y>=v?(C=l,U=d,k=_,K=S,l>=0?(f=u,M=c,E=m,D=h,I=g,B=p,$=T,z=x):(f=c,M=u,E=h,D=m,I=p,B=g,$=x,z=T)):(C=u,U=m,k=g,K=T,u>=0?(f=c,M=l,E=h,D=d,I=p,B=_,$=x,z=S):(f=l,M=c,E=d,D=h,I=_,B=p,$=S,z=x)),C===0)return null;let X=f/C,W=M/C,J=1/C,Q=E-X*U,Et=D-W*U,Y=I-X*k,it=B-W*k,at=$-X*K,ct=z-W*K,V=at*it-ct*Y,N=Q*ct-Et*at,pt=Y*Et-it*Q;if(s){if(V<0||N<0||pt<0)return null}else if((V<0||N<0||pt<0)&&(V>0||N>0||pt>0))return null;let dt=V+N+pt;if(dt===0)return null;let lt=J*(V*U+N*k+pt*K);return(dt>0?lt<0:lt>0)?null:this.at(lt/dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ka=class extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=Tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Bh=new Jt,us=new so,ra=new xi,zh=new P,oa=new P,aa=new P,ca=new P,kh=new P,Vh=new P,Gh=new P,la=new wt,ua=new wt,ha=new wt,ul=new le,da=new le,Hh=new P,fa=new P,jt=class extends Tn{constructor(t=new ue,e=new ka){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){da.setScalar(0);for(let l=0,u=o.length;l<u;l++){let h=c[l];h!==0&&(ul.fromBufferAttribute(o[l],e),a?da.addScaledVector(ul,h):da.addScaledVector(ul.sub(n),h))}n.add(da)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(r),us.copy(t.ray).recast(t.near),!(ra.containsPoint(us.origin)===!1&&(us.intersectSphere(ra,zh)===null||us.origin.distanceToSquared(zh)>(t.far-t.near)**2))&&(Bh.copy(r).invert(),us.copy(t.ray).applyMatrix4(Bh),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,us)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let g=d[p],x=o[g.materialIndex],S=Math.max(g.start,m.start),T=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let w=S,y=T;w<y;w+=3){let v=a.getX(w),f=a.getX(w+1),M=a.getX(w+2);s=pa(this,x,t,n,l,u,h,v,f,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let g=p,x=_;g<x;g+=3){let S=a.getX(g),T=a.getX(g+1),w=a.getX(g+2);s=pa(this,o,t,n,l,u,h,S,T,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let g=d[p],x=o[g.materialIndex],S=Math.max(g.start,m.start),T=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let w=S,y=T;w<y;w+=3){let v=w,f=w+1,M=w+2;s=pa(this,x,t,n,l,u,h,v,f,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let g=p,x=_;g<x;g+=3){let S=g,T=g+1,w=g+2;s=pa(this,o,t,n,l,u,h,S,T,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function vm(i,t,e,n,s,r,o,a){let c;if(t.side===We?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===jn,a),c===null)return null;fa.copy(a),fa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(fa);return l<e.near||l>e.far?null:{distance:l,point:fa.clone(),object:i}}function pa(i,t,e,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,oa),i.getVertexAttribute("position",c,aa),i.getVertexAttribute("position",l,ca);let u=vm(i,t,e,n,oa,aa,ca,Hh);if(u){let h=new P;or.getBarycoord(Hh,oa,aa,ca,h),s&&(i.getVertexAttribute("uv",a,la),i.getVertexAttribute("uv",c,ua),i.getVertexAttribute("uv",l,ha),u.uv=new wt().addScaledVector(la,h.x).addScaledVector(ua,h.y).addScaledVector(ha,h.z)),r&&(i.getVertexAttribute("uv1",a,la),i.getVertexAttribute("uv1",c,ua),i.getVertexAttribute("uv1",l,ha),u.uv1=new wt().addScaledVector(la,h.x).addScaledVector(ua,h.y).addScaledVector(ha,h.z)),o&&(i.getVertexAttribute("normal",a,kh),i.getVertexAttribute("normal",c,Vh),i.getVertexAttribute("normal",l,Gh),u.normal=new P().addScaledVector(kh,h.x).addScaledVector(Vh,h.y).addScaledVector(Gh,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new P,materialIndex:0};or.getNormal(oa,aa,ca,d.normal),u.face=d,u.barycoord=h}return u}var vi=class extends nn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Se,u=Se,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ro=class extends Ae{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Js=new Jt,Wh=new Jt,ma=[],Xh=new Kn,Mm=new Jt,Wr=new jt,Xr=new xi,cr=class extends jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ro(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),Xh.copy(t.boundingBox).applyMatrix4(Js),this.boundingBox.union(Xh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),Xr.copy(t.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xr.copy(this.boundingSphere),Xr.applyMatrix4(n),t.ray.intersectsSphere(Xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Js),Wh.multiplyMatrices(n,Js),Wr.matrixWorld=Wh,Wr.raycast(t,ma);for(let o=0,a=ma.length;o<a;o++){let c=ma[o];c.instanceId=r,c.object=this,e.push(c)}ma.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ro(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vi(new Float32Array(s*this.count),s,this.count,g0,gn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},hs=new xi,ym=new wt(.5,.5),ga=new P,fs=class{constructor(t=new Bn,e=new Bn,n=new Bn,s=new Bn,r=new Bn,o=new Bn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=An,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],m=r[7],p=r[8],_=r[9],g=r[10],x=r[11],S=r[12],T=r[13],w=r[14],y=r[15];if(s[0].setComponents(l-o,m-u,x-p,y-S).normalize(),s[1].setComponents(l+o,m+u,x+p,y+S).normalize(),s[2].setComponents(l+a,m+h,x+_,y+T).normalize(),s[3].setComponents(l-a,m-h,x-_,y-T).normalize(),n)s[4].setComponents(c,d,g,w).normalize(),s[5].setComponents(l-c,m-d,x-g,y-w).normalize();else if(s[4].setComponents(l-c,m-d,x-g,y-w).normalize(),e===An)s[5].setComponents(l+c,m+d,x+g,y+w).normalize();else if(e===Zr)s[5].setComponents(c,d,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){hs.center.set(0,0,0);let e=ym.distanceTo(t.center);return hs.radius=.7071067811865476+e,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ga.x=s.normal.x>0?t.max.x:t.min.x,ga.y=s.normal.y>0?t.max.y:t.min.y,ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qh=new Jt,Va=class i{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];qh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new fs),n[s].setFromProjectionMatrix(qh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new fs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ga=class extends _i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yh=new Jt,_l=new so,xa=new xi,_a=new P,lr=class extends Tn{constructor(t=new ue,e=new Ga){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(s),xa.radius+=r,t.ray.intersectsSphere(xa)===!1)return;Yh.copy(s).invert(),_l.copy(t.ray).applyMatrix4(Yh);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let p=d,_=m;p<_;p++){let g=l.getX(p);_a.fromBufferAttribute(h,g),$h(_a,g,c,s,t,e,this)}}else{let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let p=d,_=m;p<_;p++)_a.fromBufferAttribute(h,p),$h(_a,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $h(i,t,e,n,s,r,o){let a=_l.distanceSqToPoint(i);if(a<e){let c=new P;_l.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var oo=class extends nn{constructor(t=[],e=yi,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Mi=class extends nn{constructor(t,e,n=Gn,s,r,o,a=Se,c=Se,l,u=Jn,h=1){if(u!==Jn&&u!==ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ao=class extends Mi{constructor(t,e=Gn,n=yi,s,r,o=Se,a=Se,c,l=Jn){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},co=class extends nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},kn=class i extends ue{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,m=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(h,2));function p(_,g,x,S,T,w,y,v,f,M,C){let E=w/f,D=y/M,U=w/2,I=y/2,B=v/2,k=f+1,$=M+1,z=0,K=0,X=new P;for(let W=0;W<$;W++){let J=W*D-I;for(let Q=0;Q<k;Q++){let Et=Q*E-U;X[_]=Et*S,X[g]=J*T,X[x]=B,l.push(X.x,X.y,X.z),X[_]=0,X[g]=0,X[x]=v>0?1:-1,u.push(X.x,X.y,X.z),h.push(Q/f),h.push(1-W/M),z+=1}}for(let W=0;W<M;W++)for(let J=0;J<f;J++){let Q=d+J+k*W,Et=d+J+k*(W+1),Y=d+(J+1)+k*(W+1),it=d+(J+1)+k*W;c.push(Q,Et,it),c.push(Et,Y,it),K+=6}a.addGroup(m,K,C),m+=K,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ps=class i extends ue{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new P,u=new wt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let m=n+h/e*s;l.x=t*Math.cos(m),l.y=t*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ms=class i extends ue{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],m=[],p=0,_=[],g=n/2,x=0;S(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Zt(h,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(m,2));function S(){let w=new P,y=new P,v=0,f=(e-t)/n;for(let M=0;M<=r;M++){let C=[],E=M/r,D=E*(e-t)+t;for(let U=0;U<=s;U++){let I=U/s,B=I*c+a,k=Math.sin(B),$=Math.cos(B);y.x=D*k,y.y=-E*n+g,y.z=D*$,h.push(y.x,y.y,y.z),w.set(k,f,$).normalize(),d.push(w.x,w.y,w.z),m.push(I,1-E),C.push(p++)}_.push(C)}for(let M=0;M<s;M++)for(let C=0;C<r;C++){let E=_[C][M],D=_[C+1][M],U=_[C+1][M+1],I=_[C][M+1];(t>0||C!==0)&&(u.push(E,D,I),v+=3),(e>0||C!==r-1)&&(u.push(D,U,I),v+=3)}l.addGroup(x,v,0),x+=v}function T(w){let y=p,v=new wt,f=new P,M=0,C=w===!0?t:e,E=w===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,g*E,0),d.push(0,E,0),m.push(.5,.5),p++;let D=p;for(let U=0;U<=s;U++){let B=U/s*c+a,k=Math.cos(B),$=Math.sin(B);f.x=C*$,f.y=g*E,f.z=C*k,h.push(f.x,f.y,f.z),d.push(0,E,0),v.x=k*.5+.5,v.y=$*.5*E+.5,m.push(v.x,v.y),p++}for(let U=0;U<s;U++){let I=y+U,B=D+U;w===!0?u.push(B,B+1,I):u.push(B+1,B,I),M+=3}l.addGroup(x,M,w===!0?1:2),x+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ha=class i extends ue{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let T=new P,w=new P,y=new P;for(let v=0;v<e.length;v+=3)m(e[v+0],T),m(e[v+1],w),m(e[v+2],y),c(T,w,y,S)}function c(S,T,w,y){let v=y+1,f=[];for(let M=0;M<=v;M++){f[M]=[];let C=S.clone().lerp(w,M/v),E=T.clone().lerp(w,M/v),D=v-M;for(let U=0;U<=D;U++)U===0&&M===v?f[M][U]=C:f[M][U]=C.clone().lerp(E,U/D)}for(let M=0;M<v;M++)for(let C=0;C<2*(v-M)-1;C++){let E=Math.floor(C/2);C%2===0?(d(f[M][E+1]),d(f[M+1][E]),d(f[M][E])):(d(f[M][E+1]),d(f[M+1][E+1]),d(f[M+1][E]))}}function l(S){let T=new P;for(let w=0;w<r.length;w+=3)T.x=r[w+0],T.y=r[w+1],T.z=r[w+2],T.normalize().multiplyScalar(S),r[w+0]=T.x,r[w+1]=T.y,r[w+2]=T.z}function u(){let S=new P;for(let T=0;T<r.length;T+=3){S.x=r[T+0],S.y=r[T+1],S.z=r[T+2];let w=g(S)/2/Math.PI+.5,y=x(S)/Math.PI+.5;o.push(w,1-y)}p(),h()}function h(){for(let S=0;S<o.length;S+=6){let T=o[S+0],w=o[S+2],y=o[S+4],v=Math.max(T,w,y),f=Math.min(T,w,y);v>.9&&f<.1&&(T<.2&&(o[S+0]+=1),w<.2&&(o[S+2]+=1),y<.2&&(o[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function m(S,T){let w=S*3;T.x=t[w+0],T.y=t[w+1],T.z=t[w+2]}function p(){let S=new P,T=new P,w=new P,y=new P,v=new wt,f=new wt,M=new wt;for(let C=0,E=0;C<r.length;C+=9,E+=6){S.set(r[C+0],r[C+1],r[C+2]),T.set(r[C+3],r[C+4],r[C+5]),w.set(r[C+6],r[C+7],r[C+8]),v.set(o[E+0],o[E+1]),f.set(o[E+2],o[E+3]),M.set(o[E+4],o[E+5]),y.copy(S).add(T).add(w).divideScalar(3);let D=g(y);_(v,E+0,S,D),_(f,E+2,T,D),_(M,E+4,w,D)}}function _(S,T,w,y){y<0&&S.x===1&&(o[T]=S.x-1),w.x===0&&w.z===0&&(o[T]=y/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function x(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,m=(o-u)/d;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new wt:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,s=[],r=[],o=[],a=new P,c=new Jt;for(let m=0;m<=t;m++){let p=m/t;s[m]=this.getTangentAt(p,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Qt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,p))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Qt(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],m*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},lo=class extends En{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new wt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,m=l-this.aY;c=d*u-m*h+this.aX,l=d*h+m*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Wa=class extends lo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Yl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,m*=u,s(o,a,d,m)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Jh=new P,Zh=new P,hl=new Yl,dl=new Yl,fl=new Yl,gs=class extends En{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Zh.subVectors(s[0],s[1]).add(s[0]),l=Zh);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Jh.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Jh),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),m),_=Math.pow(h.distanceToSquared(d),m),g=Math.pow(d.distanceToSquared(u),m);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),hl.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,p,_,g),dl.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,p,_,g),fl.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,p,_,g)}else this.curveType==="catmullrom"&&(hl.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),dl.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),fl.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(hl.calc(c),dl.calc(c),fl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Kh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Sm(i,t){let e=1-i;return e*e*t}function bm(i,t){return 2*(1-i)*i*t}function wm(i,t){return i*i*t}function qr(i,t,e,n){return Sm(i,t)+bm(i,e)+wm(i,n)}function Am(i,t){let e=1-i;return e*e*e*t}function Tm(i,t){let e=1-i;return 3*e*e*i*t}function Em(i,t){return 3*(1-i)*i*i*t}function Rm(i,t){return i*i*i*t}function Yr(i,t,e,n,s){return Am(i,t)+Tm(i,e)+Em(i,n)+Rm(i,s)}var Xa=class extends En{constructor(t=new wt,e=new wt,n=new wt,s=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yr(t,s.x,r.x,o.x,a.x),Yr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qa=class extends En{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yr(t,s.x,r.x,o.x,a.x),Yr(t,s.y,r.y,o.y,a.y),Yr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ya=class extends En{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends En{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ja=class extends En{constructor(t=new wt,e=new wt,n=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(qr(t,s.x,r.x,o.x),qr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends En{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(qr(t,s.x,r.x,o.x),qr(t,s.y,r.y,o.y),qr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Za=class extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Kh(a,c.x,l.x,u.x,h.x),Kh(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new wt().fromArray(s))}return this}},Cm=Object.freeze({__proto__:null,ArcCurve:Wa,CatmullRomCurve3:gs,CubicBezierCurve:Xa,CubicBezierCurve3:qa,EllipseCurve:lo,LineCurve:Ya,LineCurve3:$a,QuadraticBezierCurve:Ja,QuadraticBezierCurve3:uo,SplineCurve:Za});var ho=class i extends Ha{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var fo=class i extends ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,d=e/c,m=[],p=[],_=[],g=[];for(let x=0;x<u;x++){let S=x*d-o;for(let T=0;T<l;T++){let w=T*h-r;p.push(w,-S,0),_.push(0,0,1),g.push(T/a),g.push(1-x/c)}}for(let x=0;x<c;x++)for(let S=0;S<a;S++){let T=S+l*x,w=S+l*(x+1),y=S+1+l*(x+1),v=S+1+l*x;m.push(T,w,v),m.push(w,y,v)}this.setIndex(m),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ur=class i extends ue{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],h=[],d=new P,m=new P,p=new P;for(let _=0;_<=n;_++){let g=o+_/n*a;for(let x=0;x<=s;x++){let S=x/s*r;m.x=(t+e*Math.cos(g))*Math.cos(S),m.y=(t+e*Math.cos(g))*Math.sin(S),m.z=e*Math.sin(g),l.push(m.x,m.y,m.z),d.x=t*Math.cos(S),d.y=t*Math.sin(S),p.subVectors(m,d).normalize(),u.push(p.x,p.y,p.z),h.push(x/s),h.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let x=(s+1)*_+g-1,S=(s+1)*(_-1)+g-1,T=(s+1)*(_-1)+g,w=(s+1)*_+g;c.push(x,S,w),c.push(S,T,w)}this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var hr=class i extends ue{constructor(t=new uo(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,c=new P,l=new wt,u=new P,h=[],d=[],m=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Zt(h,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(m,2));function _(){for(let T=0;T<e;T++)g(T);g(r===!1?e:0),S(),x()}function g(T){u=t.getPointAt(T/e,u);let w=o.normals[T],y=o.binormals[T];for(let v=0;v<=s;v++){let f=v/s*Math.PI*2,M=Math.sin(f),C=-Math.cos(f);c.x=C*w.x+M*y.x,c.y=C*w.y+M*y.y,c.z=C*w.z+M*y.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function x(){for(let T=1;T<=e;T++)for(let w=1;w<=s;w++){let y=(s+1)*(T-1)+(w-1),v=(s+1)*T+(w-1),f=(s+1)*T+w,M=(s+1)*(T-1)+w;p.push(y,v,M),p.push(v,f,M)}}function S(){for(let T=0;T<=e;T++)for(let w=0;w<=s;w++)l.x=T/e,l.y=w/s,m.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Cm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ss(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Qh(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Qh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Qe(i){let t={};for(let e=0;e<i.length;e++){let n=Ss(i[e]);for(let s in n)t[s]=n[s]}return t}function Qh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Pm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function $l(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var Wd={clone:Ss,merge:Qe},Im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,he=class extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Im,this.fragmentShader=Lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=Pm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new wt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Jt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ka=class extends he{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Qa=class extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ja=class extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Zs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function va(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Vi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},t0=class extends Vi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ml,endingEnd:ml}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gl:r=t,a=2*e-n;break;case xl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case gl:o=t,c=2*n-e;break;case xl:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,m=this._weightNext,p=(n-e)/(s-e),_=p*p,g=_*p,x=-d*g+2*d*_-d*p,S=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,T=(-1-m)*g+(1.5+m)*_+.5*p,w=m*g-m*_;for(let y=0;y!==a;++y)r[y]=x*o[u+y]+S*o[l+y]+T*o[c+y]+w*o[h+y];return r}},e0=class extends Vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},n0=class extends Vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},i0=class extends Vi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-e)/(s-e),_=1-p;for(let g=0;g!==a;++g)r[g]=o[l+g]*_+o[c+g]*p;return r}let d=a*2,m=t-1;for(let p=0;p!==a;++p){let _=o[l+p],g=o[c+p],x=m*d+p*2,S=h[x],T=h[x+1],w=t*d+p*2,y=u[w],v=u[w+1],f=Nm(n,e,S,y,s);r[p]=Xd(f,_,T,v,g)}return r}};function Xd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Dm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Nm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Xd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Dm(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zs(e,this.TimeBufferType),this.values=Zs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Zs(t.times,Array),values:Zs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),va(t.settings)&&(n.settings={inTangents:Zs(t.settings.inTangents,Array),outTangents:Zs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new n0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new e0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new t0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new i0(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case $r:e=this.InterpolantFactoryMethodDiscrete;break;case Na:e=this.InterpolantFactoryMethodLinear;break;case ba:e=this.InterpolantFactoryMethodSmooth;break;case pl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $r;case this.InterpolantFactoryMethodLinear:return Na;case this.InterpolantFactoryMethodSmooth:return ba;case this.InterpolantFactoryMethodBezier:return pl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;va(this.settings)&&(jh(this.settings.inTangents,t),jh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;va(this.settings)&&(td(this.settings.inTangents,t),td(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Ft("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Ft("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&tm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Ft("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ba,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*n,d=h-n,m=h+n;for(let p=0;p!==n;++p){let _=e[h+p];if(_!==e[d+p]||_!==e[m+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let m=0;m!==n;++m)e[d+m]=e[h+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,va(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function jh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function td(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=Na;var Gi=class extends pn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=$r;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var s0=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};s0.prototype.ValueTypeName="color";var r0=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};r0.prototype.ValueTypeName="number";var o0=class extends Vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)Fe.slerpFlat(r,0,o,l-a,o,l,c);return r}},po=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new o0(this.times,this.values,this.getValueSize(),t)}};po.prototype.ValueTypeName="quaternion";po.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends pn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=$r;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var a0=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};a0.prototype.ValueTypeName="vector";var Aa={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(ed(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!ed(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ed(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var c0=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let m=l[h],p=l[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qd=new c0,dr=class{constructor(t){this.manager=t!==void 0?t:qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};dr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ks=new WeakMap,l0=class extends dr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Aa.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=Ks.get(o);h===void 0&&(h=[],Ks.set(o,h)),h.push({onLoad:e,onError:s})}return o}let a=nr("img");function c(){u(),e&&e(this);let h=Ks.get(this)||[];for(let d=0;d<h.length;d++){let m=h[d];m.onLoad&&m.onLoad(this)}Ks.delete(this),r.manager.itemEnd(t)}function l(h){u(),s&&s(h),Aa.remove(`image:${t}`);let d=Ks.get(this)||[];for(let m=0;m<d.length;m++){let p=d[m];p.onError&&p.onError(h)}Ks.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Aa.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var mo=class extends dr{constructor(t){super(t)}load(t,e,n,s){let r=new nn,o=new l0(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var Ma=new P,ya=new Fe,qn=new P,go=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ma,ya,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,ya,qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ma,ya,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,ya,qn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},zi=new P,nd=new wt,id=new wt,Ze=class extends go{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ua*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ua*2*Math.atan(Math.tan(Vc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zi.x,zi.y).multiplyScalar(-t/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-t/zi.z)}getViewSize(t,e){return this.getViewBounds(t,nd,id),e.subVectors(id,nd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Qn=class extends go{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Qs=-90,js=1,fr=class extends Tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(Qs,js,t,e);s.layers=this.layers,this.add(s);let r=new Ze(Qs,js,t,e);r.layers=this.layers,this.add(r);let o=new Ze(Qs,js,t,e);o.layers=this.layers,this.add(o);let a=new Ze(Qs,js,t,e);a.layers=this.layers,this.add(a);let c=new Ze(Qs,js,t,e);c.layers=this.layers,this.add(c);let l=new Ze(Qs,js,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,m),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},u0=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Jl="\\[\\]\\.:\\/",Um=new RegExp("["+Jl+"]","g"),Zl="[^"+Jl+"]",Fm="[^"+Jl.replace("\\.","")+"]",Om=/((?:WC+[\/:])*)/.source.replace("WC",Zl),Bm=/(WCOD+)?/.source.replace("WCOD",Fm),zm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zl),km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zl),Vm=new RegExp("^"+Om+Bm+zm+km+"$"),Gm=["material","materials","bones","map"],Sa=["__proto__","constructor","prototype"],vl=class{constructor(t,e,n){let s=n||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Um,"")}static parseTrackName(t){let e=Vm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Sa.includes(n)||Sa.includes(e.objectIndex)||Sa.includes(s)||Sa.includes(r)){Ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=vl;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fv=new Float32Array(1);var nu=class nu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};nu.prototype.isMatrix2=!0;var Ml=nu;function Kl(i,t,e,n){let s=Hm(n);switch(e){case kl:return i*t;case g0:return i*t/s.components*s.byteLength;case x0:return i*t/s.components*s.byteLength;case Xi:return i*t*2/s.components*s.byteLength;case _0:return i*t*2/s.components*s.byteLength;case Vl:return i*t*3/s.components*s.byteLength;case sn:return i*t*4/s.components*s.byteLength;case v0:return i*t*4/s.components*s.byteLength;case Mo:case yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case So:case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case y0:case b0:return Math.max(i,16)*Math.max(t,8)/4;case M0:case S0:return Math.max(i,8)*Math.max(t,8)/2;case w0:case A0:case E0:case R0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case T0:case wo:case C0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case P0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case I0:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case L0:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case D0:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case N0:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case U0:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case F0:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case O0:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case B0:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case z0:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case k0:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case V0:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case G0:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case H0:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case W0:case X0:case q0:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Y0:case $0:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ao:case J0:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hm(i){switch(i){case mn:case Fl:return{byteLength:1,components:1};case gr:case Ol:case Ke:return{byteLength:2,components:1};case p0:case m0:return{byteLength:2,components:4};case Gn:case f0:case gn:return{byteLength:4,components:1};case Bl:case zl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function mf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Xm(i){let t=new WeakMap;function e(c,l){let u=c.array,h=c.usage,d=u.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,u,h),c.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,u){let h=l.array,d=l.updateRanges;if(i.bindBuffer(u,c),d.length===0)i.bufferSubData(u,0,h);else{d.sort(s);let m=0;for(let p=1;p<d.length;p++){let _=d[m],g=d[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++m,d[m]=g)}d.length=m+1;for(let p=0,_=d.length;p<_;p++){let g=d[p];i.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=t.get(c);(!h||h.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=t.get(c);if(u===void 0)t.set(c,e(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:r,remove:o,update:a}}var qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ym=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,$m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,jm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,e1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,r1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,o1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,a1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,d1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,f1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,p1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,m1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,g1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,x1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,y1="gl_FragColor = linearToOutputTexel( gl_FragColor );",S1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,b1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,w1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,A1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,T1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,R1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,P1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,D1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,U1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,O1=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,B1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,k1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,H1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,W1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,X1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,q1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,$1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,J1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Q1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,e2=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r2=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,o2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a2=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,c2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,u2=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,h2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,p2=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,m2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,M2=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,y2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,R2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,C2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,P2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,I2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L2=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,D2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N2=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,U2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B2=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,z2=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,k2=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,V2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,G2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,H2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,W2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,X2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q2=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$2=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Q2=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,j2=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,tg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,og=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ag=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ug=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,dg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,gg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_g=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Mg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,yg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$t={alphahash_fragment:qm,alphahash_pars_fragment:Ym,alphamap_fragment:$m,alphamap_pars_fragment:Jm,alphatest_fragment:Zm,alphatest_pars_fragment:Km,aomap_fragment:Qm,aomap_pars_fragment:jm,batching_pars_vertex:t1,batching_vertex:e1,begin_vertex:n1,beginnormal_vertex:i1,bsdfs:s1,iridescence_fragment:r1,bumpmap_pars_fragment:o1,clipping_planes_fragment:a1,clipping_planes_pars_fragment:c1,clipping_planes_pars_vertex:l1,clipping_planes_vertex:u1,color_fragment:h1,color_pars_fragment:d1,color_pars_vertex:f1,color_vertex:p1,common:m1,defaultnormal_vertex:g1,displacementmap_pars_vertex:x1,displacementmap_vertex:_1,emissivemap_fragment:v1,emissivemap_pars_fragment:M1,colorspace_fragment:y1,colorspace_pars_fragment:S1,envmap_fragment:b1,envmap_common_pars_fragment:w1,envmap_pars_fragment:A1,envmap_pars_vertex:T1,envmap_physical_pars_fragment:O1,envmap_vertex:E1,fog_vertex:R1,fog_pars_vertex:C1,fog_fragment:P1,fog_pars_fragment:I1,gradientmap_pars_fragment:L1,lightmap_pars_fragment:D1,lights_lambert_fragment:N1,lights_lambert_pars_fragment:U1,lights_pars_begin:F1,lights_toon_fragment:B1,lights_toon_pars_fragment:z1,lights_phong_fragment:k1,lights_phong_pars_fragment:V1,lights_physical_fragment:G1,lights_physical_pars_fragment:H1,lights_fragment_begin:W1,lights_fragment_maps:X1,lights_fragment_end:q1,lightprobes_pars_fragment:Y1,logdepthbuf_fragment:$1,logdepthbuf_pars_fragment:J1,logdepthbuf_pars_vertex:Z1,logdepthbuf_vertex:K1,map_fragment:Q1,map_pars_fragment:j1,map_particle_fragment:t2,map_particle_pars_fragment:e2,metalnessmap_fragment:n2,metalnessmap_pars_fragment:i2,morphinstance_vertex:s2,morphcolor_vertex:r2,morphnormal_vertex:o2,morphtarget_pars_vertex:a2,morphtarget_vertex:c2,normal_fragment_begin:l2,normal_fragment_maps:u2,normal_pars_fragment:h2,normal_pars_vertex:d2,normal_vertex:f2,normalmap_pars_fragment:p2,clearcoat_normal_fragment_begin:m2,clearcoat_normal_fragment_maps:g2,clearcoat_pars_fragment:x2,iridescence_pars_fragment:_2,opaque_fragment:v2,packing:M2,premultiplied_alpha_fragment:y2,project_vertex:S2,dithering_fragment:b2,dithering_pars_fragment:w2,roughnessmap_fragment:A2,roughnessmap_pars_fragment:T2,shadowmap_pars_fragment:E2,shadowmap_pars_vertex:R2,shadowmap_vertex:C2,shadowmask_pars_fragment:P2,skinbase_vertex:I2,skinning_pars_vertex:L2,skinning_vertex:D2,skinnormal_vertex:N2,specularmap_fragment:U2,specularmap_pars_fragment:F2,tonemapping_fragment:O2,tonemapping_pars_fragment:B2,transmission_fragment:z2,transmission_pars_fragment:k2,uv_pars_fragment:V2,uv_pars_vertex:G2,uv_vertex:H2,worldpos_vertex:W2,background_vert:X2,background_frag:q2,backgroundCube_vert:Y2,backgroundCube_frag:$2,cube_vert:J2,cube_frag:Z2,depth_vert:K2,depth_frag:Q2,distance_vert:j2,distance_frag:tg,equirect_vert:eg,equirect_frag:ng,linedashed_vert:ig,linedashed_frag:sg,meshbasic_vert:rg,meshbasic_frag:og,meshlambert_vert:ag,meshlambert_frag:cg,meshmatcap_vert:lg,meshmatcap_frag:ug,meshnormal_vert:hg,meshnormal_frag:dg,meshphong_vert:fg,meshphong_frag:pg,meshphysical_vert:mg,meshphysical_frag:gg,meshtoon_vert:xg,meshtoon_frag:_g,points_vert:vg,points_frag:Mg,shadow_vert:yg,shadow_frag:Sg,sprite_vert:bg,sprite_frag:wg},Ro=class extends De{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new oo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new kn(5,5,5),r=new he({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:xs});r.uniforms.tEquirect.value=e;let o=new jt(s,r),a=e.minFilter;return e.minFilter===Vn&&(e.minFilter=Te),new fr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},tc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new fr(1,10,null),this._boxMesh=new jt(new kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===yi||t.mapping===Wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=$d(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$d(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ec(i,t,e){return new Ro(i,{minFilter:Vn,generateMipmaps:t,type:Ke,colorSpace:ds,depthBuffer:e})}function _r(i,t,e){return new he({name:i,uniforms:t,vertexShader:$t.cube_vert,fragmentShader:e,side:We,blending:xs,depthTest:!1,depthWrite:!1})}function Yd(i){return _r(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function $d(i){return _r(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ag=256,Jd=256,Tg=512,ru=class{constructor(t){this._cubeMapGenerator=new tc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Z0(6/r),16),Ag),a=Math.min(2*o,Jd),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ec(o,!1,!1),n.texture.minFilter=Te);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Eg());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===yi||t.mapping===Wi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Z0(s),Jd),Tg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ec(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Eg(){return _r("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var St={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},ii={basic:{uniforms:Qe([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Qe([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Qe([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Qe([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Qe([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new ne(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Qe([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Qe([St.points,St.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Qe([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Qe([St.common,St.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Qe([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Qe([St.sprite,St.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:Qe([St.common,St.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:Qe([St.lights,St.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};ii.physical={uniforms:Qe([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Q0={r:0,b:0,g:0},Rg=new Jt,gf=new Nt;gf.set(-1,0,0,0,1,0,0,0,1);function Cg(i,t,e,n,s,r){let o=new ne(0),a=s===!0?0:1,c,l,u=null,h=0,d=null,m=new WeakMap,p=null;function _(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let f=v.mapping;(f===yi||f===Wi||f===_o||f===vo)&&y.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=g(y):v=t.get(v)}return v}function g(y){let v=y.background,f=m.get(y);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},m.set(y,f));let M=y.backgroundBlurriness;if(f.texture!==v||f.version!==v.pmremVersion||f.blurriness!==M){let C=v.image;if(!(C&&(v.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new ru(i)),f.renderTarget=p.fromTexture(v,M,f.renderTarget),f.texture!==v&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),v.addEventListener("dispose",f.onTextureDispose),f.texture=v),f.version=v.pmremVersion,f.blurriness=M}return f.renderTarget.texture}function x(y){let v=!1,f=_(y);f===null?T(o,a):f&&f.isColor&&(T(f,1),v=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(y,v){let f=_(v);f&&f.isCubeTexture?(l===void 0&&(l=new jt(new kn(1,1,1),new he({name:"BackgroundCubeMaterial",uniforms:Ss(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=f,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(v.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(gf),l.material.toneMapped=se.getTransfer(f.colorSpace)!==ce,(u!==f||h!==f.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=f,h=f.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):f&&f.isTexture&&(c===void 0&&(c=new jt(new fo(2,2),new he({name:"BackgroundMaterial",uniforms:Ss(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=f,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=se.getTransfer(f.colorSpace)!==ce,f.matrixAutoUpdate===!0&&f.updateMatrix(),c.material.uniforms.uvTransform.value.copy(f.matrix),(u!==f||h!==f.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=f,h=f.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function T(y,v){y.getRGB(Q0,$l(i)),e.buffers.color.setClear(Q0.r,Q0.g,Q0.b,v,r)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),a=v,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,T(o,a)},render:x,addToRenderList:S,dispose:w}}function Pg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(D,U,I,B,k){let $=!1,z=h(D,B,I,U);r!==z&&(r=z,l(r.object)),$=m(D,B,I,k),$&&p(D,B,I,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,w(D,U,I,B),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function h(D,U,I,B){let k=B.wireframe===!0,$=n[U.id];$===void 0&&($={},n[U.id]=$);let z=D.isInstancedMesh===!0?D.id:0,K=$[z];K===void 0&&(K={},$[z]=K);let X=K[I.id];X===void 0&&(X={},K[I.id]=X);let W=X[k];return W===void 0&&(W=d(c()),X[k]=W),W}function d(D){let U=[],I=[],B=[];for(let k=0;k<e;k++)U[k]=0,I[k]=0,B[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:B,object:D,attributes:{},index:null}}function m(D,U,I,B){let k=r.attributes,$=U.attributes,z=0,K=I.getAttributes();for(let X in K)if(K[X].location>=0){let J=k[X],Q=$[X];if(Q===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor)),J===void 0||J.attribute!==Q||Q&&J.data!==Q.data)return!0;z++}return r.attributesNum!==z||r.index!==B}function p(D,U,I,B){let k={},$=U.attributes,z=0,K=I.getAttributes();for(let X in K)if(K[X].location>=0){let J=$[X];J===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(J=D.instanceColor));let Q={};Q.attribute=J,J&&J.data&&(Q.data=J.data),k[X]=Q,z++}r.attributes=k,r.attributesNum=z,r.index=B}function _(){let D=r.newAttributes;for(let U=0,I=D.length;U<I;U++)D[U]=0}function g(D){x(D,0)}function x(D,U){let I=r.newAttributes,B=r.enabledAttributes,k=r.attributeDivisors;I[D]=1,B[D]===0&&(i.enableVertexAttribArray(D),B[D]=1),k[D]!==U&&(i.vertexAttribDivisor(D,U),k[D]=U)}function S(){let D=r.newAttributes,U=r.enabledAttributes;for(let I=0,B=U.length;I<B;I++)U[I]!==D[I]&&(i.disableVertexAttribArray(I),U[I]=0)}function T(D,U,I,B,k,$,z){z===!0?i.vertexAttribIPointer(D,U,I,k,$):i.vertexAttribPointer(D,U,I,B,k,$)}function w(D,U,I,B){_();let k=B.attributes,$=I.getAttributes(),z=U.defaultAttributeValues;for(let K in $){let X=$[K];if(X.location>=0){let W=k[K];if(W===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(W=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(W=D.instanceColor)),W!==void 0){let J=W.normalized,Q=W.itemSize,Et=t.get(W);if(Et===void 0)continue;let Y=Et.buffer,it=Et.type,at=Et.bytesPerElement,ct=it===i.INT||it===i.UNSIGNED_INT||W.gpuType===f0;if(W.isInterleavedBufferAttribute){let V=W.data,N=V.isInterleavedBuffer===!0?V.stride:V.itemSize,pt=W.offset;if(V.isInstancedInterleavedBuffer||V.isInstancedBufferAttribute){for(let dt=0;dt<X.locationSize;dt++)x(X.location+dt,V.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let dt=0;dt<X.locationSize;dt++)g(X.location+dt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let dt=0;dt<X.locationSize;dt++)T(X.location+dt,Q/X.locationSize,it,J,N*at,(pt+Q/X.locationSize*dt)*at,ct)}else{if(W.isInstancedBufferAttribute){for(let V=0;V<X.locationSize;V++)x(X.location+V,W.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let V=0;V<X.locationSize;V++)g(X.location+V);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let V=0;V<X.locationSize;V++)T(X.location+V,Q/X.locationSize,it,J,Q*at,Q/X.locationSize*V*at,ct)}}else if(z!==void 0){let J=z[K];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(X.location,J);break;case 3:i.vertexAttrib3fv(X.location,J);break;case 4:i.vertexAttrib4fv(X.location,J);break;default:i.vertexAttrib1fv(X.location,J)}}}}S()}function y(){C();for(let D in n){let U=n[D];for(let I in U){let B=U[I];for(let k in B){let $=B[k];for(let z in $)u($[z].object),delete $[z];delete B[k]}}delete n[D]}}function v(D){if(n[D.id]===void 0)return;let U=n[D.id];for(let I in U){let B=U[I];for(let k in B){let $=B[k];for(let z in $)u($[z].object),delete $[z];delete B[k]}}delete n[D.id]}function f(D){for(let U in n){let I=n[U];for(let B in I){let k=I[B];if(k[D.id]===void 0)continue;let $=k[D.id];for(let z in $)u($[z].object),delete $[z];delete k[D.id]}}}function M(D){for(let U in n){let I=n[U],B=D.isInstancedMesh===!0?D.id:0,k=I[B];if(k!==void 0){for(let $ in k){let z=k[$];for(let K in z)u(z[K].object),delete z[K];delete k[$]}delete I[B],Object.keys(I).length===0&&delete n[U]}}}function C(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:E,dispose:y,releaseStatesOfGeometry:v,releaseStatesOfObject:M,releaseStatesOfProgram:f,initAttributes:_,enableAttribute:g,disableUnusedAttributes:S}}function Ig(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),e.update(l,n,u))}function a(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let d=0;for(let m=0;m<u;m++)d+=l[m];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Lg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(f){return!(f!==sn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(f){let M=f===Ke&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==mn&&f!==gn&&!M&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(zt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:w,maxSamples:y,samples:v}}function Dg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Bn,a=new Nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let m=h.length!==0||d||n!==0||s;return s=d,n=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,m){let p=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,x=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):l();else{let S=r?0:n,T=S*4,w=x.clippingState||null;c.value=w,w=u(p,d,T,m);for(let y=0;y!==T;++y)w[y]=e[y];x.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,m,p){let _=h!==null?h.length:0,g=null;if(_!==0){if(g=c.value,p!==!0||g===null){let x=m+_*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<x)&&(g=new Float32Array(x));for(let T=0,w=m;T!==_;++T,w+=4)o.copy(h[T]).applyMatrix4(S,a),o.normal.toArray(g,w),g[w+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Zd=256,Ng=3,Ug=20,xf=256,_f=16,Fg=3,Og=new P,Bg=new ne,nc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Og}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,d=c.autoClearColor,m=c.autoClearDepth,p=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(Bg));let g=new fr(n,s,u);return g.position.copy(a),g.update(c,t),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=m,c.autoClearStencil=p,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Zd,Z0(t))}_fromTexture(t,e){t.mapping===yi||t.mapping===Wi?this._setSize(t.image.length===0?Zd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ec(t,!1,!1),n=Math.log2(t)-Ng;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ec(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=zg(),this._integrationMaterial=kg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/_f);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Fg)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(xf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Vg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function zg(){return _r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function kg(){return _r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_f}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Vg(){return _r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ug}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Gg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?o(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===_o||m===vo)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Ro(p.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",l),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,p=m===_o||m===vo,_=m===yi||m===Wi;if(p||_){let g=e.get(d),x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new nc(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let S=d.image;return p&&S&&S.height>0||_&&S&&c(S)?(n===null&&(n=new nc(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function a(d,m){return m===_o?d.mapping=yi:m===vo&&(d.mapping=Wi),d}function c(d){let m=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&m++;return m===p}function l(d){let m=d.target;m.removeEventListener("dispose",l);let p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function u(d){let m=d.target;m.removeEventListener("dispose",u);let p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Hg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$n("WebGLRenderer: "+n+" extension not supported."),s}}}function Wg(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function u(p){let _=p.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function h(p){let _=p.index,g=p.attributes.position,x=0;if(g===void 0)return;let S=_!==null?_.count:g.count-1,T=g.count>=65535?eo:to,w=new T(Math.ceil(S/3)*6,1),y=w.array;if(_!==null){let f=_.array;x=_.version;for(let M=0,C=0;M<S;M+=3){let E=f[M+0],D=f[M+1],U=f[M+2];y[C++]=E,y[C++]=D,y[C++]=D,y[C++]=U,y[C++]=U,y[C++]=E}}else{x=g.version;for(let f=0,M=0;f<S;f+=3){let C=f+0,E=f+1,D=f+2;y[M++]=C,y[M++]=E,y[M++]=E,y[M++]=D,y[M++]=D,y[M++]=C}}w.version=x;let v=r.get(p);v&&t.remove(v),r.set(p,w)}function d(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&h(p)}else h(p);return r.get(p)}function m(){for(let p in s){let _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:u,getWireframeAttribute:d,dispose:m}}function Xg(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*o),e.update(d,n,1)}function l(h,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,h*o,m),e.update(d,n,m))}function u(h,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,m);let _=0;for(let g=0;g<m;g++)_+=d[g];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function qg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ft("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Yg(i,t,e){let n=new WeakMap,s=new le;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let C=function(){f.dispose(),n.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],T=0;m===!0&&(T=1),p===!0&&(T=2),_===!0&&(T=3);let w=a.attributes.position.count*T,y=1;w>t.maxTextureSize&&(y=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let v=new Float32Array(w*y*4*h),f=new Qr(v,w,y,h);f.type=gn,f.needsUpdate=!0;let M=T*4;for(let E=0;E<h;E++){let D=g[E],U=x[E],I=S[E],B=w*y*4*E;for(let k=0;k<D.count;k++){let $=k*M;m===!0&&(s.fromBufferAttribute(D,k),v[B+$+0]=s.x,v[B+$+1]=s.y,v[B+$+2]=s.z,v[B+$+3]=0),p===!0&&(s.fromBufferAttribute(U,k),v[B+$+4]=s.x,v[B+$+5]=s.y,v[B+$+6]=s.z,v[B+$+7]=0),_===!0&&(s.fromBufferAttribute(I,k),v[B+$+8]=s.x,v[B+$+9]=s.y,v[B+$+10]=s.z,v[B+$+11]=I.itemSize===4?s.w:1)}}d={count:h,texture:f,size:new wt(w,y)},n.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let _=0;_<l.length;_++)m+=l[_];let p=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function $g(i,t,e,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,h=l.geometry,d=t.get(l,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return d}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var Jg={[El]:"LINEAR_TONE_MAPPING",[Rl]:"REINHARD_TONE_MAPPING",[Cl]:"CINEON_TONE_MAPPING",[Pl]:"ACES_FILMIC_TONE_MAPPING",[Ll]:"AGX_TONE_MAPPING",[Dl]:"NEUTRAL_TONE_MAPPING",[Il]:"CUSTOM_TONE_MAPPING"};function Zg(i,t,e,n,s,r){let o=new De(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new ue;u.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let h=new Ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new jt(u,h),m=new Qn(-1,1,1,-1,0,1),p=null,_=null,g=!1,x,S=null,T=[],w=!1,y=performance.now();this.setSize=function(v,f){o.setSize(v,f),a!==null&&a.setSize(v,f),c!==null&&c.setSize(v,f);for(let M=0;M<T.length;M++){let C=T[M];C.setSize&&C.setSize(v,f)}},this.setEffects=function(v){T=v,w=T.length>0&&T[0].isRenderPass===!0;let f=o.width,M=o.height;T.length>0&&a===null&&(a=new De(f,M,{type:Ke,depthBuffer:!1,stencilBuffer:!1}),c=new De(f,M,{type:Ke,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&T.some(E=>E.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&l===null&&(l=new Mi(f,M),r===!0&&(l.format=ei,l.type=Ms)),o.dispose(),o.depthTexture=C?l:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let E=0;E<T.length;E++){let D=T[E];D.setSize&&D.setSize(f,M),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(v,f){if(g||v.toneMapping===ti&&T.length===0)return!1;if(S=f,f!==null){let M=f.width,C=f.height;(o.width!==M||o.height!==C)&&this.setSize(M,C)}return w===!1&&v.setRenderTarget(o),x=v.toneMapping,v.toneMapping=ti,!0},this.hasRenderPass=function(){return w},this.end=function(v){v.toneMapping=x,g=!0;let f=performance.now(),M=(f-y)/1e3;y=f;let C=o,E=a;for(let D=0;D<T.length;D++){let U=T[D];U.enabled!==!1&&(U.render(v,E,C,M),U.needsSwap!==!1&&(C=E,E=E===a?c:a))}if(p!==v.outputColorSpace||_!==v.toneMapping){p=v.outputColorSpace,_=v.toneMapping,h.defines={},se.getTransfer(p)===ce&&(h.defines.SRGB_TRANSFER="");let D=Jg[_];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=C.texture,v.setRenderTarget(S),v.render(d,m),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var vf=new nn,Mf=new Mi(1,1),yf=new ao(1),Sf=new Qr,bf=new Ba,wf=new oo,Kd=[],Qd=[],jd=new Float32Array(16),tf=new Float32Array(9),ef=new Float32Array(4);function vr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Kd[s];if(r===void 0&&(r=new Float32Array(s),Kd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function sc(i,t){let e=Qd[t];e===void 0&&(e=new Int32Array(t),Qd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Kg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function t3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function e3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;ef.set(n),i.uniformMatrix2fv(this.addr,!1,ef),Be(e,n)}}function n3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;tf.set(n),i.uniformMatrix3fv(this.addr,!1,tf),Be(e,n)}}function i3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;jd.set(n),i.uniformMatrix4fv(this.addr,!1,jd),Be(e,n)}}function s3(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function r3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function o3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function a3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function c3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function l3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function u3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function h3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function rc(i){return i.version===0&&(i.compareFunction=Xl,i.needsUpdate=!0),i}function d3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=rc(Mf):r=vf,e.setTexture2D(t||r,s)}function f3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bf,s)}function p3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=rc(yf):r=wf,e.setTextureCube(t||r,s)}function m3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Sf,s)}function g3(i){switch(i){case 5126:return Kg;case 35664:return Qg;case 35665:return jg;case 35666:return t3;case 35674:return e3;case 35675:return n3;case 35676:return i3;case 5124:case 35670:return s3;case 35667:case 35671:return r3;case 35668:case 35672:return o3;case 35669:case 35673:return a3;case 5125:return c3;case 36294:return l3;case 36295:return u3;case 36296:return h3;case 35678:case 36198:case 36298:case 36306:case 35682:return d3;case 35679:case 36299:case 36307:return f3;case 35680:case 36300:case 36308:case 36293:return p3;case 36289:case 36303:case 36311:case 36292:return m3}}function x3(i,t){i.uniform1fv(this.addr,t)}function _3(i,t){let e=vr(t,this.size,2);i.uniform2fv(this.addr,e)}function v3(i,t){let e=vr(t,this.size,3);i.uniform3fv(this.addr,e)}function M3(i,t){let e=vr(t,this.size,4);i.uniform4fv(this.addr,e)}function y3(i,t){let e=vr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function S3(i,t){let e=vr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function b3(i,t){let e=vr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function w3(i,t){i.uniform1iv(this.addr,t)}function A3(i,t){i.uniform2iv(this.addr,t)}function T3(i,t){i.uniform3iv(this.addr,t)}function E3(i,t){i.uniform4iv(this.addr,t)}function R3(i,t){i.uniform1uiv(this.addr,t)}function C3(i,t){i.uniform2uiv(this.addr,t)}function P3(i,t){i.uniform3uiv(this.addr,t)}function I3(i,t){i.uniform4uiv(this.addr,t)}function L3(i,t,e){let n=this.cache,s=t.length,r=sc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=rc(Mf):o=vf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function D3(i,t,e){let n=this.cache,s=t.length,r=sc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||bf,r[o])}function N3(i,t,e){let n=this.cache,s=t.length,r=sc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=rc(yf):o=wf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function U3(i,t,e){let n=this.cache,s=t.length,r=sc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Sf,r[o])}function F3(i){switch(i){case 5126:return x3;case 35664:return _3;case 35665:return v3;case 35666:return M3;case 35674:return y3;case 35675:return S3;case 35676:return b3;case 5124:case 35670:return w3;case 35667:case 35671:return A3;case 35668:case 35672:return T3;case 35669:case 35673:return E3;case 5125:return R3;case 36294:return C3;case 36295:return P3;case 36296:return I3;case 35678:case 36198:case 36298:case 36306:case 35682:return L3;case 35679:case 36299:case 36307:return D3;case 35680:case 36300:case 36308:case 36293:return N3;case 36289:case 36303:case 36311:case 36292:return U3}}var ou=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=g3(e.type)}},au=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=F3(e.type)}},cu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},iu=/(\w+)(\])?(\[|\.)?/g;function nf(i,t){i.seq.push(t),i.map[t.id]=t}function O3(i,t,e){let n=i.name,s=n.length;for(iu.lastIndex=0;;){let r=iu.exec(n),o=iu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){nf(e,l===void 0?new ou(a,i,t):new au(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new cu(a),nf(e,h)),e=h}}}var xr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);O3(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function sf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var B3=37297,z3=0;function k3(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var rf=new Nt;function V3(i){se._getMatrix(rf,se.workingColorSpace,i);let t=`mat3( ${rf.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case Jr:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function of(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+k3(i.getShaderSource(t),a)}else return r}function G3(i,t){let e=V3(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var H3={[El]:"Linear",[Rl]:"Reinhard",[Cl]:"Cineon",[Pl]:"ACESFilmic",[Ll]:"AgX",[Dl]:"Neutral",[Il]:"Custom"};function W3(i,t){let e=H3[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var j0=new P;function X3(){se.getLuminanceCoefficients(j0);let i=j0.x.toFixed(4),t=j0.y.toFixed(4),e=j0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eo).join(`
`)}function Y3(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $3(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Eo(i){return i!==""}function af(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var J3=/^[ \t]*#include +<([\w\d./]+)>/gm;function lu(i){return i.replace(J3,Z3)}function Z3(i,t){let e=$t[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return lu(e)}var K3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lf(i){return i.replace(K3,Q3)}function Q3(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var j3={[xo]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};function tx(i){return j3[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ex={[Wi]:"ENVMAP_MODE_REFRACTION"};function nx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ex[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ix={[Tl]:"ENVMAP_BLENDING_MULTIPLY",[Ad]:"ENVMAP_BLENDING_MIX",[Td]:"ENVMAP_BLENDING_ADD"};function sx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ix[i.combine]||"ENVMAP_BLENDING_NONE"}function rx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=tx(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=nx(e),h=sx(e),d=q3(e),m=Y3(r),p=s.createProgram(),_,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Eo).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Eo).join(`
`),g.length>0&&(g+=`
`)):(_=[uf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eo).join(`
`),g=[uf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?$t.tonemapping_pars_fragment:"",e.toneMapping!==ti?W3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,G3("linearToOutputTexel",e.outputColorSpace),X3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Eo).join(`
`)),o=lu(o),o=af(o,e),o=cf(o,e),a=lu(a),a=af(a,e),a=cf(a,e),o=lf(o),a=lf(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===Ce?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ce?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=x+_+o,T=x+g+a,w=sf(s,s.VERTEX_SHADER,S),y=sf(s,s.FRAGMENT_SHADER,T);s.attachShader(p,w),s.attachShader(p,y),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function v(E){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(w)||"",I=s.getShaderInfoLog(y)||"",B=D.trim(),k=U.trim(),$=I.trim(),z=!0,K=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,w,y);else{let X=of(s,w,"vertex"),W=of(s,y,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+B+`
`+X+`
`+W)}else B!==""?zt("WebGLProgram: Program Info Log:",B):(k===""||$==="")&&(K=!1);K&&(E.diagnostics={runnable:z,programLog:B,vertexShader:{log:k,prefix:_},fragmentShader:{log:$,prefix:g}})}s.deleteShader(w),s.deleteShader(y),f=new xr(s,p),M=$3(s,p)}let f;this.getUniforms=function(){return f===void 0&&v(this),f};let M;this.getAttributes=function(){return M===void 0&&v(this),M};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,B3)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=z3++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=y,this}var ox=0,uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new hu(t),e.set(t,n)),n}},hu=class{constructor(t){this.id=ox++,this.code=t,this.usedTimes=0}};function ax(i){return i===Xi||i===wo||i===Ao}function cx(i,t,e,n,s,r){let o=new jr,a=new uu,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(f){return c.add(f),f===0?"uv":`uv${f}`}function p(f,M,C,E,D,U){let I=E.fog,B=D.geometry,k=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?E.environment:null,$=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,z=t.get(f.envMap||k,$),K=d[f.type],X=n.precision;f.precision!==null&&(X=n.getMaxPrecision(f.precision),X!==f.precision&&zt("WebGLProgram.getParameters:",f.precision,"not supported, using",X,"instead."));let W=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,J=W!==void 0?W.length:0,Q=0;B.morphAttributes.position!==void 0&&(Q=1),B.morphAttributes.normal!==void 0&&(Q=2),B.morphAttributes.color!==void 0&&(Q=3);let Et,Y,it,at;if(K){let yt=ii[K];Et=yt.vertexShader,Y=yt.fragmentShader}else{Et=f.vertexShader,Y=f.fragmentShader;let yt=a.getVertexShaderStage(f),Yt=a.getFragmentShaderStage(f);a.update(f,yt,Yt),it=yt.id,at=Yt.id}let ct=i.getRenderTarget(),V=i.state.buffers.depth.getReversed(),N=D.isInstancedMesh===!0,pt=D.isBatchedMesh===!0,dt=!!f.map,lt=!!f.matcap,Ct=!!z,Tt=Ct&&z.isPMREMTexture===!0,Wt=!!f.aoMap,Vt=!!f.lightMap,de=!!f.bumpMap&&f.wireframe===!1,ee=!!f.normalMap,Re=!!f.displacementMap,me=!!f.emissiveMap,un=!!f.metalnessMap,yn=!!f.roughnessMap,Sn=f.anisotropy>0,O=f.clearcoat>0,bn=f.diffuseRoughness>0,Me=f.dispersion>0,ye=f.retroreflectivity>0,mt=f.iridescence>0,Ne=f.sheen>0,Ot=f.transmission>0,Gt=Sn&&!!f.anisotropyMap,R=O&&!!f.clearcoatMap,b=O&&!!f.clearcoatNormalMap,G=O&&!!f.clearcoatRoughnessMap,st=bn&&!!f.diffuseRoughnessMap,nt=mt&&!!f.iridescenceMap,ht=mt&&!!f.iridescenceThicknessMap,gt=Ne&&!!f.sheenColorMap,tt=Ne&&!!f.sheenRoughnessMap,et=!!f.specularMap,ft=!!f.specularColorMap,Rt=!!f.specularIntensityMap,L=Ot&&!!f.transmissionMap,j=Ot&&!!f.thicknessMap,rt=!!f.gradientMap,ut=!!f.alphaMap,vt=f.alphaTest>0,Mt=!!f.alphaHash,Bt=!!f.extensions,ot=ti;f.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(ot=i.toneMapping);let qt=Tt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Dt={shaderID:K,shaderType:f.type,shaderName:f.name,vertexShader:Et,fragmentShader:Y,defines:f.defines,customVertexShaderID:it,customFragmentShaderID:at,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:X,batching:pt,batchingColor:pt&&D._colorsTexture!==null,instancing:N,instancingColor:N&&D.instanceColor!==null,instancingMorph:N&&D.morphTexture!==null,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:dt,matcap:lt,envMap:Ct,envMapMode:Ct&&z.mapping,envMapPMREM:Tt,envMapMaxLod:Tt?qt.length-1:null,envMapSize:Tt?qt[0].width:null,aoMap:Wt,lightMap:Vt,bumpMap:de,normalMap:ee,displacementMap:Re,emissiveMap:me,normalMapObjectSpace:ee&&f.normalMapType===Cd,normalMapTangentSpace:ee&&f.normalMapType===Gl,packedNormalMap:ee&&f.normalMapType===Gl&&ax(f.normalMap.format),metalnessMap:un,roughnessMap:yn,anisotropy:Sn,anisotropyMap:Gt,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:G,diffuseRoughness:bn,diffuseRoughnessMap:st,dispersion:Me,retroreflection:ye,iridescence:mt,iridescenceMap:nt,iridescenceThicknessMap:ht,sheen:Ne,sheenColorMap:gt,sheenRoughnessMap:tt,specularMap:et,specularColorMap:ft,specularIntensityMap:Rt,transmission:Ot,transmissionMap:L,thicknessMap:j,gradientMap:rt,opaque:f.transparent===!1&&f.blending===mr&&f.alphaToCoverage===!1,alphaMap:ut,alphaTest:vt,alphaHash:Mt,combine:f.combine,mapUv:dt&&m(f.map.channel),aoMapUv:Wt&&m(f.aoMap.channel),lightMapUv:Vt&&m(f.lightMap.channel),bumpMapUv:de&&m(f.bumpMap.channel),normalMapUv:ee&&m(f.normalMap.channel),displacementMapUv:Re&&m(f.displacementMap.channel),emissiveMapUv:me&&m(f.emissiveMap.channel),metalnessMapUv:un&&m(f.metalnessMap.channel),roughnessMapUv:yn&&m(f.roughnessMap.channel),anisotropyMapUv:Gt&&m(f.anisotropyMap.channel),clearcoatMapUv:R&&m(f.clearcoatMap.channel),clearcoatNormalMapUv:b&&m(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&m(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&m(f.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&m(f.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&m(f.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&m(f.sheenColorMap.channel),sheenRoughnessMapUv:tt&&m(f.sheenRoughnessMap.channel),specularMapUv:et&&m(f.specularMap.channel),specularColorMapUv:ft&&m(f.specularColorMap.channel),specularIntensityMapUv:Rt&&m(f.specularIntensityMap.channel),transmissionMapUv:L&&m(f.transmissionMap.channel),thicknessMapUv:j&&m(f.thicknessMap.channel),alphaMapUv:ut&&m(f.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ee||Sn),vertexNormals:!!B.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(dt||ut),fog:!!I,useFog:f.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||B.attributes.normal===void 0&&ee===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:V,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:Q,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:dt&&f.map.isVideoTexture===!0&&se.getTransfer(f.map.colorSpace)===ce,decodeVideoTextureEmissive:me&&f.emissiveMap.isVideoTexture===!0&&se.getTransfer(f.emissiveMap.colorSpace)===ce,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Xe,flipSided:f.side===We,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Bt&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&f.extensions.multiDraw===!0||pt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Dt.vertexUv1s=c.has(1),Dt.vertexUv2s=c.has(2),Dt.vertexUv3s=c.has(3),c.clear(),Dt}function _(f){let M=[];if(f.shaderID?M.push(f.shaderID):(M.push(f.customVertexShaderID),M.push(f.customFragmentShaderID)),f.defines!==void 0)for(let C in f.defines)M.push(C),M.push(f.defines[C]);return f.isRawShaderMaterial===!1&&(g(M,f),x(M,f)),M.push(f.customProgramCacheKey),M.join()}function g(f,M){f.push(M.precision),f.push(M.outputColorSpace),f.push(M.envMapMode),f.push(M.envMapPMREM),f.push(M.envMapMaxLod),f.push(M.envMapSize),f.push(M.mapUv),f.push(M.alphaMapUv),f.push(M.lightMapUv),f.push(M.aoMapUv),f.push(M.bumpMapUv),f.push(M.normalMapUv),f.push(M.displacementMapUv),f.push(M.emissiveMapUv),f.push(M.metalnessMapUv),f.push(M.roughnessMapUv),f.push(M.anisotropyMapUv),f.push(M.clearcoatMapUv),f.push(M.clearcoatNormalMapUv),f.push(M.clearcoatRoughnessMapUv),f.push(M.diffuseRoughnessMapUv),f.push(M.iridescenceMapUv),f.push(M.iridescenceThicknessMapUv),f.push(M.sheenColorMapUv),f.push(M.sheenRoughnessMapUv),f.push(M.specularMapUv),f.push(M.specularColorMapUv),f.push(M.specularIntensityMapUv),f.push(M.transmissionMapUv),f.push(M.thicknessMapUv),f.push(M.combine),f.push(M.fogExp2),f.push(M.sizeAttenuation),f.push(M.morphTargetsCount),f.push(M.numSunLights),f.push(M.numDirLights),f.push(M.numPointLights),f.push(M.numSpotLights),f.push(M.numSpotLightMaps),f.push(M.numHemiLights),f.push(M.numRectAreaLights),f.push(M.numSunLightShadows),f.push(M.numDirLightShadows),f.push(M.numPointLightShadows),f.push(M.numSpotLightShadows),f.push(M.numSpotLightShadowsWithMaps),f.push(M.numLightProbeGrids),f.push(M.shadowMapType),f.push(M.toneMapping),f.push(M.numClippingPlanes),f.push(M.numClipIntersection),f.push(M.depthPacking)}function x(f,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),f.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),f.push(o.mask)}function S(f){let M=d[f.type],C;if(M){let E=ii[M];C=Wd.clone(E.uniforms)}else C=f.uniforms;return C}function T(f,M){let C=u.get(M);return C!==void 0?++C.usedTimes:(C=new rx(i,M,f,s),l.push(C),u.set(M,C)),C}function w(f){if(--f.usedTimes===0){let M=l.indexOf(f);l[M]=l[l.length-1],l.pop(),u.delete(f.cacheKey),f.destroy()}}function y(f){a.remove(f)}function v(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:S,acquireProgram:T,releaseProgram:w,releaseShaderCache:y,programs:l,dispose:v}}function lx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ux(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function hf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function df(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function a(d,m,p,_,g,x){let S=i[t];return S===void 0?(S={id:d.id,object:d,geometry:m,material:p,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:x},i[t]=S):(S.id=d.id,S.object=d,S.geometry=m,S.material=p,S.materialVariant=o(d),S.groupOrder=_,S.renderOrder=d.renderOrder,S.z=g,S.group=x),t++,S}function c(d,m,p,_,g,x,S){S.reversedDepth===!0&&(g=-g);let T=a(d,m,p,_,g,x);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):e.push(T)}function l(d,m,p,_,g,x){let S=a(d,m,p,_,g,x);p.transmission>0?n.unshift(S):p.transparent===!0?s.unshift(S):e.unshift(S)}function u(d,m){e.length>1&&e.sort(d||ux),n.length>1&&n.sort(m||hf),s.length>1&&s.sort(m||hf)}function h(){for(let d=t,m=i.length;d<m;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function hx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new df,i.set(n,[o])):s>=r.length?(o=new df,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function dx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new ne};break;case"SpotLight":e={position:new P,direction:new P,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function fx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var px=0;function mx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function gx(i){let t=new dx,e=fx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new Jt,o=new Jt;function a(l){let u=0,h=0,d=0,m=0,p=0,_=0,g=0,x=0,S=0,T=0,w=0,y=0,v=0,f=0,M=0,C=0;l.sort(mx);for(let D=0,U=l.length;D<U;D++){let I=l[D],B=I.color,k=I.intensity,$=I.distance,z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Xi?z=I.shadow.map.texture:z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=B.r*k,h+=B.g*k,d+=B.b*k;else if(I.isSunLight){let K=t.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,W=e.get(I);W.shadowIntensity=X.intensity,W.shadowBias=X.bias,W.shadowNormalBias=X.normalBias,W.shadowRadius=X.radius,W.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=W,n.sunShadowMap[p]=z;let J=X.getViewportCount();for(let Q=0;Q<J;Q++)n.sunShadowMatrix[_+Q]=X.getMatrix(Q),n.sunShadowCascade[_+Q]=X._cascadeData[Q];_+=J,p++}n.sun[m]=K,m++}else if(I.isDirectionalLight){let K=t.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,W=e.get(I);W.shadowIntensity=X.intensity,W.shadowBias=X.bias,W.shadowNormalBias=X.normalBias,W.shadowRadius=X.radius,W.shadowMapSize=X.mapSize,n.directionalShadow[g]=W,n.directionalShadowMap[g]=z,n.directionalShadowMatrix[g]=I.shadow.matrix,y++}n.directional[g]=K,g++}else if(I.isSpotLight){let K=t.get(I);K.position.setFromMatrixPosition(I.matrixWorld),K.color.copy(B).multiplyScalar(k),K.distance=$,K.coneCos=Math.cos(I.angle),K.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),K.decay=I.decay,n.spot[S]=K;let X=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,X.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[S]=X.matrix,I.castShadow){let W=e.get(I);W.shadowIntensity=X.intensity,W.shadowBias=X.bias,W.shadowNormalBias=X.normalBias,W.shadowRadius=X.radius,W.shadowMapSize=X.mapSize,n.spotShadow[S]=W,n.spotShadowMap[S]=z,f++}S++}else if(I.isRectAreaLight){let K=t.get(I);K.color.copy(B).multiplyScalar(k),K.halfWidth.set(I.width*.5,0,0),K.halfHeight.set(0,I.height*.5,0),n.rectArea[T]=K,T++}else if(I.isPointLight){let K=t.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),K.distance=I.distance,K.decay=I.decay,I.castShadow){let X=I.shadow,W=e.get(I);W.shadowIntensity=X.intensity,W.shadowBias=X.bias,W.shadowNormalBias=X.normalBias,W.shadowRadius=X.radius,W.shadowMapSize=X.mapSize,W.shadowCameraNear=X.camera.near,W.shadowCameraFar=X.camera.far,n.pointShadow[x]=W,n.pointShadowMap[x]=z,n.pointShadowMatrix[x]=I.shadow.matrix,v++}n.point[x]=K,x++}else if(I.isHemisphereLight){let K=t.get(I);K.skyColor.copy(I.color).multiplyScalar(k),K.groundColor.copy(I.groundColor).multiplyScalar(k),n.hemi[w]=K,w++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let E=n.hash;(E.sunLength!==m||E.directionalLength!==g||E.pointLength!==x||E.spotLength!==S||E.rectAreaLength!==T||E.hemiLength!==w||E.numSunShadows!==p||E.numDirectionalShadows!==y||E.numPointShadows!==v||E.numSpotShadows!==f||E.numSpotMaps!==M)&&(n.sun.length=m,n.directional.length=g,n.spot.length=S,n.rectArea.length=T,n.point.length=x,n.hemi.length=w,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+M-C,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=C,E.sunLength=m,E.directionalLength=g,E.pointLength=x,E.spotLength=S,E.rectAreaLength=T,E.hemiLength=w,E.numSunShadows=p,E.numDirectionalShadows=y,E.numPointShadows=v,E.numSpotShadows=f,E.numSpotMaps=M,n.version=px++)}function c(l,u){let h=0,d=0,m=0,p=0,_=0,g=0,x=u.matrixWorldInverse;for(let S=0,T=l.length;S<T;S++){let w=l[S];if(w.isSunLight){let y=n.sun[h];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(x),h++}else if(w.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),d++}else if(w.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),p++}else if(w.isRectAreaLight){let y=n.rectArea[_];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(x),o.identity(),r.copy(w.matrixWorld),r.premultiply(x),o.extractRotation(r),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),_++}else if(w.isPointLight){let y=n.point[m];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(x),m++}else if(w.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(x),g++}}}return{setup:a,setupView:c,state:n}}function ff(i){let t=new gx(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){n.push(h)}function c(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function xx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ff(i),t.set(s,[a])):r>=o.length?(a=new ff(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var _x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Mx=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],yx=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],pf=new Jt,To=new P,su=new P;function Sx(i,t,e){let n=new fs,s=new wt,r=new wt,o=new le,a=new Qa,c=new ja,l={},u=e.maxTextureSize,h={[jn]:We,[We]:jn,[Xe]:Xe},d=new he({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:_x,fragmentShader:vx}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let p=new ue;p.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new jt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xo;let x=this.type;this.render=function(v,f,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;this.type===od&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xo);let C=i.getRenderTarget(),E=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),U=i.state;U.setBlending(xs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let I=x!==this.type;I&&f.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(k=>k.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,k=v.length;B<k;B++){let $=v[B],z=$.shadow;if(z===void 0){zt("WebGLShadowMap:",$,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let K=z.getFrameExtents();s.multiply(K),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/K.x),s.x=r.x*K.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/K.y),s.y=r.y*K.y,z.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||I===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===pr){if($.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new De(s.x,s.y,{format:Xi,type:Ke,minFilter:Te,magFilter:Te,generateMipmaps:!1}),z.map.texture.name=$.name+".shadowMap",z.map.depthTexture=new Mi(s.x,s.y,gn),z.map.depthTexture.name=$.name+".shadowMapDepth",z.map.depthTexture.format=Jn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Se,z.map.depthTexture.magFilter=Se}else $.isPointLight?(z.map=new Ro(s.x),z.map.depthTexture=new ao(s.x,Gn)):(z.map=new De(s.x,s.y),z.map.depthTexture=new Mi(s.x,s.y,Gn)),z.map.depthTexture.name=$.name+".shadowMap",z.map.depthTexture.format=Jn,this.type===xo?(z.map.depthTexture.compareFunction=X?Wl:Hl,z.map.depthTexture.minFilter=Te,z.map.depthTexture.magFilter=Te):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Se,z.map.depthTexture.magFilter=Se);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let W=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();$.isPointLight!==!0&&z.updateMatrices($,M);let J=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let Q=0;Q<W;Q++){let Et=z.getCamera(Q);if($.isPointLight){let Y=z.camera,it=z.matrix,at=$.distance||Y.far;at!==Y.far&&(Y.far=at,Y.updateProjectionMatrix()),To.setFromMatrixPosition($.matrixWorld),Y.position.copy(To),su.copy(Y.position),su.add(Mx[Q]),Y.up.copy(yx[Q]),Y.lookAt(su),Y.updateMatrixWorld(),it.makeTranslation(-To.x,-To.y,-To.z),pf.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix(pf,Y.coordinateSystem,Y.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(z.map),i.clear());let Y=z.getViewport(Q);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),U.viewport(o)}n=z.getFrustum(Q),w(f,M,Et,$,J,this.type)}z.isPointLightShadow!==!0&&this.type===pr&&S(z,M),z.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(C,E,D)};function S(v,f){let M=t.update(_);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,m.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),v.mapPass===null?v.mapPass=new De(s.x,s.y,{format:Xi,type:Ke}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(f,null,M,d,_,null),m.uniforms.shadow_pass.value=v.mapPass.texture,m.uniforms.resolution.value.set(v.map.width,v.map.height),m.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(f,null,M,m,_,null)}function T(v,f,M,C){let E=null,D=M.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(D!==void 0)E=D;else if(E=M.isPointLight===!0?c:a,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let U=E.uuid,I=f.uuid,B=l[U];B===void 0&&(B={},l[U]=B);let k=B[I];k===void 0&&(k=E.clone(),B[I]=k,f.addEventListener("dispose",y)),E=k}if(E.visible=f.visible,E.wireframe=f.wireframe,C===pr?E.side=f.shadowSide!==null?f.shadowSide:f.side:E.side=f.shadowSide!==null?f.shadowSide:h[f.side],E.alphaMap=f.alphaMap,E.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,E.map=f.map,E.clipShadows=f.clipShadows,E.clippingPlanes=f.clippingPlanes,E.clipIntersection=f.clipIntersection,E.displacementMap=f.displacementMap,E.displacementScale=f.displacementScale,E.displacementBias=f.displacementBias,E.wireframeLinewidth=f.wireframeLinewidth,E.linewidth=f.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let U=i.properties.get(E);U.light=M}return E}function w(v,f,M,C,E,D){if(v.visible===!1)return;if(v.layers.test(E)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&D===pr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,v.matrixWorld);let B=t.update(v),k=v.material;if(Array.isArray(k)){let $=B.groups;for(let z=0,K=$.length;z<K;z++){let X=$[z],W=k[X.materialIndex];if(W&&W.visible){let J=T(v,W,C,D);v.onBeforeShadow(i,v,f,M,B,J,X),i.renderBufferDirect(M,null,B,J,v,X),v.onAfterShadow(i,v,f,M,B,J,X)}}}else if(k.visible){let $=T(v,k,C,D);v.onBeforeShadow(i,v,f,M,B,$,null),i.renderBufferDirect(M,null,B,$,v,null),v.onAfterShadow(i,v,f,M,B,$,null)}}let I=v.children;for(let B=0,k=I.length;B<k;B++)w(I[B],f,M,C,E,D)}function y(v){v.target.removeEventListener("dispose",y);for(let M in l){let C=l[M],E=v.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function bx(i,t){function e(){let L=!1,j=new le,rt=null,ut=new le(0,0,0,0);return{setMask:function(vt){rt!==vt&&!L&&(i.colorMask(vt,vt,vt,vt),rt=vt)},setLocked:function(vt){L=vt},setClear:function(vt,Mt,Bt,ot,qt){qt===!0&&(vt*=ot,Mt*=ot,Bt*=ot),j.set(vt,Mt,Bt,ot),ut.equals(j)===!1&&(i.clearColor(vt,Mt,Bt,ot),ut.copy(j))},reset:function(){L=!1,rt=null,ut.set(-1,0,0,0)}}}function n(){let L=!1,j=!1,rt=null,ut=null,vt=null;return{setReversed:function(Mt){if(j!==Mt){let Bt=t.get("EXT_clip_control");Mt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),j=Mt;let ot=vt;vt=null,this.setClear(ot)}},getReversed:function(){return j},setTest:function(Mt){Mt?V(i.DEPTH_TEST):N(i.DEPTH_TEST)},setMask:function(Mt){rt!==Mt&&!L&&(i.depthMask(Mt),rt=Mt)},setFunc:function(Mt){if(j&&(Mt=zd[Mt]),ut!==Mt){switch(Mt){case Ta:i.depthFunc(i.NEVER);break;case Ea:i.depthFunc(i.ALWAYS);break;case Ra:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case Ca:i.depthFunc(i.EQUAL);break;case Pa:i.depthFunc(i.GEQUAL);break;case Ia:i.depthFunc(i.GREATER);break;case La:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=Mt}},setLocked:function(Mt){L=Mt},setClear:function(Mt){vt!==Mt&&(vt=Mt,j&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){L=!1,rt=null,ut=null,vt=null,j=!1}}}function s(){let L=!1,j=null,rt=null,ut=null,vt=null,Mt=null,Bt=null,ot=null,qt=null;return{setTest:function(Dt){L||(Dt?V(i.STENCIL_TEST):N(i.STENCIL_TEST))},setMask:function(Dt){j!==Dt&&!L&&(i.stencilMask(Dt),j=Dt)},setFunc:function(Dt,yt,Yt){(rt!==Dt||ut!==yt||vt!==Yt)&&(i.stencilFunc(Dt,yt,Yt),rt=Dt,ut=yt,vt=Yt)},setOp:function(Dt,yt,Yt){(Mt!==Dt||Bt!==yt||ot!==Yt)&&(i.stencilOp(Dt,yt,Yt),Mt=Dt,Bt=yt,ot=Yt)},setLocked:function(Dt){L=Dt},setClear:function(Dt){qt!==Dt&&(i.clearStencil(Dt),qt=Dt)},reset:function(){L=!1,j=null,rt=null,ut=null,vt=null,Mt=null,Bt=null,ot=null,qt=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,u={},h={},d={},m=new WeakMap,p=[],_=null,g=!1,x=null,S=null,T=null,w=null,y=null,v=null,f=null,M=new ne(0,0,0),C=0,E=!1,D=null,U=null,I=null,B=null,k=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,K=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=K>=1):X.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=K>=2);let W=null,J={},Q=i.getParameter(i.SCISSOR_BOX),Et=i.getParameter(i.VIEWPORT),Y=new le().fromArray(Q),it=new le().fromArray(Et);function at(L,j,rt,ut){let vt=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(L,Mt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<rt;Bt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(j+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return Mt}let ct={};ct[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(i.DEPTH_TEST),o.setFunc(er),ee(!1),Re(yl),V(i.CULL_FACE),Vt(xs);function V(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function N(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function pt(L,j){return L===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===j&&d[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),d[i.DRAW_FRAMEBUFFER]=j,d[i.READ_FRAMEBUFFER]=j,!0):d[L]===j?!1:(i.bindFramebuffer(L,j),d[L]=j,!0)}function dt(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),d[L]||null}function lt(L,j){let rt=p,ut=!1;if(L){rt=m.get(j),rt===void 0&&(rt=[],m.set(j,rt));let vt=L.textures;if(rt.length!==vt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Bt=vt.length;Mt<Bt;Mt++)rt[Mt]=i.COLOR_ATTACHMENT0+Mt;rt.length=vt.length,ut=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,ut=!0);ut&&i.drawBuffers(rt)}function Ct(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let Tt={[vs]:i.FUNC_ADD,[cd]:i.FUNC_SUBTRACT,[ld]:i.FUNC_REVERSE_SUBTRACT};Tt[ud]=i.MIN,Tt[hd]=i.MAX;let Wt={[dd]:i.ZERO,[fd]:i.ONE,[pd]:i.SRC_COLOR,[wl]:i.SRC_ALPHA,[Md]:i.SRC_ALPHA_SATURATE,[_d]:i.DST_COLOR,[gd]:i.DST_ALPHA,[md]:i.ONE_MINUS_SRC_COLOR,[Al]:i.ONE_MINUS_SRC_ALPHA,[vd]:i.ONE_MINUS_DST_COLOR,[xd]:i.ONE_MINUS_DST_ALPHA,[yd]:i.CONSTANT_COLOR,[Sd]:i.ONE_MINUS_CONSTANT_COLOR,[bd]:i.CONSTANT_ALPHA,[wd]:i.ONE_MINUS_CONSTANT_ALPHA};function Vt(L,j,rt,ut,vt,Mt,Bt,ot,qt,Dt){if(L===xs){g===!0&&(N(i.BLEND),g=!1);return}if(g===!1&&(V(i.BLEND),g=!0),L!==ad){if(L!==x||Dt!==E){if((S!==vs||y!==vs)&&(i.blendEquation(i.FUNC_ADD),S=vs,y=vs),Dt)switch(L){case mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _s:i.blendFunc(i.ONE,i.ONE);break;case Sl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ft("WebGLState: Invalid blending: ",L);break}else switch(L){case mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sl:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bl:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",L);break}T=null,w=null,v=null,f=null,M.set(0,0,0),C=0,x=L,E=Dt}return}vt=vt||j,Mt=Mt||rt,Bt=Bt||ut,(j!==S||vt!==y)&&(i.blendEquationSeparate(Tt[j],Tt[vt]),S=j,y=vt),(rt!==T||ut!==w||Mt!==v||Bt!==f)&&(i.blendFuncSeparate(Wt[rt],Wt[ut],Wt[Mt],Wt[Bt]),T=rt,w=ut,v=Mt,f=Bt),(ot.equals(M)===!1||qt!==C)&&(i.blendColor(ot.r,ot.g,ot.b,qt),M.copy(ot),C=qt),x=L,E=!1}function de(L,j){L.side===Xe?N(i.CULL_FACE):V(i.CULL_FACE);let rt=L.side===We;j&&(rt=!rt),ee(rt),L.blending===mr&&L.transparent===!1?Vt(xs):Vt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ut=L.stencilWrite;a.setTest(ut),ut&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),un(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):N(i.SAMPLE_ALPHA_TO_COVERAGE)}function ee(L){D!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),D=L)}function Re(L){L!==sd?(V(i.CULL_FACE),L!==U&&(L===yl?i.cullFace(i.BACK):L===rd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):N(i.CULL_FACE),U=L}function me(L){L!==I&&(z&&i.lineWidth(L),I=L)}function un(L,j,rt){L?(V(i.POLYGON_OFFSET_FILL),(B!==j||k!==rt)&&(B=j,k=rt,o.getReversed()&&(j=-j,rt=-rt),i.polygonOffset(j,rt))):N(i.POLYGON_OFFSET_FILL)}function yn(L){L?V(i.SCISSOR_TEST):N(i.SCISSOR_TEST)}function Sn(L){L===void 0&&(L=i.TEXTURE0+$-1),W!==L&&(i.activeTexture(L),W=L)}function O(L,j,rt){rt===void 0&&(W===null?rt=i.TEXTURE0+$-1:rt=W);let ut=J[rt];ut===void 0&&(ut={type:void 0,texture:void 0},J[rt]=ut),(ut.type!==L||ut.texture!==j)&&(W!==rt&&(i.activeTexture(rt),W=rt),i.bindTexture(L,j||ct[L]),ut.type=L,ut.texture=j)}function bn(){let L=J[W];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Me(){try{i.compressedTexImage2D(...arguments)}catch(L){Ft("WebGLState:",L)}}function ye(){try{i.compressedTexImage3D(...arguments)}catch(L){Ft("WebGLState:",L)}}function mt(){try{i.texSubImage2D(...arguments)}catch(L){Ft("WebGLState:",L)}}function Ne(){try{i.texSubImage3D(...arguments)}catch(L){Ft("WebGLState:",L)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Ft("WebGLState:",L)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Ft("WebGLState:",L)}}function R(){try{i.texStorage2D(...arguments)}catch(L){Ft("WebGLState:",L)}}function b(){try{i.texStorage3D(...arguments)}catch(L){Ft("WebGLState:",L)}}function G(){try{i.texImage2D(...arguments)}catch(L){Ft("WebGLState:",L)}}function st(){try{i.texImage3D(...arguments)}catch(L){Ft("WebGLState:",L)}}function nt(L){return h[L]!==void 0?h[L]:i.getParameter(L)}function ht(L,j){h[L]!==j&&(i.pixelStorei(L,j),h[L]=j)}function gt(L){Y.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Y.copy(L))}function tt(L){it.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),it.copy(L))}function et(L,j){let rt=l.get(j);rt===void 0&&(rt=new WeakMap,l.set(j,rt));let ut=rt.get(L);ut===void 0&&(ut=i.getUniformBlockIndex(j,L.name),i.uniformBlockBinding(j,ut,ut),rt.set(L,ut))}function ft(L,j,rt){let vt=l.get(j).get(L);c[vt]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,vt,rt),c[vt]=rt)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},W=null,J={},d={},c={},m=new WeakMap,p=[],_=null,g=!1,x=null,S=null,T=null,w=null,y=null,v=null,f=null,M=new ne(0,0,0),C=0,E=!1,D=null,U=null,I=null,B=null,k=null,Y.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:N,bindFramebuffer:pt,getBoundFramebuffer:dt,drawBuffers:lt,useProgram:Ct,setBlending:Vt,setMaterial:de,setFlipSided:ee,setCullFace:Re,setLineWidth:me,setPolygonOffset:un,setScissorTest:yn,activeTexture:Sn,bindTexture:O,unbindTexture:bn,compressedTexImage2D:Me,compressedTexImage3D:ye,texImage2D:G,texImage3D:st,pixelStorei:ht,getParameter:nt,updateUBOMapping:et,uniformBlockBinding:ft,texStorage2D:R,texStorage3D:b,texSubImage2D:mt,texSubImage3D:Ne,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Gt,scissor:gt,viewport:tt,reset:Rt}}function wx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new wt,u=new WeakMap,h=new Set,d,m=new WeakMap,p=new Set,_=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,b){return g?new OffscreenCanvas(R,b):nr("canvas")}function S(R,b,G){let st=1,nt=Gt(R);if((nt.width>G||nt.height>G)&&(st=G/Math.max(nt.width,nt.height)),st<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ht=Math.floor(st*nt.width),gt=Math.floor(st*nt.height);d===void 0&&(d=x(ht,gt));let tt=b?x(ht,gt):d;return tt.width=ht,tt.height=gt,tt.getContext("2d").drawImage(R,0,0,ht,gt),zt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+ht+"x"+gt+")."),tt}else return"data"in R&&zt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),R;return R}function T(R){return R.type===gn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function w(R){i.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(R,b,G,st,nt,ht=!1){if(R!==null){if(i[R]!==void 0)return i[R];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let gt;st&&(gt=t.get("EXT_texture_norm16"),gt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=b;if(b===i.RED&&(G===i.FLOAT&&(tt=i.R32F),G===i.HALF_FLOAT&&(tt=i.R16F),G===i.UNSIGNED_BYTE&&(tt=i.R8),G===i.UNSIGNED_SHORT&&gt&&(tt=gt.R16_EXT),G===i.SHORT&&gt&&(tt=gt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.R8UI),G===i.UNSIGNED_SHORT&&(tt=i.R16UI),G===i.UNSIGNED_INT&&(tt=i.R32UI),G===i.BYTE&&(tt=i.R8I),G===i.SHORT&&(tt=i.R16I),G===i.INT&&(tt=i.R32I)),b===i.RG&&(G===i.FLOAT&&(tt=i.RG32F),G===i.HALF_FLOAT&&(tt=i.RG16F),G===i.UNSIGNED_BYTE&&(tt=i.RG8),G===i.UNSIGNED_SHORT&&gt&&(tt=gt.RG16_EXT),G===i.SHORT&&gt&&(tt=gt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RG8UI),G===i.UNSIGNED_SHORT&&(tt=i.RG16UI),G===i.UNSIGNED_INT&&(tt=i.RG32UI),G===i.BYTE&&(tt=i.RG8I),G===i.SHORT&&(tt=i.RG16I),G===i.INT&&(tt=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),G===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),G===i.UNSIGNED_INT&&(tt=i.RGB32UI),G===i.BYTE&&(tt=i.RGB8I),G===i.SHORT&&(tt=i.RGB16I),G===i.INT&&(tt=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),G===i.UNSIGNED_INT&&(tt=i.RGBA32UI),G===i.BYTE&&(tt=i.RGBA8I),G===i.SHORT&&(tt=i.RGBA16I),G===i.INT&&(tt=i.RGBA32I)),b===i.RGB&&(G===i.UNSIGNED_SHORT&&gt&&(tt=gt.RGB16_EXT),G===i.SHORT&&gt&&(tt=gt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),b===i.RGBA){let et=ht?Jr:se.getTransfer(nt);G===i.FLOAT&&(tt=i.RGBA32F),G===i.HALF_FLOAT&&(tt=i.RGBA16F),G===i.UNSIGNED_BYTE&&(tt=et===ce?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&gt&&(tt=gt.RGBA16_EXT),G===i.SHORT&&gt&&(tt=gt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function f(R,b){let G;return R?b===null||b===Gn||b===Ms?G=i.DEPTH24_STENCIL8:b===gn?G=i.DEPTH32F_STENCIL8:b===gr&&(G=i.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Gn||b===Ms?G=i.DEPTH_COMPONENT24:b===gn?G=i.DEPTH_COMPONENT32F:b===gr&&(G=i.DEPTH_COMPONENT16),G}function M(R,b){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==Se&&R.minFilter!==Te?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function C(R){let b=new WeakRef(R);n.get(R).__ref=b,p.add(b),_.register(R,b,b)}function E(R){let b=n.get(R).__ref;b!==void 0&&(p.delete(b),_.unregister(b))}function D(R){I(R.target)}function U(R){B(R.target)}function I(R){R.removeEventListener("dispose",D),E(R),$(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&h.delete(R)}function B(R){R.removeEventListener("dispose",U),E(R),K(R)}function k(){for(let R of p){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?B(b):I(b))}p.clear(),h.clear()}function $(R){let b=n.get(R);if(b.__webglInit===void 0)return;let G=R.source,st=m.get(G);if(st){let nt=st[b.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&z(R),Object.keys(st).length===0&&m.delete(G)}n.remove(R)}function z(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let G=R.source,st=m.get(G);delete st[b.__cacheKey],o.memory.textures--}function K(R){let b=n.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&I(G),R.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(b.__webglFramebuffer[nt]))for(let ht=0;ht<b.__webglFramebuffer[nt].length;ht++)i.deleteFramebuffer(b.__webglFramebuffer[nt][ht]);else i.deleteFramebuffer(b.__webglFramebuffer[nt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[nt])}else{if(Array.isArray(b.__webglFramebuffer))for(let nt=0;nt<b.__webglFramebuffer.length;nt++)i.deleteFramebuffer(b.__webglFramebuffer[nt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let nt=0;nt<b.__webglColorRenderbuffer.length;nt++)b.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[nt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let st=R.textures;for(let nt=0,ht=st.length;nt<ht;nt++){let gt=n.get(st[nt]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),o.memory.textures--),n.remove(st[nt])}n.remove(R)}let X=0;function W(){X=0}function J(){return X}function Q(R){X=R}function Et(){let R=X;return R>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,R}function Y(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function it(R,b){let G=n.get(R);if(R.isVideoTexture&&Ne(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let st=R.image;if(st===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Vt(G,R,b);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function at(R,b){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Vt(G,R,b);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function ct(R,b){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Vt(G,R,b);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function V(R,b){let G=n.get(R);if(R.version>0&&G.__version!==R.version){de(G,R,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}let N={[gi]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[Da]:i.MIRRORED_REPEAT},pt={[Se]:i.NEAREST,[d0]:i.NEAREST_MIPMAP_NEAREST,[Ul]:i.NEAREST_MIPMAP_LINEAR,[Te]:i.LINEAR,[Ed]:i.LINEAR_MIPMAP_NEAREST,[Vn]:i.LINEAR_MIPMAP_LINEAR},dt={[Id]:i.NEVER,[Xl]:i.ALWAYS,[Ld]:i.LESS,[Hl]:i.LEQUAL,[Dd]:i.EQUAL,[Wl]:i.GEQUAL,[Nd]:i.GREATER,[Ud]:i.NOTEQUAL};function lt(R,b){let G=b.magFilter,st=b.minFilter;if(b.type===gn&&b.format!==Jn&&b.format!==ei&&t.has("OES_texture_float_linear")===!1&&((G!==Se||st!==Se&&st!==d0)&&$n("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Se,st=st!==Se&&st!==Te&&b.mipmaps.length>0?d0:Se),i.texParameteri(R,i.TEXTURE_WRAP_S,N[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,N[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,N[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,pt[G]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,pt[st]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,dt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Se||b.minFilter!==Ul&&b.minFilter!==Vn||b.type===gn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ct(R,b){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",D),C(b));let st=b.source,nt=m.get(st);nt===void 0&&(nt={},m.set(st,nt));let ht=Y(b);if(ht!==R.__cacheKey){nt[ht]===void 0&&(nt[ht]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),nt[ht].usedTimes++;let gt=nt[R.__cacheKey];gt!==void 0&&(nt[R.__cacheKey].usedTimes--,gt.usedTimes===0&&z(b)),R.__cacheKey=ht,R.__webglTexture=nt[ht].texture}return G}function Tt(R,b,G){return Math.floor(Math.floor(R/G)/b)}function Wt(R,b,G,st){let ht=R.updateRanges;if(ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,G,st,b.data);else{ht.sort((Rt,L)=>Rt.start-L.start);let gt=0;for(let Rt=1;Rt<ht.length;Rt++){let L=ht[gt],j=ht[Rt],rt=L.start+L.count,ut=Tt(j.start,b.width,4),vt=Tt(L.start,b.width,4);j.start<=rt+1&&ut===vt&&Tt(j.start+j.count-1,b.width,4)===ut?L.count=Math.max(L.count,j.start+j.count-L.start):(++gt,ht[gt]=j)}ht.length=gt+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Rt=0,L=ht.length;Rt<L;Rt++){let j=ht[Rt],rt=Math.floor(j.start/4),ut=Math.ceil(j.count/4),vt=rt%b.width,Mt=Math.floor(rt/b.width),Bt=ut,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(i.TEXTURE_2D,0,vt,Mt,Bt,ot,G,st,b.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function Vt(R,b,G){let st=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(st=i.TEXTURE_3D);let nt=Ct(R,b),ht=b.source;e.bindTexture(st,R.__webglTexture,i.TEXTURE0+G);let gt=n.get(ht);if(ht.version!==gt.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ot=se.getPrimaries(se.workingColorSpace),qt=b.colorSpace===Hn?null:se.getPrimaries(b.colorSpace),Dt=b.colorSpace===Hn||ot===qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let et=S(b.image,!1,s.maxTextureSize);et=Ot(b,et);let ft=r.convert(b.format,b.colorSpace),Rt=r.convert(b.type),L=v(b.internalFormat,ft,Rt,b.normalized,b.colorSpace,b.isVideoTexture);lt(st,b);let j,rt=b.mipmaps,ut=b.isVideoTexture!==!0,vt=gt.__version===void 0||nt===!0,Mt=ht.dataReady,Bt=M(b,et);if(b.isDepthTexture)L=f(b.format===ei,b.type),vt&&(ut?e.texStorage2D(i.TEXTURE_2D,1,L,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,L,et.width,et.height,0,ft,Rt,null));else if(b.isDataTexture)if(rt.length>0){ut&&vt&&e.texStorage2D(i.TEXTURE_2D,Bt,L,rt[0].width,rt[0].height);for(let ot=0,qt=rt.length;ot<qt;ot++)j=rt[ot],ut?Mt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,j.width,j.height,ft,Rt,j.data):e.texImage2D(i.TEXTURE_2D,ot,L,j.width,j.height,0,ft,Rt,j.data);b.generateMipmaps=!1}else ut?(vt&&e.texStorage2D(i.TEXTURE_2D,Bt,L,et.width,et.height),Mt&&Wt(b,et,ft,Rt)):e.texImage2D(i.TEXTURE_2D,0,L,et.width,et.height,0,ft,Rt,et.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ut&&vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,L,rt[0].width,rt[0].height,et.depth);for(let ot=0,qt=rt.length;ot<qt;ot++)if(j=rt[ot],b.format!==sn)if(ft!==null)if(ut){if(Mt)if(b.layerUpdates.size>0){let Dt=Kl(j.width,j.height,b.format,b.type);for(let yt of b.layerUpdates){let Yt=j.data.subarray(yt*Dt/j.data.BYTES_PER_ELEMENT,(yt+1)*Dt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,yt,j.width,j.height,1,ft,Yt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,j.width,j.height,et.depth,ft,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,L,j.width,j.height,et.depth,0,j.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,j.width,j.height,et.depth,ft,Rt,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,L,j.width,j.height,et.depth,0,ft,Rt,j.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ut&&vt&&e.texStorage2D(i.TEXTURE_2D,Bt,L,rt[0].width,rt[0].height);for(let ot=0,qt=rt.length;ot<qt;ot++)j=rt[ot],b.format!==sn?ft!==null?ut?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,j.width,j.height,ft,j.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,L,j.width,j.height,0,j.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?Mt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,j.width,j.height,ft,Rt,j.data):e.texImage2D(i.TEXTURE_2D,ot,L,j.width,j.height,0,ft,Rt,j.data)}else if(b.isDataArrayTexture)if(ut){if(vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,L,et.width,et.height,et.depth),Mt)if(b.layerUpdates.size>0){let ot=Kl(et.width,et.height,b.format,b.type);for(let qt of b.layerUpdates){let Dt=et.data.subarray(qt*ot/et.data.BYTES_PER_ELEMENT,(qt+1)*ot/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qt,et.width,et.height,1,ft,Rt,Dt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,ft,Rt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,et.width,et.height,et.depth,0,ft,Rt,et.data);else if(b.isData3DTexture)ut?(vt&&e.texStorage3D(i.TEXTURE_3D,Bt,L,et.width,et.height,et.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,ft,Rt,et.data)):e.texImage3D(i.TEXTURE_3D,0,L,et.width,et.height,et.depth,0,ft,Rt,et.data);else if(b.isFramebufferTexture){if(vt)if(ut)e.texStorage2D(i.TEXTURE_2D,Bt,L,et.width,et.height);else{let ot=et.width,qt=et.height;for(let Dt=0;Dt<Bt;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,L,ot,qt,0,ft,Rt,null),ot>>=1,qt>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ot=i.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==ot){ot.appendChild(et),h.add(b),ot.onpaint=Yt=>{let Ie=Yt.changedElements;for(let Ln of h)Ie.includes(Ln.image)&&(Ln.needsUpdate=!0)},ot.requestPaint();return}let qt;try{qt=ot.getElementImageDefaultSize(et)}catch(Yt){if(Yt.name!=="InvalidStateError")throw Yt;ot.requestPaint();return}let Dt=Math.ceil(qt.width),yt=Math.ceil(qt.height);if(Dt===0||yt===0)return;(vt||R.__width!==Dt||R.__height!==yt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Dt,yt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Dt,R.__height=yt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,et,{width:Dt,height:yt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ut&&vt){let ot=Gt(rt[0]);e.texStorage2D(i.TEXTURE_2D,Bt,L,ot.width,ot.height)}for(let ot=0,qt=rt.length;ot<qt;ot++)j=rt[ot],ut?Mt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,ft,Rt,j):e.texImage2D(i.TEXTURE_2D,ot,L,ft,Rt,j);b.generateMipmaps=!1}else if(ut){if(vt){let ot=Gt(et);e.texStorage2D(i.TEXTURE_2D,Bt,L,ot.width,ot.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Rt,et)}else e.texImage2D(i.TEXTURE_2D,0,L,ft,Rt,et);T(b)&&b.mipmapsAutoUpdate===!0&&w(st),gt.__version=ht.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function de(R,b,G){if(b.image.length!==6)return;let st=Ct(R,b),nt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);let ht=n.get(nt);if(nt.version!==ht.__version||st===!0){e.activeTexture(i.TEXTURE0+G);let gt=se.getPrimaries(se.workingColorSpace),tt=b.colorSpace===Hn?null:se.getPrimaries(b.colorSpace),et=b.colorSpace===Hn||gt===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let ft=b.isCompressedTexture||b.image[0].isCompressedTexture,Rt=b.image[0]&&b.image[0].isDataTexture,L=[];for(let yt=0;yt<6;yt++)!ft&&!Rt?L[yt]=S(b.image[yt],!0,s.maxCubemapSize):L[yt]=Rt?b.image[yt].image:b.image[yt],L[yt]=Ot(b,L[yt]);let j=L[0],rt=r.convert(b.format,b.colorSpace),ut=r.convert(b.type),vt=v(b.internalFormat,rt,ut,b.normalized,b.colorSpace),Mt=b.isVideoTexture!==!0,Bt=ht.__version===void 0||st===!0,ot=nt.dataReady,qt=M(b,j);lt(i.TEXTURE_CUBE_MAP,b);let Dt;if(b.isDepthTexture){if(vt=f(b.format===ei,b.type),Bt)if(Mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,vt,j.width,j.height);else for(let yt=0;yt<6;yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,vt,j.width,j.height,0,rt,ut,null)}else if(ft){Mt&&Bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,vt,j.width,j.height);for(let yt=0;yt<6;yt++){Dt=L[yt].mipmaps;for(let Yt=0;Yt<Dt.length;Yt++){let Ie=Dt[Yt];b.format!==sn?rt!==null?Mt?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt,0,0,Ie.width,Ie.height,rt,Ie.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt,vt,Ie.width,Ie.height,0,Ie.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt,0,0,Ie.width,Ie.height,rt,ut,Ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt,vt,Ie.width,Ie.height,0,rt,ut,Ie.data)}}}else{if(Dt=b.mipmaps,Mt&&Bt){Dt.length>0&&qt++;let yt=Gt(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,vt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(Rt){Mt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,L[yt].width,L[yt].height,rt,ut,L[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,vt,L[yt].width,L[yt].height,0,rt,ut,L[yt].data);for(let Yt=0;Yt<Dt.length;Yt++){let Ln=Dt[Yt].image[yt].image;Mt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt+1,0,0,Ln.width,Ln.height,rt,ut,Ln.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt+1,vt,Ln.width,Ln.height,0,rt,ut,Ln.data)}}else{Mt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,rt,ut,L[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,vt,rt,ut,L[yt]);for(let Yt=0;Yt<Dt.length;Yt++){let Ie=Dt[Yt];Mt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt+1,0,0,rt,ut,Ie.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt+1,vt,rt,ut,Ie.image[yt])}}}T(b)&&b.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),ht.__version=nt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ee(R,b,G,st,nt,ht){let gt=r.convert(G.format,G.colorSpace),tt=r.convert(G.type),et=v(G.internalFormat,gt,tt,G.normalized,G.colorSpace),ft=n.get(b),Rt=n.get(G);if(Rt.__renderTarget=b,!ft.__hasExternalTextures){let L=Math.max(1,b.width>>ht),j=Math.max(1,b.height>>ht);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,ht,et,L,j,b.depth,0,gt,tt,null):e.texImage2D(nt,ht,et,L,j,0,gt,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),mt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,nt,Rt.__webglTexture,0,ye(b)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,nt,Rt.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(R,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let st=b.depthTexture,nt=st&&st.isDepthTexture?st.type:null,ht=f(b.stencilBuffer,nt),gt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(b),ht,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(b),ht,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ht,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,R)}else{let st=b.textures;for(let nt=0;nt<st.length;nt++){let ht=st[nt],gt=r.convert(ht.format,ht.colorSpace),tt=r.convert(ht.type),et=v(ht.internalFormat,gt,tt,ht.normalized,ht.colorSpace);mt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(b),et,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(b),et,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,et,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function me(R,b,G){let st=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(b.depthTexture);nt.__renderTarget=b;let ht=st?b.depthTexture.image[0]:b.depthTexture.image;(!nt.__webglTexture||ht.width!==b.width||ht.height!==b.height)&&(ht.width=b.width,ht.height=b.height,b.depthTexture.needsUpdate=!0),st?V(b.depthTexture,0):it(b.depthTexture,0);let gt=nt.__webglTexture,tt=ye(b),et=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ft=b.depthTexture.format===ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Jn)mt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,et,gt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,ft,et,gt,0);else if(b.depthTexture.format===ei)mt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,et,gt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,ft,et,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function un(R){let b=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let st=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),st){let nt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,st.removeEventListener("dispose",nt)};st.addEventListener("dispose",nt),b.__depthDisposeCallback=nt}b.__boundDepthTexture=st}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let st=0;st<6;st++)me(b.__webglFramebuffer[st],R,st);else R.texture.mipmaps.length>0?me(b.__webglFramebuffer[0],R,0):me(b.__webglFramebuffer,R,0);else if(G){b.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[st]),b.__webglDepthbuffer[st]===void 0)b.__webglDepthbuffer[st]=i.createRenderbuffer(),Re(b.__webglDepthbuffer[st],R,!1);else{let nt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=b.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,ht)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Re(b.__webglDepthbuffer,R,!1);else{let nt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function yn(R,b,G){let st=n.get(R);b!==void 0&&ee(st.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&un(R)}function Sn(R){let b=R.texture,G=n.get(R),st=n.get(b);R.addEventListener("dispose",U),C(R);let nt=R.textures,ht=R.isWebGLCubeRenderTarget===!0,gt=nt.length>1;if(gt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=b.version,o.memory.textures++),ht){G.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(b.mipmaps.length>0){G.__webglFramebuffer[tt]=[];for(let et=0;et<b.mipmaps.length;et++)G.__webglFramebuffer[tt][et]=i.createFramebuffer()}else G.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(b.mipmaps.length>0){G.__webglFramebuffer=[];for(let tt=0;tt<b.mipmaps.length;tt++)G.__webglFramebuffer[tt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(gt)for(let tt=0,et=nt.length;tt<et;tt++){let ft=n.get(nt[tt]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&mt(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let tt=0;tt<nt.length;tt++){let et=nt[tt];G.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[tt]);let ft=r.convert(et.format,et.colorSpace),Rt=r.convert(et.type),L=v(et.internalFormat,ft,Rt,et.normalized,et.colorSpace,R.isXRRenderTarget===!0),j=ye(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,L,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,G.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Re(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),lt(i.TEXTURE_CUBE_MAP,b);for(let tt=0;tt<6;tt++)if(b.mipmaps.length>0)for(let et=0;et<b.mipmaps.length;et++)ee(G.__webglFramebuffer[tt][et],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else ee(G.__webglFramebuffer[tt],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);T(b)?w(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let tt=0,et=nt.length;tt<et;tt++){let ft=nt[tt],Rt=n.get(ft),L=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,Rt.__webglTexture),lt(L,ft),ee(G.__webglFramebuffer,R,ft,i.COLOR_ATTACHMENT0+tt,L,0),T(ft)&&w(L)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(tt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,st.__webglTexture),lt(tt,b),b.mipmaps.length>0)for(let et=0;et<b.mipmaps.length;et++)ee(G.__webglFramebuffer[et],R,b,i.COLOR_ATTACHMENT0,tt,et);else ee(G.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,tt,0);T(b)?w(tt):b.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&un(R)}function O(R){let b=R.textures;for(let G=0,st=b.length;G<st;G++){let nt=b[G];if(T(nt)&&nt.mipmapsAutoUpdate===!0){let ht=y(R),gt=n.get(nt).__webglTexture;e.bindTexture(ht,gt),w(ht),e.unbindTexture()}}}let bn=[];function Me(R){if(R.samples>0){if(mt(R)===!1){let b=R.textures,G=R.width,st=R.height,nt=i.COLOR_BUFFER_BIT,ht=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(R),tt=b.length>1;if(tt)for(let ft=0;ft<b.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let ft=0;ft<b.length;ft++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[ft]);let Rt=n.get(b[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Rt,0)}i.blitFramebuffer(0,0,G,st,0,0,G,st,nt,i.NEAREST),c===!0&&(bn.length=0,bn.push(i.COLOR_ATTACHMENT0+ft),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&bn.push(ht),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let ft=0;ft<b.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,gt.__webglColorRenderbuffer[ft]);let Rt=n.get(b[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,Rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ye(R){return Math.min(s.maxSamples,R.samples)}function mt(R){let b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ne(R){let b=o.render.frame;u.get(R)!==b&&(u.set(R,b),R.update())}function Ot(R,b){let G=R.colorSpace,st=R.format,nt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==ds&&G!==Hn&&(se.getTransfer(G)===ce?(st!==sn||nt!==mn)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",G)),b}function Gt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Et,this.resetTextureUnits=W,this.getTextureUnits=J,this.setTextureUnits=Q,this.setTexture2D=it,this.setTexture2DArray=at,this.setTexture3D=ct,this.setTextureCube=V,this.rebindTextures=yn,this.setupRenderTarget=Sn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=un,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=mt,this.dispose=k}function Ax(i,t){function e(n,s=Hn){let r,o=se.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===p0)return i.UNSIGNED_SHORT_4_4_4_4;if(n===m0)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fl)return i.BYTE;if(n===Ol)return i.SHORT;if(n===gr)return i.UNSIGNED_SHORT;if(n===f0)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===Ke)return i.HALF_FLOAT;if(n===kl)return i.ALPHA;if(n===Vl)return i.RGB;if(n===sn)return i.RGBA;if(n===Jn)return i.DEPTH_COMPONENT;if(n===ei)return i.DEPTH_STENCIL;if(n===g0)return i.RED;if(n===x0)return i.RED_INTEGER;if(n===Xi)return i.RG;if(n===_0)return i.RG_INTEGER;if(n===v0)return i.RGBA_INTEGER;if(n===Mo||n===yo||n===So||n===bo)if(o===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===M0||n===y0||n===S0||n===b0)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===M0)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===y0)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===S0)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===b0)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===w0||n===A0||n===T0||n===E0||n===R0||n===wo||n===C0)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===w0||n===A0)return o===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===T0)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===E0)return r.COMPRESSED_R11_EAC;if(n===R0)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wo)return r.COMPRESSED_RG11_EAC;if(n===C0)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===P0||n===I0||n===L0||n===D0||n===N0||n===U0||n===F0||n===O0||n===B0||n===z0||n===k0||n===V0||n===G0||n===H0)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===P0)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===I0)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===L0)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===D0)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===N0)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===U0)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===F0)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===O0)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===B0)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===z0)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===k0)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===V0)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===G0)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===H0)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===W0||n===X0||n===q0)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===W0)return o===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===X0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===q0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Y0||n===$0||n===Ao||n===J0)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Y0)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===J0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ex=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new co(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new he({vertexShader:Tx,fragmentShader:Ex,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new fo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fu=class extends Zn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,m=null,p=null,_=typeof XRWebGLBinding<"u",g=new du,x={},S=e.getContextAttributes(),T=null,w=null,y=[],v=[],f=new wt,M=null,C=null,E=new Ze;E.viewport=new le;let D=new Ze;D.viewport=new le;let U=[E,D],I=new u0,B=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let it=y[Y];return it===void 0&&(it=new rr,y[Y]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Y){let it=y[Y];return it===void 0&&(it=new rr,y[Y]=it),it.getGripSpace()},this.getHand=function(Y){let it=y[Y];return it===void 0&&(it=new rr,y[Y]=it),it.getHandSpace()};function $(Y){let it=v.indexOf(Y.inputSource);if(it===-1)return;let at=y[it];at!==void 0&&(at.update(Y.inputSource,Y.frame,l||o),at.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",K);for(let Y=0;Y<y.length;Y++){let it=v[Y];it!==null&&(v[Y]=null,y[Y].disconnect(it))}B=null,k=null,g.reset();for(let Y in x)delete x[Y];if(t.setRenderTarget(T),m=null,d=null,h=null,s=null,w=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(f.width,f.height,!1),C!==null){let Y=C.camera;Y.fov=C.fov,Y.zoom=C.zoom,Y.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",z),s.addEventListener("inputsourceschange",K),S.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(f),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,ct=null,V=null;S.depth&&(V=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=S.stencil?ei:Jn,ct=S.stencil?Ms:Gn);let N={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(N),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new De(d.textureWidth,d.textureHeight,{format:sn,type:mn,depthTexture:new Mi(d.textureWidth,d.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let at={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new De(m.framebufferWidth,m.framebufferHeight,{format:sn,type:mn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Et.setContext(s),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(Y){for(let it=0;it<Y.removed.length;it++){let at=Y.removed[it],ct=v.indexOf(at);ct>=0&&(v[ct]=null,y[ct].disconnect(at))}for(let it=0;it<Y.added.length;it++){let at=Y.added[it],ct=v.indexOf(at);if(ct===-1){for(let N=0;N<y.length;N++)if(N>=v.length){v.push(at),ct=N;break}else if(v[N]===null){v[N]=at,ct=N;break}if(ct===-1)break}let V=y[ct];V&&V.connect(at)}}function X(Y,it){it===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(it.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let it=Y.near,at=Y.far;g.texture!==null&&(g.depthNear>0&&(it=g.depthNear),g.depthFar>0&&(at=g.depthFar)),I.near=D.near=E.near=it,I.far=D.far=E.far=at,(B!==I.near||k!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),B=I.near,k=I.far),I.layers.mask=Y.layers.mask|6,E.layers.mask=I.layers.mask&-5,D.layers.mask=I.layers.mask&-3;let ct=Y.parent,V=I.cameras;X(I,ct);for(let N=0;N<V.length;N++)X(V[N],ct);I.projectionMatrix.copy(E.projectionMatrix),I.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&Y.isPerspectiveCamera&&(C={camera:Y,fov:Y.fov,zoom:Y.zoom}),W(Y,I,ct)};function W(Y,it,at){at===null?Y.matrix.copy(it.matrixWorld):(Y.matrix.copy(at.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(it.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(it.projectionMatrix),Y.projectionMatrixInverse.copy(it.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ua*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(Y){return x[Y]};let J=null;function Q(Y,it){if(u=it.getViewerPose(l||o),p=it,u!==null){let at=u.views;m!==null&&(t.setRenderTargetFramebuffer(w,m.framebuffer),t.setRenderTarget(w));let ct=!1;at.length!==I.cameras.length&&(I.cameras.length=0,ct=!0);for(let dt=0;dt<at.length;dt++){let lt=at[dt],Ct=null;if(m!==null)Ct=m.getViewport(lt);else{let Wt=h.getViewSubImage(d,lt);Ct=Wt.viewport,dt===0&&(t.setRenderTargetTextures(w,Wt.colorTexture,Wt.depthStencilTexture),t.setRenderTarget(w))}let Tt=U[dt];Tt===void 0&&(Tt=new Ze,Tt.layers.enable(dt),Tt.viewport=new le,U[dt]=Tt),Tt.matrix.fromArray(lt.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(lt.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),dt===0&&(I.matrix.copy(Tt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ct===!0&&I.cameras.push(Tt)}let V=s.enabledFeatures;if(V&&V.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let dt=h.getDepthInformation(at[0]);dt&&dt.isValid&&dt.texture&&g.init(dt,s.renderState)}if(V&&V.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let dt=0;dt<at.length;dt++){let lt=at[dt].camera;if(lt){let Ct=x[lt];Ct||(Ct=new co,x[lt]=Ct);let Tt=h.getCameraImage(lt);Ct.sourceTexture=Tt}}}}for(let at=0;at<y.length;at++){let ct=v[at],V=y[at];ct!==null&&V!==void 0&&V.update(ct,it,l||o)}J&&J(Y,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),p=null}let Et=new mf;Et.setAnimationLoop(Q),this.setAnimationLoop=function(Y){J=Y},this.dispose=function(){}}},Rx=new Jt,Af=new Nt;Af.set(-1,0,0,0,1,0,0,0,1);function Cx(i,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,$l(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,S,T,w){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),h(g,x)):x.isMeshPhongMaterial?(r(g,x),u(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),d(g,x),x.isMeshPhysicalMaterial&&m(g,x,w)):x.isMeshMatcapMaterial?(r(g,x),p(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),_(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?c(g,x,S,T):x.isSpriteMaterial?l(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===We&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===We&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let S=t.get(x),T=S.envMap,w=S.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Af),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function c(g,x,S,T){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*S,g.scale.value=T*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function l(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function u(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function h(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function d(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function m(g,x,S){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===We&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,x){x.matcap&&(g.matcap.value=x.matcap)}function _(g,x){let S=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Px(i,t,e,n){let s={},r={};function o(S,T){let w=T.program;n.uniformBlockBinding(S,w,s[S.id])}function a(S,T){let w=s[S.id];w===void 0&&(p(S),w=c(S),s[S.id]=w,S.addEventListener("dispose",g));let y=T.program;n.updateUBOMapping(S,y);let v=t.render.frame;r[S.id]!==v&&(l(S),r[S.id]=v)}function c(S){let T=i.createBuffer(),w=S.__size,y=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,w,y),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function l(S){let T=s[S.id],w=S.uniforms,y=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let v=0,f=w.length;v<f;v++){let M=w[v];if(Array.isArray(M))for(let C=0,E=M.length;C<E;C++)u(M[C],v,C,y);else u(M,v,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,T,w,y){if(d(S,T,w,y)===!0){let v=S.__offset,f=S.value;if(Array.isArray(f)){let M=0;for(let C=0;C<f.length;C++){let E=f[C],D=_(E,!0);h(E,S.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(f,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,S.__data)}}function h(S,T,w){typeof S=="number"||typeof S=="boolean"?T[w]=S:S.isMatrix3?(T[w]=S.elements[0],T[w+1]=S.elements[1],T[w+2]=S.elements[2],T[w+3]=0,T[w+4]=S.elements[3],T[w+5]=S.elements[4],T[w+6]=S.elements[5],T[w+7]=0,T[w+8]=S.elements[6],T[w+9]=S.elements[7],T[w+10]=S.elements[8],T[w+11]=0):ArrayBuffer.isView(S)?T.set(S.subarray(0,T.length-w),w):S.toArray(T,w)}function d(S,T,w,y){let v=S.value,f=T+"_"+w;if(Array.isArray(v)){y[f]===void 0&&(y[f]=[]);let M=y[f],C=!1;for(let E=0;E<v.length;E++)m(v[E],M,E)===!0&&(C=!0);return C}return m(v,y,f)}function m(S,T,w){if(T[w]===void 0)return typeof S=="number"||typeof S=="boolean"?T[w]=S:ArrayBuffer.isView(S)?T[w]=S.slice():T[w]=S.clone(),!0;{let y=T[w];if(typeof S=="number"||typeof S=="boolean"){if(y!==S)return T[w]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(y.equals(S)===!1)return y.copy(S),!0}}return!1}function p(S){let T=S.uniforms,w=0,y=16;for(let f=0,M=T.length;f<M;f++){let C=Array.isArray(T[f])?T[f]:[T[f]];for(let E=0,D=C.length;E<D;E++){let U=C[E],I=Array.isArray(U.value)?U.value:[U.value],B=Array.isArray(T[f])||Array.isArray(U.value),k=w;for(let z=0,K=I.length;z<K;z++){let X=I[z],W=_(X,B),J=w%y,Q=J%W.boundary,Et=J+Q;w+=Q,Et!==0&&y-Et<W.storage&&(w+=y-Et),z===0&&(k=w),w+=W.storage}let $=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new $((w-k)/Float32Array.BYTES_PER_ELEMENT),U.__offset=k}}let v=w%y;return v>0&&(w+=y-v),S.__size=w,S.__cache={},this}function _(S,T){let w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=16,w.storage=48):S.isMatrix4?(w.boundary=16,w.storage=64):S.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(w.boundary=16,w.storage=S.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",S),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(S){let T=S.target;T.removeEventListener("dispose",g),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function x(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:x}}var Ix=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function Lx(){return ni===null&&(ni=new vi(Ix,16,16,Xi,Ke),ni.name="DFG_LUT",ni.minFilter=Te,ni.magFilter=Te,ni.wrapS=Yn,ni.wrapT=Yn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var ic=class{constructor(t={}){let{canvas:e=Fd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:m=mn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=m,g=new Set([v0,_0,x0]),x=new Set([mn,Gn,gr,Ms,p0,m0]),S=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,v=null,f=[],M=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,D=!1,U=null,I=null,B=null,k=null;this._outputColorSpace=fn;let $=0,z=0,K=null,X=-1,W=null,J=new le,Q=new le,Et=null,Y=new ne(0),it=0,at=e.width,ct=e.height,V=1,N=null,pt=null,dt=new le(0,0,at,ct),lt=new le(0,0,at,ct),Ct=!1,Tt=new fs,Wt=new Va,Vt=!1,de=!1,ee=new Jt,Re=new P,me=new le,un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yn=!1;function Sn(){return K===null?V:1}let O=n;function bn(A,F){return e.getContext(A,F)}let Me,ye,mt,Ne,Ot,Gt,R,b,G,st,nt,ht,gt,tt,et,ft,Rt,L,j,rt,ut,vt,Mt;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),O===null){let F="webgl2";if(O=bn(F,A),O===null)throw bn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(A){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Ft("WebGLRenderer: "+A.message),A}function Bt(){Me=new Hg(O),Me.init(),ut=new Ax(O,Me),ye=new Lg(O,Me,t,ut),mt=new bx(O,Me),ye.reversedDepthBuffer&&d&&mt.buffers.depth.setReversed(!0),I=O.createFramebuffer(),B=O.createFramebuffer(),k=O.createFramebuffer(),Ne=new qg(O),Ot=new lx,Gt=new wx(O,Me,mt,Ot,ye,ut,Ne),R=new Gg(E),b=new Xm(O),vt=new Pg(O,b),G=new Wg(O,b,Ne,vt),st=new $g(O,G,b,vt,Ne),L=new Yg(O,ye,Gt),et=new Dg(Ot),nt=new cx(E,R,Me,ye,vt,et),ht=new Cx(E,Ot),gt=new hx,tt=new xx(Me),Rt=new Cg(E,R,mt,st,p,c),ft=new Sx(E,st,ye),Mt=new Px(O,Ne,ye,mt),j=new Ig(O,Me,Ne),rt=new Xg(O,Me,Ne),Ne.programs=nt.programs,E.capabilities=ye,E.extensions=Me,E.properties=Ot,E.renderLists=gt,E.shadowMap=ft,E.state=mt,E.info=Ne}_!==mn&&(C=new Zg(_,e.width,e.height,a,s,r));let ot=new fu(E,O);this.xr=ot,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=Me.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Me.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(A){A===void 0||A===V||(V=A,this.setSize(at,ct,!1))},this.getSize=function(A){return A.set(at,ct)},this.setSize=function(A,F,Z=!0){if(ot.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}at=A,ct=F,e.width=Math.floor(A*V),e.height=Math.floor(F*V),Z===!0&&(e.style.width=A+"px",e.style.height=F+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(at*V,ct*V).floor()},this.setDrawingBufferSize=function(A,F,Z){at=A,ct=F,V=Z,e.width=Math.floor(A*Z),e.height=Math.floor(F*Z),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(_===mn){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(J)},this.getViewport=function(A){return A.copy(dt)},this.setViewport=function(A,F,Z,H){A.isVector4?dt.set(A.x,A.y,A.z,A.w):dt.set(A,F,Z,H),mt.viewport(J.copy(dt).multiplyScalar(Sn()).round())},this.getScissor=function(A){return A.copy(lt)},this.setScissor=function(A,F,Z,H){A.isVector4?lt.set(A.x,A.y,A.z,A.w):lt.set(A,F,Z,H),mt.scissor(Q.copy(lt).multiplyScalar(Sn()).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(A){mt.setScissorTest(Ct=A)},this.setOpaqueSort=function(A){N=A},this.setTransparentSort=function(A){pt=A},this.getClearColor=function(A){return A.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,Z=!0){let H=0;if(A){let q=!1;if(K!==null){let xt=K.texture.format;q=g.has(xt)}if(q){let xt=K.texture.type,Pt=x.has(xt),_t=Rt.getClearColor(),bt=Rt.getClearAlpha(),Ut=_t.r,kt=_t.g,ie=_t.b;Pt?(S[0]=Ut,S[1]=kt,S[2]=ie,S[3]=bt,O.clearBufferuiv(O.COLOR,0,S)):(T[0]=Ut,T[1]=kt,T[2]=ie,T[3]=bt,O.clearBufferiv(O.COLOR,0,T))}else H|=O.COLOR_BUFFER_BIT}F&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),C!==null&&C.dispose(),Rt.dispose(),gt.dispose(),tt.dispose(),Gt.dispose(),Ot.dispose(),R.dispose(),st.dispose(),G.dispose(),vt.dispose(),Mt.dispose(),nt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",dh),ot.removeEventListener("sessionend",fh),ss.stop()};function qt(A){A.preventDefault(),Kr("WebGLRenderer: Context Lost."),D=!0}function Dt(){Kr("WebGLRenderer: Context Restored."),D=!1;let A=Ne.autoReset,F=ft.enabled,Z=ft.autoUpdate,H=ft.needsUpdate,q=ft.type;Bt(),Ne.autoReset=A,ft.enabled=F,ft.autoUpdate=Z,ft.needsUpdate=H,ft.type=q}function yt(A){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Yt(A){let F=A.target;F.removeEventListener("dispose",Yt),Ie(F)}function Ie(A){Ln(A),Ot.remove(A)}function Ln(A){let F=Ot.get(A).programs;F!==void 0&&(F.forEach(function(Z){nt.releaseProgram(Z)}),(A.isShaderMaterial||A.isNodeMaterial)&&nt.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,Z,H,q,xt){F===null&&(F=un);let Pt=q.isMesh&&q.matrixWorld.determinantAffine()<0,_t=Jp(A,F,Z,H,q);mt.setMaterial(H,Pt);let bt=Z.index,Ut=1;if(H.wireframe===!0){if(bt=G.getWireframeAttribute(Z),bt===void 0)return;Ut=2}let kt=Z.drawRange,ie=Z.attributes.position,Lt=kt.start*Ut,Kt=(kt.start+kt.count)*Ut;xt!==null&&(Lt=Math.max(Lt,xt.start*Ut),Kt=Math.min(Kt,(xt.start+xt.count)*Ut)),bt!==null?(Lt=Math.max(Lt,0),Kt=Math.min(Kt,bt.count)):ie!=null&&(Lt=Math.max(Lt,0),Kt=Math.min(Kt,ie.count));let we=Kt-Lt;if(we<0||we===1/0)return;vt.setup(q,H,_t,Z,bt);let ge,fe=j;if(bt!==null&&(ge=b.get(bt),fe=rt,fe.setIndex(ge)),q.isMesh)H.wireframe===!0?(mt.setLineWidth(H.wireframeLinewidth*Sn()),fe.setMode(O.LINES)):fe.setMode(O.TRIANGLES);else if(q.isLine){let qe=H.linewidth;qe===void 0&&(qe=1),mt.setLineWidth(qe*Sn()),q.isLineSegments?fe.setMode(O.LINES):q.isLineLoop?fe.setMode(O.LINE_LOOP):fe.setMode(O.LINE_STRIP)}else q.isPoints?fe.setMode(O.POINTS):q.isSprite&&fe.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))fe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let qe=q._multiDrawStarts,It=q._multiDrawCounts,tn=q._multiDrawCount,ae=bt?b.get(bt).bytesPerElement:1,rs=Ot.get(H).currentProgram.getUniforms();for(let Ye=0;Ye<tn;Ye++)rs.setValue(O,"_gl_DrawID",Ye),fe.render(qe[Ye]/ae,It[Ye])}else if(q.isInstancedMesh)fe.renderInstances(Lt,we,q.count);else if(Z.isInstancedBufferGeometry){let qe=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,It=Math.min(Z.instanceCount,qe);fe.renderInstances(Lt,we,It)}else fe.render(Lt,we)};function hh(A,F,Z,H){U!==null&&A.isNodeMaterial&&U.setObject(H,A),Vt===!0&&et.setState(A,Z,!1),A.transparent===!0&&A.side===Xe&&A.forceSinglePass===!1?(A.side=We,A.needsUpdate=!0,Fr(A,F,H),A.side=jn,A.needsUpdate=!0,Fr(A,F,H),A.side=Xe):Fr(A,F,H)}this.compile=function(A,F,Z=null){Z===null&&(Z=A),U!==null&&U.renderStart(A,F,Z),v=tt.get(Z),v.init(F),M.push(v),Z.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),A!==Z&&A.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),v.setupLights(),U!==null&&U.updateLights(v.state.lightsArray),de=this.localClippingEnabled,Vt=et.init(this.clippingPlanes,de),Vt===!0&&et.setGlobalState(this.clippingPlanes,F),U!==null&&ft.render(v.state.shadowsArray,Z,F);let H=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let xt=q.material;if(xt)if(Array.isArray(xt))for(let Pt=0;Pt<xt.length;Pt++){let _t=xt[Pt];hh(_t,Z,F,q),H.add(_t)}else hh(xt,Z,F,q),H.add(xt)}),v=M.pop(),U!==null&&U.renderEnd(),H},this.compileAsync=function(A,F,Z=null){let H=this.compile(A,F,Z);return new Promise(q=>{function xt(){if(H.forEach(function(Pt){let bt=Ot.get(Pt).currentProgram;(bt===void 0||bt.isReady())&&H.delete(Pt)}),H.size===0){q(A);return}setTimeout(xt,10)}Me.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let zc=null;function Yp(A){zc&&zc(A)}function dh(){ss.stop()}function fh(){ss.start()}let ss=new mf;ss.setAnimationLoop(Yp),typeof self<"u"&&ss.setContext(self),this.setAnimationLoop=function(A){zc=A,ot.setAnimationLoop(A),A===null?ss.stop():ss.start()},ot.addEventListener("sessionstart",dh),ot.addEventListener("sessionend",fh),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(A,F);let Z=ot.enabled===!0&&ot.isPresenting===!0,H=C!==null&&(K===null||Z)&&C.begin(E,K);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(F),F=ot.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,F,K),v=tt.get(A,M.length),v.init(F),v.state.textureUnits=Gt.getTextureUnits(),M.push(v),ee.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Wt.setFromArrayCamera(F):Tt.setFromProjectionMatrix(ee,An,F.reversedDepth),de=this.localClippingEnabled,Vt=et.init(this.clippingPlanes,de),y=gt.get(A,f.length),y.init(),f.push(y),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Pt=E.xr.getDepthSensingMesh();Pt!==null&&kc(Pt,F,-1/0,E.sortObjects)}kc(A,F,0,E.sortObjects),y.finish(),U!==null&&U.updateLights(v.state.lightsArray),E.sortObjects===!0&&y.sort(N,pt),yn=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,yn&&Rt.addToRenderList(y,A),this.info.autoReset===!0&&this.info.reset(),Vt===!0&&et.beginShadows();let q=v.state.shadowsArray;if(ft.render(q,A,F),Vt===!0&&et.endShadows(),(H&&C.hasRenderPass())===!1){let Pt=y.opaque,_t=y.transmissive;if(v.setupLights(),F.isArrayCamera){let bt=F.cameras;if(_t.length>0)for(let Ut=0,kt=bt.length;Ut<kt;Ut++){let ie=bt[Ut];mh(Pt,_t,A,ie)}yn&&Rt.render(A);for(let Ut=0,kt=bt.length;Ut<kt;Ut++){let ie=bt[Ut];ph(y,A,ie,ie.viewport)}}else _t.length>0&&mh(Pt,_t,A,F),yn&&Rt.render(A),ph(y,A,F)}K!==null&&z===0&&(Gt.updateMultisampleRenderTarget(K),Gt.updateRenderTargetMipmap(K)),H&&C.end(E),A.isScene===!0&&A.onAfterRender(E,A,F),vt.resetDefaultState(),X=-1,W=null,M.pop(),M.length>0?(v=M[M.length-1],Gt.setTextureUnits(v.state.textureUnits),Vt===!0&&et.setGlobalState(E.clippingPlanes,v.state.camera)):v=null,f.pop(),f.length>0?y=f[f.length-1]:y=null,U!==null&&U.renderEnd()};function kc(A,F,Z,H){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)v.pushLight(A),A.castShadow&&v.pushShadow(A);else if(A.isSprite){let Pt=F.isArrayCamera?Wt:Tt;if(!A.frustumCulled||A.intersectsFrustum(Pt)){H&&me.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ee);let _t=st.update(A),bt=A.material;bt.visible&&y.push(A,_t,bt,Z,me.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){let Pt=F.isArrayCamera?Wt:Tt;if(!A.frustumCulled||A.intersectsFrustum(Pt)){let _t=st.update(A),bt=A.material;if(H&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),me.copy(A.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),me.copy(_t.boundingSphere.center)),me.applyMatrix4(A.matrixWorld).applyMatrix4(ee)),Array.isArray(bt)){let Ut=_t.groups;for(let kt=0,ie=Ut.length;kt<ie;kt++){let Lt=Ut[kt],Kt=bt[Lt.materialIndex];Kt&&Kt.visible&&y.push(A,_t,Kt,Z,me.z,Lt,F)}}else bt.visible&&y.push(A,_t,bt,Z,me.z,null,F)}}}let xt=A.children;for(let Pt=0,_t=xt.length;Pt<_t;Pt++)kc(xt[Pt],F,Z,H)}function ph(A,F,Z,H){let{opaque:q,transmissive:xt,transparent:Pt}=A;v.setupLightsView(Z),Vt===!0&&et.setGlobalState(E.clippingPlanes,Z),H&&mt.viewport(J.copy(H)),q.length>0&&Wo(q,F,Z),xt.length>0&&Wo(xt,F,Z),Pt.length>0&&Wo(Pt,F,Z),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function mh(A,F,Z,H){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[H.id]===void 0){let Lt=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[H.id]=new De(1,1,{generateMipmaps:!0,type:Lt?Ke:mn,minFilter:Vn,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}let xt=v.state.transmissionRenderTarget[H.id],Pt=H.viewport||J;xt.setSize(Pt.z*E.transmissionResolutionScale,Pt.w*E.transmissionResolutionScale);let _t=E.getRenderTarget(),bt=E.getActiveCubeFace(),Ut=E.getActiveMipmapLevel();E.setRenderTarget(xt),E.getClearColor(Y),it=E.getClearAlpha(),it<1&&E.setClearColor(16777215,.5),E.clear(),yn&&Rt.render(Z);let kt=E.toneMapping;E.toneMapping=ti;let ie=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),v.setupLightsView(H),Vt===!0&&et.setGlobalState(E.clippingPlanes,H),Wo(A,Z,H),Gt.updateMultisampleRenderTarget(xt),Gt.updateRenderTargetMipmap(xt),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let Kt=0,we=F.length;Kt<we;Kt++){let ge=F[Kt],{object:fe,geometry:qe,material:It,group:tn}=ge;if(It.side===Xe&&fe.layers.test(H.layers)){let ae=It.side;It.side=We,It.needsUpdate=!0,gh(fe,Z,H,qe,It,tn),It.side=ae,It.needsUpdate=!0,Lt=!0}}Lt===!0&&(Gt.updateMultisampleRenderTarget(xt),Gt.updateRenderTargetMipmap(xt))}E.setRenderTarget(_t,bt,Ut),E.setClearColor(Y,it),ie!==void 0&&(H.viewport=ie),E.toneMapping=kt}function Wo(A,F,Z){let H=F.isScene===!0?F.overrideMaterial:null;for(let q=0,xt=A.length;q<xt;q++){let Pt=A[q],{object:_t,geometry:bt,group:Ut}=Pt,kt=Pt.material;kt.allowOverride===!0&&H!==null&&(kt=H),_t.layers.test(Z.layers)&&gh(_t,F,Z,bt,kt,Ut)}}function gh(A,F,Z,H,q,xt){U!==null&&q.isNodeMaterial&&U.setObject(A,q),A.onBeforeRender(E,F,Z,H,q,xt),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(E,F,Z,H,A,xt),q.transparent===!0&&q.side===Xe&&q.forceSinglePass===!1?(q.side=We,q.needsUpdate=!0,E.renderBufferDirect(Z,F,H,q,A,xt),q.side=jn,q.needsUpdate=!0,E.renderBufferDirect(Z,F,H,q,A,xt),q.side=Xe):E.renderBufferDirect(Z,F,H,q,A,xt),A.onAfterRender(E,F,Z,H,q,xt)}function xh(A){let F=0;for(let Z of A)Z.texture!==null&&F++;return F}function Fr(A,F,Z){F.isScene!==!0&&(F=un);let H=Ot.get(A),q=v.state.lights,xt=v.state.shadowsArray,Pt=q.state.version,_t=nt.getParameters(A,q.state,xt,F,Z,v.state.lightProbeGridArray),bt=nt.getProgramCacheKey(_t),Ut=H.programs;H.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;let kt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;H.envMap=R.get(A.envMap||H.environment,kt),H.envMapRotation=H.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Ut===void 0&&(A.addEventListener("dispose",Yt),Ut=new Map,H.programs=Ut,H.programVariants=new Map);let ie=Ut.get(bt);if(ie!==void 0){if(H.currentProgram===ie&&H.lightsStateVersion===Pt)return vh(A,_t),ie}else _t.uniforms=nt.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,Z,_t),A.onBeforeCompile(_t,E),ie=nt.acquireProgram(_t,bt),Ut.set(bt,ie),H.uniforms=_t.uniforms;let Lt=H.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Lt.clippingPlanes=et.uniform),vh(A,_t),H.needsLights=Kp(A),H.lightsStateVersion=Pt,H.needsLights&&(Lt.ambientLightColor.value=q.state.ambient,Lt.sunLights.value=q.state.sun,Lt.sunLightShadows.value=q.state.sunShadow,Lt.directionalLights.value=q.state.directional,Lt.directionalLightShadows.value=q.state.directionalShadow,Lt.spotLights.value=q.state.spot,Lt.spotLightShadows.value=q.state.spotShadow,Lt.rectAreaLights.value=q.state.rectArea,Lt.ltc_1.value=q.state.rectAreaLTC1,Lt.ltc_2.value=q.state.rectAreaLTC2,Lt.pointLights.value=q.state.point,Lt.pointLightShadows.value=q.state.pointShadow,Lt.hemisphereLights.value=q.state.hemi,Lt.sunShadowMatrix.value=q.state.sunShadowMatrix,Lt.sunShadowCascade.value=q.state.sunShadowCascade,Lt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Lt.spotLightMatrix.value=q.state.spotLightMatrix,Lt.spotLightMap.value=q.state.spotLightMap,Lt.pointShadowMatrix.value=q.state.pointShadowMatrix),H.numLightProbeGrids=xh(v.state.lightProbeGridArray),H.currentProgram=ie,H.uniformsList=null,ie}function $p(A,F,Z,H,q){let xt=Ot.get(A),Pt=xt.currentProgram.id+","+H+","+q,_t=xt.programVariants.get(Pt);return _t===void 0?(_t=Fr(A,F,Z),xt.programVariants.set(Pt,_t)):(xt.currentProgram=_t,xt.uniformsList=null,xt.outputColorSpace=H,xt.toneMapping=q),_t}function _h(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=xr.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function vh(A,F){let Z=Ot.get(A);Z.outputColorSpace=F.outputColorSpace,Z.batching=F.batching,Z.batchingColor=F.batchingColor,Z.instancing=F.instancing,Z.instancingColor=F.instancingColor,Z.instancingMorph=F.instancingMorph,Z.skinning=F.skinning,Z.morphTargets=F.morphTargets,Z.morphNormals=F.morphNormals,Z.morphColors=F.morphColors,Z.morphTargetsCount=F.morphTargetsCount,Z.numClippingPlanes=F.numClippingPlanes,Z.numIntersection=F.numClipIntersection,Z.vertexAlphas=F.vertexAlphas,Z.vertexTangents=F.vertexTangents,Z.toneMapping=F.toneMapping}function Jp(A,F,Z,H,q){F.isScene!==!0&&(F=un),Gt.resetTextureUnits();let xt=F.fog,Pt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,_t=K===null?E.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:se.workingColorSpace,bt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ut=R.get(H.envMap||Pt,bt),kt=H.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ie=!!Z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Lt=!!Z.morphAttributes.position,Kt=!!Z.morphAttributes.normal,we=!!Z.morphAttributes.color,ge=ti;H.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ge=E.toneMapping);let fe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,qe=fe!==void 0?fe.length:0,It=Ot.get(H),tn=v.state.lights;if(Vt===!0&&(de===!0||A!==W)){let _e=A===W&&H.id===X;et.setState(H,A,_e)}let ae=!1,rs=!1;H.version===It.__version?It.needsLights&&It.lightsStateVersion!==tn.state.version||q.isBatchedMesh&&It.batching===!1||!q.isBatchedMesh&&It.batching===!0||q.isBatchedMesh&&It.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&It.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&It.instancing===!1||!q.isInstancedMesh&&It.instancing===!0||q.isSkinnedMesh&&It.skinning===!1||!q.isSkinnedMesh&&It.skinning===!0||q.isInstancedMesh&&It.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&It.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&It.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&It.instancingMorph===!1&&q.morphTexture!==null||It.envMap!==Ut||H.fog===!0&&It.fog!==xt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==et.numPlanes||It.numIntersection!==et.numIntersection)||It.vertexAlphas!==kt||It.vertexTangents!==ie||It.morphTargets!==Lt||It.morphNormals!==Kt||It.morphColors!==we||It.morphTargetsCount!==qe||It.numLightProbeGrids!==xh(v.state.lightProbeGridArray)?ae=!0:(It.outputColorSpace!==_t||It.toneMapping!==ge)&&(rs=!0):(ae=!0,It.__version=H.version);let Ye=It.currentProgram;(ae===!0||rs===!0)&&(Ye=rs===!0?$p(H,F,q,_t,ge):Fr(H,F,q),U&&H.isNodeMaterial&&U.onUpdateProgram(H,Ye,It));let Xo=!1,Ui=!1,os=!1,re=Ye.getUniforms(),ke=It.uniforms;if(mt.useProgram(Ye.program)&&(Xo=!0,Ui=!0,os=!0),H.id!==X&&(X=H.id,Ui=!0),Xo||W!==A){mt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),re.setValue(O,"projectionMatrix",A.projectionMatrix),re.setValue(O,"viewMatrix",A.matrixWorldInverse);let Ue=re.map.cameraPosition;Ue!==void 0&&Ue.setValue(O,Re.setFromMatrixPosition(A.matrixWorld)),ye.logarithmicDepthBuffer&&re.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&re.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),W!==A&&(W=A,Ui=!0,os=!0)}if(It.needsLights&&(tn.state.sunShadowMap.length>0&&re.setValue(O,"sunShadowMap",tn.state.sunShadowMap,Gt),tn.state.directionalShadowMap.length>0&&re.setValue(O,"directionalShadowMap",tn.state.directionalShadowMap,Gt),tn.state.spotShadowMap.length>0&&re.setValue(O,"spotShadowMap",tn.state.spotShadowMap,Gt),tn.state.pointShadowMap.length>0&&re.setValue(O,"pointShadowMap",tn.state.pointShadowMap,Gt)),q.isSkinnedMesh){re.setOptional(O,q,"bindMatrix"),re.setOptional(O,q,"bindMatrixInverse");let _e=q.skeleton;_e&&(_e.boneTexture===null&&_e.computeBoneTexture(),re.setValue(O,"boneTexture",_e.boneTexture,Gt))}q.isBatchedMesh&&(re.setOptional(O,q,"batchingTexture"),re.setValue(O,"batchingTexture",q._matricesTexture,Gt),re.setOptional(O,q,"batchingIdTexture"),re.setValue(O,"batchingIdTexture",q._indirectTexture,Gt),re.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&re.setValue(O,"batchingColorTexture",q._colorsTexture,Gt));let Dn=Z.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&L.update(q,Z,Ye),(Ui||It.receiveShadow!==q.receiveShadow)&&(It.receiveShadow=q.receiveShadow,re.setValue(O,"receiveShadow",q.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&(ke.envMapIntensity.value=F.environmentIntensity),ke.dfgLUT!==void 0&&(ke.dfgLUT.value=Lx()),Ui){if(re.setValue(O,"toneMappingExposure",E.toneMappingExposure),It.needsLights&&Zp(ke,os),xt&&H.fog===!0&&ht.refreshFogUniforms(ke,xt),ht.refreshMaterialUniforms(ke,H,V,ct,v.state.transmissionRenderTarget[A.id]),It.needsLights&&It.numLightProbeGrids>0){let _e=w,Ue=0;for(let Wn of v.state.lightProbeGridArray)Wn.texture!==null&&(_e.textures[Ue]=Wn.texture,_e.min[Ue]=Wn.boundingBox.min,_e.max[Ue]=Wn.boundingBox.max,_e.resolution[Ue]=Wn.resolution,_e.intensity[Ue]=Wn.intensity,Ue++);for(let Wn in _e)_e[Wn].length=Ue;ke.probesSH.value=_e.textures,ke.probesMin.value=_e.min,ke.probesMax.value=_e.max,ke.probesResolution.value=_e.resolution,ke.probesIntensity.value=_e.intensity}xr.upload(O,_h(It),ke,Gt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(xr.upload(O,_h(It),ke,Gt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&re.setValue(O,"center",q.center),re.setValue(O,"modelViewMatrix",q.modelViewMatrix),re.setValue(O,"normalMatrix",q.normalMatrix),re.setValue(O,"modelMatrix",q.matrixWorld),H.uniformsGroups!==void 0){let _e=H.uniformsGroups;for(let Ue=0,Wn=_e.length;Ue<Wn;Ue++){let yh=_e[Ue];Mt.update(yh,Ye),Mt.bind(yh,Ye)}}return Ye}function Zp(A,F){A.ambientLightColor.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function Kp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(A,F,Z){let H=Ot.get(A);H.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ot.get(A.texture).__webglTexture=F,Ot.get(A.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Z,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let Z=Ot.get(A);Z.__webglFramebuffer=F,Z.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,Z=0){K=A,$=F,z=Z;let H=null,q=!1,xt=!1;if(A){let _t=Ot.get(A);if(_t.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(O.FRAMEBUFFER,_t.__webglFramebuffer),J.copy(A.viewport),Q.copy(A.scissor),Et=A.scissorTest,mt.viewport(J),mt.scissor(Q),mt.setScissorTest(Et),X=-1;return}else if(_t.__webglFramebuffer===void 0)Gt.setupRenderTarget(A);else if(_t.__hasExternalTextures)Gt.rebindTextures(A,Ot.get(A.texture).__webglTexture,Ot.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let kt=A.depthTexture;if(_t.__boundDepthTexture!==kt){if(kt!==null&&Ot.has(kt)&&(A.width!==kt.image.width||A.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(A)}}let bt=A.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(xt=!0);let Ut=Ot.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ut[F])?H=Ut[F][Z]:H=Ut[F],q=!0):A.samples>0&&Gt.useMultisampledRTT(A)===!1?H=Ot.get(A).__webglMultisampledFramebuffer:Array.isArray(Ut)?H=Ut[Z]:H=Ut,J.copy(A.viewport),Q.copy(A.scissor),Et=A.scissorTest}else J.copy(dt).multiplyScalar(V).round(),Q.copy(lt).multiplyScalar(V).round(),Et=Ct;if(Z!==0&&(H=I),mt.bindFramebuffer(O.FRAMEBUFFER,H)&&mt.drawBuffers(A,H),mt.viewport(J),mt.scissor(Q),mt.setScissorTest(Et),q){let _t=Ot.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,_t.__webglTexture,Z)}else if(xt){let _t=F;for(let bt=0;bt<A.textures.length;bt++){let Ut=Ot.get(A.textures[bt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+bt,Ut.__webglTexture,Z,_t)}}else if(A!==null&&Z!==0){let _t=Ot.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_t.__webglTexture,Z)}X=-1};function Mh(A){let F=Ot.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=ye.textureFormatReadable(A.format),F.__typeReadable=ye.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,Z,H,q,xt,Pt,_t=0){if(!(A&&A.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Ot.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pt!==void 0&&(bt=bt[Pt]),Array.isArray(bt)&&(bt=bt[0]),bt){let Ut=mt.getBoundFramebuffer(O.READ_FRAMEBUFFER);mt.bindFramebuffer(O.READ_FRAMEBUFFER,bt);try{let kt=A.textures[_t],ie=kt.format,Lt=kt.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+_t);let Kt=Mh(kt);if(Kt.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-H&&Z>=0&&Z<=A.height-q&&O.readPixels(F,Z,H,q,ut.convert(ie),ut.convert(Lt),xt)}finally{mt.bindFramebuffer(O.READ_FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(A,F,Z,H,q,xt,Pt,_t=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Ot.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pt!==void 0&&(bt=bt[Pt]),Array.isArray(bt)&&(bt=bt[0]),bt)if(F>=0&&F<=A.width-H&&Z>=0&&Z<=A.height-q){let Ut=mt.getBoundFramebuffer(O.READ_FRAMEBUFFER);mt.bindFramebuffer(O.READ_FRAMEBUFFER,bt);let kt=A.textures[_t],ie=kt.format,Lt=kt.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+_t);let Kt=Mh(kt);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let we=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,we),O.bufferData(O.PIXEL_PACK_BUFFER,xt.byteLength,O.STREAM_READ),O.readPixels(F,Z,H,q,ut.convert(ie),ut.convert(Lt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(O.READ_FRAMEBUFFER,Ut);let ge=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Bd(O,ge,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,we),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,xt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(we),O.deleteSync(ge),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,Z=0){let H=Math.pow(2,-Z),q=Math.floor(A.image.width*H),xt=Math.floor(A.image.height*H),Pt=F!==null?F.x:0,_t=F!==null?F.y:0;Gt.setTexture2D(A,0),mt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Z,0,0,Pt,_t,q,xt),mt.unbindTexture()},this.copyTextureToTexture=function(A,F,Z=null,H=null,q=0,xt=0){let Pt,_t,bt,Ut,kt,ie,Lt,Kt,we,ge=A.isCompressedTexture?A.mipmaps[xt]:A.image;if(Z!==null)Pt=Z.max.x-Z.min.x,_t=Z.max.y-Z.min.y,bt=Z.isBox3?Z.max.z-Z.min.z:1,Ut=Z.min.x,kt=Z.min.y,ie=Z.isBox3?Z.min.z:0;else{let re=Math.pow(2,-q);Pt=Math.floor(A.width*re),_t=Math.floor(A.height*re),A.isDataArrayTexture?bt=ge.depth:A.isData3DTexture?bt=Math.floor(ge.depth*re):bt=1,Ut=0,kt=0,ie=0}H!==null?(Lt=H.x,Kt=H.y,we=H.z):(Lt=0,Kt=0,we=0);let fe=ut.convert(F.format),qe=ut.convert(F.type),It;F.isData3DTexture?(Gt.setTexture3D(F,0),It=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Gt.setTexture2DArray(F,0),It=O.TEXTURE_2D_ARRAY):(Gt.setTexture2D(F,0),It=O.TEXTURE_2D),mt.activeTexture(O.TEXTURE0),mt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),mt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),mt.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let tn=mt.getParameter(O.UNPACK_ROW_LENGTH),ae=mt.getParameter(O.UNPACK_IMAGE_HEIGHT),rs=mt.getParameter(O.UNPACK_SKIP_PIXELS),Ye=mt.getParameter(O.UNPACK_SKIP_ROWS),Xo=mt.getParameter(O.UNPACK_SKIP_IMAGES);mt.pixelStorei(O.UNPACK_ROW_LENGTH,ge.width),mt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ge.height),mt.pixelStorei(O.UNPACK_SKIP_PIXELS,Ut),mt.pixelStorei(O.UNPACK_SKIP_ROWS,kt),mt.pixelStorei(O.UNPACK_SKIP_IMAGES,ie);let Ui=A.isDataArrayTexture||A.isData3DTexture,os=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let re=Ot.get(A),ke=Ot.get(F),Dn=Ot.get(re.__renderTarget),_e=Ot.get(ke.__renderTarget);mt.bindFramebuffer(O.READ_FRAMEBUFFER,Dn.__webglFramebuffer),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Ue=0;Ue<bt;Ue++)Ui&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ot.get(A).__webglTexture,q,ie+Ue),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ot.get(F).__webglTexture,xt,we+Ue)),O.blitFramebuffer(Ut,kt,Ut+Pt,kt+_t,Lt,Kt,Lt+Pt,Kt+_t,O.DEPTH_BUFFER_BIT,O.NEAREST);mt.bindFramebuffer(O.READ_FRAMEBUFFER,null),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||Ot.has(A)){let re=Ot.get(A),ke=Ot.get(F);mt.bindFramebuffer(O.READ_FRAMEBUFFER,B),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,k);for(let Dn=0;Dn<bt;Dn++)Ui?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,re.__webglTexture,q,ie+Dn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,re.__webglTexture,q),os?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ke.__webglTexture,xt,we+Dn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ke.__webglTexture,xt),q!==0?O.blitFramebuffer(Ut,kt,Ut+Pt,kt+_t,Lt,Kt,Lt+Pt,Kt+_t,O.COLOR_BUFFER_BIT,O.NEAREST):os?O.copyTexSubImage3D(It,xt,Lt,Kt,we+Dn,Ut,kt,Pt,_t):O.copyTexSubImage2D(It,xt,Lt,Kt,Ut,kt,Pt,_t);mt.bindFramebuffer(O.READ_FRAMEBUFFER,null),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else os?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(It,xt,Lt,Kt,we,Pt,_t,bt,fe,qe,ge.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(It,xt,Lt,Kt,we,ge.width,ge.height,bt,fe,ge.data):O.texSubImage3D(It,xt,Lt,Kt,we,Pt,_t,bt,fe,qe,ge):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,xt,Lt,Kt,Pt,_t,fe,qe,ge.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,xt,Lt,Kt,ge.width,ge.height,fe,ge.data):O.texSubImage2D(O.TEXTURE_2D,xt,Lt,Kt,Pt,_t,fe,qe,ge);mt.pixelStorei(O.UNPACK_ROW_LENGTH,tn),mt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ae),mt.pixelStorei(O.UNPACK_SKIP_PIXELS,rs),mt.pixelStorei(O.UNPACK_SKIP_ROWS,Ye),mt.pixelStorei(O.UNPACK_SKIP_IMAGES,Xo),xt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(It),mt.unbindTexture()},this.initRenderTarget=function(A){Ot.get(A).__webglFramebuffer===void 0&&Gt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Gt.setTextureCube(A,0):A.isData3DTexture?Gt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Gt.setTexture2DArray(A,0):Gt.setTexture2D(A,0),mt.unbindTexture()},this.resetState=function(){$=0,z=0,K=null,mt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var Ff=173.1446326846693,si=14959787069098932e-8;var oe=.017453292519943295,Tf=.26179938779914946,Ai=57.29577951308232,Of=3.819718634205488;var Dx=365.24217,Ef=new Date("2000-01-01T12:00:00Z"),Si=2*Math.PI,qi=3600*(180/Math.PI),yr=484813681109536e-20,Bf=10800*60,Nx=2*Bf,Rf=7292115e-11,Ux=Bf/Math.PI,Fx=-.17-5*Math.log10(Ux);var Uu=24*3600,j4=Uu*1e3,Ox=.9972695717592592,Bx=695700,t5=Bx/si,uc=.996647180302104,zx=uc*uc,hc=6378.1366,kx=hc/si,e5=hc*uc,Vx=6371,Gx=88,n5=Vx+Gx,Hx=1738.1,i5=Hx/si;var Wx=1736,s5=Wx/si,r5=34/60,Fu=81.30056,Ou=.0002959122082855911;var Xx=8887692390113509e-25;var mu=2825345909524226e-22,gu=8459715185680659e-23,xu=1292024916781969e-23,_u=1524358900784276e-23;var o5=Xx/Fu;function dc(i){if(i!==!0&&i!==!1)throw console.trace(),`Value is not boolean: ${i}`;return i}function Ee(i){if(!Number.isFinite(i))throw console.trace(),`Value is not a finite number: ${i}`;return i}function Mr(i){return i-Math.floor(i)}function qx(i,t){let e=i.x*i.x+i.y*i.y+i.z*i.z;if(Math.abs(e)<1e-8)throw"AngleBetween: first vector is too short.";let n=t.x*t.x+t.y*t.y+t.z*t.z;if(Math.abs(n)<1e-8)throw"AngleBetween: second vector is too short.";let s=(i.x*t.x+i.y*t.y+i.z*t.z)/Math.sqrt(e*n);return s<=-1?180:s>=1?0:Ai*Math.acos(s)}var At;(function(i){i.Sun="Sun",i.Moon="Moon",i.Mercury="Mercury",i.Venus="Venus",i.Earth="Earth",i.Mars="Mars",i.Jupiter="Jupiter",i.Saturn="Saturn",i.Uranus="Uranus",i.Neptune="Neptune",i.Pluto="Pluto",i.SSB="SSB",i.EMB="EMB",i.Star1="Star1",i.Star2="Star2",i.Star3="Star3",i.Star4="Star4",i.Star5="Star5",i.Star6="Star6",i.Star7="Star7",i.Star8="Star8"})(At||(At={}));var Yx=[At.Star1,At.Star2,At.Star3,At.Star4,At.Star5,At.Star6,At.Star7,At.Star8],$x=[{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0}];function Jx(i){let t=Yx.indexOf(i);return t>=0?$x[t]:null}function Bu(i){let t=Jx(i);return t&&t.dist>0?t:null}var cn;(function(i){i[i.From2000=0]="From2000",i[i.Into2000=1]="Into2000"})(cn||(cn={}));var wi={Mercury:[[[[4.40250710144,0,0],[.40989414977,1.48302034195,26087.9031415742],[.050462942,4.47785489551,52175.8062831484],[.00855346844,1.16520322459,78263.70942472259],[.00165590362,4.11969163423,104351.61256629678],[.00034561897,.77930768443,130439.51570787099],[7583476e-11,3.71348404924,156527.41884944518]],[[26087.90313685529,0,0],[.01131199811,6.21874197797,26087.9031415742],[.00292242298,3.04449355541,52175.8062831484],[.00075775081,6.08568821653,78263.70942472259],[.00019676525,2.80965111777,104351.61256629678]]],[[[.11737528961,1.98357498767,26087.9031415742],[.02388076996,5.03738959686,52175.8062831484],[.01222839532,3.14159265359,0],[.0054325181,1.79644363964,78263.70942472259],[.0012977877,4.83232503958,104351.61256629678],[.00031866927,1.58088495658,130439.51570787099],[7963301e-11,4.60972126127,156527.41884944518]],[[.00274646065,3.95008450011,26087.9031415742],[.00099737713,3.14159265359,0]]],[[[.39528271651,0,0],[.07834131818,6.19233722598,26087.9031415742],[.00795525558,2.95989690104,52175.8062831484],[.00121281764,6.01064153797,78263.70942472259],[.00021921969,2.77820093972,104351.61256629678],[4354065e-11,5.82894543774,130439.51570787099]],[[.0021734774,4.65617158665,26087.9031415742],[.00044141826,1.42385544001,52175.8062831484]]]],Venus:[[[[3.17614666774,0,0],[.01353968419,5.59313319619,10213.285546211],[.00089891645,5.30650047764,20426.571092422],[5477194e-11,4.41630661466,7860.4193924392],[3455741e-11,2.6996444782,11790.6290886588],[2372061e-11,2.99377542079,3930.2096962196],[1317168e-11,5.18668228402,26.2983197998],[1664146e-11,4.25018630147,1577.3435424478],[1438387e-11,4.15745084182,9683.5945811164],[1200521e-11,6.15357116043,30639.856638633]],[[10213.28554621638,0,0],[.00095617813,2.4640651111,10213.285546211],[7787201e-11,.6247848222,20426.571092422]]],[[[.05923638472,.26702775812,10213.285546211],[.00040107978,1.14737178112,20426.571092422],[.00032814918,3.14159265359,0]],[[.00287821243,1.88964962838,10213.285546211]]],[[[.72334820891,0,0],[.00489824182,4.02151831717,10213.285546211],[1658058e-11,4.90206728031,20426.571092422],[1378043e-11,1.12846591367,11790.6290886588],[1632096e-11,2.84548795207,7860.4193924392],[498395e-11,2.58682193892,9683.5945811164],[221985e-11,2.01346696541,19367.1891622328],[237454e-11,2.55136053886,15720.8387848784]],[[.00034551041,.89198706276,10213.285546211]]]],Earth:[[[[1.75347045673,0,0],[.03341656453,4.66925680415,6283.0758499914],[.00034894275,4.62610242189,12566.1516999828],[3417572e-11,2.82886579754,3.523118349],[3497056e-11,2.74411783405,5753.3848848968],[3135899e-11,3.62767041756,77713.7714681205],[2676218e-11,4.41808345438,7860.4193924392],[2342691e-11,6.13516214446,3930.2096962196],[1273165e-11,2.03709657878,529.6909650946],[1324294e-11,.74246341673,11506.7697697936],[901854e-11,2.04505446477,26.2983197998],[1199167e-11,1.10962946234,1577.3435424478],[857223e-11,3.50849152283,398.1490034082],[779786e-11,1.17882681962,5223.6939198022],[99025e-10,5.23268072088,5884.9268465832],[753141e-11,2.53339052847,5507.5532386674],[505267e-11,4.58292599973,18849.2275499742],[492392e-11,4.20505711826,775.522611324],[356672e-11,2.91954114478,.0673103028],[284125e-11,1.89869240932,796.2980068164],[242879e-11,.34481445893,5486.777843175],[317087e-11,5.84901948512,11790.6290886588],[271112e-11,.31486255375,10977.078804699],[206217e-11,4.80646631478,2544.3144198834],[205478e-11,1.86953770281,5573.1428014331],[202318e-11,2.45767790232,6069.7767545534],[126225e-11,1.08295459501,20.7753954924],[155516e-11,.83306084617,213.299095438]],[[6283.0758499914,0,0],[.00206058863,2.67823455808,6283.0758499914],[4303419e-11,2.63512233481,12566.1516999828]],[[8721859e-11,1.07253635559,6283.0758499914]]],[[],[[.00227777722,3.4137662053,6283.0758499914],[3805678e-11,3.37063423795,12566.1516999828]]],[[[1.00013988784,0,0],[.01670699632,3.09846350258,6283.0758499914],[.00013956024,3.05524609456,12566.1516999828],[308372e-10,5.19846674381,77713.7714681205],[1628463e-11,1.17387558054,5753.3848848968],[1575572e-11,2.84685214877,7860.4193924392],[924799e-11,5.45292236722,11506.7697697936],[542439e-11,4.56409151453,3930.2096962196],[47211e-10,3.66100022149,5884.9268465832],[85831e-11,1.27079125277,161000.6857376741],[57056e-11,2.01374292245,83996.84731811189],[55736e-11,5.2415979917,71430.69561812909],[174844e-11,3.01193636733,18849.2275499742],[243181e-11,4.2734953079,11790.6290886588]],[[.00103018607,1.10748968172,6283.0758499914],[1721238e-11,1.06442300386,12566.1516999828]],[[4359385e-11,5.78455133808,6283.0758499914]]]],Mars:[[[[6.20347711581,0,0],[.18656368093,5.0503710027,3340.6124266998],[.01108216816,5.40099836344,6681.2248533996],[.00091798406,5.75478744667,10021.8372800994],[.00027744987,5.97049513147,3.523118349],[.00010610235,2.93958560338,2281.2304965106],[.00012315897,.84956094002,2810.9214616052],[8926784e-11,4.15697846427,.0172536522],[8715691e-11,6.11005153139,13362.4497067992],[6797556e-11,.36462229657,398.1490034082],[7774872e-11,3.33968761376,5621.8429232104],[3575078e-11,1.6618650571,2544.3144198834],[4161108e-11,.22814971327,2942.4634232916],[3075252e-11,.85696614132,191.4482661116],[2628117e-11,.64806124465,3337.0893083508],[2937546e-11,6.07893711402,.0673103028],[2389414e-11,5.03896442664,796.2980068164],[2579844e-11,.02996736156,3344.1355450488],[1528141e-11,1.14979301996,6151.533888305],[1798806e-11,.65634057445,529.6909650946],[1264357e-11,3.62275122593,5092.1519581158],[1286228e-11,3.06796065034,2146.1654164752],[1546404e-11,2.91579701718,1751.539531416],[1024902e-11,3.69334099279,8962.4553499102],[891566e-11,.18293837498,16703.062133499],[858759e-11,2.4009381194,2914.0142358238],[832715e-11,2.46418619474,3340.5951730476],[83272e-10,4.49495782139,3340.629680352],[712902e-11,3.66335473479,1059.3819301892],[748723e-11,3.82248614017,155.4203994342],[723861e-11,.67497311481,3738.761430108],[635548e-11,2.92182225127,8432.7643848156],[655162e-11,.48864064125,3127.3133312618],[550474e-11,3.81001042328,.9803210682],[55275e-10,4.47479317037,1748.016413067],[425966e-11,.55364317304,6283.0758499914],[415131e-11,.49662285038,213.299095438],[472167e-11,3.62547124025,1194.4470102246],[306551e-11,.38052848348,6684.7479717486],[312141e-11,.99853944405,6677.7017350506],[293198e-11,4.22131299634,20.7753954924],[302375e-11,4.48618007156,3532.0606928114],[274027e-11,.54222167059,3340.545116397],[281079e-11,5.88163521788,1349.8674096588],[231183e-11,1.28242156993,3870.3033917944],[283602e-11,5.7688543494,3149.1641605882],[236117e-11,5.75503217933,3333.498879699],[274033e-11,.13372524985,3340.6797370026],[299395e-11,2.78323740866,6254.6266625236]],[[3340.61242700512,0,0],[.01457554523,3.60433733236,3340.6124266998],[.00168414711,3.92318567804,6681.2248533996],[.00020622975,4.26108844583,10021.8372800994],[3452392e-11,4.7321039319,3.523118349],[2586332e-11,4.60670058555,13362.4497067992],[841535e-11,4.45864030426,2281.2304965106]],[[.00058152577,2.04961712429,3340.6124266998],[.00013459579,2.45738706163,6681.2248533996]]],[[[.03197134986,3.76832042431,3340.6124266998],[.00298033234,4.10616996305,6681.2248533996],[.00289104742,0,0],[.00031365539,4.4465105309,10021.8372800994],[34841e-9,4.7881254926,13362.4497067992]],[[.00217310991,6.04472194776,3340.6124266998],[.00020976948,3.14159265359,0],[.00012834709,1.60810667915,6681.2248533996]]],[[[1.53033488271,0,0],[.1418495316,3.47971283528,3340.6124266998],[.00660776362,3.81783443019,6681.2248533996],[.00046179117,4.15595316782,10021.8372800994],[8109733e-11,5.55958416318,2810.9214616052],[7485318e-11,1.77239078402,5621.8429232104],[5523191e-11,1.3643630377,2281.2304965106],[382516e-10,4.49407183687,13362.4497067992],[2306537e-11,.09081579001,2544.3144198834],[1999396e-11,5.36059617709,3337.0893083508],[2484394e-11,4.9254563992,2942.4634232916],[1960195e-11,4.74249437639,3344.1355450488],[1167119e-11,2.11260868341,5092.1519581158],[1102816e-11,5.00908403998,398.1490034082],[899066e-11,4.40791133207,529.6909650946],[992252e-11,5.83861961952,6151.533888305],[807354e-11,2.10217065501,1059.3819301892],[797915e-11,3.44839203899,796.2980068164],[740975e-11,1.49906336885,2146.1654164752]],[[.01107433345,2.03250524857,3340.6124266998],[.00103175887,2.37071847807,6681.2248533996],[128772e-9,0,0],[.0001081588,2.70888095665,10021.8372800994]],[[.00044242249,.47930604954,3340.6124266998],[8138042e-11,.86998389204,6681.2248533996]]]],Jupiter:[[[[.59954691494,0,0],[.09695898719,5.06191793158,529.6909650946],[.00573610142,1.44406205629,7.1135470008],[.00306389205,5.41734730184,1059.3819301892],[.00097178296,4.14264726552,632.7837393132],[.00072903078,3.64042916389,522.5774180938],[.00064263975,3.41145165351,103.0927742186],[.00039806064,2.29376740788,419.4846438752],[.00038857767,1.27231755835,316.3918696566],[.00027964629,1.7845459182,536.8045120954],[.0001358973,5.7748104079,1589.0728952838],[8246349e-11,3.5822792584,206.1855484372],[8768704e-11,3.63000308199,949.1756089698],[7368042e-11,5.0810119427,735.8765135318],[626315e-10,.02497628807,213.299095438],[6114062e-11,4.51319998626,1162.4747044078],[4905396e-11,1.32084470588,110.2063212194],[5305285e-11,1.30671216791,14.2270940016],[5305441e-11,4.18625634012,1052.2683831884],[4647248e-11,4.69958103684,3.9321532631],[3045023e-11,4.31676431084,426.598190876],[2609999e-11,1.56667394063,846.0828347512],[2028191e-11,1.06376530715,3.1813937377],[1764763e-11,2.14148655117,1066.49547719],[1722972e-11,3.88036268267,1265.5674786264],[1920945e-11,.97168196472,639.897286314],[1633223e-11,3.58201833555,515.463871093],[1431999e-11,4.29685556046,625.6701923124],[973272e-11,4.09764549134,95.9792272178]],[[529.69096508814,0,0],[.00489503243,4.2208293947,529.6909650946],[.00228917222,6.02646855621,7.1135470008],[.00030099479,4.54540782858,1059.3819301892],[.0002072092,5.45943156902,522.5774180938],[.00012103653,.16994816098,536.8045120954],[6067987e-11,4.42422292017,103.0927742186],[5433968e-11,3.98480737746,419.4846438752],[4237744e-11,5.89008707199,14.2270940016]],[[.00047233601,4.32148536482,7.1135470008],[.00030649436,2.929777887,529.6909650946],[.00014837605,3.14159265359,0]]],[[[.02268615702,3.55852606721,529.6909650946],[.00109971634,3.90809347197,1059.3819301892],[.00110090358,0,0],[8101428e-11,3.60509572885,522.5774180938],[6043996e-11,4.25883108339,1589.0728952838],[6437782e-11,.30627119215,536.8045120954]],[[.00078203446,1.52377859742,529.6909650946]]],[[[5.20887429326,0,0],[.25209327119,3.49108639871,529.6909650946],[.00610599976,3.84115365948,1059.3819301892],[.00282029458,2.57419881293,632.7837393132],[.00187647346,2.07590383214,522.5774180938],[.00086792905,.71001145545,419.4846438752],[.00072062974,.21465724607,536.8045120954],[.00065517248,5.9799588479,316.3918696566],[.00029134542,1.67759379655,103.0927742186],[.00030135335,2.16132003734,949.1756089698],[.00023453271,3.54023522184,735.8765135318],[.00022283743,4.19362594399,1589.0728952838],[.00023947298,.2745803748,7.1135470008],[.00013032614,2.96042965363,1162.4747044078],[970336e-10,1.90669633585,206.1855484372],[.00012749023,2.71550286592,1052.2683831884],[7057931e-11,2.18184839926,1265.5674786264],[6137703e-11,6.26418240033,846.0828347512],[2616976e-11,2.00994012876,1581.959348283]],[[.0127180152,2.64937512894,529.6909650946],[.00061661816,3.00076460387,1059.3819301892],[.00053443713,3.89717383175,522.5774180938],[.00031185171,4.88276958012,536.8045120954],[.00041390269,0,0]]]],Saturn:[[[[.87401354025,0,0],[.11107659762,3.96205090159,213.299095438],[.01414150957,4.58581516874,7.1135470008],[.00398379389,.52112032699,206.1855484372],[.00350769243,3.30329907896,426.598190876],[.00206816305,.24658372002,103.0927742186],[792713e-9,3.84007056878,220.4126424388],[.00023990355,4.66976924553,110.2063212194],[.00016573588,.43719228296,419.4846438752],[.00014906995,5.76903183869,316.3918696566],[.0001582029,.93809155235,632.7837393132],[.00014609559,1.56518472,3.9321532631],[.00013160301,4.44891291899,14.2270940016],[.00015053543,2.71669915667,639.897286314],[.00013005299,5.98119023644,11.0457002639],[.00010725067,3.12939523827,202.2533951741],[5863206e-11,.23656938524,529.6909650946],[5227757e-11,4.20783365759,3.1813937377],[6126317e-11,1.76328667907,277.0349937414],[5019687e-11,3.17787728405,433.7117378768],[459255e-10,.61977744975,199.0720014364],[4005867e-11,2.24479718502,63.7358983034],[2953796e-11,.98280366998,95.9792272178],[387367e-10,3.22283226966,138.5174968707],[2461186e-11,2.03163875071,735.8765135318],[3269484e-11,.77492638211,949.1756089698],[1758145e-11,3.2658010994,522.5774180938],[1640172e-11,5.5050445305,846.0828347512],[1391327e-11,4.02333150505,323.5054166574],[1580648e-11,4.37265307169,309.2783226558],[1123498e-11,2.83726798446,415.5524906121],[1017275e-11,3.71700135395,227.5261894396],[848642e-11,3.1915017083,209.3669421749]],[[213.2990952169,0,0],[.01297370862,1.82834923978,213.299095438],[.00564345393,2.88499717272,7.1135470008],[.00093734369,1.06311793502,426.598190876],[.00107674962,2.27769131009,206.1855484372],[.00040244455,2.04108104671,220.4126424388],[.00019941774,1.2795439047,103.0927742186],[.00010511678,2.7488034213,14.2270940016],[6416106e-11,.38238295041,639.897286314],[4848994e-11,2.43037610229,419.4846438752],[4056892e-11,2.92133209468,110.2063212194],[3768635e-11,3.6496533078,3.9321532631]],[[.0011644133,1.17988132879,7.1135470008],[.00091841837,.0732519584,213.299095438],[.00036661728,0,0],[.00015274496,4.06493179167,206.1855484372]]],[[[.04330678039,3.60284428399,213.299095438],[.00240348302,2.85238489373,426.598190876],[.00084745939,0,0],[.00030863357,3.48441504555,220.4126424388],[.00034116062,.57297307557,206.1855484372],[.0001473407,2.11846596715,639.897286314],[9916667e-11,5.79003188904,419.4846438752],[6993564e-11,4.7360468972,7.1135470008],[4807588e-11,5.43305312061,316.3918696566]],[[.00198927992,4.93901017903,213.299095438],[.00036947916,3.14159265359,0],[.00017966989,.5197943111,426.598190876]]],[[[9.55758135486,0,0],[.52921382865,2.39226219573,213.299095438],[.01873679867,5.2354960466,206.1855484372],[.01464663929,1.64763042902,426.598190876],[.00821891141,5.93520042303,316.3918696566],[.00547506923,5.0153261898,103.0927742186],[.0037168465,2.27114821115,220.4126424388],[.00361778765,3.13904301847,7.1135470008],[.00140617506,5.70406606781,632.7837393132],[.00108974848,3.29313390175,110.2063212194],[.00069006962,5.94099540992,419.4846438752],[.00061053367,.94037691801,639.897286314],[.00048913294,1.55733638681,202.2533951741],[.00034143772,.19519102597,277.0349937414],[.00032401773,5.47084567016,949.1756089698],[.00020936596,.46349251129,735.8765135318],[9796004e-11,5.20477537945,1265.5674786264],[.00011993338,5.98050967385,846.0828347512],[208393e-9,1.52102476129,433.7117378768],[.00015298404,3.0594381494,529.6909650946],[6465823e-11,.17732249942,1052.2683831884],[.00011380257,1.7310542704,522.5774180938],[3419618e-11,4.94550542171,1581.959348283]],[[.0618298134,.2584351148,213.299095438],[.00506577242,.71114625261,206.1855484372],[.00341394029,5.79635741658,426.598190876],[.00188491195,.47215589652,220.4126424388],[.00186261486,3.14159265359,0],[.00143891146,1.40744822888,7.1135470008]],[[.00436902572,4.78671677509,213.299095438]]]],Uranus:[[[[5.48129294297,0,0],[.09260408234,.89106421507,74.7815985673],[.01504247898,3.6271926092,1.4844727083],[.00365981674,1.89962179044,73.297125859],[.00272328168,3.35823706307,149.5631971346],[.00070328461,5.39254450063,63.7358983034],[.00068892678,6.09292483287,76.2660712756],[.00061998615,2.26952066061,2.9689454166],[.00061950719,2.85098872691,11.0457002639],[.0002646877,3.14152083966,71.8126531507],[.00025710476,6.11379840493,454.9093665273],[.0002107885,4.36059339067,148.0787244263],[.00017818647,1.74436930289,36.6485629295],[.00014613507,4.73732166022,3.9321532631],[.00011162509,5.8268179635,224.3447957019],[.0001099791,.48865004018,138.5174968707],[9527478e-11,2.95516862826,35.1640902212],[7545601e-11,5.236265824,109.9456887885],[4220241e-11,3.23328220918,70.8494453042],[40519e-9,2.277550173,151.0476698429],[3354596e-11,1.0654900738,4.4534181249],[2926718e-11,4.62903718891,9.5612275556],[349034e-10,5.48306144511,146.594251718],[3144069e-11,4.75199570434,77.7505439839],[2922333e-11,5.35235361027,85.8272988312],[2272788e-11,4.36600400036,70.3281804424],[2051219e-11,1.51773566586,.1118745846],[2148602e-11,.60745949945,38.1330356378],[1991643e-11,4.92437588682,277.0349937414],[1376226e-11,2.04283539351,65.2203710117],[1666902e-11,3.62744066769,380.12776796],[1284107e-11,3.11347961505,202.2533951741],[1150429e-11,.93343589092,3.1813937377],[1533221e-11,2.58594681212,52.6901980395],[1281604e-11,.54271272721,222.8603229936],[1372139e-11,4.19641530878,111.4301614968],[1221029e-11,.1990065003,108.4612160802],[946181e-11,1.19253165736,127.4717966068],[1150989e-11,4.17898916639,33.6796175129]],[[74.7815986091,0,0],[.00154332863,5.24158770553,74.7815985673],[.00024456474,1.71260334156,1.4844727083],[9258442e-11,.4282973235,11.0457002639],[8265977e-11,1.50218091379,63.7358983034],[915016e-10,1.41213765216,149.5631971346]]],[[[.01346277648,2.61877810547,74.7815985673],[623414e-9,5.08111189648,149.5631971346],[.00061601196,3.14159265359,0],[9963722e-11,1.61603805646,76.2660712756],[992616e-10,.57630380333,73.297125859]],[[.00034101978,.01321929936,74.7815985673]]],[[[19.21264847206,0,0],[.88784984413,5.60377527014,74.7815985673],[.03440836062,.32836099706,73.297125859],[.0205565386,1.7829515933,149.5631971346],[.0064932241,4.52247285911,76.2660712756],[.00602247865,3.86003823674,63.7358983034],[.00496404167,1.40139935333,454.9093665273],[.00338525369,1.58002770318,138.5174968707],[.00243509114,1.57086606044,71.8126531507],[.00190522303,1.99809394714,1.4844727083],[.00161858838,2.79137786799,148.0787244263],[.00143706183,1.38368544947,11.0457002639],[.00093192405,.17437220467,36.6485629295],[.00071424548,4.24509236074,224.3447957019],[.00089806014,3.66105364565,109.9456887885],[.00039009723,1.66971401684,70.8494453042],[.00046677296,1.39976401694,35.1640902212],[.00039025624,3.36234773834,277.0349937414],[.00036755274,3.88649278513,146.594251718],[.00030348723,.70100838798,151.0476698429],[.00029156413,3.180563367,77.7505439839],[.00022637073,.72518687029,529.6909650946],[.00011959076,1.7504339214,984.6003316219],[.00025620756,5.25656086672,380.12776796]],[[.01479896629,3.67205697578,74.7815985673]]]],Neptune:[[[[5.31188633046,0,0],[.0179847553,2.9010127389,38.1330356378],[.01019727652,.48580922867,1.4844727083],[.00124531845,4.83008090676,36.6485629295],[.00042064466,5.41054993053,2.9689454166],[.00037714584,6.09221808686,35.1640902212],[.00033784738,1.24488874087,76.2660712756],[.00016482741,7727998e-11,491.5579294568],[9198584e-11,4.93747051954,39.6175083461],[899425e-10,.27462171806,175.1660598002]],[[38.13303563957,0,0],[.00016604172,4.86323329249,1.4844727083],[.00015744045,2.27887427527,38.1330356378]]],[[[.03088622933,1.44104372644,38.1330356378],[.00027780087,5.91271884599,76.2660712756],[.00027623609,0,0],[.00015355489,2.52123799551,36.6485629295],[.00015448133,3.50877079215,39.6175083461]]],[[[30.07013205828,0,0],[.27062259632,1.32999459377,38.1330356378],[.01691764014,3.25186135653,36.6485629295],[.00807830553,5.18592878704,1.4844727083],[.0053776051,4.52113935896,35.1640902212],[.00495725141,1.5710564165,491.5579294568],[.00274571975,1.84552258866,175.1660598002],[.0001201232,1.92059384991,1021.2488945514],[.00121801746,5.79754470298,76.2660712756],[.00100896068,.3770272493,73.297125859],[.00135134092,3.37220609835,39.6175083461],[7571796e-11,1.07149207335,388.4651552382]]]]};function Zx(i){var t,e,n,s,r,o,a;let c=2e3+(i-14)/Dx;return c<-500?(t=(c-1820)/100,-20+32*t*t):c<500?(t=c/100,e=t*t,n=t*e,s=e*e,r=e*n,o=n*n,10583.6-1014.41*t+33.78311*e-5.952053*n-.1798452*s+.022174192*r+.0090316521*o):c<1600?(t=(c-1e3)/100,e=t*t,n=t*e,s=e*e,r=e*n,o=n*n,1574.2-556.01*t+71.23472*e+.319781*n-.8503463*s-.005050998*r+.0083572073*o):c<1700?(t=c-1600,e=t*t,n=t*e,120-.9808*t-.01532*e+n/7129):c<1800?(t=c-1700,e=t*t,n=t*e,s=e*e,8.83+.1603*t-.0059285*e+13336e-8*n-s/1174e3):c<1860?(t=c-1800,e=t*t,n=t*e,s=e*e,r=e*n,o=n*n,a=n*s,13.72-.332447*t+.0068612*e+.0041116*n-37436e-8*s+121272e-10*r-1699e-10*o+875e-12*a):c<1900?(t=c-1860,e=t*t,n=t*e,s=e*e,r=e*n,7.62+.5737*t-.251754*e+.01680668*n-.0004473624*s+r/233174):c<1920?(t=c-1900,e=t*t,n=t*e,s=e*e,-2.79+1.494119*t-.0598939*e+.0061966*n-197e-6*s):c<1941?(t=c-1920,e=t*t,n=t*e,21.2+.84493*t-.0761*e+.0020936*n):c<1961?(t=c-1950,e=t*t,n=t*e,29.07+.407*t-e/233+n/2547):c<1986?(t=c-1975,e=t*t,n=t*e,45.45+1.067*t-e/260-n/718):c<2005?(t=c-2e3,e=t*t,n=t*e,s=e*e,r=e*n,63.86+.3345*t-.060374*e+.0017275*n+651814e-9*s+2373599e-11*r):c<2050?(t=c-2e3,62.92+.32217*t+.005589*t*t):c<2150?(t=(c-1820)/100,-20+32*t*t-.5628*(2150-c)):(t=(c-1820)/100,-20+32*t*t)}var Kx=Zx;function Cf(i){return i+Kx(i)/86400}var Ar=class i{constructor(t){if(t instanceof i){this.date=t.date,this.ut=t.ut,this.tt=t.tt;return}let e=1e3*3600*24;if(t instanceof Date&&Number.isFinite(t.getTime())){this.date=t,this.ut=(t.getTime()-Ef.getTime())/e,this.tt=Cf(this.ut);return}if(Number.isFinite(t)){this.date=new Date(Ef.getTime()+t*e),this.ut=t,this.tt=Cf(this.ut);return}throw"Argument must be a Date object, an AstroTime object, or a numeric UTC Julian date."}static FromTerrestrialTime(t){let e=new i(t);for(;;){let n=t-e.tt;if(Math.abs(n)<1e-12)return e;e=e.AddDays(n)}}toString(){return this.date.toISOString()}AddDays(t){return new i(this.ut+t)}};function Qx(i,t,e){return new Ar(i.ut+e*(t.ut-i.ut))}function je(i){return i instanceof Ar?i:new Ar(i)}function jx(i){function t(d){return d%Nx*yr}let e=i.tt/36525,n=t(128710479305e-5+e*1295965810481e-4),s=t(335779.526232+e*17395272628478e-4),r=t(107226070369e-5+e*1602961601209e-3),o=t(450160.398036-e*69628905431e-4),a=Math.sin(o),c=Math.cos(o),l=(-172064161-174666*e)*a+33386*c,u=(92052331+9086*e)*c+15377*a,h=2*(s-r+o);return a=Math.sin(h),c=Math.cos(h),l+=(-13170906-1675*e)*a-13696*c,u+=(5730336-3015*e)*c-4587*a,h=2*(s+o),a=Math.sin(h),c=Math.cos(h),l+=(-2276413-234*e)*a+2796*c,u+=(978459-485*e)*c+1374*a,h=2*o,a=Math.sin(h),c=Math.cos(h),l+=(2074554+207*e)*a-698*c,u+=(-897492+470*e)*c-291*a,a=Math.sin(n),c=Math.cos(n),l+=(1475877-3633*e)*a+11817*c,u+=(73871-184*e)*c-1924*a,{dpsi:-135e-6+l*1e-7,deps:388e-6+u*1e-7}}function zf(i){var t=i.tt/36525,e=((((-434e-10*t-576e-9)*t+.0020034)*t-1831e-7)*t-46.836769)*t+84381.406;return e/3600}var oc;function zu(i){if(!oc||Math.abs(oc.tt-i.tt)>1e-6){let t=jx(i),e=zf(i),n=e+t.deps/3600;oc={tt:i.tt,dpsi:t.dpsi,deps:t.deps,ee:t.dpsi*Math.cos(e*oe)/15,mobl:e,tobl:n}}return oc}function t_(i,t){let e=i*oe,n=Math.cos(e),s=Math.sin(e);return[t[0],t[1]*n-t[2]*s,t[1]*s+t[2]*n]}function e_(i,t){return t_(zf(i),t)}var n_=0;function i_(i){++n_;let t=i.tt/36525;function e(lt,Ct){let Tt=[],Wt;for(Wt=0;Wt<=Ct-lt;++Wt)Tt.push(0);return{min:lt,array:Tt}}function n(lt,Ct,Tt,Wt){let Vt=[];for(let de=0;de<=Ct-lt;++de)Vt.push(e(Tt,Wt));return{min:lt,array:Vt}}function s(lt,Ct,Tt){let Wt=lt.array[Ct-lt.min];return Wt.array[Tt-Wt.min]}function r(lt,Ct,Tt,Wt){let Vt=lt.array[Ct-lt.min];Vt.array[Tt-Vt.min]=Wt}let o,a,c,l,u,h,d,m,p,_,g,x,S,T,w,y,v,f,M,C,E,D,U,I=n(-6,6,1,4),B=n(-6,6,1,4);function k(lt,Ct){return s(I,lt,Ct)}function $(lt,Ct){return s(B,lt,Ct)}function z(lt,Ct,Tt){return r(I,lt,Ct,Tt)}function K(lt,Ct,Tt){return r(B,lt,Ct,Tt)}function X(lt,Ct,Tt,Wt,Vt){Vt(lt*Tt-Ct*Wt,Ct*Tt+lt*Wt)}function W(lt){return Math.sin(Si*lt)}d=t*t,p=0,U=0,g=0,x=3422.7;var J=W(.19833+.05611*t),Q=W(.27869+.04508*t),Et=W(.16827-.36903*t),Y=W(.34734-5.37261*t),it=W(.10498-5.37899*t),at=W(.42681-.41855*t),ct=W(.14943-5.37511*t);for(f=.84*J+.31*Q+14.27*Et+7.26*Y+.28*it+.24*at,M=2.94*J+.31*Q+14.27*Et+9.34*Y+1.12*it+.83*at,C=-6.4*J-1.89*at,E=.21*J+.31*Q+14.27*Et-88.7*Y-15.3*it+.24*at-1.86*ct,D=f-C,m=-3332e-9*W(.59734-5.37261*t)-539e-9*W(.35498-5.37899*t)-64e-9*W(.39943-5.37511*t),S=Si*Mr(.60643382+1336.85522467*t-313e-8*d)+f/qi,T=Si*Mr(.37489701+1325.55240982*t+2565e-8*d)+M/qi,w=Si*Mr(.99312619+99.99735956*t-44e-8*d)+C/qi,y=Si*Mr(.25909118+1342.2278298*t-892e-8*d)+E/qi,v=Si*Mr(.82736186+1236.85308708*t-397e-8*d)+D/qi,u=1;u<=4;++u){switch(u){case 1:c=T,a=4,l=1.000002208;break;case 2:c=w,a=3,l=.997504612-.002495388*t;break;case 3:c=y,a=4,l=1.000002708+139.978*m;break;case 4:c=v,a=6,l=1;break;default:throw`Internal error: I = ${u}`}for(z(0,u,1),z(1,u,Math.cos(c)*l),K(0,u,0),K(1,u,Math.sin(c)*l),h=2;h<=a;++h)X(k(h-1,u),$(h-1,u),k(1,u),$(1,u),(lt,Ct)=>(z(h,u,lt),K(h,u,Ct)));for(h=1;h<=a;++h)z(-h,u,k(h,u)),K(-h,u,-$(h,u))}function V(lt,Ct,Tt,Wt){for(var Vt={x:1,y:0},de=[0,lt,Ct,Tt,Wt],ee=1;ee<=4;++ee)de[ee]!==0&&X(Vt.x,Vt.y,k(de[ee],ee),$(de[ee],ee),(Re,me)=>(Vt.x=Re,Vt.y=me));return Vt}function N(lt,Ct,Tt,Wt,Vt,de,ee,Re){var me=V(Vt,de,ee,Re);p+=lt*me.y,U+=Ct*me.y,g+=Tt*me.x,x+=Wt*me.x}N(13.902,14.06,-.001,.2607,0,0,0,4),N(.403,-4.01,.394,.0023,0,0,0,3),N(2369.912,2373.36,.601,28.2333,0,0,0,2),N(-125.154,-112.79,-.725,-.9781,0,0,0,1),N(1.979,6.98,-.445,.0433,1,0,0,4),N(191.953,192.72,.029,3.0861,1,0,0,2),N(-8.466,-13.51,.455,-.1093,1,0,0,1),N(22639.5,22609.07,.079,186.5398,1,0,0,0),N(18.609,3.59,-.094,.0118,1,0,0,-1),N(-4586.465,-4578.13,-.077,34.3117,1,0,0,-2),N(3.215,5.44,.192,-.0386,1,0,0,-3),N(-38.428,-38.64,.001,.6008,1,0,0,-4),N(-.393,-1.43,-.092,.0086,1,0,0,-6),N(-.289,-1.59,.123,-.0053,0,1,0,4),N(-24.42,-25.1,.04,-.3,0,1,0,2),N(18.023,17.93,.007,.1494,0,1,0,1),N(-668.146,-126.98,-1.302,-.3997,0,1,0,0),N(.56,.32,-.001,-.0037,0,1,0,-1),N(-165.145,-165.06,.054,1.9178,0,1,0,-2),N(-1.877,-6.46,-.416,.0339,0,1,0,-4),N(.213,1.02,-.074,.0054,2,0,0,4),N(14.387,14.78,-.017,.2833,2,0,0,2),N(-.586,-1.2,.054,-.01,2,0,0,1),N(769.016,767.96,.107,10.1657,2,0,0,0),N(1.75,2.01,-.018,.0155,2,0,0,-1),N(-211.656,-152.53,5.679,-.3039,2,0,0,-2),N(1.225,.91,-.03,-.0088,2,0,0,-3),N(-30.773,-34.07,-.308,.3722,2,0,0,-4),N(-.57,-1.4,-.074,.0109,2,0,0,-6),N(-2.921,-11.75,.787,-.0484,1,1,0,2),N(1.267,1.52,-.022,.0164,1,1,0,1),N(-109.673,-115.18,.461,-.949,1,1,0,0),N(-205.962,-182.36,2.056,1.4437,1,1,0,-2),N(.233,.36,.012,-.0025,1,1,0,-3),N(-4.391,-9.66,-.471,.0673,1,1,0,-4),N(.283,1.53,-.111,.006,1,-1,0,4),N(14.577,31.7,-1.54,.2302,1,-1,0,2),N(147.687,138.76,.679,1.1528,1,-1,0,0),N(-1.089,.55,.021,0,1,-1,0,-1),N(28.475,23.59,-.443,-.2257,1,-1,0,-2),N(-.276,-.38,-.006,-.0036,1,-1,0,-3),N(.636,2.27,.146,-.0102,1,-1,0,-4),N(-.189,-1.68,.131,-.0028,0,2,0,2),N(-7.486,-.66,-.037,-.0086,0,2,0,0),N(-8.096,-16.35,-.74,.0918,0,2,0,-2),N(-5.741,-.04,0,-9e-4,0,0,2,2),N(.255,0,0,0,0,0,2,1),N(-411.608,-.2,0,-.0124,0,0,2,0),N(.584,.84,0,.0071,0,0,2,-1),N(-55.173,-52.14,0,-.1052,0,0,2,-2),N(.254,.25,0,-.0017,0,0,2,-3),N(.025,-1.67,0,.0031,0,0,2,-4),N(1.06,2.96,-.166,.0243,3,0,0,2),N(36.124,50.64,-1.3,.6215,3,0,0,0),N(-13.193,-16.4,.258,-.1187,3,0,0,-2),N(-1.187,-.74,.042,.0074,3,0,0,-4),N(-.293,-.31,-.002,.0046,3,0,0,-6),N(-.29,-1.45,.116,-.0051,2,1,0,2),N(-7.649,-10.56,.259,-.1038,2,1,0,0),N(-8.627,-7.59,.078,-.0192,2,1,0,-2),N(-2.74,-2.54,.022,.0324,2,1,0,-4),N(1.181,3.32,-.212,.0213,2,-1,0,2),N(9.703,11.67,-.151,.1268,2,-1,0,0),N(-.352,-.37,.001,-.0028,2,-1,0,-1),N(-2.494,-1.17,-.003,-.0017,2,-1,0,-2),N(.36,.2,-.012,-.0043,2,-1,0,-4),N(-1.167,-1.25,.008,-.0106,1,2,0,0),N(-7.412,-6.12,.117,.0484,1,2,0,-2),N(-.311,-.65,-.032,.0044,1,2,0,-4),N(.757,1.82,-.105,.0112,1,-2,0,2),N(2.58,2.32,.027,.0196,1,-2,0,0),N(2.533,2.4,-.014,-.0212,1,-2,0,-2),N(-.344,-.57,-.025,.0036,0,3,0,-2),N(-.992,-.02,0,0,1,0,2,2),N(-45.099,-.02,0,-.001,1,0,2,0),N(-.179,-9.52,0,-.0833,1,0,2,-2),N(-.301,-.33,0,.0014,1,0,2,-4),N(-6.382,-3.37,0,-.0481,1,0,-2,2),N(39.528,85.13,0,-.7136,1,0,-2,0),N(9.366,.71,0,-.0112,1,0,-2,-2),N(.202,.02,0,0,1,0,-2,-4),N(.415,.1,0,.0013,0,1,2,0),N(-2.152,-2.26,0,-.0066,0,1,2,-2),N(-1.44,-1.3,0,.0014,0,1,-2,2),N(.384,-.04,0,0,0,1,-2,-2),N(1.938,3.6,-.145,.0401,4,0,0,0),N(-.952,-1.58,.052,-.013,4,0,0,-2),N(-.551,-.94,.032,-.0097,3,1,0,0),N(-.482,-.57,.005,-.0045,3,1,0,-2),N(.681,.96,-.026,.0115,3,-1,0,0),N(-.297,-.27,.002,-9e-4,2,2,0,-2),N(.254,.21,-.003,0,2,-2,0,-2),N(-.25,-.22,.004,.0014,1,3,0,-2),N(-3.996,0,0,4e-4,2,0,2,0),N(.557,-.75,0,-.009,2,0,2,-2),N(-.459,-.38,0,-.0053,2,0,-2,2),N(-1.298,.74,0,4e-4,2,0,-2,0),N(.538,1.14,0,-.0141,2,0,-2,-2),N(.263,.02,0,0,1,1,2,0),N(.426,.07,0,-6e-4,1,1,-2,-2),N(-.304,.03,0,3e-4,1,-1,2,0),N(-.372,-.19,0,-.0027,1,-1,-2,2),N(.418,0,0,0,0,0,4,0),N(-.33,-.04,0,0,3,0,2,0);function pt(lt,Ct,Tt,Wt,Vt){return lt*V(Ct,Tt,Wt,Vt).y}_=0,_+=pt(-526.069,0,0,1,-2),_+=pt(-3.352,0,0,1,-4),_+=pt(44.297,1,0,1,-2),_+=pt(-6,1,0,1,-4),_+=pt(20.599,-1,0,1,0),_+=pt(-30.598,-1,0,1,-2),_+=pt(-24.649,-2,0,1,0),_+=pt(-2,-2,0,1,-2),_+=pt(-22.571,0,1,1,-2),_+=pt(10.985,0,-1,1,-2),p+=.82*W(.7736-62.5512*t)+.31*W(.0466-125.1025*t)+.35*W(.5785-25.1042*t)+.66*W(.4591+1335.8075*t)+.64*W(.313-91.568*t)+1.14*W(.148+1331.2898*t)+.21*W(.5918+1056.5859*t)+.44*W(.5784+1322.8595*t)+.24*W(.2275-5.7374*t)+.28*W(.2965+2.6929*t)+.33*W(.3132+6.3368*t),o=y+U/qi;let dt=(1.000002708+139.978*m)*(18518.511+1.189+g)*Math.sin(o)-6.24*Math.sin(3*o)+_;return{geo_eclip_lon:Si*Mr((S+p/qi)/Si),geo_eclip_lat:Math.PI/(180*3600)*dt,distance_au:qi*kx/(.999953253*x)}}function kf(i,t){return[i.rot[0][0]*t[0]+i.rot[1][0]*t[1]+i.rot[2][0]*t[2],i.rot[0][1]*t[0]+i.rot[1][1]*t[1]+i.rot[2][1]*t[2],i.rot[0][2]*t[0]+i.rot[1][2]*t[1]+i.rot[2][2]*t[2]]}function fc(i,t,e){let n=Vf(t,e);return kf(n,i)}function Vf(i,t){let e=i.tt/36525,n=84381.406,s=((((-951e-10*e+132851e-9)*e-.00114045)*e-1.0790069)*e+5038.481507)*e,r=((((3337e-10*e-467e-9)*e-.00772503)*e+.0512623)*e-.025754)*e+n,o=((((-56e-9*e+170663e-9)*e-.00121197)*e-2.3814292)*e+10.556403)*e;n*=yr,s*=yr,r*=yr,o*=yr;let a=Math.sin(n),c=Math.cos(n),l=Math.sin(-s),u=Math.cos(-s),h=Math.sin(-r),d=Math.cos(-r),m=Math.sin(o),p=Math.cos(o),_=p*u-l*m*d,g=p*l*c+m*d*u*c-a*m*h,x=p*l*a+m*d*u*a+c*m*h,S=-m*u-l*p*d,T=-m*l*c+p*d*u*c-a*p*h,w=-m*l*a+p*d*u*a+c*p*h,y=l*h,v=-h*u*c-a*d,f=-h*u*a+d*c;if(t===cn.Into2000)return new oi([[_,g,x],[S,T,w],[y,v,f]]);if(t===cn.From2000)return new oi([[_,S,y],[g,T,v],[x,w,f]]);throw"Invalid precess direction"}function s_(i){let t=.779057273264+.00273781191135448*i.ut,e=i.ut%1,n=360*((t+e)%1);return n<0&&(n+=360),n}var ac;function ku(i){if(!ac||ac.tt!==i.tt){let t=i.tt/36525,e=15*zu(i).ee,n=s_(i),r=((e+.014506+((((-368e-10*t-29956e-9)*t-44e-8)*t+1.3915817)*t+4612.156534)*t)/3600+n)%360/15;r<0&&(r+=24),ac={tt:i.tt,st:r}}return ac.st}function r_(i,t){let e=i.latitude*oe,n=Math.sin(e),s=Math.cos(e),r=1/Math.hypot(s,uc*n),o=zx*r,a=i.height/1e3,c=hc*r+a,l=hc*o+a,u=(15*t+i.longitude)*oe,h=Math.sin(u),d=Math.cos(u);return{pos:[c*s*d/si,c*s*h/si,l*n/si],vel:[-Rf*c*s*h*86400/si,Rf*c*s*d*86400/si,0]}}function vu(i,t,e){let n=Gf(t,e);return kf(n,i)}function Gf(i,t){let e=zu(i),n=e.mobl*oe,s=e.tobl*oe,r=e.dpsi*yr,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r),d=u,m=-h*o,p=-h*a,_=h*c,g=u*o*c+a*l,x=u*a*c-o*l,S=h*l,T=u*o*l-a*c,w=u*a*l+o*c;if(t===cn.From2000)return new oi([[d,_,S],[m,g,T],[p,x,w]]);if(t===cn.Into2000)return new oi([[d,m,p],[_,g,x],[S,T,w]]);throw"Invalid precess direction"}function Hf(i,t,e){return e===cn.Into2000?fc(vu(i,t,e),t,e):vu(fc(i,t,e),t,e)}function o_(i,t){let e=ku(i),n=r_(t,e).pos;return Hf(n,i,cn.Into2000)}var be=class{constructor(t,e,n,s){this.x=t,this.y=e,this.z=n,this.t=s}Length(){return Math.hypot(this.x,this.y,this.z)}},ri=class{constructor(t,e,n,s,r,o,a){this.x=t,this.y=e,this.z=n,this.vx=s,this.vy=r,this.vz=o,this.t=a}},Mu=class{constructor(t,e,n){this.lat=Ee(t),this.lon=Ee(e),this.dist=Ee(n)}},pc=class{constructor(t,e,n,s){this.ra=Ee(t),this.dec=Ee(e),this.dist=Ee(n),this.vec=s}};var oi=class{constructor(t){this.rot=t}};var yu=class{constructor(t,e,n,s){this.azimuth=Ee(t),this.altitude=Ee(e),this.ra=Ee(n),this.dec=Ee(s)}},Su=class{constructor(t,e,n){this.vec=t,this.elat=Ee(e),this.elon=Ee(n)}};function a_(i,t){return new be(i[0],i[1],i[2],t)}function Pf(i,t){let e=a_(i,t),n=e.x*e.x+e.y*e.y,s=Math.sqrt(n+e.z*e.z);if(n===0){if(e.z===0)throw"Indeterminate sky coordinates";return new pc(0,e.z<0?-90:90,s,e)}let r=Of*Math.atan2(e.y,e.x);r<0&&(r+=24);let o=Ai*Math.atan2(i[2],Math.sqrt(n));return new pc(r,o,s,e)}function br(i,t){let e=i*oe,n=Math.cos(e),s=Math.sin(e);return[n*t[0]+s*t[1],n*t[1]-s*t[0],t[2]]}function Vu(i,t,e,n,s){let r=je(i);_c(t),Ee(e),Ee(n);let o=Math.sin(t.latitude*oe),a=Math.cos(t.latitude*oe),c=Math.sin(t.longitude*oe),l=Math.cos(t.longitude*oe),u=Math.sin(n*oe),h=Math.cos(n*oe),d=Math.sin(e*Tf),m=Math.cos(e*Tf),p=[a*l,a*c,o],_=[-o*l,-o*c,a],g=[c,-l,0],x=-15*ku(r),S=br(x,p),T=br(x,_),w=br(x,g),y=[h*m,h*d,u],v=y[0]*S[0]+y[1]*S[1]+y[2]*S[2],f=y[0]*T[0]+y[1]*T[1]+y[2]*T[2],M=y[0]*w[0]+y[1]*w[1]+y[2]*w[2],C=Math.hypot(f,M),E;C>0?(E=-Ai*Math.atan2(M,f),E<0&&(E+=360)):E=0;let D=Ai*Math.atan2(C,v),U=e,I=n;if(s){let B=D,k=C_(s,90-D);if(D-=k,k>0&&D>3e-4){let $=Math.sin(D*oe),z=Math.cos(D*oe),K=Math.sin(B*oe),X=Math.cos(B*oe),W=[];for(let J=0;J<3;++J)W.push((y[J]-X*S[J])/K*$+S[J]*z);C=Math.hypot(W[0],W[1]),C>0?(U=Of*Math.atan2(W[1],W[0]),U<0&&(U+=24)):U=0,I=Ai*Math.atan2(W[2],C)}}return new yu(E,90-D,U,I)}function _c(i){if(!(i instanceof Lo))throw`Not an instance of the Observer class: ${i}`;if(Ee(i.latitude),Ee(i.longitude),Ee(i.height),i.latitude<-90||i.latitude>90)throw`Latitude ${i.latitude} is out of range. Must be -90..+90.`;return i}var Lo=class{constructor(t,e,n){this.latitude=t,this.longitude=e,this.height=n,_c(this)}};function Gu(i,t,e,n,s){_c(e),dc(n),dc(s);let r=je(t),o=o_(r,e),a=__(i,r,s),c=[a.x-o[0],a.y-o[1],a.z-o[2]];if(!n)return Pf(c,r);let l=Hf(c,r,cn.From2000);return Pf(l,r)}function c_(i,t,e){let n=i.x,s=i.y*t+i.z*e,r=-i.y*e+i.z*t,o=Math.hypot(n,s),a=0;o>0&&(a=Ai*Math.atan2(s,n),a<0&&(a+=360));let c=Ai*Math.atan2(r,o),l=new be(n,s,r,i.t);return new Su(l,c,a)}function l_(i){let t=zu(i.t),e=[i.x,i.y,i.z],n=fc(e,i.t,cn.From2000),[s,r,o]=vu(n,i.t,cn.From2000),a=new be(s,r,o,i.t),c=t.tobl*oe;return c_(a,Math.cos(c),Math.sin(c))}function Tr(i){let t=je(i),e=i_(t),n=e.distance_au*Math.cos(e.geo_eclip_lat),s=[n*Math.cos(e.geo_eclip_lon),n*Math.sin(e.geo_eclip_lon),e.distance_au*Math.sin(e.geo_eclip_lat)],r=e_(t,s),o=fc(r,t,cn.Into2000);return new be(o[0],o[1],o[2],t)}function Wf(i){let t=je(i),e=1e-5,n=t.AddDays(-e),s=t.AddDays(+e),r=Tr(n),o=Tr(s);return new ri((r.x+o.x)/2,(r.y+o.y)/2,(r.z+o.z)/2,(o.x-r.x)/(2*e),(o.y-r.y)/(2*e),(o.z-r.z)/(2*e),t)}function u_(i){let t=je(i),e=Wf(t),n=1+Fu;return new ri(e.x/n,e.y/n,e.z/n,e.vx/n,e.vy/n,e.vz/n,t)}function wr(i,t,e){let n=1,s=0;for(let r of i){let o=0;for(let[c,l,u]of r)o+=c*Math.cos(l+t*u);let a=n*o;e&&(a%=Si),s+=a,n*=t}return s}function pu(i,t){let e=1,n=0,s=0,r=0;for(let o of i){let a=0,c=0;for(let[l,u,h]of o){let d=u+t*h;a+=l*h*Math.sin(d),r>0&&(c+=l*Math.cos(d))}s+=r*n*c-e*a,n=e,e*=t,++r}return s}var Po=365250,bu=0,wu=1,Au=2;function Tu(i){return new Ti(i[0]+44036e-11*i[1]-190919e-12*i[2],-479966e-12*i[0]+.917482137087*i[1]-.397776982902*i[2],.397776982902*i[1]+.917482137087*i[2])}function Xf(i,t,e){let n=e*Math.cos(t),s=Math.cos(i),r=Math.sin(i);return[n*s,n*r,e*Math.sin(t)]}function Io(i,t){let e=t.tt/Po,n=wr(i[bu],e,!0),s=wr(i[wu],e,!1),r=wr(i[Au],e,!1),o=Xf(n,s,r);return Tu(o).ToAstroVector(t)}function Eu(i,t){let e=t/Po,n=wr(i[bu],e,!0),s=wr(i[wu],e,!1),r=wr(i[Au],e,!1),o=pu(i[bu],e),a=pu(i[wu],e),c=pu(i[Au],e),l=Math.cos(n),u=Math.sin(n),h=Math.cos(s),d=Math.sin(s),m=+(c*h*l)-r*d*l*a-r*h*u*o,p=+(c*h*u)-r*d*u*a+r*h*l*o,_=+(c*d)+r*h*a,g=Xf(n,s,r),x=[m/Po,p/Po,_/Po],S=Tu(g),T=Tu(x);return new Er(t,S,T)}function cc(i,t,e,n){let s=n/(n+Ou),r=Io(wi[e],t);i.x+=s*r.x,i.y+=s*r.y,i.z+=s*r.z}function h_(i){let t=new be(0,0,0,i);return cc(t,i,At.Jupiter,mu),cc(t,i,At.Saturn,gu),cc(t,i,At.Uranus,xu),cc(t,i,At.Neptune,_u),t}var Ru=51,d_=29200,Sr=146,bi=201,bs=[[-73e4,[-26.118207232108,-14.376168177825,3.384402515299],[.0016339372163656,-.0027861699588508,-.0013585880229445]],[-700800,[41.974905202127,-.448502952929,-12.770351505989],[.00073458569351457,.0022785014891658,.00048619778602049]],[-671600,[14.706930780744,44.269110540027,9.353698474772],[-.00210001479998,.00022295915939915,.00070143443551414]],[-642400,[-29.441003929957,-6.43016153057,6.858481011305],[.00084495803960544,-.0030783914758711,-.0012106305981192]],[-613200,[39.444396946234,-6.557989760571,-13.913760296463],[.0011480029005873,.0022400006880665,.00035168075922288]],[-584e3,[20.2303809507,43.266966657189,7.382966091923],[-.0019754081700585,.00053457141292226,.00075929169129793]],[-554800,[-30.65832536462,2.093818874552,9.880531138071],[61010603013347e-18,-.0031326500935382,-.00099346125151067]],[-525600,[35.737703251673,-12.587706024764,-14.677847247563],[.0015802939375649,.0021347678412429,.00019074436384343]],[-496400,[25.466295188546,41.367478338417,5.216476873382],[-.0018054401046468,.0008328308359951,.00080260156912107]],[-467200,[-29.847174904071,10.636426313081,12.297904180106],[-.00063257063052907,-.0029969577578221,-.00074476074151596]],[-438e3,[30.774692107687,-18.236637015304,-14.945535879896],[.0020113162005465,.0019353827024189,-20937793168297e-19]],[-408800,[30.243153324028,38.656267888503,2.938501750218],[-.0016052508674468,.0011183495337525,.00083333973416824]],[-379600,[-27.288984772533,18.643162147874,14.023633623329],[-.0011856388898191,-.0027170609282181,-.00049015526126399]],[-350400,[24.519605196774,-23.245756064727,-14.626862367368],[.0024322321483154,.0016062008146048,-.00023369181613312]],[-321200,[34.505274805875,35.125338586954,.557361475637],[-.0013824391637782,.0013833397561817,.00084823598806262]],[-292e3,[-23.275363915119,25.818514298769,15.055381588598],[-.0016062295460975,-.0023395961498533,-.00024377362639479]],[-262800,[17.050384798092,-27.180376290126,-13.608963321694],[.0028175521080578,.0011358749093955,-.00049548725258825]],[-233600,[38.093671910285,30.880588383337,-1.843688067413],[-.0011317697153459,.0016128814698472,.00084177586176055]],[-204400,[-18.197852930878,31.932869934309,15.438294826279],[-.0019117272501813,-.0019146495909842,-19657304369835e-18]],[-175200,[8.528924039997,-29.618422200048,-11.805400994258],[.0031034370787005,.0005139363329243,-.00077293066202546]],[-146e3,[40.94685725864,25.904973592021,-4.256336240499],[-.00083652705194051,.0018129497136404,.0008156422827306]],[-116800,[-12.326958895325,36.881883446292,15.217158258711],[-.0021166103705038,-.001481442003599,.00017401209844705]],[-87600,[-.633258375909,-30.018759794709,-9.17193287495],[.0032016994581737,-.00025279858672148,-.0010411088271861]],[-58400,[42.936048423883,20.344685584452,-6.588027007912],[-.00050525450073192,.0019910074335507,.00077440196540269]],[-29200,[-5.975910552974,40.61180995846,14.470131723673],[-.0022184202156107,-.0010562361130164,.00033652250216211]],[0,[-9.875369580774,-27.978926224737,-5.753711824704],[.0030287533248818,-.0011276087003636,-.0012651326732361]],[29200,[43.958831986165,14.214147973292,-8.808306227163],[-.00014717608981871,.0021404187242141,.00071486567806614]],[58400,[.67813676352,43.094461639362,13.243238780721],[-.0022358226110718,-.00063233636090933,.00047664798895648]],[87600,[-18.282602096834,-23.30503958666,-1.766620508028],[.0025567245263557,-.0019902940754171,-.0013943491701082]],[116800,[43.873338744526,7.700705617215,-10.814273666425],[.00023174803055677,.0022402163127924,.00062988756452032]],[146e3,[7.392949027906,44.382678951534,11.629500214854],[-.002193281545383,-.00021751799585364,.00059556516201114]],[175200,[-24.981690229261,-16.204012851426,2.466457544298],[.001819398914958,-.0026765419531201,-.0013848283502247]],[204400,[42.530187039511,.845935508021,-12.554907527683],[.00065059779150669,.0022725657282262,.00051133743202822]],[233600,[13.999526486822,44.462363044894,9.669418486465],[-.0021079296569252,.00017533423831993,.00069128485798076]],[262800,[-29.184024803031,-7.371243995762,6.493275957928],[.00093581363109681,-.0030610357109184,-.0012364201089345]],[292e3,[39.831980671753,-6.078405766765,-13.909815358656],[.0011117769689167,.0022362097830152,.00036230548231153]],[321200,[20.294955108476,43.417190420251,7.450091985932],[-.0019742157451535,.00053102050468554,.00075938408813008]],[350400,[-30.66999230216,2.318743558955,9.973480913858],[45605107450676e-18,-.0031308219926928,-.00099066533301924]],[379600,[35.626122155983,-12.897647509224,-14.777586508444],[.0016015684949743,.0021171931182284,.00018002516202204]],[408800,[26.133186148561,41.232139187599,5.00640132622],[-.0017857704419579,.00086046232702817,.00080614690298954]],[438e3,[-29.57674022923,11.863535943587,12.631323039872],[-.00072292830060955,-.0029587820140709,-.000708242964503]],[467200,[29.910805787391,-19.159019294,-15.013363865194],[.0020871080437997,.0018848372554514,-38528655083926e-18]],[496400,[31.375957451819,38.050372720763,2.433138343754],[-.0015546055556611,.0011699815465629,.00083565439266001]],[525600,[-26.360071336928,20.662505904952,14.414696258958],[-.0013142373118349,-.0026236647854842,-.00042542017598193]],[554800,[22.599441488648,-24.508879898306,-14.484045731468],[.0025454108304806,.0014917058755191,-.00030243665086079]],[584e3,[35.877864013014,33.894226366071,-.224524636277],[-.0012941245730845,.0014560427668319,.00084762160640137]],[613200,[-21.538149762417,28.204068269761,15.321973799534],[-.001731211740901,-.0021939631314577,-.0001631691327518]],[642400,[13.971521374415,-28.339941764789,-13.083792871886],[.0029334630526035,.00091860931752944,-.00059939422488627]],[671600,[39.526942044143,28.93989736011,-2.872799527539],[-.0010068481658095,.001702113288809,.00083578230511981]],[700800,[-15.576200701394,34.399412961275,15.466033737854],[-.0020098814612884,-.0017191109825989,70414782780416e-18]],[73e4,[4.24325283709,-30.118201690825,-10.707441231349],[.0031725847067411,.0001609846120227,-.00090672150593868]]],Ti=class i{constructor(t,e,n){this.x=t,this.y=e,this.z=n}clone(){return new i(this.x,this.y,this.z)}ToAstroVector(t){return new be(this.x,this.y,this.z,t)}static zero(){return new i(0,0,0)}quadrature(){return this.x*this.x+this.y*this.y+this.z*this.z}add(t){return new i(this.x+t.x,this.y+t.y,this.z+t.z)}sub(t){return new i(this.x-t.x,this.y-t.y,this.z-t.z)}incr(t){this.x+=t.x,this.y+=t.y,this.z+=t.z}decr(t){this.x-=t.x,this.y-=t.y,this.z-=t.z}mul(t){return new i(t*this.x,t*this.y,t*this.z)}div(t){return new i(this.x/t,this.y/t,this.z/t)}mean(t){return new i((this.x+t.x)/2,(this.y+t.y)/2,(this.z+t.z)/2)}neg(){return new i(-this.x,-this.y,-this.z)}},Er=class i{constructor(t,e,n){this.tt=t,this.r=e,this.v=n}clone(){return new i(this.tt,this.r,this.v)}sub(t){return new i(this.tt,this.r.sub(t.r),this.v.sub(t.v))}};function f_(i){let[t,[e,n,s],[r,o,a]]=i;return new Er(t,new Ti(e,n,s),new Ti(r,o,a))}function lc(i,t,e,n){let s=n/(n+Ou),r=Eu(wi[e],t);return i.r.incr(r.r.mul(s)),i.v.incr(r.v.mul(s)),r}function Co(i,t,e){let n=e.sub(i),s=n.quadrature();return n.mul(t/(s*Math.sqrt(s)))}var Rr=class{constructor(t){let e=new Er(t,new Ti(0,0,0),new Ti(0,0,0));this.Jupiter=lc(e,t,At.Jupiter,mu),this.Saturn=lc(e,t,At.Saturn,gu),this.Uranus=lc(e,t,At.Uranus,xu),this.Neptune=lc(e,t,At.Neptune,_u),this.Jupiter.r.decr(e.r),this.Jupiter.v.decr(e.v),this.Saturn.r.decr(e.r),this.Saturn.v.decr(e.v),this.Uranus.r.decr(e.r),this.Uranus.v.decr(e.v),this.Neptune.r.decr(e.r),this.Neptune.v.decr(e.v),this.Sun=new Er(t,e.r.mul(-1),e.v.mul(-1))}Acceleration(t){let e=Co(t,Ou,this.Sun.r);return e.incr(Co(t,mu,this.Jupiter.r)),e.incr(Co(t,gu,this.Saturn.r)),e.incr(Co(t,xu,this.Uranus.r)),e.incr(Co(t,_u,this.Neptune.r)),e}},mc=class i{constructor(t,e,n,s){this.tt=t,this.r=e,this.v=n,this.a=s}clone(){return new i(this.tt,this.r.clone(),this.v.clone(),this.a.clone())}},gc=class{constructor(t,e){this.bary=t,this.grav=e}};function xc(i,t,e,n){return new Ti(t.x+i*(e.x+i*n.x/2),t.y+i*(e.y+i*n.y/2),t.z+i*(e.z+i*n.z/2))}function If(i,t,e){return new Ti(t.x+i*e.x,t.y+i*e.y,t.z+i*e.z)}function Cu(i,t){let e=i-t.tt,n=new Rr(i),s=xc(e,t.r,t.v,t.a),r=n.Acceleration(s).mean(t.a),o=xc(e,t.r,t.v,r),a=t.v.add(r.mul(e)),c=n.Acceleration(o),l=new mc(i,o,a,c);return new gc(n,l)}var p_=[];function qf(i,t){let e=Math.floor(i);return e<0?0:e>=t?t-1:e}function Pu(i){let t=f_(i),e=new Rr(t.tt),n=t.r.add(e.Sun.r),s=t.v.add(e.Sun.v),r=e.Acceleration(n),o=new mc(t.tt,n,s,r);return new gc(e,o)}function m_(i,t){let e=bs[0][0];if(t<e||t>bs[Ru-1][0])return null;let n=qf((t-e)/d_,Ru-1);if(!i[n]){let r=i[n]=[];r[0]=Pu(bs[n]).grav,r[bi-1]=Pu(bs[n+1]).grav;let o,a=r[0].tt;for(o=1;o<bi-1;++o)r[o]=Cu(a+=Sr,r[o-1]).grav;a=r[bi-1].tt;var s=[];for(s[bi-1]=r[bi-1],o=bi-2;o>0;--o)s[o]=Cu(a-=Sr,s[o+1]).grav;for(o=bi-2;o>0;--o){let c=o/(bi-1);r[o].r=r[o].r.mul(1-c).add(s[o].r.mul(c)),r[o].v=r[o].v.mul(1-c).add(s[o].v.mul(c)),r[o].a=r[o].a.mul(1-c).add(s[o].a.mul(c))}}return i[n]}function Lf(i,t,e){let n=Pu(i),s=Math.ceil((t-n.grav.tt)/e);for(let r=0;r<s;++r)n=Cu(r+1===s?t:n.grav.tt+e,n.grav);return n}function Yf(i,t){let e,n,s,r=m_(p_,i.tt);if(r){let o=qf((i.tt-r[0].tt)/Sr,bi-1),a=r[o],c=r[o+1],l=a.a.mean(c.a),u=xc(i.tt-a.tt,a.r,a.v,l),h=If(i.tt-a.tt,a.v,l),d=xc(i.tt-c.tt,c.r,c.v,l),m=If(i.tt-c.tt,c.v,l),p=(i.tt-a.tt)/Sr;e=u.mul(1-p).add(d.mul(p)),n=h.mul(1-p).add(m.mul(p))}else{let o;i.tt<bs[0][0]?o=Lf(bs[0],i.tt,-Sr):o=Lf(bs[Ru-1],i.tt,+Sr),e=o.grav.r,n=o.grav.v,s=o.bary}return t&&(s||(s=new Rr(i.tt)),e=e.sub(s.Sun.r),n=n.sub(s.Sun.v)),new ri(e.x,e.y,e.z,n.x,n.y,n.z,i)}var a5=new oi([[.999432765338654,-.0336771074697641,0],[.0303959428906285,.902057912352809,.430543388542295],[-.0144994559663353,-.430299169409101,.902569881273754]]);function ws(i,t){var e=je(t);if(i in wi)return Io(wi[i],e);if(i===At.Pluto){let o=Yf(e,!0);return new be(o.x,o.y,o.z,e)}if(i===At.Sun)return new be(0,0,0,e);if(i===At.Moon){var n=Io(wi.Earth,e),s=Tr(e);return new be(n.x+s.x,n.y+s.y,n.z+s.z,e)}if(i===At.EMB){let o=Io(wi.Earth,e),a=Tr(e),c=1+Fu;return new be(o.x+a.x/c,o.y+a.y/c,o.z+a.z/c,e)}if(i===At.SSB)return h_(e);let r=Bu(i);if(r){let o=new Mu(r.dec,15*r.ra,r.dist);return R_(o,e)}throw`HelioVector: Unknown body "${i}"`}function g_(i,t){let e=t,n=0;for(let s=0;s<10;++s){let r=i(e),o=r.Length()/Ff;if(o>1)throw"Object is too distant for light-travel solver.";let a=t.AddDays(-o);if(n=Math.abs(a.tt-e.tt),n<1e-9)return r;e=a}throw`Light-travel time solver did not converge: dt = ${n}`}var Iu=class{constructor(t,e,n,s){this.observerBody=t,this.targetBody=e,this.aberration=n,this.observerPos=s}Position(t){this.aberration&&(this.observerPos=ws(this.observerBody,t));let e=ws(this.targetBody,t);return new be(e.x-this.observerPos.x,e.y-this.observerPos.y,e.z-this.observerPos.z,t)}};function x_(i,t,e,n){dc(n);let s=je(i);if(Bu(e)){let a=ws(e,s);if(n){let l=M_(t,s),u=new be(a.x-l.x,a.y-l.y,a.z-l.z,s),h=Ff/u.Length();return new be(u.x+l.vx/h,u.y+l.vy/h,u.z+l.vz/h,s)}let c=ws(t,s);return new be(a.x-c.x,a.y-c.y,a.z-c.z,s)}let r;n?r=new be(0,0,0,s):r=ws(t,s);let o=new Iu(t,e,n,r);return g_(a=>o.Position(a),s)}function __(i,t,e){dc(e);let n=je(t);switch(i){case At.Earth:return new be(0,0,0,n);case At.Moon:return Tr(n);default:let s=x_(n,At.Earth,i,e);return s.t=n,s}}function v_(i,t){return new ri(i.r.x,i.r.y,i.r.z,i.v.x,i.v.y,i.v.z,t)}function M_(i,t){let e=je(t);switch(i){case At.Sun:return new ri(0,0,0,0,0,0,e);case At.SSB:let n=new Rr(e.tt);return new ri(-n.Sun.r.x,-n.Sun.r.y,-n.Sun.r.z,-n.Sun.v.x,-n.Sun.v.y,-n.Sun.v.z,e);case At.Mercury:case At.Venus:case At.Earth:case At.Mars:case At.Jupiter:case At.Saturn:case At.Uranus:case At.Neptune:let s=Eu(wi[i],e.tt);return v_(s,e);case At.Pluto:return Yf(e,!0);case At.Moon:case At.EMB:let r=Eu(wi.Earth,e.tt),o=i==At.Moon?Wf(e):u_(e);return new ri(o.x+r.r.x,o.y+r.r.y,o.z+r.r.z,o.vx+r.v.x,o.vy+r.v.y,o.vz+r.v.z,e);default:if(Bu(i)){let a=ws(i,e);return new ri(a.x,a.y,a.z,0,0,0,e)}throw`HelioState: Unsupported body "${i}"`}}function y_(i,t,e,n,s){let r=(s+e)/2-n,o=(s-e)/2,a=n,c;if(r==0){if(o==0||(c=-a/o,c<-1||c>1))return null}else{let h=o*o-4*r*a;if(h<=0)return null;let d=Math.sqrt(h),m=(-o+d)/(2*r),p=(-o-d)/(2*r);if(-1<=m&&m<=1){if(-1<=p&&p<=1)return null;c=m}else if(-1<=p&&p<=1)c=p;else return null}let l=i+c*t,u=(2*r*c+o)/t;return{t:l,df_dt:u}}function S_(i,t,e,n){let s=Ee(n&&n.dt_tolerance_seconds||1),r=Math.abs(s/Uu),o=n&&n.init_f1||i(t),a=n&&n.init_f2||i(e),c=NaN,l=0,u=n&&n.iter_limit||20,h=!0;for(;;){if(++l>u)throw"Excessive iteration in Search()";let d=Qx(t,e,.5),m=d.ut-t.ut;if(Math.abs(m)<r)return d;h?c=i(d):h=!0;let p=y_(d.ut,e.ut-d.ut,o,c,a);if(p){let _=je(p.t),g=i(_);if(p.df_dt!==0){if(Math.abs(g/p.df_dt)<r)return _;let x=1.2*Math.abs(g/p.df_dt);if(x<m/10){let S=_.AddDays(-x),T=_.AddDays(+x);if((S.ut-t.ut)*(S.ut-e.ut)<0&&(T.ut-t.ut)*(T.ut-e.ut)<0){let w=i(S),y=i(T);if(w<0&&y>=0){o=w,a=y,t=S,e=T,c=g,h=!1;continue}}}}}if(o<0&&c>=0){e=d,a=c;continue}if(c<0&&a>=0){t=d,o=c;continue}return null}}function b_(i,t,e,n){let s,r=0,o=0,a=0;switch(i){case At.Mercury:s=-.6,r=4.98,o=-4.88,a=3.02;break;case At.Venus:t<163.6?(s=-4.47,r=1.03,o=.57,a=.13):(s=.98,r=-1.02);break;case At.Mars:s=-1.52,r=1.6;break;case At.Jupiter:s=-9.4,r=.5;break;case At.Uranus:s=-7.19,r=.25;break;case At.Neptune:s=-6.87;break;case At.Pluto:s=-1,r=4;break;default:throw`VisualMagnitude: unsupported body ${i}`}let c=t/100,l=s+c*(r+c*(o+c*a));return l+=5*Math.log10(e*n),l}function w_(i,t,e,n,s){let r=l_(n),o=oe*28.06,a=oe*(169.51+382e-7*s.tt),c=oe*r.elat,l=oe*r.elon,u=Math.asin(Math.sin(c)*Math.cos(o)-Math.cos(c)*Math.sin(o)*Math.sin(l-a)),h=Math.sin(Math.abs(u)),d=-9+.044*i;return d+=h*(-2.6+1.2*h),d+=5*Math.log10(t*e),{mag:d,ring_tilt:Ai*u}}function A_(i,t,e){let n=i*oe,s=n*n,r=s*s,o=-12.717+1.49*Math.abs(n)+.0431*r,a=385000.6/si,c=e/a;return o+=5*Math.log10(t*c),o}var Lu=class{constructor(t,e,n,s,r,o,a,c){this.time=t,this.mag=e,this.phase_angle=n,this.helio_dist=s,this.geo_dist=r,this.gc=o,this.hc=a,this.ring_tilt=c,this.phase_fraction=(1+Math.cos(oe*n))/2}};function Yi(i,t){if(i===At.Earth)throw"The illumination of the Earth is not defined.";let e=je(t),n=Io(wi.Earth,e),s,r,o,a;i===At.Sun?(o=new be(-n.x,-n.y,-n.z,e),r=new be(0,0,0,e),s=0):(i===At.Moon?(o=Tr(e),r=new be(n.x+o.x,n.y+o.y,n.z+o.z,e)):(r=ws(i,t),o=new be(r.x-n.x,r.y-n.y,r.z-n.z,e)),s=qx(o,r));let c=o.Length(),l=r.Length(),u;if(i===At.Sun)a=Fx+5*Math.log10(c);else if(i===At.Moon)a=A_(s,l,c);else if(i===At.Saturn){let h=w_(s,l,c,o,e);a=h.mag,u=h.ring_tilt}else a=b_(i,s,l,c);return new Lu(e,a,s,l,c,o,r,u)}function $f(i,t,e,n,s,r){if(!Number.isFinite(r)||r<-90||r>90)throw`Invalid altitude angle: ${r}`;return E_(i,t,e,n,s,0,r)}var Du=class{constructor(t,e,n,s){this.tx=t,this.ty=e,this.ax=n,this.ay=s}};function Nu(i,t,e,n,s,r,o){if(r<0&&o>=0)return new Du(n,s,r,o);if(r>=0&&o<0)return null;if(i>17)throw"Excessive recursion in rise/set ascent search.";let a=s.ut-n.ut;if(a*Uu<1||Math.min(Math.abs(r),Math.abs(o))>e*(a/2))return null;let l=new Ar((n.ut+s.ut)/2),u=t(l);return Nu(1+i,t,e,n,l,r,u)||Nu(1+i,t,e,l,s,u,o)}function T_(i,t){if(t<-90||t>90)throw`Invalid geographic latitude: ${t}`;let e,n;switch(i){case At.Moon:e=4.5,n=8.2;break;case At.Sun:e=.8,n=.5;break;case At.Mercury:e=-1.6,n=1;break;case At.Venus:e=-.8,n=.6;break;case At.Mars:e=-.5,n=.4;break;case At.Jupiter:case At.Saturn:case At.Uranus:case At.Neptune:case At.Pluto:e=-.2,n=.2;break;case At.Star1:case At.Star2:case At.Star3:case At.Star4:case At.Star5:case At.Star6:case At.Star7:case At.Star8:e=-.008,n=.008;break;default:throw`Body not allowed for altitude search: ${i}`}let s=oe*t;return Math.abs((360/Ox-e)*Math.cos(s))+Math.abs(n*Math.sin(s))}function E_(i,t,e,n,s,r,o){if(_c(t),Ee(s),Ee(r),Ee(o),o<-90||o>90)throw`Invalid target altitude angle: ${o}`;let a=.42,c=T_(i,t.latitude);function l(_){let g=Gu(i,_,t,!0,!0),S=Vu(_,t,g.ra,g.dec).altitude+Ai*Math.asin(r/g.dist);return e*(S-o)}let u=je(n),h=u,d=u,m=l(h),p=m;for(;;){s<0?(h=d.AddDays(-a),m=l(h)):(d=h.AddDays(+a),p=l(d));let _=Nu(0,l,c,h,d,m,p);if(_){let g=S_(l,_.tx,_.ty,{dt_tolerance_seconds:.1,init_f1:_.ax,init_f2:_.ay});if(g){if(s<0){if(g.ut<u.ut+s)return null}else if(g.ut>u.ut+s)return null;return g}throw`Rise/set search failed after finding ascent: t1=${h}, t2=${d}, a1=${m}, a2=${p}`}if(s<0){if(h.ut<u.ut+s)return null;d=h,p=m}else{if(d.ut>u.ut+s)return null;h=d,m=p}}}var Df;(function(i){i[i.Pericenter=0]="Pericenter",i[i.Apocenter=1]="Apocenter"})(Df||(Df={}));function Jf(i){return new oi([[i.rot[0][0],i.rot[1][0],i.rot[2][0]],[i.rot[0][1],i.rot[1][1],i.rot[2][1]],[i.rot[0][2],i.rot[1][2],i.rot[2][2]]])}function Zf(i,t){return new oi([[t.rot[0][0]*i.rot[0][0]+t.rot[1][0]*i.rot[0][1]+t.rot[2][0]*i.rot[0][2],t.rot[0][1]*i.rot[0][0]+t.rot[1][1]*i.rot[0][1]+t.rot[2][1]*i.rot[0][2],t.rot[0][2]*i.rot[0][0]+t.rot[1][2]*i.rot[0][1]+t.rot[2][2]*i.rot[0][2]],[t.rot[0][0]*i.rot[1][0]+t.rot[1][0]*i.rot[1][1]+t.rot[2][0]*i.rot[1][2],t.rot[0][1]*i.rot[1][0]+t.rot[1][1]*i.rot[1][1]+t.rot[2][1]*i.rot[1][2],t.rot[0][2]*i.rot[1][0]+t.rot[1][2]*i.rot[1][1]+t.rot[2][2]*i.rot[1][2]],[t.rot[0][0]*i.rot[2][0]+t.rot[1][0]*i.rot[2][1]+t.rot[2][0]*i.rot[2][2],t.rot[0][1]*i.rot[2][0]+t.rot[1][1]*i.rot[2][1]+t.rot[2][1]*i.rot[2][2],t.rot[0][2]*i.rot[2][0]+t.rot[1][2]*i.rot[2][1]+t.rot[2][2]*i.rot[2][2]]])}function R_(i,t){t=je(t);let e=i.lat*oe,n=i.lon*oe,s=i.dist*Math.cos(e);return new be(s*Math.cos(n),s*Math.sin(n),i.dist*Math.sin(e),t)}function C_(i,t){let e;if(Ee(t),t<-90||t>90)return 0;if(i==="normal"||i==="jplhor"){let n=t;n<-1&&(n=-1),e=1.02/Math.tan((n+10.3/(n+5.11))*oe)/60,i==="normal"&&t<-1&&(e*=(t+90)/89)}else if(!i)e=0;else throw`Invalid refraction option: ${i}`;return e}function P_(i){i=je(i);let t=Gf(i,cn.Into2000),e=Vf(i,cn.Into2000);return Zf(t,e)}function I_(i,t){i=je(i);let e=Math.sin(t.latitude*oe),n=Math.cos(t.latitude*oe),s=Math.sin(t.longitude*oe),r=Math.cos(t.longitude*oe),o=[n*r,n*s,e],a=[-e*r,-e*s,n],c=[s,-r,0],l=-15*ku(i),u=br(l,o),h=br(l,a),d=br(l,c);return new oi([[h[0],d[0],u[0]],[h[1],d[1],u[1]],[h[2],d[2],u[2]]])}function L_(i,t){let e=I_(i,t);return Jf(e)}function D_(i,t){i=je(i);let e=L_(i,t),n=P_(i);return Zf(e,n)}function Kf(i,t){let e=D_(i,t);return Jf(e)}var Nf;(function(i){i.Penumbral="penumbral",i.Partial="partial",i.Annular="annular",i.Total="total"})(Nf||(Nf={}));var Uf;(function(i){i[i.Invalid=0]="Invalid",i[i.Ascending=1]="Ascending",i[i.Descending=-1]="Descending"})(Uf||(Uf={}));var Cr=[["2026-12-27",29972790,8],["2026-12-28",29974230,8],["2026-12-29",29975670,8],["2026-12-30",29977110,8],["2026-12-31",29978550,8],["2027-01-01",29979990,8],["2027-01-02",29981430,8],["2027-01-03",29982870,8],["2027-01-04",29984310,8],["2027-01-05",29985750,8],["2027-01-06",29987190,8],["2027-01-07",29988630,8],["2027-01-08",29990070,8],["2027-01-09",29991510,8],["2027-01-10",29992950,8],["2027-01-11",29994390,8],["2027-01-12",29995815,8],["2027-01-13",29997255,8],["2027-01-14",29998695,8],["2027-01-15",30000135,8],["2027-01-16",30001575,8],["2027-01-17",30003015,8],["2027-01-18",30004455,8],["2027-01-19",30005895,8],["2027-01-20",30007335,8],["2027-01-21",30008775,8],["2027-01-22",30010215,8],["2027-01-23",30011655,8],["2027-01-24",30013095,8],["2027-01-25",30014535,8],["2027-01-26",30015975,8],["2027-01-27",30017415,8],["2027-01-28",30018855,8],["2027-01-29",30020280,8],["2027-01-30",30021720,8],["2027-01-31",30023160,8],["2027-02-01",30024600,8],["2027-02-02",30026040,8],["2027-02-03",30027480,8],["2027-02-04",30028920,8],["2027-02-05",30030360,8],["2027-02-06",30031800,8],["2027-02-07",30033240,8],["2027-02-08",30034680,8],["2027-02-09",30036105,8],["2027-02-10",30037545,8],["2027-02-11",30038985,8],["2027-02-12",30040425,8],["2027-02-13",30041865,8],["2027-02-14",30043305,8],["2027-02-15",30044745,8],["2027-02-16",30046185,8],["2027-02-17",30047625,8],["2027-02-18",30049065,8],["2027-02-19",30050490,8],["2027-02-20",30051930,8],["2027-02-21",30053370,8],["2027-02-22",30054810,8],["2027-02-23",30056250,8],["2027-02-24",30057690,8],["2027-02-25",30059130,8],["2027-02-26",30060570,8],["2027-02-27",30062010,8],["2027-02-28",30063435,8],["2027-03-01",30064875,8],["2027-03-02",30066315,8],["2027-03-03",30067755,8],["2027-03-04",30069195,8],["2027-03-05",30070635,8],["2027-03-06",30072075,8],["2027-03-07",30073515,8],["2027-03-08",30074940,8],["2027-03-09",30076380,8],["2027-03-10",30077820,8],["2027-03-11",30079260,8],["2027-03-12",30080700,8],["2027-03-13",30082140,8],["2027-03-14",30083580,8],["2027-03-15",30085020,8],["2027-03-16",30086445,8],["2027-03-17",30087885,8],["2027-03-18",30089325,8],["2027-03-19",30090765,8],["2027-03-20",30092205,8],["2027-03-21",30093645,8],["2027-03-22",30095085,8],["2027-03-23",30096525,8],["2027-03-24",30097950,8],["2027-03-25",30099390,8],["2027-03-26",30100830,8],["2027-03-27",30102270,8],["2027-03-28",30103710,8],["2027-03-29",30105150,8],["2027-03-30",30106590,8],["2027-03-31",30108030,8],["2027-04-01",30109455,8],["2027-04-02",30110895,8],["2027-04-03",30112335,8],["2027-04-04",30113775,8],["2027-04-05",30115215,8],["2027-04-06",30116655,8],["2027-04-07",30118095,8],["2027-04-08",30119535,8],["2027-04-09",30120975,8],["2027-04-10",30122400,8],["2027-04-11",30123840,8],["2027-04-12",30125280,8],["2027-04-13",30126720,8],["2027-04-14",30128160,8],["2027-04-15",30129600,8],["2027-04-16",30131040,8],["2027-04-17",30132480,8],["2027-04-18",30133920,8],["2027-04-19",30135345,8],["2027-04-20",30136785,8],["2027-04-21",30138225,8],["2027-04-22",30139665,8],["2027-04-23",30141105,8],["2027-04-24",30142545,8],["2027-04-25",30143985,8],["2027-04-26",30145425,8],["2027-04-27",30146865,8],["2027-04-28",30148305,8],["2027-04-29",30149730,8],["2027-04-30",30151170,8],["2027-05-01",30152610,8],["2027-05-02",30154050,8],["2027-05-03",30155490,8],["2027-05-04",30156930,8],["2027-05-05",30158370,8],["2027-05-06",30159810,8],["2027-05-07",30161250,8],["2027-05-08",30162690,8],["2027-05-09",30164130,8],["2027-05-10",30165570,8],["2027-05-11",30166995,8],["2027-05-12",30168435,8],["2027-05-13",30169875,8],["2027-05-14",30171315,8],["2027-05-15",30172755,8],["2027-05-16",30174195,8],["2027-05-17",30175635,8],["2027-05-18",30177075,8],["2027-05-19",30178515,8],["2027-05-20",30179955,8],["2027-05-21",30181395,8],["2027-05-22",30182835,8],["2027-05-23",30184275,8],["2027-05-24",30185715,8],["2027-05-25",30187155,8],["2027-05-26",30188595,8],["2027-05-27",30190035,8],["2027-05-28",30191460,8],["2027-05-29",30192900,8],["2027-05-30",30194340,8],["2027-05-31",30195780,8],["2027-06-01",30197220,8],["2027-06-02",30198660,8],["2027-06-03",30200100,8],["2027-06-04",30201540,8],["2027-06-05",30202980,8],["2027-06-06",30204420,8],["2027-06-07",30205860,8],["2027-06-08",30207300,8],["2027-06-09",30208740,8],["2027-06-10",30210180,8],["2027-06-11",30211620,8],["2027-06-12",30213060,8],["2027-06-13",30214500,8],["2027-06-14",30215940,8],["2027-06-15",30217380,8],["2027-06-16",30218820,8],["2027-06-17",30220260,8],["2027-06-18",30221700,8],["2027-06-19",30223140,8],["2027-06-20",30224580,8],["2027-06-21",30226020,8],["2027-06-22",30227460,8],["2027-06-23",30228900,8],["2027-06-24",30230340,8],["2027-06-25",30231780,8],["2027-06-26",30233220,8],["2027-06-27",30234660,8],["2027-06-28",30236100,8],["2027-06-29",30237540,8],["2027-06-30",30238980,8],["2027-07-01",30240420,8],["2027-07-02",30241860,8],["2027-07-03",30243300,8],["2027-07-04",30244755,8],["2027-07-05",30246195,8],["2027-07-06",30247635,8],["2027-07-07",30249075,8],["2027-07-08",30250515,8],["2027-07-09",30251955,8],["2027-07-10",30253395,8],["2027-07-11",30254835,8],["2027-07-12",30256275,8],["2027-07-13",30257715,8],["2027-07-14",30259155,8],["2027-07-15",30260595,8],["2027-07-16",30262035,8],["2027-07-17",30263475,8],["2027-07-18",30264915,8],["2027-07-19",30266355,8],["2027-07-20",30267795,8],["2027-07-21",30269235,8],["2027-07-22",30270675,8],["2027-07-23",30272115,8],["2027-07-24",30273570,8],["2027-07-25",30275010,8],["2027-07-26",30276450,8],["2027-07-27",30277890,8],["2027-07-28",30279330,8],["2027-07-29",30280770,8],["2027-07-30",30282210,8],["2027-07-31",30283650,8],["2027-08-01",30285090,8],["2027-08-02",30286530,8],["2027-08-03",30287970,8],["2027-08-04",30289410,8],["2027-08-05",30290850,8],["2027-08-06",30292290,8],["2027-08-07",30293730,8],["2027-08-08",30295185,8],["2027-08-09",30296625,8],["2027-08-10",30298065,8],["2027-08-11",30299505,8],["2027-08-12",30300945,8],["2027-08-13",30302385,8],["2027-08-14",30303825,8],["2027-08-15",30305265,8],["2027-08-16",30306705,8],["2027-08-17",30308145,8],["2027-08-18",30309585,8],["2027-08-19",30311025,8],["2027-08-20",30312465,8],["2027-08-21",30313905,8],["2027-08-22",30315345,8],["2027-08-23",30316800,8],["2027-08-24",30318240,8],["2027-08-25",30319680,8],["2027-08-26",30321120,8],["2027-08-27",30322560,8],["2027-08-28",30324e3,8],["2027-08-29",30325440,8],["2027-08-30",30326880,8],["2027-08-31",30328320,8],["2027-09-01",30329760,8],["2027-09-02",30331200,8],["2027-09-03",30332640,8],["2027-09-04",30334080,8],["2027-09-05",30335535,8],["2027-09-06",30336975,8],["2027-09-07",30338415,8],["2027-09-08",30339855,8],["2027-09-09",30341295,8],["2027-09-10",30342735,8],["2027-09-11",30344175,8],["2027-09-12",30345615,8],["2027-09-13",30347055,8],["2027-09-14",30348495,8],["2027-09-15",30349935,8],["2027-09-16",30351375,8],["2027-09-17",30352815,8],["2027-09-18",30354255,8],["2027-09-19",30355710,8],["2027-09-20",30357150,8],["2027-09-21",30358590,8],["2027-09-22",30360030,8],["2027-09-23",30361470,8],["2027-09-24",30362910,8],["2027-09-25",30364350,8],["2027-09-26",30365790,8],["2027-09-27",30367230,8],["2027-09-28",30368670,8],["2027-09-29",30370110,8],["2027-09-30",30371550,8],["2027-10-01",30373005,8],["2027-10-02",30374445,8],["2027-10-03",30375885,8],["2027-10-04",30377325,8],["2027-10-05",30378765,8],["2027-10-06",30380205,8],["2027-10-07",30381645,8],["2027-10-08",30383085,8],["2027-10-09",30384525,8],["2027-10-10",30385965,8],["2027-10-11",30387405,8],["2027-10-12",30388845,8],["2027-10-13",30390300,8],["2027-10-14",30391740,8],["2027-10-15",30393180,8],["2027-10-16",30394620,8],["2027-10-17",30396060,8],["2027-10-18",30397500,8],["2027-10-19",30398940,8],["2027-10-20",30400380,8],["2027-10-21",30401820,8],["2027-10-22",30403260,8],["2027-10-23",30404700,8],["2027-10-24",30406155,8],["2027-10-25",30407595,8],["2027-10-26",30409035,8],["2027-10-27",30410475,8],["2027-10-28",30411915,8],["2027-10-29",30413355,8],["2027-10-30",30414795,8],["2027-10-31",30416235,8],["2027-11-01",30417675,8],["2027-11-02",30419115,8],["2027-11-03",30420570,8],["2027-11-04",30422010,8],["2027-11-05",30423450,8],["2027-11-06",30424890,8],["2027-11-07",30426330,8],["2027-11-08",30427770,8],["2027-11-09",30429210,8],["2027-11-10",30430650,8],["2027-11-11",30432090,8],["2027-11-12",30433530,8],["2027-11-13",30434985,8],["2027-11-14",30436425,8],["2027-11-15",30437865,8],["2027-11-16",30439305,8],["2027-11-17",30440745,8],["2027-11-18",30442185,8],["2027-11-19",30443625,8],["2027-11-20",30445065,8],["2027-11-21",30446505,8],["2027-11-22",30447945,8],["2027-11-23",30449400,8],["2027-11-24",30450840,8],["2027-11-25",30452280,8],["2027-11-26",30453720,8],["2027-11-27",30455160,8],["2027-11-28",30456600,8],["2027-11-29",30458040,8],["2027-11-30",30459480,8],["2027-12-01",30460920,8],["2027-12-02",30462360,8],["2027-12-03",30463800,8],["2027-12-04",30465240,8],["2027-12-05",30466695,8],["2027-12-06",30468135,8],["2027-12-07",30469575,8],["2027-12-08",30471015,8],["2027-12-09",30472455,8],["2027-12-10",30473895,8],["2027-12-11",30475335,8],["2027-12-12",30476775,8],["2027-12-13",30478215,8],["2027-12-14",30479655,8],["2027-12-15",30481095,8],["2027-12-16",30482535,8],["2027-12-17",30483975,8],["2027-12-18",30485415,8],["2027-12-19",30486870,8],["2027-12-20",30488310,8],["2027-12-21",30489750,8],["2027-12-22",30491190,8],["2027-12-23",30492630,8],["2027-12-24",30494070,8],["2027-12-25",30495510,8],["2027-12-26",30496950,8],["2027-12-27",30498390,8],["2027-12-28",30499830,8],["2027-12-29",30501270,8],["2027-12-30",30502710,8],["2027-12-31",30504150,8],["2028-01-01",30505590,8],["2028-01-02",30507030,8],["2028-01-03",30508470,8],["2028-01-04",30509910,8],["2028-01-05",30511350,8],["2028-01-06",30512790,8],["2028-01-07",30514230,8],["2028-01-08",30515670,8],["2028-01-09",30517110,8],["2028-01-10",30518550,8],["2028-01-11",30519990,8],["2028-01-12",30521415,8],["2028-01-13",30522855,8],["2028-01-14",30524295,8],["2028-01-15",30525735,8],["2028-01-16",30527175,8],["2028-01-17",30528615,8],["2028-01-18",30530055,8],["2028-01-19",30531495,8],["2028-01-20",30532935,8],["2028-01-21",30534375,8],["2028-01-22",30535815,8],["2028-01-23",30537255,8],["2028-01-24",30538695,8],["2028-01-25",30540135,8],["2028-01-26",30541575,8],["2028-01-27",30543015,8],["2028-01-28",30544455,8],["2028-01-29",30545880,8],["2028-01-30",30547320,8],["2028-01-31",30548760,8],["2028-02-01",30550200,8],["2028-02-02",30551640,8],["2028-02-03",30553080,8],["2028-02-04",30554520,8],["2028-02-05",30555960,8],["2028-02-06",30557400,8],["2028-02-07",30558840,8],["2028-02-08",30560280,8],["2028-02-09",30561720,8],["2028-02-10",30563145,8],["2028-02-11",30564585,8],["2028-02-12",30566025,8],["2028-02-13",30567465,8],["2028-02-14",30568905,8],["2028-02-15",30570345,8],["2028-02-16",30571785,8],["2028-02-17",30573225,8],["2028-02-18",30574665,8],["2028-02-19",30576090,8],["2028-02-20",30577530,8],["2028-02-21",30578970,8],["2028-02-22",30580410,8],["2028-02-23",30581850,8],["2028-02-24",30583290,8],["2028-02-25",30584730,8],["2028-02-26",30586170,8],["2028-02-27",30587610,8],["2028-02-28",30589035,8],["2028-02-29",30590475,8],["2028-03-01",30591915,8],["2028-03-02",30593355,8],["2028-03-03",30594795,8],["2028-03-04",30596235,8],["2028-03-05",30597675,8],["2028-03-06",30599115,8],["2028-03-07",30600540,8],["2028-03-08",30601980,8],["2028-03-09",30603420,8],["2028-03-10",30604860,8],["2028-03-11",30606300,8],["2028-03-12",30607740,8],["2028-03-13",30609180,8],["2028-03-14",30610620,8],["2028-03-15",30612045,8],["2028-03-16",30613485,8],["2028-03-17",30614925,8],["2028-03-18",30616365,8],["2028-03-19",30617805,8],["2028-03-20",30619245,8],["2028-03-21",30620685,8],["2028-03-22",30622125,8],["2028-03-23",30623550,8],["2028-03-24",30624990,8],["2028-03-25",30626430,8],["2028-03-26",30627870,8],["2028-03-27",30629310,8],["2028-03-28",30630750,8],["2028-03-29",30632190,8],["2028-03-30",30633630,8],["2028-03-31",30635070,8],["2028-04-01",30636495,8],["2028-04-02",30637935,8],["2028-04-03",30639375,8],["2028-04-04",30640815,8],["2028-04-05",30642255,8],["2028-04-06",30643695,8],["2028-04-07",30645135,8],["2028-04-08",30646575,8],["2028-04-09",30648e3,8],["2028-04-10",30649440,8],["2028-04-11",30650880,8],["2028-04-12",30652320,8],["2028-04-13",30653760,8],["2028-04-14",30655200,8],["2028-04-15",30656640,8],["2028-04-16",30658080,8],["2028-04-17",30659520,8],["2028-04-18",30660945,8],["2028-04-19",30662385,8],["2028-04-20",30663825,8],["2028-04-21",30665265,8],["2028-04-22",30666705,8],["2028-04-23",30668145,8],["2028-04-24",30669585,8],["2028-04-25",30671025,8],["2028-04-26",30672465,8],["2028-04-27",30673905,8],["2028-04-28",30675330,8],["2028-04-29",30676770,8],["2028-04-30",30678210,8],["2028-05-01",30679650,8],["2028-05-02",30681090,8],["2028-05-03",30682530,8],["2028-05-04",30683970,8],["2028-05-05",30685410,8],["2028-05-06",30686850,8],["2028-05-07",30688290,8],["2028-05-08",30689730,8],["2028-05-09",30691170,8],["2028-05-10",30692595,8],["2028-05-11",30694035,8],["2028-05-12",30695475,8],["2028-05-13",30696915,8],["2028-05-14",30698355,8],["2028-05-15",30699795,8],["2028-05-16",30701235,8],["2028-05-17",30702675,8],["2028-05-18",30704115,8],["2028-05-19",30705555,8],["2028-05-20",30706995,8],["2028-05-21",30708435,8],["2028-05-22",30709875,8],["2028-05-23",30711315,8],["2028-05-24",30712755,8],["2028-05-25",30714195,8],["2028-05-26",30715635,8],["2028-05-27",30717060,8],["2028-05-28",30718500,8],["2028-05-29",30719940,8],["2028-05-30",30721380,8],["2028-05-31",30722820,8],["2028-06-01",30724260,8],["2028-06-02",30725700,8],["2028-06-03",30727140,8],["2028-06-04",30728580,8],["2028-06-05",30730020,8],["2028-06-06",30731460,8],["2028-06-07",30732900,8],["2028-06-08",30734340,8],["2028-06-09",30735780,8],["2028-06-10",30737220,8],["2028-06-11",30738660,8],["2028-06-12",30740100,8],["2028-06-13",30741540,8],["2028-06-14",30742980,8],["2028-06-15",30744420,8],["2028-06-16",30745860,8],["2028-06-17",30747300,8],["2028-06-18",30748740,8],["2028-06-19",30750180,8],["2028-06-20",30751620,8],["2028-06-21",30753060,8],["2028-06-22",30754500,8],["2028-06-23",30755940,8],["2028-06-24",30757380,8],["2028-06-25",30758820,8],["2028-06-26",30760260,8],["2028-06-27",30761700,8],["2028-06-28",30763140,8],["2028-06-29",30764580,8],["2028-06-30",30766020,8]];var vc=new Lo(-44.26,170.1,550),np="Pacific/Auckland",As=Math.PI/180,U_=new Intl.DateTimeFormat("en-CA",{timeZone:np,year:"numeric",month:"2-digit",day:"2-digit"}),F_=new Intl.DateTimeFormat("en-NZ",{timeZone:np,hour:"numeric",minute:"2-digit",hour12:!0}),O_=new Intl.DateTimeFormat("en-NZ",{timeZone:"UTC",weekday:"long",day:"numeric",month:"long"}),B_=new Intl.DateTimeFormat("en-NZ",{timeZone:"UTC",weekday:"short",day:"numeric",month:"short"}),Ts=i=>F_.format(i).replace(/[\u202f\u00a0]/g," ").replace(/\./g,"").toLowerCase(),ip=i=>new Date(i+"T12:00:00Z"),ai=i=>O_.format(ip(i)).replace(",",""),sp=i=>B_.format(ip(i)).replace(",","");function rp(i=42,t){let e=t||U_.format(new Date),n=Cr.findIndex(s=>s[0]>=e);return n<0&&(n=Cr.length-i),n=Math.max(0,Math.min(n,Cr.length-i)),Cr.slice(n,n+i).map(s=>s[0])}var Hu=new Map;function qu(i){if(Hu.has(i))return Hu.get(i);let t=Cr.find(c=>c[0]===i),e=new Date(i+"T00:00:00Z"),n=c=>$f("Sun",vc,-1,e,1.2,c)?.date.getTime(),s=n(-4),r=t?t[1]*6e4:n(-15),o=Math.max(n(-18.5)||r+45*6e4,r+20*6e4),a={key:i,dusk:s,session:r,dark:o,places:t?t[2]:8};return Hu.set(i,a),a}var z_=new Jt().set(0,-1,0,0,0,0,1,0,-1,0,0,0,0,0,0,1),No=(i,t,e=new P)=>e.set(Math.cos(i*As)*Math.sin(t*As),Math.sin(i*As),-Math.cos(i*As)*Math.cos(t*As)),ci=i=>[Math.asin(Math.max(-1,Math.min(1,i.y)))/As,(Math.atan2(i.x,-i.z)/As+360)%360];function Do(i,t){let e=Gu(i,t,vc,!0,!0),n=Vu(t,vc,e.ra,e.dec,i==="Sun"?void 0:"normal");return{alt:n.altitude,az:n.azimuth,dir:No(n.altitude,n.azimuth)}}var Xu=["Mercury","Venus","Mars","Jupiter","Saturn"];function $i(){return{q:new Fe,sun:new P(0,-1,0),sunAlt:-18,moon:new P(0,-1,0),moonLit:0,planets:Xu.map(i=>({name:i,dir:new P(0,-1,0),mag:1}))}}var Qf="",jf=[];function Ei(i,t=$i()){let e=new Date(i),n=Kf(e,vc).rot,s=new Jt().set(n[0][0],n[1][0],n[2][0],0,n[0][1],n[1][1],n[2][1],0,n[0][2],n[1][2],n[2][2],0,0,0,0,1);t.q.setFromRotationMatrix(s.premultiply(z_));let r=Do("Sun",e),o=Do("Moon",e);t.sun.copy(r.dir),t.sunAlt=r.alt,t.moon.copy(o.dir),t.moonLit=Yi("Moon",e).phase_fraction;let a=new Date(i).toISOString().slice(0,10);return a!==Qf&&(Qf=a,jf=Xu.map(c=>Yi(c,e).mag)),Xu.forEach((c,l)=>{t.planets[l].dir.copy(Do(c,e).dir),t.planets[l].mag=jf[l]}),t}var tp=new Fe,ep=new Fe,Wu=(i,t,e,n)=>(tp.setFromUnitVectors(i,t),ep.identity().slerp(tp,e),n.copy(i).applyQuaternion(ep));function op(i,t,e,n){return n.q.slerpQuaternions(i.q,t.q,e),Wu(i.sun,t.sun,e,n.sun),Wu(i.moon,t.moon,e,n.moon),n.sunAlt=i.sunAlt+(t.sunAlt-i.sunAlt)*e,n.moonLit=i.moonLit+(t.moonLit-i.moonLit)*e,n.planets.forEach((s,r)=>{Wu(i.planets[r].dir,t.planets[r].dir,e,s.dir),s.mag=t.planets[r].mag}),n}function Yu(i){let t=qu(i),e=new Date(t.session),n=Do("Moon",e),s=Do("Saturn",e),r=Yi("Moon",e).phase_fraction,o=Yi("Saturn",e),a=Yi("Moon",e).phase_angle,c=n.alt<0||r<.15?"The Moon is out of the way, so the Milky Way is at its best.":r>.6?"The Moon is bright, so it\u2019s a good night to look at craters.":"There\u2019s some moonlight, and you\u2019ll still see plenty of stars.",l=s.alt>15?"saturn":n.alt>10?"moon":"jewel";return{...t,line:c,view:l,lit:r,moonAlt:n.alt,moonAz:n.az,ringTilt:o.ring_tilt??0,satPhase:o.phase_angle,moonPhaseAngle:a,start:Ts(e)}}var Ri=`
uniform vec3 uZen, uMid, uHor, uWarm, uAirglow, uMoonSky;
uniform vec3 uSunH, uMoonDir;
uniform float uWarmK, uBelt, uNight;
vec3 skyBase(vec3 d){
  float h = max(d.y, 0.0);
  vec3 c = mix(uHor, uMid, smoothstep(-0.01, 0.15, h));
  c = mix(c, uZen, smoothstep(0.07, 0.44, h));
  vec2 az = normalize(d.xz + 1e-5);
  float s = dot(az, uSunH.xz) * 0.5 + 0.5;
  float warm = pow(s, 3.0) * exp(-h / 0.11) + pow(s, 14.0) * exp(-h / 0.19) * 0.45;
  c = mix(c, uWarm, clamp(warm * uWarmK, 0.0, 1.0));
  c += uWarm * uBelt * pow(1.0 - s, 2.0) * exp(-pow((h - 0.085) / 0.045, 2.0)) * 0.3;
  c += uAirglow * (exp(-pow((h - 0.105) / 0.055, 2.0)) + 0.3 * exp(-pow((h - 0.2) / 0.09, 2.0)));
  float md = max(dot(d, uMoonDir), 0.0);
  c += uMoonSky * (0.55 + 0.45 * pow(md, 5.0)) * (1.0 - 0.35 * h);
  return c;
}
`,Mc=`
  // soft shadow of the observatory cast by the Moon
  float obsShadow(vec3 p, vec3 L){
    float k = dot(L.xz, L.xz); if (k < 1e-4 || L.y < 0.02) return 1.0;
    float s = dot(-p.xz, L.xz) / k; if (s <= 0.0) return 1.0;
    float d = length(p.xz + L.xz * s), y = p.y + L.y * s;
    return 1.0 - 0.8 * (1.0 - smoothstep(2.4, 4.4, d)) * (1.0 - smoothstep(3.8, 6.6, y));
  }
`,Ci=`
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float h31(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float n3(vec3 p){
  vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm3(vec3 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ s += a * n3(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }
`,yc=`
uniform sampler2D uMoonTex;
// q: position on the disc (-1..1, y toward lunar north), l: direction to the Sun in disc space.
vec4 moonDisc(vec2 q, vec3 l, float soft, float lod){
  float r2 = dot(q, q);
  float a = 1.0 - smoothstep(1.0 - soft, 1.0 + soft, sqrt(r2));
  if (a <= 0.0) return vec4(0.0);
  vec3 n = normalize(vec3(q, sqrt(max(0.0, 1.0 - r2))));
  vec2 uv = vec2(atan(n.x, n.z) / 6.2831853 + 0.5, asin(clamp(n.y, -1.0, 1.0)) / 3.14159265 + 0.5);
  vec3 alb = pow(textureLod(uMoonTex, uv, lod).rgb, vec3(2.0));
  float mu0 = dot(n, l);
  float lit = smoothstep(-0.02, 0.09, mu0) * 2.0 * max(mu0, 0.0) / (max(mu0, 0.0) + max(n.z, 0.04));
  vec3 col = alb * 1.55 * min(lit, 1.5);
  return vec4(col, a);
}
`;var Sc=Sh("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");function Ii(i=1){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Pi=new Uint8Array(512);{let i=Ii(77),t=Array.from({length:256},(e,n)=>n);for(let e=255;e>0;e--){let n=i()*(e+1)|0;[t[e],t[n]]=[t[n],t[e]]}for(let e=0;e<512;e++)Pi[e]=t[e&255]}var V_=[1,-1,1,-1,1.4,-1.4,0,0],G_=[1,1,-1,-1,0,0,1.4,-1.4],bc=(i,t,e)=>V_[i&7]*t+G_[i&7]*e;function ap(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=e&255,a=n&255,c=s*s*s*(s*(s*6-15)+10),l=r*r*r*(r*(r*6-15)+10),u=bc(Pi[Pi[o]+a],s,r),h=bc(Pi[Pi[o+1]+a],s-1,r),d=bc(Pi[Pi[o]+a+1],s,r-1),m=bc(Pi[Pi[o+1]+a+1],s-1,r-1);return(u+(h-u)*c+(d-u+(u-h+m-d)*c)*l)*.8}function Rn(i,t,e=4){let n=0,s=.5;for(let r=0;r<e;r++){n+=s*ap(i,t),s*=.5;let o=i*1.6-t*1.2;t=i*1.2+t*1.6,i=o}return n}function wc(i,t,e=6){let n=0,s=.55,r=1;for(let o=0;o<e;o++){let a=1-Math.abs(ap(i,t));a*=a,n+=a*s*r,r=Math.min(1,Math.max(0,a*1.7)),s*=.5;let c=i*1.62-t*1.24+11.3;t=i*1.24+t*1.62+5.7,i=c}return n}var rn=(i,t=0,e=1)=>i<t?t:i>e?e:i,te=(i,t,e)=>{let n=rn((e-i)/(t-i));return n*n*(3-2*n)},Ge=(i,t,e)=>i+(t-i)*e;var Li=[-.054875539,-.873437105,-.483834992,.494109454,-.444829594,.746982249,-.867666136,-.19807639,.455983795],H_=[["Sirius",101.29,-16.72],["Canopus",95.99,-52.7],["Alpha Centauri",219.9,-60.83],["Arcturus",213.92,19.18],["Vega",279.23,38.78],["Capella",79.17,46],["Rigel",78.63,-8.2],["Procyon",114.83,5.22],["Betelgeuse",88.79,7.41],["Achernar",24.43,-57.24],["Hadar",210.96,-60.37],["Altair",297.7,8.87],["Acrux",186.65,-63.1],["Aldebaran",68.98,16.51],["Spica",201.3,-11.16],["Antares",247.35,-26.43],["Fomalhaut",344.41,-29.62],["Mimosa",191.93,-59.69]];function Ac(i){let t=new DataView(Sc.buffer,Sc.byteOffset,Sc.byteLength),e=[];for(let a=0;a+6<=t.byteLength;a+=6)e.push({ra:(t.getInt16(a,!0)/32767*180+360)%360,dec:t.getInt16(a+2,!0)/32767*90,mag:t.getUint8(a+4)/30-2,bv:t.getUint8(a+5)/90-.5});for(let[a,c,l]of H_){let u=null;for(let h of e)Math.abs(h.dec-l)>.3||Math.abs((h.ra-c+540)%360-180)*Math.cos(l*Math.PI/180)>.3||(!u||h.mag<u.mag)&&(u=h);u&&(u.name=a)}let n=Ii(2027),s=Li,r=Math.PI/180,o=0;for(;o<i;){let a=n()*2-1,c=n()*Math.PI*2,l=Math.sqrt(1-a*a),u=l*Math.cos(c),h=l*Math.sin(c),d=s[6]*u+s[7]*h+s[8]*a;n()>.16+.84*Math.exp(-(d*d)/.04)||(e.push({ra:Math.atan2(h,u)/r,dec:Math.asin(a)/r,mag:6+1.4*Math.sqrt(n()),bv:.2+n()*.6}),o++)}return e}var Tc=i=>new P(...new ne().setStyle(i).toArray()),Ec=[[2,"#3d647f","#93909f","#e0b096","#f4bd8c",.95],[-2,"#1c4a5e","#77708a","#c9968f","#eaa488",.95],[-4,"#133846","#55546e","#a27b85","#d09287",.96],[-6,"#102e3a","#3f465b","#74636f","#b57b76",.95],[-9,"#0c1d27","#1f2f3b","#3a414c","#7a5558",.85],[-12,"#08141b","#102029","#1c2d35","#3d363b",.7],[-15,"#060e13","#0a171d","#122229","#1d2529",.4],[-18,"#050b0f","#081217","#0c1a20","#101c21",.2]].map(i=>[i[0],Tc(i[1]),Tc(i[2]),Tc(i[3]),Tc(i[4]),i[5]]);function cp(){return{uZen:{value:new P},uMid:{value:new P},uHor:{value:new P},uWarm:{value:new P},uAirglow:{value:new P},uMoonSky:{value:new P},uSunH:{value:new P(-1,0,0)},uMoonDir:{value:new P(0,-1,0)},uWarmK:{value:.9},uBelt:{value:0},uNight:{value:0}}}function Pr(i){return Math.pow(i.moonLit,1.7)*te(-.03,.2,i.moon.y)}function lp(i,t){let e=t.sunAlt,n=0;for(;n<Ec.length-2&&e<Ec[n+1][0];)n++;let s=Ec[n],r=Ec[n+1],o=rn((s[0]-e)/(s[0]-r[0]));i.uZen.value.lerpVectors(s[1],r[1],o),i.uMid.value.lerpVectors(s[2],r[2],o),i.uHor.value.lerpVectors(s[3],r[3],o),i.uWarm.value.lerpVectors(s[4],r[4],o),i.uWarmK.value=s[5]+(r[5]-s[5])*o,i.uBelt.value=te(-10,-4,e),i.uNight.value=te(-7,-15,e),i.uSunH.value.set(t.sun.x,0,t.sun.z).normalize(),i.uMoonDir.value.copy(t.moon);let a=te(-9,-16,e);i.uAirglow.value.set(.005,.01,.007).multiplyScalar(a*(1-.6*Pr(t))),i.uMoonSky.value.set(.011,.027,.054).multiplyScalar(Pr(t)*te(-4,-12,e))}var up=()=>new ue().setAttribute("position",new Zt([-1,-1,0,3,-1,0,-1,3,0],3));function W_(i,t){let e=t?4096:2048,n=e/2,s=new De(e,n,{depthBuffer:!1,minFilter:Te,magFilter:Te,wrapS:gi}),r=(u,h)=>{let d=Math.PI/180,m=Math.cos(h*d)*Math.cos(u*d),p=Math.cos(h*d)*Math.sin(u*d),_=Math.sin(h*d),g=Li;return new P(g[0]*m+g[1]*p+g[2]*_,g[3]*m+g[4]*p+g[5]*_,g[6]*m+g[7]*p+g[8]*_)},o=new he({glslVersion:Ce,depthTest:!1,depthWrite:!1,uniforms:{uLMC:{value:r(80.9,-69.8)},uSMC:{value:r(13.2,-72.8)}},vertexShader:"out vec2 vUv; void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
    precision highp float; in vec2 vUv; out vec4 o;
    uniform vec3 uLMC, uSMC;
    ${Ci}
    float wrapd(float a){ return mod(a + 540.0, 360.0) - 180.0; }
    float blob(float l, float b, float l0, float b0, float sl, float sb){
      float dl = wrapd(l - l0) / sl, db = (b - b0) / sb; return exp(-dl * dl - db * db);
    }
    void main(){
      float lon = (vUv.x - 0.5) * 6.2831853, lat = (vUv.y - 0.5) * 3.14159265;
      vec3 d = vec3(cos(lat) * cos(lon), cos(lat) * sin(lon), sin(lat));
      float l = degrees(lon), b = degrees(lat);
      vec3 warp = vec3(fbm3(d * 7.0), fbm3(d * 7.0 + 31.0), fbm3(d * 7.0 + 67.0)) - 0.5;
      vec3 q = d + warp * 0.045;                                  // no stretching: it read as marble
      float bw = b + (fbm3(d * 5.0 + 9.0) - 0.5) * 4.0;
      float c = cos(lon * 0.5); c *= c;
      float outer = exp(-pow(wrapd(l - 215.0) / 55.0, 2.0));
      float along = (0.2 + 0.8 * pow(c, 1.3)) * (1.0 - 0.45 * outer);
      along += 0.34 * exp(-pow(wrapd(l - 285.0) / 24.0, 2.0));
      float width = 4.6 + 6.5 * pow(c, 3.0);
      // a smooth glow first
      float band = exp(-pow(bw / width, 2.0)) * along;
      float wide = exp(-pow(b / (width * 2.5), 2.0)) * along * 0.24;
      float bulge = blob(l, b, 2.0, -3.0, 16.0, 9.0) * 0.9;
      float clouds = blob(l,bw, 7.0,-3.0, 6.0,3.0)*0.8 + blob(l,bw, 27.0,-2.0, 5.0,3.5)*0.65 + blob(l,bw, 75.0,1.0, 9.0,3.5)*0.4
        + blob(l,bw, 287.5,-0.6, 6.0,2.6)*1.0 + blob(l,bw, 314.0,0.0, 11.0,2.4)*0.55 + blob(l,bw, 332.0,-2.0, 8.0,3.0)*0.6
        + blob(l,bw, 299.0,0.8, 4.0,2.2)*0.6 + blob(l,bw, 265.0,-2.0, 9.0,4.0)*0.32 + blob(l,bw, 238.0,-1.0, 10.0,3.0)*0.2;
      float mottle = smoothstep(0.25, 0.75, fbm3(q * 14.0));
      float light = band * (0.82 + 0.36 * mottle) + wide + bulge * 0.7 + clouds * (0.5 + 0.35 * mottle);
      // dust: soft-edged absences along the plane
      float n1 = fbm3(q * 13.0 + 5.0), n2b = fbm3(q * 31.0 + 23.0);
      float near = exp(-pow((bw + 0.6 * sin(lon * 3.0)) / (2.6 + 2.0 * c), 2.0));
      float dust = near * (smoothstep(0.42, 0.66, n1) * 1.0 + smoothstep(0.45, 0.70, n2b) * 0.55) * (0.6 + 0.4 * c);
      dust += exp(-pow((bw - 0.3) / 1.1, 2.0)) * smoothstep(0.35, 0.65, fbm3(q * 17.0 + 61.0)) * 0.55 * (0.4 + 0.6 * c);
      float rift = exp(-pow((bw - 1.0 - l * 0.035) / 2.4, 2.0)) * smoothstep(-4.0, 14.0, wrapd(l)) * (1.0 - smoothstep(62.0, 84.0, wrapd(l)));
      dust += rift * (0.45 + 0.5 * smoothstep(0.3, 0.7, fbm3(q * 19.0)));
      float coal = blob(l + warp.x * 5.0, b + warp.y * 5.0, 302.6, -1.0, 3.6, 3.2);
      dust += smoothstep(0.02, 0.9, coal) * (0.45 + 0.9 * smoothstep(0.3, 0.7, fbm3(q * 38.0 + 3.0)));
      dust += blob(l + warp.y * 9.0, b + warp.z * 9.0, 355.0, 14.0, 9.0, 5.0) * 0.4;
      light *= exp(-dust * 1.35);
      light *= 0.86 + 0.28 * smoothstep(0.25, 0.75, fbm3(q * 55.0 + 2.0));
      // warm in the core, cool toward the edges
      float core = exp(-pow(bw / (width * 0.75), 2.0)) * (0.55 + 0.45 * c);
      vec3 col = mix(vec3(0.56, 0.69, 0.95), vec3(1.0, 0.84, 0.64), clamp(core + bulge, 0.0, 1.0));
      vec3 rgb = col * light * 0.092;
      // the countless stars that make it: two layers of fine points, thickest where the glow is
      float dens = clamp(light, 0.0, 1.4);
      vec3 cell = floor(d * 760.0); float st = h31(cell);
      rgb += col * step(0.985 - 0.06 * dens, st) * pow(h31(cell + 4.0), 3.0) * (dens * 0.20 + 0.006);
      cell = floor(d * 1270.0); st = h31(cell + 19.0);
      rgb += col * step(0.95 - 0.10 * dens, st) * pow(h31(cell + 8.0), 2.0) * dens * 0.055;
      // emission knots (eta Carinae and friends)
      rgb += vec3(0.040, 0.015, 0.021) * blob(l + warp.x * 2.0, b + warp.y * 2.0, 287.6, -0.7, 0.9, 0.7);
      // Magellanic Clouds: smooth falloff to nothing, a brighter bar off centre in the large one
      vec3 wm = d + warp * 0.022;
      vec3 a = wm - uLMC; float da = length(a);
      vec3 ax = normalize(cross(uLMC, vec3(0.3, 0.5, 0.81))), ay = cross(uLMC, ax);
      vec3 ab = a - ay * 0.012 - ax * 0.004;
      float along1 = dot(ab, ax), across1 = length(ab - ax * along1);
      float lm = 0.42 * exp(-da / 0.030) + 0.3 * exp(-pow(da / 0.040, 2.0))
               + 0.75 * exp(-pow(along1 / 0.022, 2.0) - pow(across1 / 0.008, 2.0));
      lm *= 0.82 + 0.36 * smoothstep(0.25, 0.75, fbm3(d * 85.0));
      vec3 s = wm - uSMC; vec3 sx = normalize(cross(uSMC, vec3(0.7, 0.1, 0.71)));
      float along2 = dot(s, sx), across2 = length(s - sx * along2);
      float sm = exp(-sqrt(pow(along2 / 0.020, 2.0) + pow(across2 / 0.012, 2.0))) * 0.75;
      vec3 mc = vec3(0.70, 0.77, 0.90);
      rgb += mc * (lm * 0.030 + sm * 0.026);
      rgb += mc * step(0.985 - 0.06 * clamp(lm + sm, 0.0, 1.0), h31(floor(d * 900.0) + 41.0)) * (lm + sm) * 0.07;
      o = vec4(sqrt(clamp(rgb, 0.0, 1.0)) + (h21(gl_FragCoord.xy) - 0.5) / 255.0, 1.0);
    }`}),a=up(),c=new zn,l=new jt(a,o);return l.frustumCulled=!1,c.add(l),i.setRenderTarget(s),i.render(c,new Qn),i.setRenderTarget(null),o.dispose(),a.dispose(),s}function hp(i){let t=new mo().load("moon.webp",i,void 0,i);return t.colorSpace=Hn,t.wrapS=gi,t.minFilter=Vn,t.anisotropy=4,t}function dp(i,t,e,n){let s=W_(i,t),r={...e,uMW:{value:s.texture},uWorldToGal:{value:new Nt},uMWK:{value:0},uMWGain:{value:1},uSunDir:{value:new P},uMoonLit:{value:0},uMoonNorth:{value:new P(0,1,0)},uMoonTex:{value:n}},o=new he({glslVersion:Ce,uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:`
      out vec3 vDir;
      void main(){
        vec4 v = inverse(projectionMatrix) * vec4(position.xy, 1.0, 1.0);
        vDir = inverse(mat3(viewMatrix)) * (v.xyz / v.w);
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }`,fragmentShader:`
      precision highp float; in vec3 vDir; out vec4 o;
      uniform sampler2D uMW; uniform mat3 uWorldToGal; uniform float uMWK, uMWGain, uMoonLit; uniform vec3 uSunDir, uMoonNorth;
      ${Ri}
      ${Ci}
      ${yc}
      void main(){
        vec3 d = normalize(vDir);
        vec3 col = skyBase(d);
        if (uMWK > 0.001){
          vec3 g = uWorldToGal * d;
          vec2 uv = vec2(atan(g.y, g.x) / 6.2831853 + 0.5, asin(clamp(g.z, -1.0, 1.0)) / 3.14159265 + 0.5);
          vec3 m = textureLod(uMW, uv, 0.0).rgb; m *= m;
          float ext = smoothstep(-0.01, 0.24, d.y);
          col += m * uMWK * ext * uMWGain;
        }
        // Moon: twice its true size, lit side toward the Sun, tilted with the sky
        float cm = dot(d, uMoonDir);
        if (cm > 0.9){
          vec3 up = normalize(uMoonNorth - uMoonDir * dot(uMoonNorth, uMoonDir)), right = cross(uMoonDir, up);
          float R = 0.0092;
          vec2 q = vec2(dot(d, right), dot(d, up)) / R;
          float dist = length(q);
          vec3 t = normalize(uSunDir - uMoonDir * dot(uSunDir, uMoonDir));
          float ci = 2.0 * uMoonLit - 1.0, si = sqrt(max(0.0, 1.0 - ci * ci));
          vec3 lm = -uMoonDir * ci + t * si;
          vec3 l = vec3(dot(lm, right), dot(lm, up), dot(lm, -uMoonDir));
          if (dist < 1.2){
            float px = fwidth(dist);
            vec4 md = moonDisc(q, l, px, clamp(log2(px * 200.0), 0.0, 7.0));
            col = mix(col, md.rgb * 1.05 + col * 0.7, md.a);
          }
          float glow = uMoonLit * uMoonLit;
          col += vec3(0.55, 0.66, 0.75) * glow * (0.11 * exp(-max(dist - 1.0, 0.0) * 1.1) + 0.03 * exp(-dist / 6.0) + 0.008 * exp(-dist / 24.0));
        }
        o = vec4(col, 1.0);
      }`}),a=up(),c=new jt(a,o);c.frustumCulled=!1,c.renderOrder=-10;let l=new Nt().set(...Li),u=new Jt,h=new Nt;return{mesh:c,uniforms:r,update(d){h.setFromMatrix4(u.makeRotationFromQuaternion(d.q)).transpose(),r.uWorldToGal.value.multiplyMatrices(l,h),r.uSunDir.value.copy(d.sun),r.uMoonLit.value=d.moonLit,r.uMoonNorth.value.set(0,-.3978,.9175).applyQuaternion(d.q),r.uMWK.value=te(-11.5,-18,d.sunAlt)*(1-.93*Math.pow(Pr(d),.55))},gain(d){r.uMWGain.value=d},dispose(){s.dispose(),o.dispose(),a.dispose(),n.dispose()}}}var Es=[[0,-3.5],[-2,-2],[-4,.45],[-6,1.7],[-9,3.2],[-12,4.7],[-15,6.1],[-18,7.6]];function mp(i){if(i>=Es[0][0])return Es[0][1];for(let t=1;t<Es.length;t++)if(i>=Es[t][0]){let[e,n]=Es[t-1],[s,r]=Es[t];return n+(r-n)*(e-i)/(e-s)}return Es.at(-1)[1]}var X_=i=>{let t=[[-.4,.7,.8,1],[0,.82,.88,1],[.4,.96,.97,1],[.65,1,.96,.91],[1,1,.88,.74],[1.5,1,.79,.58],[2.2,1,.68,.46]],e=rn(i,-.4,2.2),n=1;for(;n<t.length-1&&e>t[n][0];)n++;let s=t[n-1],r=t[n],o=(e-s[0])/(r[0]-s[0]);return[1,2,3].map(a=>Math.pow(s[a]+(r[a]-s[a])*o,1.6)).map(a=>a*.88+.12)},q_=`
  in vec3 color; in float mag, seed;
  uniform mat3 uRot; uniform float uLim, uPx, uTime, uTwinkle, uGain, uBright;
  out vec3 vCol; out float vHalo;
  void main(){
    vec3 d = uRot * position;
    vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * d, 1.0);
    float m = mag + 0.11 / max(d.y + 0.03, 0.05) - 0.1;      // extinction toward the horizon
    float vis = clamp((uLim - m) / 0.9, 0.0, 1.0) * step(0.0, d.y);
    float flux = pow(10.0, -0.4 * (m - 1.0));
    float b = clamp(pow(flux, 0.56) * 0.66, 0.022, 2.4) * (1.0 + 0.9 * smoothstep(3.0, 0.5, uLim) * step(mag, 1.5));
    float h = 1.0 - clamp(d.y, 0.0, 1.0);
    float amp = (0.04 + 0.34 * h * h * h * h) * uTwinkle;
    b *= 1.0 + amp * sin(uTime * (3.1 + seed * 4.0) + seed * 97.0) * sin(uTime * 1.7 + seed * 41.0);
    float top = step(mag, uBright) * smoothstep(1.5, 4.0, uLim);
    b = mix(b, max(b * 2.6, 0.62), top);
    vHalo = step(mag, 0.62);
    float size = clamp(1.5 + pow(flux, 0.3) * 0.95, 1.6, 4.4) * (mag < 1.5 ? 1.22 : 1.0);
    size *= mix(1.0, 4.6, vHalo);
    gl_PointSize = max(size * uPx * (1.0 + 0.3 * top), 2.0);
    vCol = color * b * vis * uGain;
    gl_Position = vis > 0.0 ? p.xyww : vec4(2.0, 2.0, 2.0, 1.0);
  }`,Y_=`
  precision highp float; in vec3 vCol; in float vHalo; out vec4 o;
  void main(){
    vec2 q = gl_PointCoord * 2.0 - 1.0; float r = length(q);
    if (r > 1.0) discard;
    float core = vHalo > 0.5 ? exp(-r * r * 58.0) + 0.085 * exp(-r * 5.0) * (1.0 - r) : exp(-r * r * 4.2);
    o = vec4(vCol * core, 1.0);
  }`;function fp(i){return new he({glslVersion:Ce,uniforms:i,vertexShader:q_,fragmentShader:Y_,transparent:!0,depthTest:!0,depthWrite:!1,blending:_s})}var gp=i=>{let t=Math.PI/180;return new P(Math.cos(i.dec*t)*Math.cos(i.ra*t),Math.cos(i.dec*t)*Math.sin(i.ra*t),Math.sin(i.dec*t))};function pp(i){let t=[],e=[],n=[],s=[];i.forEach((o,a)=>{t.push(...gp(o).toArray()),e.push(...X_(o.bv)),n.push(o.mag),s.push(a*.61803%1)});let r=new ue;return r.setAttribute("position",new Zt(t,3)),r.setAttribute("color",new Zt(e,3)),r.setAttribute("mag",new Zt(n,1)),r.setAttribute("seed",new Zt(s,1)),r}function xp(i){let t=Ac(i),e={uRot:{value:new Nt},uLim:{value:0},uPx:{value:1},uTime:{value:0},uTwinkle:{value:1},uGain:{value:1},uBright:{value:2.9}};e.uBright.value=t.map(h=>h.mag).sort((h,d)=>h-d)[149];let n=new lr(pp(t),fp(e));n.frustumCulled=!1,n.renderOrder=-9;let s={...e,uRot:{value:new Nt}},r=pp(Array.from({length:5},()=>({ra:0,dec:0,mag:1,bv:.6}))),o=[[1,.9,.8],[1,.98,.92],[1,.68,.48],[1,.95,.85],[1,.9,.68]];r.setAttribute("color",new Zt(o.flat(),3));let a=new lr(r,fp(s));a.frustumCulled=!1,a.renderOrder=-9;let c=new Ve;c.add(n,a);let l=new Jt,u=t.filter(h=>h.name).map(h=>({name:h.name,mag:h.mag,eq:gp(h)}));return{group:c,uniforms:e,named:u,update(h,d){e.uRot.value.setFromMatrix4(l.makeRotationFromQuaternion(h.q)),e.uLim.value=d;let m=r.attributes.position,p=r.attributes.mag;h.planets.forEach((_,g)=>{m.setXYZ(g,_.dir.x,_.dir.y,_.dir.z),p.setX(g,_.mag)}),m.needsUpdate=p.needsUpdate=!0},dispose(){n.geometry.dispose(),r.dispose(),n.material.dispose(),a.material.dispose()}}}var Rs=-48,$_=[[240,-420,9,190],[108,-173,7,100],[58,-92,-6.5,50],[8,-12,-.5,55],[0,0,0,55],[-48,52,-7,46],[-100,150,-42,40]],J_=[[78,50,-17,30],[34,16,-5,24],[0,0,-1.4,26],[-62,-22,-4.5,27],[-135,-68,-9,40],[-260,-105,-4,62],[-400,-175,-20,80]],Z_=[$_,J_].flatMap(i=>i.slice(1).map((t,e)=>[i[e],t]));function K_(i,t){let e=-90;for(let[r,o]of Z_){let a=o[0]-r[0],c=o[1]-r[1],l=Math.max(0,Math.min(1,((i-r[0])*a+(t-r[1])*c)/(a*a+c*c))),u=Math.hypot(i-r[0]-a*l,t-r[1]-c*l),h=Ge(r[3],o[3],l);e=Math.max(e,Ge(r[2],o[2],l)-60*(1-Math.exp(-((u/h)**2))))}let n=Math.hypot(i,t),s=Math.max(n-30-Rn(i/30+4,t/30,3)*22,0)/46;return e=Math.max(e,-1.4-60*(1-Math.exp(-s*s))),e}var Q_=[[2750,330,66,420,3.1],[3900,420,120,700,9.7],[6300,1100,390,1600,17.3],[11200,1900,960,3e3,29.9],[16400,2300,1560,4400,41.2]],j_=[[176,11600,340,1900,2.8,.2],[190.5,11e3,960,1450,1.55,.45],[196.5,11400,560,430,1.5,-.2],[219,12200,450,1500,3.4,-.15],[231,10900,620,850,1.7,-.55],[158,11500,700,800,1.7,-.4],[247,11900,320,1400,2,.55],[14,11500,880,900,1.1,.35],[38,12e3,420,1700,3,-.1],[61,11e3,640,480,1.3,-.45],[86,11700,360,1300,2.2,.5],[108,11100,780,700,1.2,.25],[133,11800,390,1600,3.2,.1],[268,11300,800,1e3,1.35,-.3],[291,12100,410,520,1.7,.5],[312,11200,620,1500,2.6,-.5],[339,11e3,540,460,1.1,.15]].map(([i,t,e,n,s,r])=>[Math.sin(i*Math.PI/180)*t,-Math.cos(i*Math.PI/180)*t,e,n,s,r]);function Ji(i,t){let e=Math.hypot(i,t),n=-60+Rn(i/700,t/700,4)*14,s=0;if(e>1500){let o=i/e,a=t/e;for(let[c,l,u,h,d]of Q_){let m=c*(1+.3*Rn(o*2.1+d,a*2.1-d,3)),p=(e-m)/l;if(p<0&&(p*=1.15),Math.abs(p)>2.3)continue;let _=u*(.32+1.05*te(-.3,.38,Rn(o*4.2-d,a*4.2+d,3))),g=Rn(i/(h*1.3),t/(h*1.3)+d,3)*(c>5e3?.95:.55),x=wc(i/h+g+d,t/h-g,c>5e3?7:5);c>5e3&&(x=Math.pow(Math.min(1.2,x),1.15+1.5*Rn(o*7.3+d*2,a*7.3-d,3))),s=Math.max(s,Math.exp(-p*p)*_*(.2+.86*x)*(c>1e4?.76:c>5e3?.92:1))}}if(e>8e3&&e<15e3)for(let[o,a,c,l,u,h]of j_){let d=i-o,m=t-a;if(Math.abs(d)>l*4||Math.abs(m)>l*4)continue;let p=(d*-a+m*o)/Math.hypot(o,a),_=(d*o+m*a)/Math.hypot(o,a),g=Math.hypot((p+Rn(i/700,t/700+c,3)*l*.5)/(l*(1+h*Math.sign(p))),_/Math.min(900,l*.8));if(g>=2.6)continue;let x=wc(i/640+c,t/640-l,5);s=Math.max(s,(c*.8+180)*Math.exp(-Math.pow(g,Math.max(1.55,u))*1.1)*(.72+.36*x))}let r=n+s;if(e<700){let o=K_(i,t);o>-75&&(o+=Rn(i/26,t/26,4)*3.6+Rn(i/5.5,t/5.5,3)*.6+(wc(i/34,t/34,4)-.55)*4.2*te(14,40,e),o=Ge(o,-.06,1-te(7.5,17,e))),r=Math.max(r,o)}return r}function tv(i){let t=[0],e=(s,r)=>{let o=t.at(-1);for(;o<s-1e-6;)o=Math.min(s,o+r(o)),t.push(o)},n=i?1.6:1;return e(1.2,()=>1.2),e(600,s=>Math.max(.55,s*.036)*n),e(2400,s=>s*.09*n),e(4400,()=>55*n),e(8200,()=>95*n),e(13600,()=>105*n),e(19500,()=>170*n),t}function ev(i){let t=tv(i),e=i?1024:2048,n=t.length,s=new Float32Array(e*n*3),r=new Float32Array(e*n*3),o=[],a=[];for(let p=0;p<e;p++){let _=p/e*Math.PI*2;o[p]=Math.sin(_),a[p]=-Math.cos(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let g=o[_]*t[p],x=a[_]*t[p],S=(p*e+_)*3;s[S]=g,s[S+1]=p&&t[p]>1.3?Ji(g,x):-.06,s[S+2]=x}let c=new P,l=new P,u=new P;for(let p=0;p<n;p++)for(let _=0;_<e;_++){let g=(p*e+(_+1)%e)*3,x=(p*e+(_+e-1)%e)*3,S=(Math.min(n-1,p+1)*e+_)*3,T=(Math.max(0,p-1)*e+_)*3;c.set(s[g]-s[x],s[g+1]-s[x+1],s[g+2]-s[x+2]),l.set(s[S]-s[T],s[S+1]-s[T+1],s[S+2]-s[T+2]),u.crossVectors(c,l).normalize(),u.y<0&&u.negate(),p<2&&u.set(0,1,0),r.set([u.x,u.y,u.z],(p*e+_)*3)}let h=new Uint32Array(e*(n-1)*6),d=0;for(let p=0;p<n-1;p++)for(let _=0;_<e;_++){let g=(_+1)%e,x=p*e+_,S=p*e+g,T=(p+1)*e+_,w=(p+1)*e+g;h.set([x,S,T,S,w,T],d),d+=6}let m=new ue;return m.setAttribute("position",new Ae(s,3)),m.setAttribute("normal",new Ae(r,3)),m.setIndex(new Ae(h,1)),m}function nv(){let t=new Uint8Array(1048576),e=Ii(5),n=Array.from({length:256*256},()=>e()),s=(o,a,c)=>{let l=Math.floor(o),u=Math.floor(a),h=o-l,d=a-u,m=(g,x)=>n[(x%c*256+g%c)%65536],p=h*h*(3-2*h),_=d*d*(3-2*d);return Ge(Ge(m(l,u),m(l+1,u),p),Ge(m(l,u+1),m(l+1,u+1),p),_)};for(let o=0;o<512;o++)for(let a=0;a<512;a++){let c=0,l=0,u=.5;for(let d=0;d<6;d++){let m=8<<d,p=s(a/512*m,o/512*m,m);c+=u*p;let _=1-Math.abs(p*2-1);l+=u*_*_,u*=.52}let h=(o*512+a)*4;t[h]=Math.min(255,c*255),t[h+1]=Math.min(255,l*255),t[h+2]=e()*255,t[h+3]=255}let r=new vi(t,512,512,sn);return r.wrapS=r.wrapT=gi,r.magFilter=Te,r.minFilter=Vn,r.generateMipmaps=!0,r.anisotropy=8,r.needsUpdate=!0,r}var vp=`
vec3 aerial(vec3 col, vec3 wp){
  vec3 v = wp - cameraPosition; float dist = length(v);
  vec3 dir = v / dist;
  vec2 az = normalize(dir.xz);
  vec3 haze = skyBase(normalize(vec3(az.x, 0.045, az.y)));
  float far = 1.0 - exp(-max(dist - 500.0, 0.0) / 21000.0);
  float mist = exp(-max(wp.y - (${Rs}.0), 0.0) / 70.0) * (1.0 - exp(-max(dist - 1500.0, 0.0) / 4200.0)) * 0.62;
  float f = 1.0 - (1.0 - far) * (1.0 - mist);
  return mix(col, haze * (0.82 + 0.3 * mist), f);
}
`,_p=`
  out vec3 vW, vN;
  uniform float uSink;
  float sunk(float y, vec2 p){ float r = length(p); return mix(y, min(y, -53.0), uSink * smoothstep(36.0, 58.0, r) * (1.0 - smoothstep(1900.0, 2400.0, r))); }
  void main(){
    vec4 w = modelMatrix * vec4(position, 1.0);
    if (modelMatrix[3].y > -1.0) w.y = sunk(w.y, w.xz);
    vW = w.xyz; vN = normal;
    gl_Position = projectionMatrix * viewMatrix * w;
  }`,iv=`
  precision highp float; in vec3 vW, vN; out vec4 o;
  uniform sampler2D uNoise; uniform vec3 uMoonCol, uDoor; uniform float uClipY, uWalk;
  ${Ri}
  ${vp}
  ${Mc}
  float rid(vec2 p){ return texture(uNoise, p).g; }
  void main(){
    if (vW.y < uClipY) discard;
    float r = length(vW.xz);
    vec3 N = normalize(vN);
    float farK = smoothstep(1800.0, 4200.0, r);
    // crags and gullies below the mesh resolution
    vec2 p1 = vW.xz / 2300.0, p2 = vW.xz / 610.0; const float e = 0.006;
    vec2 g1 = vec2(rid(p1 + vec2(e, 0)) - rid(p1 - vec2(e, 0)), rid(p1 + vec2(0, e)) - rid(p1 - vec2(0, e)));
    vec2 g2 = vec2(rid(p2 + vec2(e, 0)) - rid(p2 - vec2(e, 0)), rid(p2 + vec2(0, e)) - rid(p2 - vec2(0, e)));
    N = normalize(N + vec3(-(g1.x * 3.2 + g2.x * 2.0), 0.0, -(g1.y * 3.2 + g2.y * 2.0)) * farK);
    float n1 = texture(uNoise, vW.xz / 1100.0).r, n2 = texture(uNoise, vec2(vW.x + vW.z * 0.6, vW.y * 2.6) / 800.0).r;
    float near = texture(uNoise, vW.xz / 21.0).r, tuft = texture(uNoise, vW.xz / 4.3).g;
    vec3 ground = mix(vec3(0.022, 0.020, 0.015), vec3(0.075, 0.058, 0.036), smoothstep(0.35, 0.72, near)) * (0.55 + 0.9 * tuft);
    vec3 rock = mix(vec3(0.032, 0.034, 0.038), vec3(0.078, 0.074, 0.070), n1);
    vec3 alb = mix(ground, rock, farK);
    float line = 215.0 + (n2 - 0.5) * 420.0 + (n1 - 0.5) * 260.0;
    float snow = smoothstep(line - 25.0, line + 110.0, vW.y) * smoothstep(0.30, 0.66, N.y + (n2 - 0.5) * 0.9) * smoothstep(4600.0, 6500.0, r);
    alb = mix(alb, vec3(0.62, 0.66, 0.72), snow);
    vec3 sky = uZen * 0.55 + uMid * 0.3 + uHor * 0.15;
    vec3 amb = sky * (0.45 + 0.55 * N.y) * (2.1 - 0.45 * snow) + vec3(0.0085, 0.014, 0.019) * (0.3 + 0.7 * N.y);
    vec3 L = normalize(vec3(uSunH.x, 0.16, uSunH.z));
    float side = max(dot(N, L), 0.0);
    amb += vec3(0.042, 0.068, 0.090) * uNight * (1.0 - farK) * (0.25 + 0.75 * N.y);
    vec3 col = alb * (amb + uWarm * pow(side, 1.0 + snow * 0.8) * uWarmK * (0.55 + 2.4 * snow) + uMoonCol * (pow(max(dot(N, uMoonDir) * 0.72 + 0.28, 0.0), 1.6) * 1.25 * obsShadow(vW, uMoonDir) + 0.22 + 0.2 * N.y));
    // red spill from the doorway
    vec3 dv = uDoor - vW; float dd = dot(dv, dv);
    col += alb * vec3(0.55, 0.018, 0.008) * max(dot(N, normalize(dv)) + 0.25, 0.0) * 5.0 / (1.0 + dd * 0.55);
    vec2 rel = vW.xz - uDoor.xz; vec2 fwd = normalize(uDoor.xz);
    float ahead = dot(rel, fwd), across = length(rel - fwd * ahead);
    col += (alb * 2.2 + 0.012) * vec3(0.30, 0.012, 0.006) * step(0.0, ahead) * exp(-ahead / 15.0) * exp(-pow(across / (1.2 + ahead * 0.22), 2.0));
    if (uWalk > 0.001 && r < 90.0){
      // starlight from one side, so hollows and rises read
      float e2 = 0.01; vec2 p3 = vW.xz / 19.0;
      vec2 g3 = vec2(rid(p3 + vec2(e2, 0)) - rid(p3 - vec2(e2, 0)), rid(p3 + vec2(0, e2)) - rid(p3 - vec2(0, e2)));
      vec3 N3 = normalize(normalize(vN) + vec3(-g3.x, 0.0, -g3.y) * 2.6);
      float form = pow(clamp(dot(N3, normalize(vec3(-0.75, 0.38, -0.3))), 0.0, 1.0), 2.0);
      col += (ground * 0.55 + 0.004) * vec3(0.55, 0.78, 1.0) * form * uWalk * (1.0 - smoothstep(55.0, 90.0, r));
      // the gravel path
      float off = dot(rel, vec2(-fwd.y, fwd.x)), d = ahead + 3.45;
      float t = clamp((d - 6.0) / 14.0, 0.0, 1.0);
      float side = off - sin(d * 0.13 - 0.8) * 1.5 * t * t * (3.0 - 2.0 * t);
      float ragged = (texture(uNoise, vW.xz / 7.0).g - 0.45) * 0.55;
      float on = (1.0 - smoothstep(0.62, 0.95, abs(side) + ragged)) * smoothstep(5.6, 6.6, d) * (1.0 - smoothstep(52.0, 68.0, d));
      float grit = texture(uNoise, vW.xz / 11.0).b;
      float worn = texture(uNoise, vW.xz / 37.0).r;
      vec3 gravel = vec3(0.011, 0.0145, 0.0165) * (0.55 + 0.9 * grit) * (0.75 + 0.5 * worn);
      col = mix(col, gravel, on * uWalk);
      // pools of red under the markers
      float n = clamp(floor((d - 8.0) / 4.0 + 0.5), 0.0, 13.0);
      float lampSide = mod(n, 2.0) < 0.5 ? -1.05 : 1.05;
      vec2 q = vec2(d - (8.0 + n * 4.0), side - lampSide);
      col += (gravel * 3.0 + alb * 0.6 + 0.004) * vec3(0.62, 0.030, 0.012) * exp(-dot(q, q) / 0.62) * uWalk * 3.2;
    }
    o = vec4(aerial(col, vW), 1.0);
  }`,sv=`
  precision highp float; in vec3 vW, vN; out vec4 o;
  uniform sampler2D uNoise, uRefl; uniform vec2 uRes; uniform vec3 uMoonCol; uniform float uTime;
  ${Ri}
  ${vp}
  void main(){
    vec3 v = vW - cameraPosition; float dist = length(v); vec3 V = v / dist;
    vec2 p = vW.xz;
    float wind = smoothstep(0.38, 0.72, texture(uNoise, p / vec2(1500.0, 620.0) + 0.13).r);
    float a = texture(uNoise, p / vec2(84.0, 46.0) + uTime * 0.004).r - 0.5;
    float b = texture(uNoise, p.yx / vec2(31.0, 23.0) - uTime * 0.006).r - 0.5;
    float c = texture(uNoise, p / vec2(520.0, 170.0)).r - 0.5;
    float amp = 0.25 + 1.25 * wind;
    vec2 uv = gl_FragCoord.xy / uRes;
    uv += vec2(a * 0.004, (a + b * 0.6) * 0.010 + c * 0.006) * amp;
    float smear = 0.0035 + 0.012 * wind;
    vec3 refl = vec3(0.0); float tw = 0.0;
    for (int i = -4; i <= 4; i++){
      float t = float(i) / 4.0, w = 1.0 - 0.8 * abs(t);
      refl += texture(uRefl, clamp(uv + vec2(0.0, t * smear), 0.001, 0.999)).rgb * w; tw += w;
    }
    refl /= tw;
    float F = 0.28 + 0.70 * pow(1.0 - clamp(-V.y, 0.0, 1.0), 4.0);
    vec3 deep = vec3(0.0006, 0.0028, 0.0042) + uZen * 0.10;
    vec3 col = mix(deep, refl * vec3(0.90, 0.95, 0.97), F) * (1.0 - 0.10 * wind);
    vec3 N = normalize(vec3((a * 0.9 + b) * 0.09 * amp, 1.0, (b - a * 0.5 + c) * 0.09 * amp));
    vec3 Rr = reflect(V, N);
    float side = 1.0 - dot(normalize(Rr.xz), normalize(uMoonDir.xz + 1e-5));
    float path = exp(-side / 0.0016) * exp(-pow((Rr.y - uMoonDir.y) / 0.34, 2.0));
    float glit = smoothstep(0.46, 0.62, texture(uNoise, p / vec2(17.0, 7.0) + uTime * 0.02).b);
    float far = smoothstep(0.55, 0.9, texture(uNoise, p / vec2(140.0, 37.0) - uTime * 0.01).r);
    col += uMoonCol * path * (0.22 + 2.6 * glit + 0.7 * far);
    o = vec4(aerial(col, vW), 1.0);
  }`,rv=`
  out vec3 vW, vN;
  uniform float uSink;
  float sunk(float y, vec2 p){ float r = length(p); return mix(y, min(y, -53.0), uSink * smoothstep(36.0, 58.0, r) * (1.0 - smoothstep(1900.0, 2400.0, r))); }
  void main(){
    mat4 mm = modelMatrix * instanceMatrix;
    vec4 w = mm * vec4(position, 1.0); w.y = sunk(w.y, mm[3].xz); vW = w.xyz; vN = normalize(mat3(mm) * normal);
    gl_Position = projectionMatrix * viewMatrix * w;
  }`,ov=`
  precision highp float; in vec3 vW, vN; out vec4 o;
  uniform vec3 uMoonCol, uDoor;
  ${Ri}
  ${Ci}
  ${Mc}
  void main(){
    vec3 N = normalize(vN);
    vec3 alb = mix(vec3(0.020, 0.019, 0.018), vec3(0.070, 0.064, 0.056), n3(vW * 3.1) * n3(vW * 11.0) * 2.0);
    vec3 sky = uZen * 0.55 + uMid * 0.3 + uHor * 0.15;
    vec3 L = normalize(vec3(uSunH.x, 0.16, uSunH.z));
    vec3 col = alb * (sky * (0.4 + 0.6 * N.y) * 2.0 + vec3(0.0085, 0.014, 0.019) * (0.3 + 0.7 * N.y) + vec3(0.02, 0.033, 0.044) * uNight * N.y
      + uWarm * max(dot(N, L), 0.0) * uWarmK * 0.9 + uMoonCol * (max(dot(N, uMoonDir), 0.0) * obsShadow(vW, uMoonDir) + 0.3));
    vec3 dv = uDoor - vW;
    col += alb * vec3(0.55, 0.018, 0.008) * 4.0 / (1.0 + dot(dv, dv) * 0.5);
    o = vec4(col, 1.0);
  }`,av=`
  in float tip; out vec3 vW; out float vT, vSeed;
  uniform float uSink;
  float sunk(float y, vec2 p){ float r = length(p); return mix(y, min(y, -53.0), uSink * smoothstep(36.0, 58.0, r) * (1.0 - smoothstep(1900.0, 2400.0, r))); }
  void main(){
    vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); w.y = sunk(w.y, (modelMatrix * instanceMatrix)[3].xz); vW = w.xyz; vT = tip;
    vSeed = fract(instanceMatrix[3].x * 0.731 + instanceMatrix[3].z * 0.377);
    gl_Position = projectionMatrix * viewMatrix * w;
  }`,cv=`
  precision highp float; in vec3 vW; in float vT, vSeed; out vec4 o;
  uniform vec3 uMoonCol, uDoor; uniform float uWalk;
  ${Ri}
  ${Mc}
  void main(){
    vec3 straw = mix(vec3(0.050, 0.038, 0.022), vec3(0.115, 0.082, 0.042), vSeed);
    vec3 sky = uZen * 0.4 + uMid * 0.35 + uHor * 0.25;
    vec3 v = normalize(vW - cameraPosition);
    float back = pow(max(dot(normalize(v.xz), uSunH.xz), 0.0), 3.0);
    float t = vT * vT;
    vec3 col = straw * (sky * 1.7 + vec3(0.012, 0.018, 0.024) + vec3(0.03, 0.05, 0.066) * uNight + uMoonCol * 1.1 * obsShadow(vW, uMoonDir)) * (0.12 + 0.88 * t);
    col += straw * uWarm * uWarmK * (0.35 + 1.9 * back) * t * (0.35 + vSeed);
    vec3 dv = uDoor - vW;
    col += straw * vec3(0.55, 0.018, 0.008) * 3.0 / (1.0 + dot(dv, dv) * 0.5);
    // starlit tips
    col += vec3(0.016, 0.027, 0.036) * uWalk * pow(vT, 3.0) * smoothstep(0.25, 0.95, vSeed) * (1.0 - smoothstep(40.0, 75.0, length(vW.xz)));
    o = vec4(col, 1.0);
  }`;function lv(i,t,e){let n=Ii(i),s=[],r=[],o=[];for(let c=0;c<t;c++){let l=n()*Math.PI*2,u=Math.sqrt(n())*.17,h=.24+n()*n()*.52,d=.1+n()*.52,m=Math.cos(l)*u,p=Math.sin(l)*u,_=l+(n()-.5)*1.3,g=Math.cos(_),x=Math.sin(_),S=n()*Math.PI,T=e>2?.0055:.011,w=Math.cos(S)*T,y=Math.sin(S)*T,v=s.length/3;for(let f=0;f<=e;f++){let M=f/e,C=1-M*.92,E=m+g*d*h*M*M*1.15,D=h*(M-.36*M*M*d*1.6),U=p+x*d*h*M*M*1.15;if(s.push(E-w*C,D,U-y*C,E+w*C,D,U+y*C),r.push(M,M),f<e){let I=v+f*2;o.push(I,I+1,I+2,I+1,I+3,I+2)}}}let a=new ue;return a.setAttribute("position",new Ae(new Float32Array(s),3)),a.setAttribute("tip",new Ae(new Float32Array(r),1)),a.setIndex(o),a}function Mp(i,t,e,n=()=>!1){let s=nv(),r={...t,uNoise:{value:s},uClipY:{value:-1e5}},o=new he({glslVersion:Ce,uniforms:r,vertexShader:_p,fragmentShader:iv,side:Xe}),a=new jt(ev(i),o);a.frustumCulled=!1;let c=new De(4,4,{type:Ke}),l={...t,uNoise:{value:s},uRefl:{value:c.texture},uRes:{value:new wt(1,1)}},u=new he({glslVersion:Ce,uniforms:l,vertexShader:_p,fragmentShader:sv}),h=new ps(9e3,96).rotateX(-Math.PI/2),d=new jt(h,u);d.position.y=Rs,d.frustumCulled=!1,d.layers.set(2);let m=new he({glslVersion:Ce,uniforms:{...t},vertexShader:av,fragmentShader:cv,side:Xe}),p=Ii(91),_=[],g=[],x=(z,K,X,W,J,Q,Et,Y=1,it=null)=>{for(let at=0;at<Q;at++){let ct=it?(it[0]+p()*(it[1]-it[0]))*Math.PI/180:p()*Math.PI*2,V=W+(J-W)*Math.pow(p(),Et),N=K+Math.sin(ct)*V,pt=X-Math.cos(ct)*V;if(Math.hypot(N,pt)<8.2||e(N,pt))continue;let dt=Ji(N,pt),lt=Rn(N/6.5+11,pt/6.5,3);dt<Rs+2||lt<-.14+p()*.16||z.push([N,dt-.07,pt,(.6+p()*p()*1.1)*Y])}},S=i?.45:1;x(_,108,-173,2.4,9,420*S,1,.6,[140,270]),x(_,108,-173,9,26,1700*S,.75,.85,[140,270]),x(g,108,-173,24,110,4200*S,.8,1.25,[160,255]),x(_,-21.8,-26,2.5,18,800*S,.8,.85,[50,190]),x(g,0,0,8.4,56,3600*S,.8,1.15),x(g,0,0,56,140,1600*S,1,1.7),x(g,64,-100,0,80,1400*S,.8,1.3),x(g,-90,-45,0,75,1800*S,.9,1.35);let T=[],w=new Jt,y=new Fe,v=new P(0,1,0),f=new P,M=new P,C=(z,K,X,W)=>{for(let J=0;J<3;J++){let Q=lv(W+J,K,X),Et=z.filter((it,at)=>at%3===J).filter(([it,,at])=>!n(it,at)),Y=new cr(Q,m,Et.length);Et.forEach(([it,at,ct,V],N)=>{y.setFromAxisAngle(v,p()*Math.PI*2),Y.setMatrixAt(N,w.compose(M.set(it,at,ct),y,f.set(V,V*(.8+p()*.5),V)))}),Y.frustumCulled=!1,Y.layers.set(1),T.push(Y)}};C(_,i?46:80,4,40),C(g,20,2,50);let E=new ho(1,3),D=E.attributes.position,U=new P;for(let z=0;z<D.count;z++){U.fromBufferAttribute(D,z);let K=1+Rn(U.x*2.1+U.z*1.3,U.y*2.4-U.z,4)*.9;U.multiplyScalar(K),D.setXYZ(z,U.x,U.y*.62,U.z)}E.computeVertexNormals();let I=new he({glslVersion:Ce,uniforms:{...t},vertexShader:rv,fragmentShader:ov}),B=[],k=(z,K,X,W,J,Q)=>{for(let Et=0;Et<J;Et++){let Y=p()*Math.PI*2,it=X+(W-X)*p(),at=z+Math.cos(Y)*it,ct=K+Math.sin(Y)*it;if(Math.hypot(at,ct)<11||e(at,ct))continue;let V=Ji(at,ct);if(V>Rs+1){let N=Math.hypot(at,ct);B.push([at,V,ct,Math.min(.25+p()*p()*p()*Q,N>30&&N<54?.8:9)])}}};k(0,0,11,75,170,2.6),k(64,-100,0,70,70,2),k(108,-173,14,80,60,1.3),k(-100,-48,0,60,70,2.2);let $=new cr(E,I,B.length);return B.forEach(([z,K,X,W],J)=>{y.setFromAxisAngle(v,p()*Math.PI*2);let Q=.8+p()*.8;$.setMatrixAt(J,w.compose(M.set(z,K+W*.1,X),y,f.set(W*Q,W,W).multiplyScalar(n(z,X)?0:1)))}),$.frustumCulled=!1,$.layers.set(1),T.push($),{terrain:a,lake:d,grass:T,refl:c,uniforms:r,lakeU:l,dispose(){a.geometry.dispose(),o.dispose(),h.dispose(),u.dispose(),c.dispose(),s.dispose(),T.forEach(z=>{z.geometry.dispose(),z.dispose()}),m.dispose(),I.dispose()}}}var yp=Math.PI/180,Rc=Math.sin(25*yp),Cc=-Math.cos(25*yp);var uv=66,Sp=i=>{let t=Math.max(0,Math.min(1,(i-6)/14));return Math.sin(i*.13-.8)*1.5*t*t*(3-2*t)};function bp(i,t=0){let e=Sp(i)+t;return[Rc*i-Cc*e,Cc*i+Rc*e]}function wp(i,t){let e=i*Rc+t*Cc,n=-i*Cc+t*Rc;return e>3&&e<uv?Math.abs(n-Sp(e)):1/0}var Cs=Math.PI/180,Zi=3.35,Ki=2.25,xn=.5,$u=1.86,_n=(i,t=1,e=0)=>new P(Math.sin(i*Cs)*t,e,-Math.cos(i*Cs)*t),hv=`
  out vec3 vW, vN; out vec2 vUv;
  void main(){
    vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vUv = uv;
    vN = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * w;
  }`,dv=`
  precision highp float; in vec3 vW, vN; in vec2 vUv; out vec4 o;
  uniform vec3 uAlb, uMoonCol, uSlit; uniform float uMode, uInside, uMetal, uOpen, uClipLow;
  uniform vec3 uRedPos[5]; uniform float uRedK, uWalk;
  ${Ri}
  ${Ci}
  float line(float x, float period){ float f = abs(fract(x / period + 0.5) - 0.5) * period; return 1.0 - smoothstep(0.0, fwidth(x) * 1.6, f); }
  void main(){
    if (vW.y < uClipLow) discard;
    vec3 N = normalize(vN);
    vec3 V = normalize(cameraPosition - vW);
    if (dot(N, V) < 0.0) N = -N;
    vec3 alb = uAlb;
    if (uMode > 0.5 && uMode < 1.5){            // vertical boards
      float a = atan(vW.x, vW.z) * 3.2;
      float id = floor(a / 0.17);
      alb *= (0.7 + 0.55 * h31(vec3(id, 2.0, 1.0))) * (1.0 - 0.6 * line(a, 0.17)) * (0.82 + 0.36 * n3(vec3(a * 22.0, vW.y * 1.6, id)));
      float side = fract(a / 0.17) - 0.5;
      N = normalize(N + vec3(N.z, 0.0, -N.x) * side * 0.28);
    } else if (uMode > 1.5 && uMode < 2.5){     // dome panels and seams
      float seam = max(line(vUv.x, 0.25), line(vUv.y, 0.5236));
      float id = floor(vUv.x / 0.25) * 7.0 + floor(vUv.y / 0.5236);
      alb *= (0.9 + 0.2 * h31(vec3(id, 3.0, 9.0))) * (1.0 - 0.45 * seam);
      N = normalize(N + (vec3(h31(vec3(id)), h31(vec3(id + 4.0)), h31(vec3(id + 9.0))) - 0.5) * 0.045);
    } else if (uMode > 2.5){                    // planks
      alb *= 0.75 + 0.5 * n3(vW * vec3(2.0, 9.0, 2.0));
    }
    vec3 col;
    if (uInside > 0.5){
      col = alb * vec3(0.0009, 0.0012, 0.0016);
      float fall = mix(1.0, 0.2, smoothstep(0.1, 4.8, vW.y));
      for (int i = 0; i < 4; i++){
        vec3 d = uRedPos[i] - vW; float dd = dot(d, d);
        col += alb * vec3(0.55, 0.022, 0.010) * (max(dot(N, d / sqrt(dd)), 0.0) * 0.92 + 0.06) * fall * uRedK / (1.0 + dd * dd * 0.13);
      }
      col += alb * (uZen * 2.0 + vec3(0.004, 0.0065, 0.009)) * pow(max(dot(N, uSlit), 0.0), 2.0) * uOpen * 1.6;
      col += alb * vec3(0.0035, 0.0055, 0.0075) * uOpen * smoothstep(0.5, 4.5, vW.y) * (0.5 + 0.5 * dot(N, uSlit));
      col += alb * uMoonCol * pow(max(dot(N, uMoonDir), 0.0), 2.0) * uOpen * 0.2;
    } else {
      vec3 sky = uZen * 0.45 + uMid * 0.3 + uHor * 0.25;
      vec3 L = normalize(vec3(uSunH.x, 0.14, uSunH.z));
      col = alb * (sky * (0.5 + 0.5 * N.y) * 1.8 + vec3(0.0075, 0.012, 0.017) * (0.4 + 0.6 * N.y) + uWarm * uWarmK * max(dot(N, L), 0.0) * 0.8
                   + uMoonCol * (max(dot(N, uMoonDir), 0.0) * 1.5 + 0.3));
      col += uMoonCol * uMetal * pow(1.0 - max(dot(N, V), 0.0), 2.0) * max(dot(N, uMoonDir) + 0.5, 0.0) * 1.4;
      col += uMoonCol * uMetal * pow(max(dot(reflect(-V, N), uMoonDir), 0.0), 8.0) * 1.2;
      vec3 rf = reflect(-V, N); 
      vec3 env = skyBase(normalize(vec3(rf.x, abs(rf.y) + 0.02, rf.z))) * (rf.y > 0.0 ? 1.0 : 0.35);
      float fr = 0.04 + 0.96 * pow(1.0 - max(dot(N, V), 0.0), 4.0);
      col += env * uMetal * (0.34 + 0.66 * fr);
      col += skyBase(normalize(vec3(-V.x, 0.06, -V.z))) * pow(1.0 - max(dot(N, V), 0.0), 5.0) * 0.18;
      vec3 d = uRedPos[4] - vW; float dd = dot(d, d);
      col += alb * vec3(0.60, 0.020, 0.008) * (max(dot(N, d / sqrt(dd)), 0.0) + 0.1) * 2.2 / (1.0 + dd * 1.3);
      // starlight catching the edge of the dome and the top of the drum
      float rim = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 2.6);
      col += vec3(0.028, 0.046, 0.062) * uWalk * (rim * (0.25 + uMetal * 1.7) * smoothstep(-0.3, 0.8, N.y + 0.35) + uMetal * 0.16 * max(N.y, 0.0));
    }
    o = vec4(col, 1.0);
  }`;function Ju(i,t,e,n,s,r,o){let a=[],c=[],l=[],u=[];for(let d=0;d<=o;d++)for(let m=0;m<=r;m++){let p=t+(e-t)*(m/r),_=n+(s-n)*(d/o),g=Math.sin(p),x=Math.cos(p)*Math.sin(_),S=-Math.cos(p)*Math.cos(_);a.push(g*i,x*i,S*i),c.push(g,x,S),l.push(p,_)}for(let d=0;d<o;d++)for(let m=0;m<r;m++){let p=d*(r+1)+m;u.push(p,p+1,p+r+1,p+1,p+r+2,p+r+1)}let h=new ue;return h.setAttribute("position",new Ae(new Float32Array(a),3)),h.setAttribute("normal",new Ae(new Float32Array(c),3)),h.setAttribute("uv",new Ae(new Float32Array(l),2)),h.setIndex(u),h}var Ap=new P(0,1,0);function He(i,t,e,n,s=8){let r=new P().subVectors(t,i),o=r.length(),a=new jt(new ms(e,e,o,s,1),n);return a.position.copy(i).addScaledVector(r,.5),a.quaternion.setFromUnitVectors(Ap,r.normalize()),a}function fv(){let t=new Uint8Array(16384);for(let n=0;n<64;n++)for(let s=0;s<64;s++){let r=Math.hypot(s-31.5,n-31.5)/31.5,o=Math.max(0,Math.exp(-r*r*6)-.0025);t.set([255,255,255,Math.round(o*255)],(n*64+s)*4)}let e=new vi(t,64,64,sn);return e.magFilter=e.minFilter=Te,e.needsUpdate=!0,e}function Tp(i){let t=[_n(70,2.55,.2),_n(160,2.55,.2),_n(255,2.55,.2),_n(345,2.55,.2),_n(25,3.55,1.9)],e={...i,uRedPos:{value:t},uSlit:{value:new P(0,1,0)},uOpen:{value:0},uRedK:{value:2.9}},n=[],s=(V,N={})=>{let pt=new he({glslVersion:Ce,vertexShader:hv,fragmentShader:dv,side:N.side??jn,uniforms:{...e,uAlb:{value:new P(...V)},uMode:{value:N.mode??0},uInside:{value:N.inside??0},uMetal:{value:N.metal??0},uClipLow:{value:N.clip??-1e5}}});return n.push(pt),pt},r=s([.19,.125,.085],{mode:1}),o=s([.34,.28,.24],{mode:1,inside:1,side:We}),a=s([.2,.22,.23],{mode:2,metal:.55,side:Xe}),c=s([.21,.23,.24],{mode:2,metal:.55,side:Xe,clip:Ki+.05}),l=s([.42,.4,.38],{mode:2,inside:1,side:Xe}),u=s([.7,.66,.64],{inside:1}),h=s([.12,.125,.13],{metal:.3}),d=s([.17,.12,.085],{mode:3}),m=s([.14,.11,.095],{mode:3,inside:1}),p=s([.085,.09,.1],{inside:1}),_=s([.55,.55,.56],{inside:1}),g=new Ve,x=(V,N=g)=>(N.add(V),V),S=155*Cs,T=11.5*Cs,w=(V,N,pt,dt,lt,Ct)=>{let Tt=new ms(V,V,dt-pt,128,1,!0,lt,Ct),Wt=x(new jt(Tt,N));Wt.position.y=(pt+dt)/2};w(3.22,r,-.4,Ki,S+T,Math.PI*2-T*2),w(3.22,r,2.08,Ki,S-T,T*2),w(3.08,o,-.4,Ki,S+T,Math.PI*2-T*2),w(3.08,o,2.08,Ki,S-T,T*2);for(let V of[-1,1]){let N=25+V*11.5;x(He(_n(N,3.16,0),_n(N,3.16,2.1),.085,h))}x(He(_n(25-11.5,3.2,2.1),_n(25+11.5,3.2,2.1),.07,h));let y=x(new jt(new ps(3.14,72).rotateX(-Math.PI/2),m));y.position.y=.04;for(let[V,N,pt,dt]of[[3.34,Ki,.075,h],[3.16,Ki-.03,.06,u],[3.25,.06,.05,h]]){let lt=x(new jt(new ur(V,pt,8,160).rotateX(Math.PI/2),dt));lt.position.y=N}let v=new Ve;v.position.y=Ki,x(v);let f=Math.PI/2;for(let[V,N,pt,dt]of[[-f,-xn,0,Math.PI],[xn,f,0,Math.PI],[-xn,xn,$u,Math.PI],[-xn,xn,0,.035]])x(new jt(Ju(Zi,V,N,pt,dt,48,64),a),v),x(new jt(Ju(Zi-.09,V,N,pt,dt,48,64),l),v);let M=(V,N,pt)=>new P(Math.sin(V)*pt,Math.cos(V)*Math.sin(N)*pt,-Math.cos(V)*Math.cos(N)*pt),C=(V,N,pt,dt,lt,Ct,Tt)=>{let Wt=Array.from({length:40},(Vt,de)=>M(V,N+(pt-N)*(de/39),dt));x(new jt(new hr(new gs(Wt),80,lt,7,!1),Ct),Tt)};for(let V of[-1,1]){C(V*xn,0,Math.PI,Zi-.14,.07,u,v),C(V*xn,.02,Math.PI-.02,Zi+.02,.05,h,v);for(let N of[.76,1.04,1.32])C(V*N,0,Math.PI,Zi-.12,.028,u,v);for(let N of[.52,1.05,1.57,2.09,2.62]){let pt=Array.from({length:24},(dt,lt)=>M(V*(xn+(f-.02-xn)*(lt/23)),N,Zi-.11));x(new jt(new hr(new gs(pt),40,.016,6,!1),u),v)}}let E=new Ve;v.add(E),x(new jt(Ju(Zi+.085,-xn-.025,xn+.025,.035,$u+.03,24,64),c),E);for(let V of[-1,0,1])C(V*(xn+.01),.04,$u+.02,Zi+.1,.022,c,E);let D=new Ve;D.rotation.y=-25*Cs,x(D);for(let V=0;V<15;V++)x(new jt(new kn(3.6,.07,.165),d),D).position.set(0,.09,-3.22-V*.18);for(let V of[-1.75,1.75]){for(let N=0;N<4;N++)x(He(new P(V,-.5,-3.35-N*.82),new P(V,1.05,-3.35-N*.82),.032,h),D);x(He(new P(V,1.05,-3.3),new P(V,1.05,-5.85),.034,h),D),x(He(new P(V,.62,-3.3),new P(V,.62,-5.85),.012,h),D)}for(let V=0;V<2;V++)x(new jt(new kn(1.7,.09,.3),d),D).position.set(0,-.02-V*.13,-6.02-V*.3);let U=new Ve;x(U);let I=(V,N,pt)=>new P(V,N,pt);x(He(I(0,0,0),I(0,.62,0),.2,p,24),U),x(He(I(0,0,0),I(0,.08,0),.42,p,32),U);let B=new Ve;B.position.y=.62,U.add(B),x(He(I(0,0,0),I(0,.14,0),.44,h,32),B);for(let V of[-1,1])x(new jt(new kn(.09,.72,.2),h),B).position.set(V*.45,.45,0),x(He(I(V*.36,.72,0),I(V*.53,.72,0),.11,_,20),B);let k=new Ve;k.position.y=1.34,U.add(k),x(He(I(0,0,-.55),I(0,0,-.18),.37,p,32),k),x(He(I(0,0,-.18),I(0,0,-.14),.39,h,32),k);let $=(V,N=.022)=>{let pt=x(new jt(new ur(.355,N,8,48),h),k);pt.position.z=V};$(.92,.028),$(1.12,.028),$(-.14);for(let V=0;V<8;V++){let N=Math.floor(V/2)/4*Math.PI*2+Math.PI/4,pt=N+(V%2?1:-1)*(Math.PI/4);x(He(I(Math.cos(N)*.355,Math.sin(N)*.355,-.14),I(Math.cos(pt)*.355,Math.sin(pt)*.355,.92),.016,_),k)}for(let V=0;V<4;V++){let N=V/4*Math.PI*2+Math.PI/4;x(He(I(Math.cos(N)*.355,Math.sin(N)*.355,.92),I(Math.cos(N)*.355,Math.sin(N)*.355,1.12),.012,h),k),x(He(I(Math.cos(N)*.355,Math.sin(N)*.355,1.02),I(0,0,1.02),.004,h),k)}x(He(I(0,0,.96),I(0,0,1.06),.07,p,16),k),x(He(I(.34,0,1.02),I(.5,0,1.02),.045,_,16),k),x(He(I(.5,0,1.02),I(.6,0,1.02),.033,p,16),k);let z=fv(),K=[],X=(V,N,pt,dt=g)=>{let lt=new io(new ar({map:z,color:13120030,blending:_s,transparent:!0,depthWrite:!1,opacity:pt}));return lt.position.copy(V),lt.scale.setScalar(N),dt.add(lt),K.push(lt),lt},W=s([0,0,0]);W.fragmentShader="precision highp float; out vec4 o; void main(){ o = vec4(0.8, 0.036, 0.015, 1.0); }";for(let V=0;V<12;V++){let N=V*30+10;if(Math.abs((N-25+540)%360-180)<16)continue;let pt=_n(N,3.02,.14),dt=x(new jt(new kn(.11,.035,.035),W));dt.position.copy(pt),dt.rotation.y=-N*Cs,X(_n(N,2.98,.15),.55,.35)}let J=X(_n(25,3.3,1.1),3.4,.5),Q=new Ve;g.add(Q);let Et=s([.09,.09,.09]),Y=[];for(let V=8,N=0;V<=60;V+=4,N++){let[pt,dt]=bp(V,N%2?1.05:-1.05),lt=Ji(pt,dt);x(He(new P(pt,lt-.1,dt),new P(pt,lt+.34,dt),.035,Et),Q),x(new jt(new ms(.06,.06,.09,8),W),Q).position.set(pt,lt+.37,dt),Y.push(X(new P(pt,lt+.38,dt),.75,.6,Q))}g.traverse(V=>V.layers.set(1));let it=new Fe,at=e.uSlit.value,ct=0;return{group:g,set({slitAz:V,open:N,scopeDir:pt,insideK:dt,nearK:lt=0}){Q.visible=i.uWalk.value>.01,v.rotation.y=-V*Cs,E.rotation.x=N*1.8,e.uOpen.value=N,e.uRedK.value=1+1.9*dt,at.copy(_n(V,.66,.75)).normalize(),ct=Math.atan2(pt.x,pt.z),B.rotation.y=ct;let Ct=Math.asin(pt.y);k.quaternion.copy(it.setFromAxisAngle(Ap,ct)).multiply(new Fe().setFromAxisAngle(new P(1,0,0),-Ct)),J.material.opacity=.5*(1-lt),K.forEach(Tt=>{Tt!==J&&(Tt.material.opacity=.35-.2*dt)}),Y.forEach(Tt=>{Tt.material.opacity=.7*i.uWalk.value})},dispose(){g.traverse(V=>{V.geometry?.dispose(),V.isSprite&&V.material.dispose()}),n.forEach(V=>V.dispose()),z.dispose()}}}var pv=`
  precision highp float; out vec4 o;
  uniform vec2 uRes, uCentre; uniform float uR, uK, uTime, uView, uTilt, uPhase, uMoonPhase;
  ${Ci}
  ${yc}
  const float RP = 0.111;     // Saturn's radius in field units: the rings span a quarter of the field
  float ringDensity(float r, out vec3 col){
    float d = 0.0; col = vec3(0.0);
    if (r < 1.24 || r > 2.27) return 0.0;
    if (r < 1.525){ d = 0.16 + 0.07 * sin(r * 90.0); col = vec3(0.45, 0.39, 0.32); }
    else if (r < 1.95){ d = 0.95 - 0.1 * sin(r * 47.0) * sin(r * 113.0); col = mix(vec3(0.72, 0.62, 0.47), vec3(0.98, 0.90, 0.74), smoothstep(1.52, 1.82, r)); }
    else if (r < 2.025){ d = 0.04; col = vec3(0.3); }
    else { d = 0.72; col = vec3(0.74, 0.67, 0.56) * (1.0 - 0.8 * (1.0 - smoothstep(0.0, 0.009, abs(r - 2.21)))); }
    d *= smoothstep(1.24, 1.27, r) * (1.0 - smoothstep(2.245, 2.27, r));
    return d;
  }
  // p in planet radii, z toward the observer. Planet is oblate along the ring normal n.
  float hitPlanet(vec3 ro, vec3 rd, vec3 n){
    const float S = 1.0 / 0.902;
    vec3 a = ro + n * dot(ro, n) * (S - 1.0), b = rd + n * dot(rd, n) * (S - 1.0);
    float A = dot(b, b), B = dot(a, b), C = dot(a, a) - 1.0, h = B * B - A * C;
    return h < 0.0 ? -1e5 : (-B + sqrt(h)) / A;   // nearest to the observer when travelling from behind
  }
  vec3 saturn(vec2 q){
    float ca = cos(0.11), sa = sin(0.11);
    vec2 s = mat2(ca, sa, -sa, ca) * q / RP;
    float B = uTilt; if (abs(B) < 0.035) B = 0.035 * (B < 0.0 ? -1.0 : 1.0);
    vec3 n = vec3(0.0, cos(B), sin(B));
    vec3 sun = normalize(vec3(sin(uPhase), sin(B) * 0.5 + 0.05, cos(uPhase)));
    vec3 col = vec3(0.0);
    // planet
    vec3 ro = vec3(s, -6.0), rd = vec3(0.0, 0.0, 1.0);
    const float S = 1.0 / 0.902;
    vec3 a = ro + n * dot(ro, n) * (S - 1.0), b = rd + n * dot(rd, n) * (S - 1.0);
    float A = dot(b, b), Bq = dot(a, b), C = dot(a, a) - 1.0, h = Bq * Bq - A * C;
    float zp = -1e5;
    float edge = 0.0;
    if (h > 0.0){
      float t = (-Bq + sqrt(h)) / A;      // the front surface
      vec3 p = ro + rd * t; zp = p.z;
      vec3 N = normalize(p + n * dot(p, n) * (S * S - 1.0));
      float lat = dot(normalize(p), n);
      float band = 0.5 + 0.5 * sin(lat * 19.0 + 1.3 * sin(lat * 7.0));
      vec3 alb = mix(vec3(0.82, 0.66, 0.43), vec3(0.98, 0.87, 0.64), band);
      alb = mix(alb, vec3(0.93, 0.83, 0.62), exp(-lat * lat * 40.0));
      alb = mix(alb, vec3(0.52, 0.47, 0.40), smoothstep(0.72, 0.95, abs(lat)));
      alb *= 0.94 + 0.12 * fbm3(vec3(lat * 34.0, p.x * 2.0, 0.0));
      float mu = max(dot(N, sun), 0.0);
      float limb = pow(max(N.z, 0.0), 0.32);
      // shadow of the rings on the globe
      float denom = dot(sun, n), sh = 1.0;
      if (abs(denom) > 1e-4){
        float ts = -dot(p, n) / denom;
        if (ts > 0.0){ vec3 c; float rs = length(p + sun * ts), dsum = 0.0; for (int i = -3; i <= 3; i++) dsum += ringDensity(rs + float(i) * 0.022, c); sh = 1.0 - dsum / 7.0 * 0.8; }
      }
      col = alb * pow(mu, 0.62) * limb * sh * 0.82;
      edge = smoothstep(0.0, fwidth(h) * 1.2, h);
      col *= edge;
    }
    // rings
    float zr = -(n.x * s.x + n.y * s.y) / n.z;
    vec3 pr = vec3(s, zr);
    float r = length(pr);
    vec3 rc; 
    float aa = fwidth(r);
    float d = 0.0; vec3 acc = vec3(0.0);
    for (int i = -2; i <= 2; i++){ float di = ringDensity(r + float(i) * aa * 0.3, rc); d += di; acc += rc * di; }
    rc = d > 0.0 ? acc / d : vec3(0.0); d /= 5.0;
    if (d > 0.0 && (zr > zp || edge < 0.5)){
      float lit = 1.0;
      vec3 a2 = pr + n * dot(pr, n) * (S - 1.0), b2 = sun + n * dot(sun, n) * (S - 1.0);
      float A2 = dot(b2, b2), B2 = dot(a2, b2), C2 = dot(a2, a2) - 1.0, h2 = B2 * B2 - A2 * C2;
      if (h2 > 0.0 && (-B2 - sqrt(h2)) / A2 > -0.02) lit = 0.04 + 0.96 * (1.0 - smoothstep(0.0, 0.06, h2));
      col = mix(col, rc * 0.78 * lit, d);
    }
    return col;
  }
  float star(vec2 q, vec2 at, float size){ vec2 d = (q - at) * uR; return exp(-dot(d, d) / (size * size)); }
  void main(){
    vec2 q = (gl_FragCoord.xy - uCentre) / uR;
    float open = mix(4.5, 1.0, smoothstep(0.0, 1.0, uK));
    float d = length(q);
    float inside = 1.0 - smoothstep(open - 0.035, open + 0.008, d);
    float a = smoothstep(0.0, 0.45, uK);
    // the air moves: a slight shimmer
    vec2 w = vec2(n3(vec3(q * 14.0, uTime * 2.3)), n3(vec3(q * 14.0 + 9.0, uTime * 2.3))) - 0.5;
    vec2 p = q / min(open, 1.6) + w * 0.0011;
    float px = uR / 340.0;
    vec3 col = vec3(0.0030, 0.0042, 0.0056) * (1.0 - 0.45 * d * d);
    for (int i = 0; i < 46; i++){
      float fi = float(i);
      vec2 at = (vec2(h21(vec2(fi, 3.1)), h21(vec2(fi, 7.7))) - 0.5) * 2.0;
      if (length(at) > 0.33 || uView > 1.5) col += vec3(0.75, 0.82, 1.0) * star(p, at, 0.95 * px) * pow(h21(vec2(fi, 9.0)), 5.0) * 0.55;
    }
    if (uView < 0.5){
      col += saturn(p);
      col += vec3(0.9, 0.7, 0.42) * star(p, vec2(-0.43, -0.075), 1.7 * px) * 0.8;   // Titan
    } else if (uView < 1.5){
      float ci = cos(uMoonPhase), si = sin(uMoonPhase);
      vec4 m = moonDisc(p / 0.62, normalize(vec3(-si, 0.05, ci)), 0.004, 0.0);
      col = mix(col, m.rgb * 0.95 + 0.004, m.a);
    } else {
      // NGC 4755: the A-shaped group, one red supergiant among blue-white stars
      vec4 J[9] = vec4[](vec4(0.00,0.25,2.3,0.0), vec4(-0.175,-0.15,2.1,0.0), vec4(0.19,-0.115,2.0,0.0), vec4(0.035,0.005,1.9,1.0),
        vec4(-0.085,0.045,1.5,0.0), vec4(0.075,-0.035,1.4,0.0), vec4(0.10,0.11,1.2,0.0), vec4(-0.055,-0.06,1.1,0.0), vec4(0.24,0.08,1.1,0.0));
      for (int i = 0; i < 9; i++){
        vec3 c = J[i].w > 0.5 ? vec3(1.0, 0.42, 0.22) : vec3(0.70, 0.80, 1.0);
        float s = J[i].z;
        col += c * (star(p, J[i].xy, s * 1.25 * px) * 1.4 + star(p, J[i].xy, s * 4.0 * px) * 0.05);
      }
      for (int i = 0; i < 90; i++){
        float fi = float(i);
        float ang = h21(vec2(fi, 1.0)) * 6.283, rad = pow(h21(vec2(fi, 2.0)), 0.8) * 0.42;
        col += vec3(0.8, 0.85, 1.0) * star(p, rad * vec2(cos(ang), sin(ang)), 1.0 * px) * pow(h21(vec2(fi, 4.0)), 3.0) * 0.6;
      }
    }
    // soft field stop
    col *= smoothstep(1.0, 0.9, d / open) * 0.25 + 0.75;
    o = vec4(col * inside, a);
  }`;function Ep(i){let t={uRes:{value:new wt(1,1)},uCentre:{value:new wt},uR:{value:100},uK:{value:0},uTime:{value:0},uView:{value:0},uTilt:{value:.1},uPhase:{value:.09},uMoonPhase:{value:0},uMoonTex:{value:i}},e=new he({glslVersion:Ce,uniforms:t,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:pv}),n=new ue().setAttribute("position",new Zt([-1,-1,0,3,-1,0,-1,3,0],3)),s=new zn,r=new jt(n,e),o=new Qn;return r.frustumCulled=!1,s.add(r),{uniforms:t,set(a){t.uView.value={saturn:0,moon:1,jewel:2}[a.view],t.uTilt.value=a.ringTilt*Math.PI/180,t.uPhase.value=a.satPhase*Math.PI/180,t.uMoonPhase.value=a.moonPhaseAngle*Math.PI/180},render(a){t.uK.value>.001&&a.render(s,o)},dispose(){n.dispose(),e.dispose()}}}var Zu="out vec2 vUv; void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }";function Rp(i,t){let e=new ue().setAttribute("position",new Zt([-1,-1,0,3,-1,0,-1,3,0],3)),n=new Qn,s=new zn,r=new jt(e);r.frustumCulled=!1,s.add(r);let o=new De(4,4,{type:Ke,samples:4}),a=[0,1,2].map(()=>[0,1].map(()=>new De(4,4,{type:Ke,depthBuffer:!1}))),c=new he({glslVersion:Ce,vertexShader:Zu,depthTest:!1,uniforms:{uT:{value:null},uPx:{value:new wt},uCut:{value:0}},fragmentShader:`precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D uT; uniform vec2 uPx; uniform float uCut;
      void main(){ vec3 c = vec3(0.0);
        for (int x = -1; x <= 1; x += 2) for (int y = -1; y <= 1; y += 2) c += texture(uT, vUv + uPx * vec2(x, y)).rgb;
        c *= 0.25; float l = max(c.r, max(c.g, c.b)); c *= smoothstep(uCut, uCut * 2.5 + 0.001, l); o = vec4(c, 1.0); }`}),l=new he({glslVersion:Ce,vertexShader:Zu,depthTest:!1,uniforms:{uT:{value:null},uStep:{value:new wt}},fragmentShader:`precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D uT; uniform vec2 uStep;
      void main(){ vec3 c = texture(uT, vUv).rgb * 0.227;
        c += (texture(uT, vUv + uStep * 1.385).rgb + texture(uT, vUv - uStep * 1.385).rgb) * 0.316;
        c += (texture(uT, vUv + uStep * 3.231).rgb + texture(uT, vUv - uStep * 3.231).rgb) * 0.070;
        o = vec4(c, 1.0); }`}),u=new he({glslVersion:Ce,vertexShader:Zu,depthTest:!1,uniforms:{uT:{value:o.texture},uB0:{value:null},uB1:{value:null},uB2:{value:null},uBloom:{value:1},uDim:{value:[new le,new le,new le,new le]},uDimK:{value:[0,0,0,0]},uExposure:{value:1}},fragmentShader:`precision highp float; in vec2 vUv; out vec4 o;
      uniform sampler2D uT, uB0, uB1, uB2; uniform vec4 uDim[4]; uniform float uDimK[4]; uniform float uBloom, uExposure;
      float h(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
      void main(){
        vec3 c = texture(uT, vUv).rgb;
        c += (texture(uB0, vUv).rgb * 0.16 + texture(uB1, vUv).rgb * 0.16 + texture(uB2, vUv).rgb * 0.2) * uBloom;
        c *= uExposure;
        float dim = 1.0;
        for (int i = 0; i < 4; i++){
          vec2 q = (vUv - uDim[i].xy) / max(uDim[i].zw, vec2(1e-4));
          float q2 = dot(q, q);
          dim *= 1.0 - uDimK[i] * exp(-q2 * q2 * 0.7);
        }
        c *= dim;
        // identity in the shadows and mids, soft shoulder above
        const float K = 0.55;
        c = mix(c, K + (1.0 - K) * (1.0 - exp(-(c - K) / (1.0 - K))), step(K, c));
        c = mix(c * 12.92, 1.055 * pow(max(c, 0.0), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
        vec2 f = gl_FragCoord.xy;
        float n = h(f) + h(f.yx + 17.0) - 1.0;                  // triangular dither
        float g = fract(sin(dot(floor(f / 1.5), vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
        c += n / 255.0 + g * (0.020 - 0.010 * c.g);
        o = vec4(c, 1.0);
      }`}),h=4,d=4,m=(p,_)=>{r.material=p,i.setRenderTarget(_),i.render(s,n)};return{main:o,uniforms:u.uniforms,setSize(p,_,g){h=p,d=_,o.samples!==g&&(o.samples=g,o.dispose()),o.setSize(p,_),a.forEach(([x,S],T)=>{let w=(t?3:4)<<T;x.setSize(Math.max(2,p/w|0),Math.max(2,_/w|0)),S.setSize(x.width,x.height)})},render(){let p=o.texture,_=h,g=d;a.forEach(([x,S],T)=>{c.uniforms.uT.value=p,c.uniforms.uPx.value.set((T?1:1.2)/_,(T?1:1.2)/g),c.uniforms.uCut.value=T?0:.14,m(c,x),l.uniforms.uT.value=x.texture,l.uniforms.uStep.value.set(1/x.width,0),m(l,S),l.uniforms.uT.value=S.texture,l.uniforms.uStep.value.set(0,1/x.height),m(l,x),p=x.texture,_=x.width,g=x.height}),u.uniforms.uB0.value=a[0][0].texture,u.uniforms.uB1.value=a[1][0].texture,u.uniforms.uB2.value=a[2][0].texture,m(u,null)},dispose(){o.dispose(),a.flat().forEach(p=>p.dispose()),c.dispose(),l.dispose(),u.dispose(),e.dispose()}}}var Cn=Math.PI/180,Pc=[108,-173],Ku=[-21.8,-26],Qi=(i,t)=>[Math.sin(i*Cn)*t,-Math.cos(i*Cn)*t];function mv(i,t){let e=i.length,n=[],s=[];for(let r=0;r<e-1;r++)n[r]=(t[r+1]-t[r])/(i[r+1]-i[r]);s[0]=n[0],s[e-1]=n[e-2];for(let r=1;r<e-1;r++)s[r]=n[r-1]*n[r]<=0?0:2*n[r-1]*n[r]/(n[r-1]+n[r]);return r=>{if(r<=i[0])return t[0];if(r>=i[e-1])return t[e-1];let o=0;for(;r>i[o+1];)o++;let a=i[o+1]-i[o],c=(r-i[o])/a,l=c*c,u=l*c;return(2*u-3*l+1)*t[o]+(u-2*l+c)*a*s[o]+(-2*u+3*l)*t[o+1]+(u-l)*a*s[o+1]}}var Cp=(i,t)=>{let e=t[0]-i[0],n=t[1]-i[1],s=t[2]-i[2];return[(Math.atan2(e,-s)/Cn+360)%360,Math.atan2(n,Math.hypot(e,s))/Cn]};function Qu(i,t){let n=(([y,v],f)=>[y,Ji(y,v)+f,v])(Pc,2.3),s=Qi(29,i?30:52),r=Qi(25,11.5),o=Qi(25,4.1),a=Qi(i?4:10,2.35),c=[s[0],i?3.4:5.2,s[1]],l=[r[0],1.75,r[1]],u=[o[0],1.55,o[1]],h=[a[0],1.12,a[1]],d=(y,v,f,M,C)=>({p:y,x:v[0],y:v[1],z:v[2],az:f,pitch:M,fov:C}),m=(y,v,f,M)=>d(y,v,...Cp(v,f),M),p=i?[207,13.5,62]:[200.5,7.2,41],_=i?[172,25,72]:[177,20.5,54],g=[Math.sin(t*Cn)*2.3,-Math.cos(t*Cn)*2.3],x=i?Cp(h,[g[0],h[1],g[1]])[0]:t+1,S=[d(0,n,p[0],p[1],p[2]),d(.1,n,p[0],p[1],p[2]),d(.31,[n[0],n[1]+1.6,n[2]],_[0],_[1],_[2]),m(.41,c,[0,i?6.8:3.2,0],i?54:40),m(.475,l,[0,i?2.5:2.3,0],i?66:48),m(.515,u,[Qi(25,-1)[0],1.75,Qi(25,-1)[1]],i?74:56),d(.57,h,x+(i?0:4),i?34:29,i?84:66),d(.645,h,x,i?46:40,i?86:70),d(.7,h,x-1,i?48:42,i?86:70),d(.76,[h[0]*.55,1.35,h[2]*.55],x-6,34,i?66:48)],T={};for(let y of["x","y","z","az","pitch","fov"])T[y]=mv(S.map(v=>v.p),S.map(v=>v[y]));let w={pos:new P,az:0,pitch:0,fov:50,dome:14};return(y,v,f)=>{if(y>=.83){let[M,C]=Qi(f.yaw+f.dome,-gv);w.pos.set(M,xv,C),w.az=f.yaw,w.pitch=f.pitch,w.fov=f.fov,w.dome=f.dome}else w.pos.set(T.x(y),T.y(y),T.z(y)),w.az=T.az(y),w.pitch=T.pitch(y),w.fov=T.fov(y);if(v){let M=y<.33||y>=.83?1:.25;w.az+=Math.sin(v*.045)*.5*M,w.pitch+=Math.sin(v*.031)*.18*M}return w}}var gv=42,xv=8;function Ip(i,t,e,n){let s=e.alt>0,r=s?e:n,o=i?{x:s?-.36:.15,maxY:s?-.07:.2,domeMin:-.68,pitch:s?13:20,fov:76,dome:s?5:6}:{x:s?.44:.34,maxY:s?.66:.46,domeMin:-.67,pitch:s?11:13,fov:58,dome:s?-7:13},a=Math.min(r.alt,72)*Cn,c=-10*Cn,l=o.fov,u=o.pitch,h=0;for(;l<=100;l+=.5){let d=Math.tan(l*Cn/2),m=o.x*d*t;for(u=o.pitch;u<=48;u+=.5){let p=u*Cn;h=0;for(let x=0;x<8;x++)h=Math.atan(m*(Math.cos(p)+Math.tan(a)*Math.sin(p)/Math.cos(h)));let _=Math.cos(a)*Math.cos(h)*Math.cos(p)+Math.sin(a)*Math.sin(p);if((Math.sin(a)*Math.cos(p)-Math.cos(a)*Math.cos(h)*Math.sin(p))/(_*d)<=o.maxY)break}if(Math.tan(c-Math.min(u,48)*Cn)/d>=o.domeMin)break}return{yaw:(r.az-h/Cn+360)%360,pitch:Math.min(u,48),fov:Math.min(l,100),dome:o.dome}}var Pp=49;function Ic(i){let t=i?14.5:15,[e,n]=Qi(Pp,t),s=(Pp+180)%360;return{pos:new P(e,Ji(e,n)+(i?2.4:2.7),n),az:i?s:s-15,pitch:i?-15:-5,fov:i?72:50}}var Xt=i=>document.querySelector(i);function _v(i,t){let n=Math.abs(1-2*i)*9,s=i>.5?1:0,r=`M10 1A9 9 0 0 0 10 19A${n.toFixed(2)} 9 0 0 ${s?0:1} 10 1Z`;return`<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9"/>${i<.02?"":`<path class="lit" d="${r}"${t?"":' transform="matrix(-1 0 0 1 20 0)"'}/>`}</svg>`}function Lp(i,t,e){let n=$i(),s=$i(),r=0,o=t.map((l,u)=>{let h=qu(l);Ei(h.session,n);let d=n.moonLit;Ei(h.session+864e5,s);let m=document.createElement("button");m.type="button",m.role="radio",m.setAttribute("aria-label",`${ai(l)}, Moon ${Math.round(d*100)}% lit`);let p=+l.slice(8),_=new Date(l+"T12:00:00Z"),g=p===1||u===0,x=new Intl.DateTimeFormat("en-NZ",{timeZone:"UTC",...g?{month:"short"}:{weekday:"narrow"}}).format(_);return m.title=ai(l),m.innerHTML=_v(d,s.moonLit>d)+`<span aria-hidden="true">${p}</span><em aria-hidden="true"${g?' class="month"':""}>${x}</em>`,i.append(m),m});function a(l,{focus:u=!1,silent:h=!1}={}){l=Math.max(0,Math.min(t.length-1,l));let d=l!==r;r=l,o.forEach((_,g)=>{_.setAttribute("aria-checked",g===l),_.tabIndex=g===l?0:-1}),u&&o[l].focus({preventScroll:!0});let m=o[l],p=m.offsetLeft-i.offsetLeft;(p<i.scrollLeft||p+m.offsetWidth>i.scrollLeft+i.clientWidth)&&(i.scrollLeft=p-i.clientWidth/2),d&&!h&&e(t[l])}o.forEach((l,u)=>l.addEventListener("click",()=>a(u))),i.addEventListener("keydown",l=>{let u={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1,PageDown:7,PageUp:-7}[l.key];u?(l.preventDefault(),a(r+u,{focus:!0})):l.key==="Home"?(l.preventDefault(),a(0,{focus:!0})):l.key==="End"&&(l.preventDefault(),a(t.length-1,{focus:!0}))});let c=!1;return i.addEventListener("pointerdown",l=>{l.pointerType!=="touch"&&(c=!0)}),addEventListener("pointerup",()=>{c=!1}),i.addEventListener("pointermove",l=>{if(!c||!(l.buttons&1))return;let u=o.indexOf(document.elementFromPoint(l.clientX,l.clientY)?.closest("button"));u>=0&&a(u)}),{select:a,set(l){let u=t.indexOf(l);a(u<0?0:u,{silent:!0})}}}function ju(i){Xt("#night-date").textContent=ai(i.key),Xt("#night-line").textContent=`Starts ${i.start}. ${i.line}`,Xt("#night-places").textContent=`${i.places} places left`,Xt("#clock-date").textContent=sp(i.key),Xt("#eyepiece-text").textContent=i.view==="saturn"?"Saturn, as you would see it from here.":i.view==="moon"?"The Moon, as you would see it from here.":"The Jewel Box, a cluster of young stars beside the Southern Cross."}function Dp(i){Xt("#announce").textContent=`${ai(i.key)}. Starts ${i.start}. ${i.line} ${i.places} places left.`}function Np(i,t){let e=[0,1,2].map(()=>{let o=document.createElement("div");return o.className="star-name",i.append(o),o}),n=new P,s=[],r=()=>{e.forEach(o=>{o.style.opacity=0}),s=[]};return{hide:r,update({camera:o,q:a,lim:c,opacity:l,width:u,height:h,avoid:d}){if(l<=.01)return r();let m=[...d],p=[],_=[...t].sort((g,x)=>(s.includes(x.name)-s.includes(g.name))*.8+g.mag-x.mag);for(let g of _){if(p.length===3)break;if(g.mag>c-.6||(n.copy(g.eq).applyQuaternion(a),n.y<.09)||(n.multiplyScalar(1e3).add(o.position).project(o),n.z>1||Math.abs(n.x)>.94||Math.abs(n.y)>.9))continue;let x=(n.x+1)*u/2,S=(1-n.y)*h/2,T=g.name.length*7.4+44,w=[x+5,S-11,x+5+T,S+11],y=!1,v=f=>m.some(M=>f[0]<M[2]&&f[2]>M[0]&&f[1]<M[3]&&f[3]>M[1]);(w[2]>u-8||v(w))&&(w=[x-5-T,S-11,x-5,S+11],y=!0),!(w[0]<8||w[2]>u-8||v(w))&&(m.push(w),p.push({name:g.name,x,y:S,flip:y}))}s=p.map(g=>g.name),e.forEach((g,x)=>{let S=p[x];if(!S){g.style.opacity=0;return}g.textContent=S.name,g.classList.toggle("flip",S.flip),g.style.transform=`translate(${S.x.toFixed(1)}px, ${S.y.toFixed(1)}px)`,g.style.opacity=l})}}}var th=[["Orion",[[88.79,7.41],[81.28,6.35],[83,-.3],[84.05,-1.2],[85.19,-1.94],[86.94,-9.67],[78.63,-8.2],[83,-.3]],[[85.19,-1.94],[88.79,7.41],[83.78,9.93],[81.28,6.35]]],["Canis Major",[[95.67,-17.96],[101.29,-16.72],[105.76,-23.83],[107.1,-26.39],[111.02,-29.3]],[[107.1,-26.39],[104.66,-28.97],[95.08,-30.06]],[[101.29,-16.72],[103.55,-12.04]]],["Canis Minor",[[114.83,5.22],[111.79,8.29]]],["Taurus",[[84.41,21.14],[68.98,16.51],[67.17,15.87],[64.95,15.63],[60.17,12.49]],[[81.57,28.61],[67.15,19.18],[64.95,15.63]]],["Gemini",[[113.65,31.89],[100.98,25.13],[95.74,22.51],[93.72,22.51]],[[116.33,28.03],[110.03,21.98],[106.03,20.57],[99.43,16.4]],[[113.65,31.89],[116.33,28.03]]],["Lepus",[[78.23,-16.21],[83.18,-17.82],[86.74,-14.82],[89.1,-14.17]],[[83.18,-17.82],[82.06,-20.76],[76.37,-22.37],[78.23,-16.21]]],["Columba",[[84.91,-34.07],[87.74,-35.77],[89.79,-42.82]]],["Carina",[[95.99,-52.7],[125.63,-59.51],[138.3,-69.72],[160.74,-64.39]],[[125.63,-59.51],[139.27,-59.28]]],["Vela",[[122.38,-47.34],[131.18,-54.71],[140.53,-55.01],[142.68,-40.47],[137,-43.43],[122.38,-47.34]]],["Puppis",[[99.44,-43.2],[109.29,-37.1],[120.9,-40],[121.89,-24.3],[117.32,-24.86],[109.29,-37.1]]],["Crux",[[186.65,-63.1],[187.79,-57.11]],[[191.93,-59.69],[183.79,-58.75]]],["Centaurus",[[219.9,-60.83],[210.96,-60.37],[204.97,-53.47],[208.89,-47.29],[211.67,-36.37]],[[204.97,-53.47],[190.38,-48.96],[182.09,-50.72],[173.25,-54.02]]],["Musca",[[176.4,-66.73],[184.39,-67.96],[189.3,-69.14],[191.57,-68.11]],[[189.3,-69.14],[196.73,-71.55]]],["Triangulum Australe",[[252.17,-69.03],[238.79,-63.43],[229.73,-68.68],[252.17,-69.03]]],["Eridanus",[[76.96,-5.09],[69.08,-3.35],[59.51,-13.51],[55.81,-9.76],[53.23,-9.46],[44.11,-8.9],[41.28,-18.57],[45.6,-23.62],[56.54,-23.25],[68.89,-30.56],[64.47,-33.8],[57.15,-37.62],[49.98,-43.07],[44.57,-40.3],[40.17,-39.86],[36.75,-47.7],[34.13,-51.51],[28.99,-51.61],[24.43,-57.24]]],["Phoenix",[[6.57,-42.31],[16.52,-46.72],[22.09,-43.32],[6.57,-42.31],[2.35,-45.75],[16.52,-46.72]]],["Hydrus",[[29.69,-61.57],[56.81,-74.24],[6.44,-77.25],[29.69,-61.57]]],["Tucana",[[334.63,-60.26],[349.36,-58.24],[7.89,-62.96],[5.02,-64.87],[336.83,-64.97],[334.63,-60.26]]],["Grus",[[328.48,-37.36],[332.06,-46.96],[340.67,-46.88],[345.22,-52.75]],[[332.06,-46.96],[342.14,-51.32]]],["Pavo",[[306.41,-56.74],[311.24,-66.2],[321.61,-65.37],[306.41,-56.74]],[[311.24,-66.2],[302.18,-66.18],[280.76,-71.43]]],["Cetus",[[10.9,-17.99],[17.15,-10.18],[21.01,-8.18],[27.87,-10.34],[39.87,.33],[40.83,3.24],[45.57,4.09]],[[10.9,-17.99],[26.02,-15.94],[27.87,-10.34]]],["Aries",[[42.5,27.26],[31.79,23.46],[28.66,20.81],[28.38,19.29]]],["Auriga",[[79.17,46],[89.88,44.95],[89.93,37.21],[81.57,28.61],[74.25,33.17],[79.17,46]]],["Leo",[[152.09,11.97],[151.83,16.76],[154.99,19.84],[154.17,23.42],[148.19,26.01],[146.46,23.77]],[[154.99,19.84],[168.53,20.52],[177.26,14.57],[168.56,15.43],[152.09,11.97]]],["Hydra",[[129.41,5.7],[130.81,3.4],[133.85,5.95],[138.59,2.31],[141.9,-8.66],[147.87,-14.85],[156.52,-16.84],[162.41,-16.19]]],["Sagittarius",[[271.45,-30.42],[276.04,-34.38],[285.65,-29.88],[287.44,-21.02]],[[276.04,-34.38],[275.25,-29.83],[276.99,-25.42],[281.41,-26.99],[283.82,-26.3],[285.65,-29.88]]],["Scorpius",[[241.36,-19.81],[240.08,-22.62],[247.35,-26.43],[252.54,-34.29],[253.08,-38.05],[258.04,-43.24],[264.33,-43],[266.9,-40.13],[263.4,-37.1]]]];var Dr=2400,Nc=3e3,vn=1200,Di=1190,Mn=960,Ps="#F7F4ED",on="#14202A",ji="#4A5660",Up="#B02A18",Pe=Math.PI/180,Dc=(i,t,e=new P)=>e.set(Math.cos(t*Pe)*Math.cos(i*Pe),Math.cos(t*Pe)*Math.sin(i*Pe),Math.sin(t*Pe));function ts(i,t){let e=Mn*Math.tan((90-i)*Pe/2);return[vn-e*Math.sin(t*Pe),Di-e*Math.cos(t*Pe)]}var Uo=null,Bp=null;function vv(){if(Uo)return Uo;Uo=Ac(0).map(t=>({...t,v:Dc(t.ra,t.dec)}));let i=([t,e])=>{let n=Dc(t,e),s=null;for(let r of Uo)r.v.dot(n)>Math.cos(.45*Pe)&&(!s||r.mag<s.mag)&&(s=r);return s};return Bp=th.map(([t,...e])=>({name:t,chains:e.map(n=>n.map(i))})),Uo}var es=(i,t,e)=>{let n=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,1440662683);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296};function Mv(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=Math.floor(e),o=i-n,a=t-s,c=e-r;o=o*o*(3-2*o),a=a*a*(3-2*a),c=c*c*(3-2*c);let l=(u,h,d)=>u+(h-u)*d;return l(l(l(es(n,s,r),es(n+1,s,r),o),l(es(n,s+1,r),es(n+1,s+1,r),o),a),l(l(es(n,s,r+1),es(n+1,s,r+1),o),l(es(n,s+1,r+1),es(n+1,s+1,r+1),o),a),c)}var Lc=(i,t,e)=>{let n=0,s=.5;for(let r=0;r<4;r++)n+=s*Mv(i,t,e),i=i*2.03+17.1,t=t*2.03+17.1,e=e*2.03+17.1,s*=.5;return n/.9375},Oo=i=>(i%360+540)%360-180,Fo=(i,t,e,n,s,r)=>Math.exp(-((Oo(i-e)/s)**2)-((t-n)/r)**2);function yv(i,t,e){let n=Math.atan2(t,i)/Pe,s=Math.asin(e)/Pe,r=s+(Lc(i*5+9,t*5+9,e*5+9)-.5)*4,o=Math.cos(n*Pe/2)**2,a=(.2+.8*o**1.3)*(1-.45*Math.exp(-((Oo(n-215)/55)**2)))+.34*Math.exp(-((Oo(n-285)/24)**2)),c=4.6+6.5*o**3,l=Math.exp(-((r/c)**2))*a+Math.exp(-((s/(c*2.5))**2))*a*.16+Fo(n,s,2,-3,16,9)*.6+Fo(n,r,287.5,-.6,6,2.6)+Fo(n,r,27,-2,5,3.5)*.6+Fo(n,r,332,-2,8,3)*.5,h=Math.exp(-(((r+.6*Math.sin(n*Pe*3))/(2.6+2*o))**2))*(te(.46,.66,Lc(i*13+5,t*13+5,e*13+5))*1.3+te(.48,.7,Lc(i*31,t*31,e*31))*.7);return h+=Math.exp(-(((r-1-n*.035)/2.4)**2))*te(-4,14,Oo(n))*(1-te(62,84,Oo(n)))*.8,h+=te(.02,.9,Fo(n,s,302.6,-1,3.6,3.2))*1.6,l*=Math.exp(-h*1.3),l*(.45+1.1*te(.25,.75,Lc(i*24,t*24,e*24)))}var Ir=null;function Sv(){if(Ir)return Ir;Ir=[];let i=Ii(1310),t=Li,e=(n,s,r)=>[t[0]*n+t[3]*s+t[6]*r,t[1]*n+t[4]*s+t[7]*r,t[2]*n+t[5]*s+t[8]*r];for(let n=0;n<26e4;n++){let s=(i()*2-1)*.5,r=i()*Math.PI*2,o=Math.sqrt(1-s*s),a=o*Math.cos(r),c=o*Math.sin(r),l=yv(a,c,s);i()<l*l*.9+l*.12&&Ir.push([...e(a,c,s),1.5+i()*i()*1.9])}for(let[n,s,r,o]of[[80.9,-69.8,3.1,1500],[13.2,-72.8,1.7,600]]){let a=Dc(n,s),c=new P(0,0,1).cross(a).normalize(),l=a.clone().cross(c);for(let u=0;u<o;u++){let h=Math.sqrt(-2*Math.log(1-i()*.985))*r*Pe*.62,d=i()*Math.PI*2,m=a.clone().addScaledVector(c,h*Math.cos(d)).addScaledVector(l,h*Math.sin(d)*.75).normalize();Ir.push([m.x,m.y,m.z,.9+i()*.9])}}return Ir}function bv(i,t){let e=Ei(i),n=new Date(i),s=p=>ci(p.clone().applyQuaternion(e.q)),r=vv().filter(p=>p.mag<=5.6).map(p=>{let[_,g]=s(p.v);return{...p,alt:_,az:g}}).filter(p=>p.alt>0),o=e.planets.map(p=>{let[_,g]=ci(p.dir);return{name:p.name,mag:p.mag,alt:_,az:g}}).filter(p=>p.alt>1),[a,c]=ci(e.moon),l=Yi("Moon",n).phase_angle,u=Ei(i+864e5).moonLit,h=e.sun.clone().addScaledVector(e.moon,-e.sun.dot(e.moon)).normalize(),[d,m]=ci(e.moon.clone().addScaledVector(h,.02).normalize());return{state:e,place:s,stars:r,planets:o,moon:{alt:a,az:c,lit:e.moonLit,waxing:u>e.moonLit,sunAlt:d,sunAz:m,phase:l},slitAz:t}}var eh=i=>{let t=Math.round(i.lit*100);return`${t<2?"New Moon":t>98?"Full Moon":`${i.waxing?"Waxing":"Waning"} Moon, ${t}% lit`}, ${i.alt>0?"up":"below the horizon"}`},Fp=i=>i.length<2?i.join(""):i.slice(0,-1).join(", ")+" and "+i.at(-1);function zp(i){let t=th.map(e=>e[0]).filter(e=>i.shown?.includes(e));return`Star chart of the sky over Ridge Observatory. ${eh(i.moon)}. `+(i.planets.length?`${Fp(i.planets.map(e=>e.name))} above the horizon. `:"No bright planets above the horizon. ")+(t.length?`Constellations shown: ${Fp(t)}.`:"")}function Op(i,t,e){i.beginPath(),i.arc(0,0,t,-Math.PI/2,Math.PI/2),i.ellipse(0,0,Math.abs(1-2*e)*t,t,0,Math.PI/2,-Math.PI/2,e<.5),i.closePath()}function nh(i,{ms:t,key:e,slitAz:n,zoom:s=1}){let r=bv(t,n),o=i.getContext("2d"),a=i.width/Dr;o.setTransform(a,0,0,a,0,0),o.fillStyle=Ps,o.fillRect(0,0,Dr,Nc);let c=(y,v=400,f=0)=>{o.font=`${v} ${y}px Hanken, system-ui, sans-serif`,"letterSpacing"in o&&(o.letterSpacing=`${f}px`)},l=(y,v,f=on)=>{o.beginPath(),o.arc(vn,Di,y,0,Math.PI*2),o.strokeStyle=f,o.lineWidth=v,o.stroke()};l(Mn,4),l(Mn+26,1.5),o.strokeStyle=on;for(let y=0;y<360;y+=2){let v=y%10===0?26:11,f=Math.sin(y*Pe),M=-Math.cos(y*Pe);o.lineWidth=y%10===0?2:1.2,o.beginPath(),o.moveTo(vn+f*Mn,Di+M*Mn),o.lineTo(vn+f*(Mn+v),Di+M*(Mn+v)),o.stroke()}c(64,500),o.fillStyle=on,o.textAlign="center",o.textBaseline="middle";for(let[y,v]of[["N",0],["E",90],["S",180],["W",270]]){let f=Mn+92;o.fillText(y,vn-f*Math.sin(v*Pe),Di-f*Math.cos(v*Pe)+3)}o.save(),o.beginPath(),o.arc(vn,Di,Mn-2,0,Math.PI*2),o.clip();let u=new Nt().setFromMatrix4({elements:wv(r.state.q)}),h=new P;o.fillStyle="rgba(52, 76, 104, .5)";for(let[y,v,f,M]of Sv()){if(h.set(y,v,f).applyMatrix3(u),h.y<=0)continue;let C=Math.acos(rn(h.y,-1,1)),E=Math.hypot(h.x,h.z)||1,D=Mn*Math.tan(C/2);o.fillRect(vn-D*h.x/E-M/2,Di+D*h.z/E-M/2,M,M)}let d=[],m=[];o.strokeStyle="rgba(20, 32, 42, .5)",o.lineWidth=2.4*Math.sqrt(s),o.lineCap="round";for(let y of Bp){let v=[],f=0,M=0;for(let C of y.chains){let E=null;for(let D of C){if(!D){E=null;continue}let[U,I]=r.place(D.v);f++;let B={xy:ts(U,I),alt:U,mag:D.mag};if(U>0&&(M++,v.push(B)),E&&(U>0||E.alt>0)){let[k,$]=E.xy,[z,K]=B.xy,X=Math.hypot(z-k,K-$),W=Lr(E.mag)+9,J=Lr(D.mag)+9;X>W+J&&(o.beginPath(),o.moveTo(k+(z-k)*W/X,$+(K-$)*W/X),o.lineTo(z-(z-k)*J/X,K-(K-$)*J/X),o.stroke())}E=B}}if(M>=2&&M/f>=.6){d.push(y.name);let C=v.map(D=>D.xy[0]),E=v.map(D=>D.xy[1]);m.push({name:y.name,x:v.reduce((D,U)=>D+U.xy[0],0)/v.length,y:v.reduce((D,U)=>D+U.xy[1],0)/v.length,box:[Math.min(...C),Math.min(...E),Math.max(...C),Math.max(...E)],n:M})}}r.shown=d;for(let y of[...r.stars].sort((v,f)=>f.mag-v.mag)){let[v,f]=ts(y.alt,y.az),M=Lr(y.mag);y.mag<3.2&&(o.fillStyle=Ps,o.beginPath(),o.arc(v,f,M+4,0,Math.PI*2),o.fill()),o.fillStyle=on,o.beginPath(),o.arc(v,f,M,0,Math.PI*2),o.fill()}let p=[],_=y=>p.some(v=>y[0]<v[2]&&y[2]>v[0]&&y[1]<v[3]&&y[3]>v[1]),g=y=>[[y[0],y[1]],[y[2],y[1]],[y[0],y[3]],[y[2],y[3]]].every(([v,f])=>Math.hypot(v-vn,f-Di)<Mn-12);for(let y of r.stars)if(y.mag<2.4){let[v,f]=ts(y.alt,y.az),M=Lr(y.mag);p.push([v-M,f-M,v+M,f+M])}let x=(y,v,f,M,C,E=0)=>{c(f,M,E);let D=o.measureText(y).width;for(let[U,I,B]of v){let k=B==="left"?U:B==="right"?U-D:U-D/2,$=[k-6,I-f*.55,k+D+6,I+f*.55];if(!(_($)||!g($)))return o.textAlign="left",o.textBaseline="middle",o.lineJoin="round",o.strokeStyle=Ps,o.lineWidth=10,o.strokeText(y,k,I),o.fillStyle=C,o.fillText(y,k,I),p.push($),!0}return!1},S=(y,v,f,M)=>[[y+f+12,v,"left"],[y-f-12,v,"right"],[y,v+f+M*.8,"center"],[y,v-f-M*.8,"center"]],T=r.moon;if(T.alt>0){let[y,v]=ts(T.alt,T.az),[f,M]=ts(T.sunAlt,T.sunAz),C=34;o.save(),o.translate(y,v),o.fillStyle=Ps,o.beginPath(),o.arc(0,0,C+8,0,Math.PI*2),o.fill(),o.fillStyle=on,o.beginPath(),o.arc(0,0,C,0,Math.PI*2),o.fill(),o.rotate(Math.atan2(M-v,f-y)),o.fillStyle=Ps,Op(o,C-3,T.lit),o.fill(),o.restore(),p.push([y-C,v-C,y+C,v+C]),x("Moon",S(y,v,C,44*s),44*s,600,on)}for(let y of r.planets){let[v,f]=ts(y.alt,y.az),M=rn(15-y.mag*2,12,24);o.fillStyle=Ps,o.beginPath(),o.arc(v,f,M+8,0,Math.PI*2),o.fill(),o.strokeStyle=on,o.lineWidth=3.5,o.beginPath(),o.arc(v,f,M,0,Math.PI*2),o.stroke(),o.fillStyle=on,o.beginPath(),o.arc(v,f,M*.42,0,Math.PI*2),o.fill(),p.push([v-M,f-M,v+M,f+M]),x(y.name,S(v,f,M,44*s),44*s,600,on)}if(s<1.2)for(let[y,v,f]of[["Large Magellanic Cloud",80.9,-69.8],["Small Magellanic Cloud",13.2,-72.8]]){let[M,C]=r.place(Dc(v,f));if(M>12){let[E,D]=ts(M,C);x(y,[[E,D+74,"center"],[E,D-74,"center"],[E+70,D,"left"],[E-70,D,"right"]],30,400,ji)}}for(let y of[...r.stars].filter(v=>v.name&&v.mag<(s>1.2?.5:1.45)).sort((v,f)=>v.mag-f.mag)){let[v,f]=ts(y.alt,y.az);x(y.name,S(v,f,Lr(y.mag),34*s),34*s,400,ji)}for(let y of m.sort((v,f)=>f.n-v.n)){if(s>1.2&&y.n<4)continue;let[v,f,M,C]=y.box,E=32*s;x(y.name.toUpperCase(),[[y.x,y.y,"center"],[y.x,C+E,"center"],[y.x,f-E,"center"],[M+20,y.y,"left"],[v-20,y.y,"right"],[y.x,y.y+E*2,"center"],[y.x,y.y-E*2,"center"]],E,500,ji,5*s)}o.restore();{let y=-Math.sin(n*Pe),v=-Math.cos(n*Pe),f=M=>[vn+y*M,Di+v*M];o.strokeStyle=Up,o.lineWidth=12,o.lineCap="round",o.beginPath(),o.moveTo(...f(Mn-34)),o.lineTo(...f(Mn+46)),o.stroke()}let w=y=>{o.strokeStyle=on,o.lineWidth=2,o.beginPath(),o.moveTo(240,y),o.lineTo(Dr-240,y),o.stroke()};o.textBaseline="alphabetic",o.textAlign="center",o.fillStyle=on,c(128,300,-3),o.fillText("The sky over Ridge",vn,2452),c(58,400),o.fillText(`${ai(e)} ${e.slice(0,4)}, ${Ts(new Date(t))}`,vn,2552),c(42,400),o.fillStyle=ji,o.fillText("Looking up from 44.26\xB0 S, 170.10\xB0 E, above Twizel",vn,2624),w(2690),o.save(),o.translate(290,2784),o.fillStyle=on,o.beginPath(),o.arc(0,0,48,0,Math.PI*2),o.fill(),T.waxing&&o.scale(-1,1),o.fillStyle=Ps,Op(o,45,T.lit),o.fill(),o.restore(),o.textAlign="left",o.fillStyle=on,c(40,600),o.fillText(eh(T).split(", ")[0],372,2776),c(40,400),o.fillStyle=ji,o.fillText(eh(T).split(", ").slice(1).join(", ")||" ",372,2828);{let y=990;o.textAlign="center",c(34,400);for(let v of[0,1,2,3,4,5])o.fillStyle=on,o.beginPath(),o.arc(y,2772,Lr(v),0,Math.PI*2),o.fill(),o.fillStyle=ji,o.fillText(String(v),y,2836),y+=78;o.fillText("Star magnitude",1185,2886)}return o.strokeStyle=Up,o.lineWidth=12,o.lineCap="round",o.beginPath(),o.moveTo(1620,2752),o.lineTo(1620,2838),o.stroke(),o.textAlign="left",o.fillStyle=on,c(40,600),o.fillText("The dome",1664,2776),c(40,400),o.fillStyle=ji,o.fillText("opens this way",1664,2828),c(32,400),o.textAlign="center",o.fillStyle=ji,o.fillText("Ridge is a made-up observatory. Positions are computed for the date and time shown.",vn,2950),r}var Lr=i=>1.55+Math.pow(Math.max(0,5.75-i),1.62)*.94;function wv(i){let{x:t,y:e,z:n,w:s}=i;return[1-2*(e*e+n*n),2*(t*e+n*s),2*(t*n-e*s),0,2*(t*e-n*s),1-2*(t*t+n*n),2*(e*n+t*s),0,2*(t*n+e*s),2*(e*n-t*s),1-2*(t*t+e*e),0,0,0,0,1]}function Bo(i){let t=291*Pe,e=Li,n=new P(e[0]*Math.cos(t)+e[3]*Math.sin(t),e[1]*Math.cos(t)+e[4]*Math.sin(t),e[2]*Math.cos(t)+e[5]*Math.sin(t)),[,s]=ci(n.applyQuaternion(Ei(i).q));return Math.min(176,Math.max(142,s+6))}var Av=105,Tv=i=>"NZ$"+i.toLocaleString("en-NZ"),Ev=i=>i===1?"1 person":`${i} people`,Rv=["book","your-night","good-to-know"];function kp({facts:i,onView:t}){let e=document.documentElement,n="",s=2,r=null,o=0,a=0,c=null,l=null,u=()=>Math.min(8,i().places);function h(){s=Math.max(1,Math.min(u(),s)),Xt("#people").textContent=s,Xt("#total").textContent=Tv(s*Av),Xt("#fewer").setAttribute("aria-disabled",s<=1),Xt("#more").setAttribute("aria-disabled",s>=u())}function d(){let f=i();Xt("#book-title").textContent=ai(f.key),Xt("#book-line").textContent=`Starts ${f.start}. ${f.places} places left.`,h()}function m(){let f=i(),M=Xt("#chart");Xt("#chart-title").textContent=ai(f.key),Xt("#chart-start").textContent=`Starts ${f.start}`,Xt("#chart-party").textContent=Ev(r.people),Xt("#chart-seat").hidden=!r.seat,Xt("#chart-meet").textContent=`Meet at the Twizel shuttle stop at ${Ts(new Date(f.session-30*6e4))}.`,p(),M.setAttribute("aria-label",zp(l))}function p(){let f=i(),M=Xt("#chart"),C=M.clientWidth;if(!C)return;let E=Math.min(devicePixelRatio||1,2);M.width=Math.round(C*E),M.height=Math.round(M.width*Nc/Dr),l=nh(M,{ms:f.session,key:f.key,slitAz:Bo(f.dark),zoom:C<440?1.55:C<640?1.2:1})}function _(){let f=i(),M=document.createElement("canvas");M.width=Dr,M.height=Nc,nh(M,{ms:f.session,key:f.key,slitAz:Bo(f.dark)}),M.toBlob(C=>{let E=document.createElement("a");E.href=URL.createObjectURL(C),E.download=`ridge-sky-${f.key}.png`,document.body.append(E),E.click(),E.remove(),setTimeout(()=>URL.revokeObjectURL(E.href),6e4),Xt("#announce").textContent="The chart has been saved."},"image/png")}function g(f,{toNights:M=!1}={}){if(f==="your-night"&&!r&&(f="book"),f===n)return;let C=n;C||(a=scrollY,c=document.activeElement),n=f,f?e.dataset.view=f:delete e.dataset.view,f==="book"&&d(),f==="your-night"&&m(),t(f,C,{scroll:a,toNights:M}),f?(scrollTo(0,0),Xt(`#${f} h2`).focus({preventScroll:!0})):!M&&c?.isConnected&&c!==document.body&&c.focus({preventScroll:!0})}let x=()=>g(Rv.includes(location.hash.slice(1))?location.hash.slice(1):"");function S(f){history.pushState({ridge:!0},"","#"+f),o++,g(f)}function T(){o>0?(o--,history.back()):(history.replaceState(null,"",location.pathname+location.search),g(""))}function w(){o=0,history.pushState(null,"",location.pathname+location.search),g("",{toNights:!0})}addEventListener("popstate",x),addEventListener("hashchange",x),addEventListener("keydown",f=>{f.key==="Escape"&&n&&T()}),document.addEventListener("click",f=>{f.target.closest('a[href="#good-to-know"]')&&(f.preventDefault(),n!=="good-to-know"&&S("good-to-know"))}),Xt("#book-night").addEventListener("click",()=>S("book")),Xt("#fewer").addEventListener("click",()=>{s--,h()}),Xt("#more").addEventListener("click",()=>{s++,h()}),Xt("#book-form").addEventListener("submit",f=>{f.preventDefault(),r={people:s,seat:Xt("#book-form").elements.seat.value==="yes"},S("your-night")}),Xt("#save").addEventListener("click",_),document.querySelectorAll("[data-nights]").forEach(f=>f.addEventListener("click",w)),Xt("#info-back").addEventListener("click",T);let y=0,v=innerWidth;return addEventListener("resize",()=>{n!=="your-night"||innerWidth===v||(v=innerWidth,clearTimeout(y),y=setTimeout(p,150))}),document.fonts?.load("300 64px Hanken").then(()=>{n==="your-night"&&p()}),{start:x,toNights:w,get view(){return n},get sky(){return l}}}var Fc=new URLSearchParams(location.search),is=Fc.has("p")?rn(+Fc.get("p")||0):null,Go=Fc.get("still")==="1",Pn=matchMedia("(prefers-reduced-motion: reduce)"),Ur=document.documentElement,Oc=Xt("#story"),Hp=Xt("#stage"),In=Xt("#sky"),ns=Xt("#fade"),ah=["a","b","c","d","e"].map(i=>Xt("#scene-"+i)),Wp=rp(42,Fc.get("date")||void 0),an=Yu(Wp[0]);ju(an);var Cv=Lp(Xt("#nights"),Wp,i=>Pv(i));Cv.set(an.key);Ur.classList.add("js");var pe=null,Ht={on:!1,k:0,from:0,t0:0,dim:1,dimTo:1},Vo=null,rh=0,Is=null,Ho=null,Nr=$i(),Uc=$i(),Vp=$i();function Pv(i){pe&&!Pn.matches?(Xp(Nr,Vp),Vo=Vp,Is=Ho&&{...Ho},rh=performance.now()):pe&&Ds(),an=Yu(i),ju(an),Dp(an),pe?.setNight(an),li()}function Xp(i,t){t.q.copy(i.q),t.sun.copy(i.sun),t.moon.copy(i.moon),t.sunAlt=i.sunAlt,t.moonLit=i.moonLit,t.planets.forEach((e,n)=>{e.dir.copy(i.planets[n].dir),e.mag=i.planets[n].mag})}var ch=()=>{if(Ht.on)return .95;let i=Oc.offsetHeight-Hp.offsetHeight;return i>0?rn(-Oc.getBoundingClientRect().top/i):0},Iv=[[.12,.02],[.36,.305],[.72,.665],[.865,.79],[2,.95]],lh=i=>Iv.find(t=>i<t[0])[1],ln=0,xe=0;function ih(){if(Ht.on)return;let i=is??ch();if(Pn.matches){let t=lh(i);t!==xe&&(Ds(),xe=t),ln=t}else Math.abs(i-ln)>.22&&(Ds(),xe=i),ln=i;li()}function Ds(){!pe||is!==null||(pe.draw(),ns.width=In.width,ns.height=In.height,ns.getContext("2d").drawImage(In,0,0),ns.style.transition="none",ns.style.opacity=1,ns.offsetWidth,ns.style.transition="opacity .7s ease",ns.style.opacity=0)}var Ns=kp({facts:()=>an,onView(i,t,{scroll:e,toNights:n}){let s=!!i;if(Ht.dimTo=i==="your-night"||i==="good-to-know"?.5:1,s!==Ht.on){if(s)xe<.87&&Ds(),Ht.on=!0,xe=ln=.95;else if(Ht.on=!1,n)Ds(),Ht.k=0,Ur.classList.contains("live")?(uh(4),xe=ln=.95):Xt("#scene-e").scrollIntoView();else{scrollTo({top:e,behavior:"instant"});let r=is??ch();r<.87&&(Ds(),Ht.k=0),xe=ln=Pn.matches?lh(r):r}Ht.from=Ht.k,Ht.t0=performance.now(),Pn.matches&&pe&&(Ds(),Ht.k=s?1:0)}n&&Xt('#nights [aria-checked="true"]').focus({preventScroll:!0}),li()}});function uh(i){let t=[0,.24,.66,.79,.95][i],e=Oc.getBoundingClientRect().top+scrollY+t*(Oc.offsetHeight-Hp.offsetHeight);scrollTo({top:e,behavior:"instant"})}document.querySelectorAll('a[href="#scene-e"]').forEach(i=>i.addEventListener("click",t=>{if(Ns.view){t.preventDefault(),Ns.toNights();return}Ur.classList.contains("live")&&(t.preventDefault(),uh(4),Xt('#nights [aria-checked="true"]').focus({preventScroll:!0}))}));ah.forEach((i,t)=>i.addEventListener("focusin",()=>{Ur.classList.contains("live")&&+i.style.opacity<.5&&uh(t)}));var zo=[[-1,-1,.075,.125],[.14,.19,.325,.355],[.55,.6,.695,.725],[.745,.775,.825,.85],[.875,.915,2,3]],Lv=(i,[t,e,n,s])=>Math.min(te(t,e,i),1-te(n,s,i));function qp(i){ah.forEach((n,s)=>{let r=s===0?1-te(zo[0][2],zo[0][3],i):s===4?te(zo[4][0],zo[4][1],i):Lv(i,zo[s]);n.style.opacity=r.toFixed(3),n.classList.toggle("on",r>.5)});let t=Xt(".top-link"),e=1-te(.87,.9,i);t.style.opacity=e,t.style.display=e<.01?"none":""}function Gp(){let i=Math.min(innerWidth,innerHeight)<600,t=new ic({canvas:In,antialias:!1,powerPreference:"high-performance"});t.outputColorSpace=ds,t.autoClear=!1;let e={...cp(),uMoonCol:{value:new P},uDoor:{value:new P},uTime:{value:0},uSink:{value:0}},n=hp(()=>li(!0)),s=new zn,r=dp(t,!i,e,n),o=xp(i?7e3:2e4),a=No(0,25),c=(J,Q)=>{let Et=J*a.x+Q*a.z,Y=Math.abs(J*a.z-Q*a.x);return Et>0&&Et<14&&Y<2.6||Math.hypot(J-Pc[0],Q-Pc[1])<2.4||Math.hypot(J-Ku[0],Q-Ku[1])<2.6};e.uWalk={value:0};let l=Ic(!1).pos,u=Ic(!0).pos,h=Mp(i,e,c,(J,Q)=>wp(J,Q)<1.25||Math.hypot(J-l.x,Q-l.z)<2.6||Math.hypot(J-u.x,Q-u.z)<2.6),d=Tp(e),m=Ep(n),p=Rp(t,i);e.uDoor.value.copy(a).multiplyScalar(3.45).setY(1.6),s.add(r.mesh,o.group,h.terrain,h.lake,d.group,...h.grass);let _=new Ze(42,1,.12,4e4);_.rotation.order="YXZ",_.layers.enable(1),_.layers.enable(2);let g=new Ze;g.matrixAutoUpdate=!1,g.matrixWorldAutoUpdate=!1;let x=new Jt().set(1,0,0,0,0,-1,0,2*Rs,0,0,1,0,0,0,0,1),S=Np(Xt("#labels"),o.named),T=1,w=1,y=1,v=1,f=null,M=!1,C=160,E=new P;function D(J){C=Bo(J.dark),E.copy(No(52,C)),f=Qu(M,C),m.set(J)}function U(){T=In.clientWidth||innerWidth,w=In.clientHeight||innerHeight,M=T/w<.85,y=Math.min(devicePixelRatio||1,i?1.75:2,Math.sqrt(7e6/(T*w)));let J=Math.round(T*y*v),Q=Math.round(w*y*v);t.setPixelRatio(1),t.setSize(J,Q,!1),p.setSize(J,Q,y>=1.5||J*Q>5e6?2:4),h.refl.setSize(Math.round(J*.6),Math.round(Q*.6)),h.lakeU.uRes.value.set(J,Q),m.uniforms.uRes.value.set(J,Q),_.aspect=T/w,f=Qu(M,C)}let I=null,B=new P,k=(()=>{let J=290*Math.PI/180,Q=Li;return new P(Q[0]*Math.cos(J)+Q[3]*Math.sin(J),Q[1]*Math.cos(J)+Q[4]*Math.sin(J),Q[2]*Math.cos(J)+Q[5]*Math.sin(J))})(),$=new P;function z(J){let[Q,Et]=ci(J.moon),[Y,it]=ci($.copy(k).applyQuaternion(J.q));return Ip(M,T/w,{alt:Q,az:Et},{alt:Y,az:it})}function K(J,Q,Et){let Y=mp(J.sunAlt)-3*Pr(J);lp(e,J),e.uMoonCol.value.set(.2,.285,.37).multiplyScalar(Pr(J)*te(-3,-11,J.sunAlt)),e.uTime.value=Et,r.update(J);let it=te(.52,.6,Q)*(Q<.83?1:0);o.update(J,Y+.6*it),o.uniforms.uTime.value=Et,o.uniforms.uTwinkle.value=Go||Pn.matches?0:1-.7*it,o.uniforms.uGain.value=1+.35*it,r.gain(1+1.35*it);let at=Q>=.83;I=f(Q,Go||Pn.matches||is!==null?0:Et,Ho);let ct=Ht.k,V=Math.max(te(.34,.39,Q)*(1-te(.515,.55,Q)),ct);e.uWalk.value=V*e.uNight.value,at&&(e.uNight.value*=Ge(.4,1,ct));let N=I.pos,pt=I.az,dt=I.pitch,lt=I.fov,Ct=I.az+I.dome+198;if(ct>0){let Re=Ic(M),me=((Re.az-pt+540)%360-180)*ct;N=B.copy(I.pos).lerp(Re.pos,ct),N.y+=Math.sin(Math.PI*ct)*1.5,pt+=me,dt=Ge(dt,Re.pitch,ct),lt=Ge(lt,Re.fov,ct),Ct+=((Re.az+214-Ct+540)%360-180)*ct}e.uSink.value=at?1:0,d.set({slitAz:at?Ct:Ge(292,C,te(.33,.47,Q)),open:at?1:te(.548,.632,Q),scopeDir:at?No(40,Ct):E,insideK:it,nearK:te(.47,.512,Q)}),_.position.copy(N),_.fov=lt,_.rotation.set(dt*Math.PI/180,-pt*Math.PI/180,0),_.updateProjectionMatrix(),_.updateMatrixWorld();let Tt=te(.705,.765,Q)*(1-te(.832,.87,Q)),Wt=Q>=.83?1-te(.832,.89,Q):0,Vt=m.uniforms;Vt.uK.value=Ht.on||ct>0?0:Q>=.83?Wt:Tt,Vt.uTime.value=Go?0:Et;let de=p.main.width,ee=p.main.height;return Vt.uR.value=M?de*.43:Math.min(de,ee)*.38,Vt.uCentre.value.set(de/2,ee*(M?.56:.5)),Y}function X(){if(!f)return;let J=xe;if(J<.5||J>=.83){g.projectionMatrix.copy(_.projectionMatrix),g.projectionMatrixInverse.copy(_.projectionMatrixInverse),g.matrixWorldInverse.copy(_.matrixWorldInverse).multiply(x),g.matrixWorld.copy(g.matrixWorldInverse).invert(),h.uniforms.uClipY.value=Rs-.5;let Q=o.uniforms.uPx.value;o.uniforms.uPx.value=Q*1.15,t.setRenderTarget(h.refl),t.clear(),t.render(s,g),o.uniforms.uPx.value=Q,h.uniforms.uClipY.value=-1e5}t.setRenderTarget(p.main),t.clear(),m.uniforms.uK.value<.999&&t.render(s,_),m.render(t),p.render()}function W(J){let Q=p.uniforms,Et=[];Ns.view?document.querySelectorAll(`#${Ns.view} [data-dim]`).forEach(it=>{let at=it.getBoundingClientRect();at.width&&Et.push([at,Ht.k*+it.dataset.dim])}):ah.forEach((it,at)=>{let ct=+it.style.opacity;ct<.02||it.querySelectorAll("[data-dim]").forEach(V=>{let N=V.getBoundingClientRect();N.width&&Et.length<4&&Et.push([N,ct*+V.dataset.dim])})});let Y=In.getBoundingClientRect();for(let it=0;it<4;it++){let at=Et[it];if(!at){Q.uDimK.value[it]=0;continue}let[ct,V]=at;Q.uDim.value[it].set((ct.left+ct.width/2-Y.left)/Y.width,1-(ct.top+ct.height/2-Y.top)/Y.height,(ct.width*.78+30)/Y.width,(ct.height*.82+30)/Y.height),Q.uDimK.value[it]=V}Q.uExposure.value=Ht.dim*(1+.3*e.uWalk.value*(1-Ht.k)),Q.uBloom.value=J>.7&&J<.85?.35:1}return U(),D(an),t.compile(s,_),m.uniforms.uK.value=1,t.setRenderTarget(p.main),m.render(t),m.uniforms.uK.value=0,{renderer:t,camera:_,labels:S,stars:o,draw:X,frame:K,dims:W,setNight:D,viewFor:z,size(){U()},get width(){return T},get height(){return w},get dpr(){return y},get scale(){return v},setScale(J){v=J,U()},get pxRatio(){return y*v},dispose(){r.dispose(),o.dispose(),h.dispose(),d.dispose(),m.dispose(),p.dispose(),t.dispose()}}}var Ni=0,Bc=0,Ls=0,sh=!1,ko=[];function li(){!Ni&&pe&&(clearTimeout(Bc),Ni=requestAnimationFrame(oh))}function Dv(i){return i>=.83?an.session:i<.1?an.dusk:i<.34?Ge(an.dusk,an.session,te(.1,.32,i)*.6+rn((i-.1)/.22)*.4):Ge(an.session,an.dark,te(.34,.6,i))}function oh(i){if(Ni=0,!pe||document.hidden)return;let t=Math.min(.05,Ls?(i-Ls)/1e3:.016);if(sh&&Ls&&i-Ls<200&&(ko.push(i-Ls),ko.length>=40)){let h=ko.reduce((d,m)=>d+m)/ko.length;ko.length=0,h>21&&pe.scale>.62&&pe.setScale(pe.scale*.85)}Ls=i,is!==null||Pn.matches?xe=ln:xe+=(ln-xe)*(1-Math.exp(-t*5.5)),Math.abs(ln-xe)<4e-4&&(xe=ln),qp(xe);let e=Ht.on?1:0;if(Pn.matches||is!==null)Ht.k=e,Ht.dim=Ht.dimTo;else{let h=rn((i-Ht.t0)/1800);Ht.k=h>=1?e:Ge(Ht.from,e,1-Math.pow(1-h,3)),Ht.dim+=((Ht.on?Ht.dimTo:1)-Ht.dim)*(1-Math.exp(-t*4)),Math.abs(Ht.dim-(Ht.on?Ht.dimTo:1))<.005&&(Ht.dim=Ht.on?Ht.dimTo:1)}let n=Dv(xe);Ei(n,Uc);let s=!1;if(Vo){let h=rn((i-rh)/880);op(Vo,Uc,1-Math.pow(1-h,3),Nr),s=h<1,s||(Vo=null)}else Xp(Uc,Nr);let r=pe.viewFor(Uc);if(Vo&&Is){let h=rn((i-rh)/880),d=h*h*(3-2*h),m=(r.yaw-Is.yaw+540)%360-180;Ho={yaw:Is.yaw+m*d,pitch:Ge(Is.pitch,r.pitch,d),fov:Ge(Is.fov,r.fov,d),dome:Ge(Is.dome,r.dome,d)}}else Ho=r;let o=Go||Pn.matches?12:i/1e3;pe.stars.uniforms.uPx.value=pe.pxRatio*(pe.width<700?.9:1);let a=pe.frame(Nr,xe,o),c=Ts(new Date(Math.round(n/6e4)*6e4));Xt("#clock-time").textContent!==c&&(Xt("#clock-time").textContent=c),pe.dims(xe),pe.draw();let l=In.getBoundingClientRect(),u=[...document.querySelectorAll(".top, #scene-b [data-avoid]")].map(h=>{let d=h.getBoundingClientRect();return[d.left-12,d.top-12-l.top,d.right+12,d.bottom+12-l.top]});pe.labels.update({camera:pe.camera,q:Nr.q,lim:a,opacity:Ns.view?0:te(.13,.19,xe)*(1-te(.325,.35,xe)),width:pe.width,height:pe.height,avoid:u}),In.classList.add("ready"),sh=s||xe!==ln||Ht.k!==e||Ht.on&&Ht.dim!==Ht.dimTo,sh?Ni=requestAnimationFrame(oh):!Go&&!Pn.matches&&is===null&&(Bc=setTimeout(()=>{Ni=requestAnimationFrame(oh)},66))}function Nv(){Ns.start();try{let n=document.createElement("canvas").getContext("webgl2");if(!n)return;n.getExtension("WEBGL_lose_context")?.loseContext(),Ur.classList.add("live"),pe=Gp()}catch{Ur.classList.remove("live");return}addEventListener("scroll",ih,{passive:!0});let i=0,t=innerWidth,e=innerHeight;addEventListener("resize",()=>{clearTimeout(i),i=setTimeout(()=>{Math.abs(innerWidth-t)<1&&Math.abs(innerHeight-e)<100&&matchMedia("(pointer: coarse)").matches||(t=innerWidth,e=innerHeight,pe.size(),ih(),li())},120)}),document.addEventListener("visibilitychange",()=>{document.hidden?(cancelAnimationFrame(Ni),Ni=0,clearTimeout(Bc)):(Ls=0,li())}),Pn.addEventListener("change",()=>{ih(),li()}),In.addEventListener("webglcontextlost",n=>{n.preventDefault(),cancelAnimationFrame(Ni),Ni=0,clearTimeout(Bc),In.classList.remove("ready")}),In.addEventListener("webglcontextrestored",()=>{pe.renderer.dispose(),pe=Gp(),li()}),ln=xe=is??ch(),Pn.matches&&(ln=xe=lh(xe)),Ht.on&&(ln=xe=.95,Ht.k=1,Ht.from=1,Ht.dim=Ht.dimTo),qp(xe),li(),document.fonts?.ready.then(li),window.__ridge={views:Ns,get deck(){return Ht.k},get p(){return xe},get state(){return Nr},get facts(){return an},altAz:ci,world:()=>pe}}requestAnimationFrame(()=>setTimeout(Nv,30));})();
