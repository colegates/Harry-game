(()=>{var wf="187";var Af=0,nd=1,Rf=2;var la=1,Cf=2,an=3,Cs=0,Si=1,Vt=2,ss=0,Ps=1,vt=2,od=3,ld=4,Pf=5;var ca=100,Lf=101,If=102,Df=103,Nf=104,Uf=200,Of=201,Ff=202,Bf=203,cd=204,hd=205,zf=206,Hf=207,Gf=208,kf=209,Vf=210,Wf=211,Xf=212,jf=213,qf=214,Ql=0,ec=1,tc=2,Ga=3,ic=4,rc=5,sc=6,ac=7,ud=0,Yf=1,Zf=2,Fr=0,Co=1,Po=2,Lo=3,ha=4,Io=5,Do=6,No=7;var dd=300,ua=301,nn=302,Xc=303,jc=304,nc=1e3,Dr=1001,oc=1002,_i=1003,Jf=1004;var Uo=1005;var Fi=1006,qc=1007;var as=1008;var zi=1009,pd=1010,fd=1011,on=1012,Yc=1013,Tr=1014,dr=1015,pi=1016,Zc=1017,Jc=1018,da=1020,md=35902,gd=35899,vd=1021,_d=1022,Er=1023,$r=1026,ns=1027,Kc=1028,$c=1029,Ls=1030,Qc=1031;var eh=1033,Oo=33776,Fo=33777,Bo=33778,zo=33779,th=35840,ih=35841,rh=35842,sh=35843,ah=36196,nh=37492,oh=37496,lh=37488,ch=37489,Ho=37490,hh=37491,uh=37808,dh=37809,ph=37810,fh=37811,mh=37812,gh=37813,vh=37814,_h=37815,yh=37816,xh=37817,Mh=37818,Sh=37819,bh=37820,Th=37821,Eh=36492,wh=36494,Ah=36495,Rh=36283,Ch=36284,Go=36285,Ph=36286;var Jn=2300,lc=2301,Jl=2302,qu=2303,Yu=2400,Zu=2401,Ju=2402;var Kf=3200;var Lh=0,$f=1,os="",Pi="srgb",Kn="srgb-linear",$n="linear",Tt="srgb";var Kl=7680;var Qf=519,em=512,tm=513,im=514,yd=515,rm=516,sm=517,xd=518,Md=519,Sd=35044,ln=35048;var bd="300 es",or=2e3,ka=2001;function _g(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function yg(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Qn(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function am(){let r=Qn("canvas");return r.style.display="block",r}var Hp={},Va=null;function eo(...r){let e="THREE."+r.shift();Va?Va("log",e,...r):console.log(e,...r)}function nm(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function je(...r){r=nm(r);let e="THREE."+r.shift();if(Va)Va("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function Je(...r){r=nm(r);let e="THREE."+r.shift();if(Va)Va("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function Qs(...r){let e=r.join(" ");e in Hp||(Hp[e]=!0,je(...r))}function om(r,e,t){return new Promise(function(i,s){function a(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:s();break;case r.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}var lm={[Ql]:Ql,[tc]:sc,[ic]:ic,[Ga]:rc,[ec]:ec,[sc]:tc,[ac]:ac,[rc]:Ga},Ur=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let a=0,n=s.length;a<n;a++)s[a].call(this,e);e.target=null}}},Ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var $l=Math.PI/180,cc=180/Math.PI;function Is(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ri[r&255]+Ri[r>>8&255]+Ri[r>>16&255]+Ri[r>>24&255]+"-"+Ri[e&255]+Ri[e>>8&255]+"-"+Ri[e>>16&15|64]+Ri[e>>24&255]+"-"+Ri[t&63|128]+Ri[t>>8&255]+"-"+Ri[t>>16&255]+Ri[t>>24&255]+Ri[i&255]+Ri[i>>8&255]+Ri[i>>16&255]+Ri[i>>24&255]).toLowerCase()}function ut(r,e,t){return Math.max(e,Math.min(t,r))}function xg(r,e){return(r%e+e)%e}function xu(r,e,t){return(1-t)*r+t*e}function cm(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Ih(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hm(r,e){if(e.constructor===Float32Array)return r;let t=Ih(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function um(r,e){if(e.constructor===Float32Array)return r;let t=Ih(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var Cd=class Cd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,n=this.y-e.y;return this.x=a*i-n*s+e.x,this.y=a*s+n*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Cd.prototype.isVector2=!0;var Q=Cd,lr=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,n,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=a[n+0],p=a[n+1],m=a[n+2],x=a[n+3];if(u!==x||l!==d||c!==p||h!==m){let g=l*d+c*p+h*m+u*x;g<0&&(d=-d,p=-p,m=-m,x=-x,g=-g);let f=1-o;if(g<.9995){let _=Math.acos(g),T=Math.sin(_);f=Math.sin(f*_)/T,o=Math.sin(o*_)/T,l=l*f+d*o,c=c*f+p*o,h=h*f+m*o,u=u*f+x*o}else{l=l*f+d*o,c=c*f+p*o,h=h*f+m*o,u=u*f+x*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,a,n){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=a[n],d=a[n+1],p=a[n+2],m=a[n+3];return e[t]=o*m+h*u+l*p-c*d,e[t+1]=l*m+h*d+c*u-o*p,e[t+2]=c*m+h*p+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,a=e._z,n=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(a/2),d=l(i/2),p=l(s/2),m=l(a/2);switch(n){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],a=t[8],n=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(n-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+n)/p,this._z=(a+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(a-c)/p,this._x=(s+n)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(n-s)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,a=e._z,n=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+n*o+s*c-a*l,this._y=s*h+n*l+a*o-i*c,this._z=a*h+n*c+i*l-s*o,this._w=n*h-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,a=e._z,n=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,a=-a,n=-n,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+n*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Pd=class Pd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=e.elements,n=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*n,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*n,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*n,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,a=e.x,n=e.y,o=e.z,l=e.w,c=2*(n*s-o*i),h=2*(o*t-a*s),u=2*(a*i-n*t);return this.x=t+l*c+n*u-o*h,this.y=i+l*h+o*c-a*u,this.z=s+l*u+a*h-n*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,a=e.z,n=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*n-i*l,this.z=i*o-s*n,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Mu.copy(this).projectOnVector(e),this.sub(Mu)}reflect(e){return this.sub(Mu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Pd.prototype.isVector3=!0;var R=Pd,Mu=new R,Gp=new lr,Ld=class Ld{constructor(e,t,i,s,a,n,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,n,o,l,c)}set(e,t,i,s,a,n,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=n,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,n=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],x=s[0],g=s[3],f=s[6],_=s[1],T=s[4],y=s[7],w=s[2],E=s[5],v=s[8];return a[0]=n*x+o*_+l*w,a[3]=n*g+o*T+l*E,a[6]=n*f+o*y+l*v,a[1]=c*x+h*_+u*w,a[4]=c*g+h*T+u*E,a[7]=c*f+h*y+u*v,a[2]=d*x+p*_+m*w,a[5]=d*g+p*T+m*E,a[8]=d*f+p*y+m*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],n=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*n*h-t*o*c-i*a*h+i*o*l+s*a*c-s*n*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],n=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*n-o*c,d=o*l-h*a,p=c*a-n*l,m=t*u+i*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(o*i-s*n)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*a-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(n*t-i*a)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,n,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*n+c*o)+n+e,-s*c,s*l,-s*(-c*n+l*o)+o+t,0,0,1),this}scale(e,t){return Qs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Su.makeScale(e,t)),this}rotate(e){return Qs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Su.makeRotation(-e)),this}translate(e,t){return Qs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Su.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ld.prototype.isMatrix3=!0;var it=Ld,Su=new it,kp=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vp=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mg(){let r={enabled:!0,workingColorSpace:Kn,spaces:{},convert:function(s,a,n){return this.enabled===!1||a===n||!a||!n||(this.spaces[a].transfer===Tt&&(s.r=Kr(s.r),s.g=Kr(s.g),s.b=Kr(s.b)),this.spaces[a].primaries!==this.spaces[n].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===Tt&&(s.r=Ha(s.r),s.g=Ha(s.g),s.b=Ha(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===os?$n:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,n){return s.copy(this.spaces[n].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Kn]:{primaries:e,whitePoint:i,transfer:$n,toXYZ:kp,fromXYZ:Vp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pi},outputColorSpaceConfig:{drawingBufferColorSpace:Pi}},[Pi]:{primaries:e,whitePoint:i,transfer:Tt,toXYZ:kp,fromXYZ:Vp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pi}}}),r}var pt=Mg();function Kr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ha(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Sa,hc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Sa===void 0&&(Sa=Qn("canvas")),Sa.width=e.width,Sa.height=e.height;let s=Sa.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Sa}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qn("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let n=0;n<a.length;n++)a[n]=Kr(a[n]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Kr(t[i]/255)*255):t[i]=Kr(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sg=0,Wa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=Is(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let n=0,o=s.length;n<o;n++)s[n].isDataTexture?a.push(bu(s[n].image)):a.push(bu(s[n]))}else a=bu(s);i.url=a}return t||(e.images[this.uuid]=i),i}};function bu(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?hc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var bg=0,Tu=new R,Oi=class r extends Ur{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=Dr,s=Dr,a=Fi,n=as,o=Er,l=zi,c=r.DEFAULT_ANISOTROPY,h=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=Is(),this.name="",this.source=new Wa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=n,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tu).x}get height(){return this.source.getSize(Tu).y}get depth(){return this.source.getSize(Tu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nc:e.x=e.x-Math.floor(e.x);break;case Dr:e.x=e.x<0?0:1;break;case oc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nc:e.y=e.y-Math.floor(e.y);break;case Dr:e.y=e.y<0?0:1;break;case oc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Oi.DEFAULT_IMAGE=null,Oi.DEFAULT_MAPPING=dd,Oi.DEFAULT_ANISOTROPY=1;var Id=class Id{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=this.w,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*s+n[12]*a,this.y=n[1]*t+n[5]*i+n[9]*s+n[13]*a,this.z=n[2]*t+n[6]*i+n[10]*s+n[14]*a,this.w=n[3]*t+n[7]*i+n[11]*s+n[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a,n=e.elements,o=n[0],l=n[4],c=n[8],h=n[1],u=n[5],d=n[9],p=n[2],m=n[6],x=n[10];if(Math.abs(l-h)<.01&&Math.abs(c-p)<.01&&Math.abs(d-m)<.01){if(Math.abs(l+h)<.1&&Math.abs(c+p)<.1&&Math.abs(d+m)<.1&&Math.abs(o+u+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let f=(o+1)/2,_=(u+1)/2,T=(x+1)/2,y=(l+h)/4,w=(c+p)/4,E=(d+m)/4;return f>_&&f>T?f<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(f),s=y/i,a=w/i):_>T?_<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(_),i=y/s,a=E/s):T<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(T),i=w/a,s=E/a),this.set(i,s,a,t),this}let g=Math.sqrt((m-d)*(m-d)+(c-p)*(c-p)+(h-l)*(h-l));return Math.abs(g)<.001&&(g=1),this.x=(m-d)/g,this.y=(c-p)/g,this.z=(h-l)/g,this.w=Math.acos((o+u+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Id.prototype.isVector4=!0;var Ct=Id,uc=class extends Ur{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new Oi({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Fi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Wa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends uc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},to=class extends Oi{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=_i,this.minFilter=_i,this.wrapR=Dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var dc=class extends Oi{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=_i,this.minFilter=_i,this.wrapR=Dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Wc=class Wc{constructor(e,t,i,s,a,n,o,l,c,h,u,d,p,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,n,o,l,c,h,u,d,p,m,x,g)}set(e,t,i,s,a,n,o,l,c,h,u,d,p,m,x,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=a,f[5]=n,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=m,f[11]=x,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ba.setFromMatrixColumn(e,0).length(),a=1/ba.setFromMatrixColumn(e,1).length(),n=1/ba.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*n,t[9]=i[9]*n,t[10]=i[10]*n,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,a=e.z,n=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=n*h,p=n*u,m=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+m*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=m+p*c,t[10]=n*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,m=c*h,x=c*u;t[0]=d+x*o,t[4]=m*o-p,t[8]=n*c,t[1]=n*u,t[5]=n*h,t[9]=-o,t[2]=p*o-m,t[6]=x+d*o,t[10]=n*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,m=c*h,x=c*u;t[0]=d-x*o,t[4]=-n*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=n*h,t[9]=x-d*o,t[2]=-n*c,t[6]=o,t[10]=n*l}else if(e.order==="ZYX"){let d=n*h,p=n*u,m=o*h,x=o*u;t[0]=l*h,t[4]=m*c-p,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=n*l}else if(e.order==="YZX"){let d=n*l,p=n*c,m=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=m*u+p,t[1]=u,t[5]=n*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+m,t[10]=d-x*u}else if(e.order==="XZY"){let d=n*l,p=n*c,m=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=n*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tg,e,Eg)}lookAt(e,t,i){let s=this.elements;return Zi.subVectors(e,t),Zi.lengthSq()===0&&(Zi.z=1),Zi.normalize(),_s.crossVectors(i,Zi),_s.lengthSq()===0&&(Math.abs(i.z)===1?Zi.x+=1e-4:Zi.z+=1e-4,Zi.normalize(),_s.crossVectors(i,Zi)),_s.normalize(),vl.crossVectors(Zi,_s),s[0]=_s.x,s[4]=vl.x,s[8]=Zi.x,s[1]=_s.y,s[5]=vl.y,s[9]=Zi.y,s[2]=_s.z,s[6]=vl.z,s[10]=Zi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,n=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],x=i[6],g=i[10],f=i[14],_=i[3],T=i[7],y=i[11],w=i[15],E=s[0],v=s[4],b=s[8],I=s[12],C=s[1],D=s[5],B=s[9],k=s[13],L=s[2],W=s[6],Z=s[10],q=s[14],ie=s[3],Y=s[7],J=s[11],se=s[15];return a[0]=n*E+o*C+l*L+c*ie,a[4]=n*v+o*D+l*W+c*Y,a[8]=n*b+o*B+l*Z+c*J,a[12]=n*I+o*k+l*q+c*se,a[1]=h*E+u*C+d*L+p*ie,a[5]=h*v+u*D+d*W+p*Y,a[9]=h*b+u*B+d*Z+p*J,a[13]=h*I+u*k+d*q+p*se,a[2]=m*E+x*C+g*L+f*ie,a[6]=m*v+x*D+g*W+f*Y,a[10]=m*b+x*B+g*Z+f*J,a[14]=m*I+x*k+g*q+f*se,a[3]=_*E+T*C+y*L+w*ie,a[7]=_*v+T*D+y*W+w*Y,a[11]=_*b+T*B+y*Z+w*J,a[15]=_*I+T*k+y*q+w*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],n=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],m=e[3],x=e[7],g=e[11],f=e[15],_=l*p-c*d,T=o*p-c*u,y=o*d-l*u,w=n*p-c*h,E=n*d-l*h,v=n*u-o*h;return t*(x*_-g*T+f*y)-i*(m*_-g*w+f*E)+s*(m*T-x*w+f*v)-a*(m*y-x*E+g*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[1],n=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(n*h-o*c)-i*(a*h-o*l)+s*(a*c-n*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],n=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],x=e[13],g=e[14],f=e[15],_=t*o-i*n,T=t*l-s*n,y=t*c-a*n,w=i*l-s*o,E=i*c-a*o,v=s*c-a*l,b=h*x-u*m,I=h*g-d*m,C=h*f-p*m,D=u*g-d*x,B=u*f-p*x,k=d*f-p*g,L=_*k-T*B+y*D+w*C-E*I+v*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/L;return e[0]=(o*k-l*B+c*D)*W,e[1]=(s*B-i*k-a*D)*W,e[2]=(x*v-g*E+f*w)*W,e[3]=(d*E-u*v-p*w)*W,e[4]=(l*C-n*k-c*I)*W,e[5]=(t*k-s*C+a*I)*W,e[6]=(g*y-m*v-f*T)*W,e[7]=(h*v-d*y+p*T)*W,e[8]=(n*B-o*C+c*b)*W,e[9]=(i*C-t*B-a*b)*W,e[10]=(m*E-x*y+f*_)*W,e[11]=(u*y-h*E-p*_)*W,e[12]=(o*I-n*D-l*b)*W,e[13]=(t*D-i*I+s*b)*W,e[14]=(x*T-m*w-g*_)*W,e[15]=(h*w-u*T+d*_)*W,this}scale(e){let t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),a=1-i,n=e.x,o=e.y,l=e.z,c=a*n,h=a*o;return this.set(c*n+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*n,0,c*l-s*o,h*l+s*n,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,n){return this.set(1,i,a,0,e,1,n,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,a=t._x,n=t._y,o=t._z,l=t._w,c=a+a,h=n+n,u=o+o,d=a*c,p=a*h,m=a*u,x=n*h,g=n*u,f=o*u,_=l*c,T=l*h,y=l*u,w=i.x,E=i.y,v=i.z;return s[0]=(1-(x+f))*w,s[1]=(p+y)*w,s[2]=(m-T)*w,s[3]=0,s[4]=(p-y)*E,s[5]=(1-(d+f))*E,s[6]=(g+_)*E,s[7]=0,s[8]=(m+T)*v,s[9]=(g-_)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let n=ba.set(s[0],s[1],s[2]).length(),o=ba.set(s[4],s[5],s[6]).length(),l=ba.set(s[8],s[9],s[10]).length();a<0&&(n=-n),yr.copy(this);let c=1/n,h=1/o,u=1/l;return yr.elements[0]*=c,yr.elements[1]*=c,yr.elements[2]*=c,yr.elements[4]*=h,yr.elements[5]*=h,yr.elements[6]*=h,yr.elements[8]*=u,yr.elements[9]*=u,yr.elements[10]*=u,t.setFromRotationMatrix(yr),i.x=n,i.y=o,i.z=l,this}makePerspective(e,t,i,s,a,n,o=or,l=!1){let c=this.elements,h=2*a/(t-e),u=2*a/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s),m,x;if(l)m=a/(n-a),x=n*a/(n-a);else if(o===or)m=-(n+a)/(n-a),x=-2*n*a/(n-a);else if(o===ka)m=-n/(n-a),x=-n*a/(n-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,a,n,o=or,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s),m,x;if(l)m=1/(n-a),x=n/(n-a);else if(o===or)m=-2/(n-a),x=-(n+a)/(n-a);else if(o===ka)m=-1/(n-a),x=-a/(n-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Wc.prototype.isMatrix4=!0;var ot=Wc,ba=new R,yr=new ot,Tg=new R(0,0,0),Eg=new R(1,1,1),_s=new R,vl=new R,Zi=new R,Wp=new ot,Xp=new lr,Qr=class r{constructor(e=0,t=0,i=0,s=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,a=s[0],n=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-n,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-n,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-n,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ut(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Wp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xp.setFromEuler(this),this.setFromQuaternion(Xp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qr.DEFAULT_ORDER="XYZ";var io=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wg=0,jp=new R,Ta=new lr,jr=new ot,_l=new R,Fn=new R,Ag=new R,Rg=new lr,qp=new R(1,0,0),Yp=new R(0,1,0),Zp=new R(0,0,1),Jp={type:"added"},Cg={type:"removed"},Ea={type:"childadded",child:null},Eu={type:"childremoved",child:null},ri=class r extends Ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=Is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new R,t=new Qr,i=new lr,s=new R(1,1,1);function a(){i.setFromEuler(t,!1)}function n(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(n),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new it}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ta.setFromAxisAngle(e,t),this.quaternion.multiply(Ta),this}rotateOnWorldAxis(e,t){return Ta.setFromAxisAngle(e,t),this.quaternion.premultiply(Ta),this}rotateX(e){return this.rotateOnAxis(qp,e)}rotateY(e){return this.rotateOnAxis(Yp,e)}rotateZ(e){return this.rotateOnAxis(Zp,e)}translateOnAxis(e,t){return jp.copy(e).applyQuaternion(this.quaternion),this.position.add(jp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qp,e)}translateY(e){return this.translateOnAxis(Yp,e)}translateZ(e){return this.translateOnAxis(Zp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?_l.copy(e):_l.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Fn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jr.lookAt(Fn,_l,this.up):jr.lookAt(_l,Fn,this.up),this.quaternion.setFromRotationMatrix(jr),s&&(jr.extractRotation(s.matrixWorld),Ta.setFromRotationMatrix(jr),this.quaternion.premultiply(Ta.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jp),Ea.child=e,this.dispatchEvent(Ea),Ea.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cg),Eu.child=e,this.dispatchEvent(Eu),Eu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jr.multiply(e.parent.matrixWorld)),e.applyMatrix4(jr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jp),Ea.child=e,this.dispatchEvent(Ea),Ea.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let a=0,n=s.length;a<n;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fn,e,Ag),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fn,Rg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*s,a[13]+=i-a[1]*t-a[5]*i-a[9]*s,a[14]+=s-a[2]*t-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let n=0,o=a.length;n<o;n++)a[n].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){let o=n(e.geometries),l=n(e.materials),c=n(e.textures),h=n(e.images),u=n(e.shapes),d=n(e.skeletons),p=n(e.animations),m=n(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function n(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ri.DEFAULT_UP=new R(0,1,0),ri.DEFAULT_MATRIX_AUTO_UPDATE=!0,ri.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ft=class extends ri{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pg={type:"move"},Xa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,n=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){n=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),f=this._getHandJoint(c,x);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ft;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},dm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ys={h:0,s:0,l:0},yl={h:0,s:0,l:0};function wu(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var te=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=pt.workingColorSpace){if(e=xg(e,1),t=ut(t,0,1),i=ut(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=wu(n,a,e+1/3),this.g=wu(n,a,e),this.b=wu(n,a,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=Pi){function i(a){a!==void 0&&parseFloat(a)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=s[1],o=s[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pi){let i=dm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Kr(e.r),this.g=Kr(e.g),this.b=Kr(e.b),this}copyLinearToSRGB(e){return this.r=Ha(e.r),this.g=Ha(e.g),this.b=Ha(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pi){return pt.workingToColorSpace(Ci.copy(this),e),Math.round(ut(Ci.r*255,0,255))*65536+Math.round(ut(Ci.g*255,0,255))*256+Math.round(ut(Ci.b*255,0,255))}getHexString(e=Pi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(Ci.copy(this),t);let i=Ci.r,s=Ci.g,a=Ci.b,n=Math.max(i,s,a),o=Math.min(i,s,a),l,c,h=(o+n)/2;if(o===n)l=0,c=0;else{let u=n-o;switch(c=h<=.5?u/(n+o):u/(2-n-o),n){case i:l=(s-a)/u+(s<a?6:0);break;case s:l=(a-i)/u+2;break;case a:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(Ci.copy(this),t),e.r=Ci.r,e.g=Ci.g,e.b=Ci.b,e}getStyle(e=Pi){pt.workingToColorSpace(Ci.copy(this),e);let t=Ci.r,i=Ci.g,s=Ci.b;return e!==Pi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ys),this.setHSL(ys.h+e,ys.s+t,ys.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ys),e.getHSL(yl);let i=xu(ys.h,yl.h,t),s=xu(ys.s,yl.s,t),a=xu(ys.l,yl.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ci=new te;te.NAMES=dm;var ro=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new te(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ja=class extends ri{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qr,this.environmentIntensity=1,this.environmentRotation=new Qr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xr=new R,qr=new R,Au=new R,Yr=new R,wa=new R,Aa=new R,Kp=new R,Ru=new R,Cu=new R,Pu=new R,Lu=new Ct,Iu=new Ct,Du=new Ct,Ir=class r{constructor(e=new R,t=new R,i=new R){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),xr.subVectors(e,t),s.cross(xr);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){xr.subVectors(s,t),qr.subVectors(i,t),Au.subVectors(e,t);let n=xr.dot(xr),o=xr.dot(qr),l=xr.dot(Au),c=qr.dot(qr),h=qr.dot(Au),u=n*c-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,m=(n*h-o*l)*d;return a.set(1-p-m,m,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Yr)===null?!1:Yr.x>=0&&Yr.y>=0&&Yr.x+Yr.y<=1}static getInterpolation(e,t,i,s,a,n,o,l){return this.getBarycoord(e,t,i,s,Yr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Yr.x),l.addScaledVector(n,Yr.y),l.addScaledVector(o,Yr.z),l)}static getInterpolatedAttribute(e,t,i,s,a,n){return Lu.setScalar(0),Iu.setScalar(0),Du.setScalar(0),Lu.fromBufferAttribute(e,t),Iu.fromBufferAttribute(e,i),Du.fromBufferAttribute(e,s),n.setScalar(0),n.addScaledVector(Lu,a.x),n.addScaledVector(Iu,a.y),n.addScaledVector(Du,a.z),n}static isFrontFacing(e,t,i,s){return xr.subVectors(i,t),qr.subVectors(e,t),xr.cross(qr).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xr.subVectors(this.c,this.b),qr.subVectors(this.a,this.b),xr.cross(qr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return r.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,a=this.c,n,o;wa.subVectors(s,i),Aa.subVectors(a,i),Ru.subVectors(e,i);let l=wa.dot(Ru),c=Aa.dot(Ru);if(l<=0&&c<=0)return t.copy(i);Cu.subVectors(e,s);let h=wa.dot(Cu),u=Aa.dot(Cu);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return n=l/(l-h),t.copy(i).addScaledVector(wa,n);Pu.subVectors(e,a);let p=wa.dot(Pu),m=Aa.dot(Pu);if(m>=0&&p<=m)return t.copy(a);let x=p*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Aa,o);let g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return Kp.subVectors(a,s),o=(u-h)/(u-h+(p-m)),t.copy(s).addScaledVector(Kp,o);let f=1/(g+x+d);return n=x*f,o=d*f,t.copy(i).addScaledVector(wa,n).addScaledVector(Aa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cr=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Mr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Mr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Mr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,o=a.count;n<o;n++)e.isMesh===!0?e.getVertexPosition(n,Mr):Mr.fromBufferAttribute(a,n),Mr.applyMatrix4(e.matrixWorld),this.expandByPoint(Mr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xl.copy(i.boundingBox)),xl.applyMatrix4(e.matrixWorld),this.union(xl)}let s=e.children;for(let a=0,n=s.length;a<n;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mr),Mr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bn),Ml.subVectors(this.max,Bn),Ra.subVectors(e.a,Bn),Ca.subVectors(e.b,Bn),Pa.subVectors(e.c,Bn),xs.subVectors(Ca,Ra),Ms.subVectors(Pa,Ca),Zs.subVectors(Ra,Pa);let t=[0,-xs.z,xs.y,0,-Ms.z,Ms.y,0,-Zs.z,Zs.y,xs.z,0,-xs.x,Ms.z,0,-Ms.x,Zs.z,0,-Zs.x,-xs.y,xs.x,0,-Ms.y,Ms.x,0,-Zs.y,Zs.x,0];return!Nu(t,Ra,Ca,Pa,Ml)||(t=[1,0,0,0,1,0,0,0,1],!Nu(t,Ra,Ca,Pa,Ml))?!1:(Sl.crossVectors(xs,Ms),t=[Sl.x,Sl.y,Sl.z],Nu(t,Ra,Ca,Pa,Ml))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zr=[new R,new R,new R,new R,new R,new R,new R,new R],Mr=new R,xl=new cr,Ra=new R,Ca=new R,Pa=new R,xs=new R,Ms=new R,Zs=new R,Bn=new R,Ml=new R,Sl=new R,Js=new R;function Nu(r,e,t,i,s){for(let a=0,n=r.length-3;a<=n;a+=3){Js.fromArray(r,a);let o=s.x*Math.abs(Js.x)+s.y*Math.abs(Js.y)+s.z*Math.abs(Js.z),l=e.dot(Js),c=t.dot(Js),h=i.dot(Js);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var eb=Lg();function Lg(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let a=new Uint32Array(2048),n=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(c&8388608);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)n[l]=l<<23;n[31]=1199570944,n[32]=2147483648;for(let l=33;l<63;++l)n[l]=2147483648+(l-32<<23);n[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:a,exponentTable:n,offsetTable:o}}var li=new R,bl=new Q,Ig=0,Jt=class extends Ur{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ig++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Sd,this.updateRanges=[],this.gpuType=dr,this.version=0,this._normalizationScale=e!==void 0?Ih(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)bl.fromBufferAttribute(this,t),bl.applyMatrix3(e),this.setXY(t,bl.x,bl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)li.fromBufferAttribute(this,t),li.applyMatrix3(e),this.setXYZ(t,li.x,li.y,li.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)li.fromBufferAttribute(this,t),li.applyMatrix4(e),this.setXYZ(t,li.x,li.y,li.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)li.fromBufferAttribute(this,t),li.applyNormalMatrix(e),this.setXYZ(t,li.x,li.y,li.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)li.fromBufferAttribute(this,t),li.transformDirection(e),this.setXYZ(t,li.x,li.y,li.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):um(e,this.array)}};var so=class extends Jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ao=class extends Jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Xe=class extends Jt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Dg=new cr,zn=new R,Uu=new R,hr=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Dg.setFromPoints(e).getCenter(i);let s=0;for(let a=0,n=e.length;a<n;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zn.subVectors(e,this.center);let t=zn.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(zn,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zn.copy(e.center).add(Uu)),this.expandByPoint(zn.copy(e.center).sub(Uu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ng=0,nr=new ot,Ou=new ri,La=new R,Ji=new cr,Hn=new cr,vi=new R,Et=class r extends Ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_g(e)?ao:so)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new it().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return nr.makeRotationFromQuaternion(e),this.applyMatrix4(nr),this}rotateX(e){return nr.makeRotationX(e),this.applyMatrix4(nr),this}rotateY(e){return nr.makeRotationY(e),this.applyMatrix4(nr),this}rotateZ(e){return nr.makeRotationZ(e),this.applyMatrix4(nr),this}translate(e,t,i){return nr.makeTranslation(e,t,i),this.applyMatrix4(nr),this}scale(e,t,i){return nr.makeScale(e,t,i),this.applyMatrix4(nr),this}lookAt(e){return Ou.lookAt(e),Ou.updateMatrix(),this.applyMatrix4(Ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(La).negate(),this.translate(La.x,La.y,La.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,a=e.length;s<a;s++){let n=e[s];i.push(n.x,n.y,n.z||0)}this.setAttribute("position",new Xe(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let a=t[i];Ji.setFromBufferAttribute(a),this.morphTargetsRelative?(vi.addVectors(this.boundingBox.min,Ji.min),this.boundingBox.expandByPoint(vi),vi.addVectors(this.boundingBox.max,Ji.max),this.boundingBox.expandByPoint(vi)):(this.boundingBox.expandByPoint(Ji.min),this.boundingBox.expandByPoint(Ji.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let i=this.boundingSphere.center;if(Ji.setFromBufferAttribute(e),t)for(let a=0,n=t.length;a<n;a++){let o=t[a];Hn.setFromBufferAttribute(o),this.morphTargetsRelative?(vi.addVectors(Ji.min,Hn.min),Ji.expandByPoint(vi),vi.addVectors(Ji.max,Hn.max),Ji.expandByPoint(vi)):(Ji.expandByPoint(Hn.min),Ji.expandByPoint(Hn.max))}Ji.getCenter(i);let s=0;for(let a=0,n=e.count;a<n;a++)vi.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(vi));if(t)for(let a=0,n=t.length;a<n;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)vi.fromBufferAttribute(o,c),l&&(La.fromBufferAttribute(e,c),vi.add(La)),s=Math.max(s,i.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,a=t.uv,n=this.getAttribute("tangent");(n===void 0||n.count!==i.count)&&(n=new Jt(new Float32Array(4*i.count),4),this.setAttribute("tangent",n));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new R,l[I]=new R;let h=new R,u=new R,d=new R,p=new Q,m=new Q,x=new Q,g=new R,f=new R;function _(I,C,D){c[I]=c[C]=c[D]=1,h.fromBufferAttribute(i,I),u.fromBufferAttribute(i,C),d.fromBufferAttribute(i,D),p.fromBufferAttribute(a,I),m.fromBufferAttribute(a,C),x.fromBufferAttribute(a,D),u.sub(h),d.sub(h),m.sub(p),x.sub(p);let B=1/(m.x*x.y-x.x*m.y);isFinite(B)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(B),f.copy(d).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(B),o[I].add(g),o[C].add(g),o[D].add(g),l[I].add(f),l[C].add(f),l[D].add(f))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let I=0,C=T.length;I<C;++I){let D=T[I],B=D.start,k=D.count;for(let L=B,W=B+k;L<W;L+=3)_(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let y=new R,w=new R,E=new R,v=new R;function b(I){E.fromBufferAttribute(s,I),v.copy(E);let C=o[I];y.copy(C),y.sub(E.multiplyScalar(E.dot(C))).normalize(),w.crossVectors(v,C);let D=w.dot(l[I])<0?-1:1;n.setXYZW(I,y.x,y.y,y.z,D)}for(let I=0,C=i.count;I<C;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new R,a=new R,n=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),a.fromBufferAttribute(t,x),n.fromBufferAttribute(t,g),h.subVectors(n,a),u.subVectors(s,a),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),n.fromBufferAttribute(t,d+2),h.subVectors(n,a),u.subVectors(s,a),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)vi.fromBufferAttribute(e,t),vi.normalize(),e.setXYZ(t,vi.x,vi.y,vi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let f=0;f<h;f++)d[m++]=c[p++]}return new Jt(d,h,u)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let n=this.groups;for(let o=0,l=n.length;o<l;o++){let c=n[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let n=this.groups;n.length>0&&(e.data.groups=JSON.parse(JSON.stringify(n)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let n=e.groups;for(let c=0,h=n.length;c<h;c++){let u=n[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},pc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Sd,this.updateRanges=[],this.version=0,this.uuid=Is()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=$p(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=$p(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function $p(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=Is()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var Ui=new R,no=class r{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Ih(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Ui.fromBufferAttribute(this,t),Ui.applyMatrix4(e),this.setXYZ(t,Ui.x,Ui.y,Ui.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ui.fromBufferAttribute(this,t),Ui.applyNormalMatrix(e),this.setXYZ(t,Ui.x,Ui.y,Ui.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ui.fromBufferAttribute(this,t),Ui.transformDirection(e),this.setXYZ(t,Ui.x,Ui.y,Ui.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){eo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new Jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){eo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hm(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):um(e,this.data.array)}},Fu=new R,Ug=new R,Og=new it,Sr=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Fu.subVectors(i,t).cross(Ug.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Fu),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(s,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Og.getNormalMatrix(e),s=this.coplanarPoint(Fu).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Fg=0,br=class extends Ur{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Is(),this.name="",this.type="Material",this.blending=Ps,this.side=Cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cd,this.blendDst=hd,this.blendEquation=ca,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Ga,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kl,this.stencilZFail=Kl,this.stencilZPass=Kl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let n=[];for(let o in a){let l=a[o];delete l.metadata,n.push(l)}return n}if(t){let a=s(e.textures),n=s(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new te().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Sr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Q().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Q().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ci=class extends br{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ia,Gn=new R,Da=new R,Na=new R,Ua=new Q,kn=new Q,pm=new ot,Tl=new R,Vn=new R,El=new R,Qp=new Q,Bu=new Q,ef=new Q,yi=class extends ri{constructor(e=new ci){if(super(),this.isSprite=!0,this.type="Sprite",Ia===void 0){Ia=new Et;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new pc(t,5);Ia.setIndex([0,1,2,0,2,3]),Ia.setAttribute("position",new no(i,3,0,!1)),Ia.setAttribute("uv",new no(i,2,3,!1))}this.geometry=Ia,this.material=e,this.center=new Q(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Da.setFromMatrixScale(this.matrixWorld),pm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Na.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Da.multiplyScalar(-Na.z);let i=this.material.rotation,s,a;i!==0&&(a=Math.cos(i),s=Math.sin(i));let n=this.center;wl(Tl.set(-.5,-.5,0),Na,n,Da,s,a),wl(Vn.set(.5,-.5,0),Na,n,Da,s,a),wl(El.set(.5,.5,0),Na,n,Da,s,a),Qp.set(0,0),Bu.set(1,0),ef.set(1,1);let o=e.ray.intersectTriangle(Tl,Vn,El,!1,Gn);if(o===null&&(wl(Vn.set(-.5,.5,0),Na,n,Da,s,a),Bu.set(0,1),o=e.ray.intersectTriangle(Tl,El,Vn,!1,Gn),o===null))return;let l=e.ray.origin.distanceTo(Gn);l<e.near||l>e.far||t.push({distance:l,point:Gn.clone(),uv:Ir.getInterpolation(Gn,Tl,Vn,El,Qp,Bu,ef,new Q),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function wl(r,e,t,i,s,a){Ua.subVectors(r,t).addScalar(.5).multiply(i),s!==void 0?(kn.x=a*Ua.x-s*Ua.y,kn.y=s*Ua.x+a*Ua.y):kn.copy(Ua),r.copy(e),r.x+=kn.x,r.y+=kn.y,r.applyMatrix4(pm)}var tb=new R,ib=new R;var Jr=new R,zu=new R,Al=new R,Rl=new R,ea=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Jr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jr.copy(this.origin).addScaledVector(this.direction,t),Jr.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){zu.copy(e).add(t).multiplyScalar(.5),Al.copy(t).sub(e).normalize(),Rl.copy(this.origin).sub(zu);let a=e.distanceTo(t)*.5,n=-this.direction.dot(Al),o=Rl.dot(this.direction),l=-Rl.dot(Al),c=Rl.lengthSq(),h=Math.abs(1-n*n),u,d,p,m;if(h>0)if(u=n*l-o,d=n*o-l,m=a*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,p=u*(u+n*d+2*o)+d*(n*u+d+2*l)+c}else d=a,u=Math.max(0,-(n*d+o)),p=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(n*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-n*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-a,-l),a),p=d*(d+2*l)+c):(u=Math.max(0,-(n*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c);else d=n>0?-a:a,u=Math.max(0,-(n*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zu).addScaledVector(Al,d),p}intersectSphere(e,t){if(e.radius<0)return null;Jr.subVectors(e.center,this.origin);let i=Jr.dot(this.direction),s=Jr.dot(Jr)-i*i,a=e.radius*e.radius;if(s>a)return null;let n=Math.sqrt(a-s),o=i-n,l=i+n;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,n,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(a=(e.min.y-d.y)*h,n=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,n=(e.min.y-d.y)*h),i>n||a>s||((a>i||isNaN(i))&&(i=a),(n<s||isNaN(s))&&(s=n),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Jr)!==null}intersectTriangle(e,t,i,s,a){let n=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-n.x,d=e.y-n.y,p=e.z-n.z,m=t.x-n.x,x=t.y-n.y,g=t.z-n.z,f=i.x-n.x,_=i.y-n.y,T=i.z-n.z,y=Math.abs(l),w=Math.abs(c),E=Math.abs(h),v,b,I,C,D,B,k,L,W,Z,q,ie;if(y>=w&&y>=E?(I=l,B=u,W=m,ie=f,l>=0?(v=c,b=h,C=d,D=p,k=x,L=g,Z=_,q=T):(v=h,b=c,C=p,D=d,k=g,L=x,Z=T,q=_)):w>=E?(I=c,B=d,W=x,ie=_,c>=0?(v=h,b=l,C=p,D=u,k=g,L=m,Z=T,q=f):(v=l,b=h,C=u,D=p,k=m,L=g,Z=f,q=T)):(I=h,B=p,W=g,ie=T,h>=0?(v=l,b=c,C=u,D=d,k=m,L=x,Z=f,q=_):(v=c,b=l,C=d,D=u,k=x,L=m,Z=_,q=f)),I===0)return null;let Y=v/I,J=b/I,se=1/I,Be=C-Y*B,Ye=D-J*B,$=k-Y*W,fe=L-J*W,Ce=Z-Y*ie,Ge=q-J*ie,he=Ce*fe-Ge*$,Pe=Be*Ge-Ye*Ce,wt=$*Ye-fe*Be;if(s){if(he<0||Pe<0||wt<0)return null}else if((he<0||Pe<0||wt<0)&&(he>0||Pe>0||wt>0))return null;let Ve=he+Pe+wt;if(Ve===0)return null;let $e=se*(he*B+Pe*W+wt*ie);return(Ve>0?$e<0:$e>0)?null:this.at($e/Ve,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ft=class extends br{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qr,this.combine=ud,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tf=new ot,Ks=new ea,Cl=new hr,rf=new R,Pl=new R,Ll=new R,Il=new R,Hu=new R,Dl=new R,sf=new R,Nl=new R,qe=class extends ri{constructor(e=new Et,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let n=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=s}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(a&&o){Dl.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],u=a[l];h!==0&&(Hu.fromBufferAttribute(u,e),n?Dl.addScaledVector(Hu,h):Dl.addScaledVector(Hu.sub(t),h))}t.add(Dl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Cl.copy(i.boundingSphere),Cl.applyMatrix4(a),Ks.copy(e.ray).recast(e.near),!(Cl.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(Cl,rf)===null||Ks.origin.distanceToSquared(rf)>(e.far-e.near)**2))&&(tf.copy(a).invert(),Ks.copy(e.ray).applyMatrix4(tf),!(i.boundingBox!==null&&Ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ks)))}_computeIntersections(e,t,i){let s,a=this.geometry,n=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(n))for(let m=0,x=d.length;m<x;m++){let g=d[m],f=n[g.materialIndex],_=Math.max(g.start,p.start),T=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let y=_,w=T;y<w;y+=3){let E=o.getX(y),v=o.getX(y+1),b=o.getX(y+2);s=Ul(this,f,e,i,c,h,u,E,v,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=m,f=x;g<f;g+=3){let _=o.getX(g),T=o.getX(g+1),y=o.getX(g+2);s=Ul(this,n,e,i,c,h,u,_,T,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(n))for(let m=0,x=d.length;m<x;m++){let g=d[m],f=n[g.materialIndex],_=Math.max(g.start,p.start),T=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let y=_,w=T;y<w;y+=3){let E=y,v=y+1,b=y+2;s=Ul(this,f,e,i,c,h,u,E,v,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=m,f=x;g<f;g+=3){let _=g,T=g+1,y=g+2;s=Ul(this,n,e,i,c,h,u,_,T,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Bg(r,e,t,i,s,a,n,o){let l;if(e.side===Si?l=i.intersectTriangle(n,a,s,!0,o):l=i.intersectTriangle(s,a,n,e.side===Cs,o),l===null)return null;Nl.copy(o),Nl.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Nl);return c<t.near||c>t.far?null:{distance:c,point:Nl.clone(),object:r}}function Ul(r,e,t,i,s,a,n,o,l,c){r.getVertexPosition(o,Pl),r.getVertexPosition(l,Ll),r.getVertexPosition(c,Il);let h=Bg(r,e,t,i,Pl,Ll,Il,sf);if(h){let u=new R;Ir.getBarycoord(sf,Pl,Ll,Il,u),s&&(h.uv=Ir.getInterpolatedAttribute(s,o,l,c,u,new Q)),a&&(h.uv1=Ir.getInterpolatedAttribute(a,o,l,c,u,new Q)),n&&(h.normal=Ir.getInterpolatedAttribute(n,o,l,c,u,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new R,materialIndex:0};Ir.getNormal(Pl,Ll,Il,d.normal),h.face=d,h.barycoord=u}return h}var rb=new Ct,sb=new Ct,ab=new Ct,nb=new Ct,ob=new ot,lb=new R,cb=new hr,hb=new ot,ub=new ea;var oo=class extends Oi{constructor(e=null,t=1,i=1,s,a,n,o,l,c=_i,h=_i,u,d){super(null,n,o,l,c,h,s,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},db=new ot,pb=new ot;var lo=class extends Jt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Oa=new ot,af=new ot,Ol=[],nf=new cr,zg=new ot,Wn=new qe,Xn=new hr,co=class extends qe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new lo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,zg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Oa),nf.copy(e.boundingBox).applyMatrix4(Oa),this.boundingBox.union(nf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Oa),Xn.copy(e.boundingSphere).applyMatrix4(Oa),this.boundingSphere.union(Xn)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,n=e*a+1;for(let o=0;o<i.length;o++)i[o]=s[n+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Wn.geometry=this.geometry,Wn.material=this.material,Wn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xn.copy(this.boundingSphere),Xn.applyMatrix4(i),e.ray.intersectsSphere(Xn)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Oa),af.multiplyMatrices(i,Oa),Wn.matrixWorld=af,Wn.raycast(e,Ol);for(let n=0,o=Ol.length;n<o;n++){let l=Ol[n];l.instanceId=a,l.object=this,t.push(l)}Ol.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new lo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new oo(new Float32Array(s*this.count),s,this.count,Kc,dr));let a=this.morphTexture.source.data.data,n=0;for(let c=0;c<i.length;c++)n+=i[c];let o=this.geometry.morphTargetsRelative?1:1-n,l=s*e;return a[l]=o,a.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$s=new hr,Hg=new Q(.5,.5),Fl=new R,es=class{constructor(e=new Sr,t=new Sr,i=new Sr,s=new Sr,a=new Sr,n=new Sr){this.planes=[e,t,i,s,a,n]}set(e,t,i,s,a,n){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=or,i=!1){let s=this.planes,a=e.elements,n=a[0],o=a[1],l=a[2],c=a[3],h=a[4],u=a[5],d=a[6],p=a[7],m=a[8],x=a[9],g=a[10],f=a[11],_=a[12],T=a[13],y=a[14],w=a[15];if(s[0].setComponents(c-n,p-h,f-m,w-_).normalize(),s[1].setComponents(c+n,p+h,f+m,w+_).normalize(),s[2].setComponents(c+o,p+u,f+x,w+T).normalize(),s[3].setComponents(c-o,p-u,f-x,w-T).normalize(),i)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,p-d,f-g,w-y).normalize();else if(s[4].setComponents(c-l,p-d,f-g,w-y).normalize(),t===or)s[5].setComponents(c+l,p+d,f+g,w+y).normalize();else if(t===ka)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(e){$s.center.set(0,0,0);let t=Hg.distanceTo(e.center);return $s.radius=.7071067811865476+t,$s.applyMatrix4(e.matrixWorld),this.intersectsSphere($s)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Fl.x=s.normal.x>0?e.max.x:e.min.x,Fl.y=s.normal.y>0?e.max.y:e.min.y,Fl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},of=new ot,ho=class r{constructor(){this.coordinateSystem=or,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let a=t[s];of.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new es),i[s].setFromProjectionMatrix(of,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new es),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new r().copy(this)}};var Ku=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,s){let a=this.pool,n=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];n.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=s}reset(){this.list.length=0,this.index=0}},fb=new ot,mb=new te(1,1,1),gb=new es,vb=new ho,_b=new cr,yb=new hr,xb=new R,Mb=new R,Sb=new R,bb=new R,Tb=new Ku,Eb=new qe;var qa=class extends br{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fc=new R,mc=new R,lf=new ot,jn=new ea,Bl=new hr,Gu=new R,cf=new R,uo=class extends ri{constructor(e=new Et,t=new qa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,a=t.count;s<a;s++)fc.fromBufferAttribute(t,s-1),mc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=fc.distanceTo(mc);e.setAttribute("lineDistance",new Xe(i,1))}else je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Bl.copy(i.boundingSphere),Bl.applyMatrix4(s),Bl.radius+=a,e.ray.intersectsSphere(Bl)===!1)return;lf.copy(s).invert(),jn.copy(e.ray).applyMatrix4(lf);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,n.start),p=Math.min(h.count,n.start+n.count);for(let m=d,x=p-1;m<x;m+=c){let g=h.getX(m),f=h.getX(m+1),_=zl(this,e,jn,l,g,f,m);_&&t.push(_)}if(this.isLineLoop){let m=h.getX(p-1),x=h.getX(d),g=zl(this,e,jn,l,m,x,p-1);g&&t.push(g)}}else{let d=Math.max(0,n.start),p=Math.min(u.count,n.start+n.count);for(let m=d,x=p-1;m<x;m+=c){let g=zl(this,e,jn,l,m,m+1,m);g&&t.push(g)}if(this.isLineLoop){let m=zl(this,e,jn,l,p-1,d,p-1);m&&t.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let n=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=s}}}}};function zl(r,e,t,i,s,a,n){let o=r.geometry.attributes.position;if(fc.fromBufferAttribute(o,s),mc.fromBufferAttribute(o,a),t.distanceSqToSegment(fc,mc,Gu,cf)>i)return;Gu.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(Gu);if(!(l<e.near||l>e.far))return{distance:l,point:cf.clone().applyMatrix4(r.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:r}}var wb=new R,Ab=new R;var ta=class extends br{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hf=new ot,$u=new ea,Hl=new hr,Gl=new R,ia=class extends ri{constructor(e=new Et,t=new ta){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hl.copy(i.boundingSphere),Hl.applyMatrix4(s),Hl.radius+=a,e.ray.intersectsSphere(Hl)===!1)return;hf.copy(s).invert(),$u.copy(e.ray).applyMatrix4(hf);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let u=Math.max(0,n.start),d=Math.min(c.count,n.start+n.count);for(let p=u,m=d;p<m;p++){let x=c.getX(p);Gl.fromBufferAttribute(h,x),uf(Gl,x,l,s,e,t,this)}}else{let u=Math.max(0,n.start),d=Math.min(h.count,n.start+n.count);for(let p=u,m=d;p<m;p++)Gl.fromBufferAttribute(h,p),uf(Gl,p,l,s,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let n=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=s}}}}};function uf(r,e,t,i,s,a,n){let o=$u.distanceSqToPoint(r);if(o<t){let l=new R;$u.closestPointToPoint(r,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:n})}}var po=class extends Oi{constructor(e=[],t=ua,i,s,a,n,o,l,c,h){super(e,t,i,s,a,n,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fo=class extends Oi{constructor(e,t,i,s,a,n,o,l,c){super(e,t,i,s,a,n,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ts=class extends Oi{constructor(e,t,i=Tr,s,a,n,o=_i,l=_i,c,h=$r,u=1){if(h!==$r&&h!==ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,a,n,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},mo=class extends ts{constructor(e,t=Tr,i=ua,s,a,n=_i,o=_i,l,c=$r){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,a,n,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},go=class extends Oi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Or=class r extends Et{constructor(e=1,t=1,i=1,s=1,a=1,n=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:n};let o=this;s=Math.floor(s),a=Math.floor(a),n=Math.floor(n);let l=[],c=[],h=[],u=[],d=0,p=0;m("z","y","x",-1,-1,i,t,e,n,a,0),m("z","y","x",1,-1,i,t,-e,n,a,1),m("x","z","y",1,1,e,i,t,s,n,2),m("x","z","y",1,-1,e,i,-t,s,n,3),m("x","y","z",1,-1,e,t,i,s,a,4),m("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(u,2));function m(x,g,f,_,T,y,w,E,v,b,I){let C=y/v,D=w/b,B=y/2,k=w/2,L=E/2,W=v+1,Z=b+1,q=0,ie=0,Y=new R;for(let J=0;J<Z;J++){let se=J*D-k;for(let Be=0;Be<W;Be++){let Ye=Be*C-B;Y[x]=Ye*_,Y[g]=se*T,Y[f]=L,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[g]=0,Y[f]=E>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(Be/v),u.push(1-J/b),q+=1}}for(let J=0;J<b;J++)for(let se=0;se<v;se++){let Be=d+se+W*J,Ye=d+se+W*(J+1),$=d+(se+1)+W*(J+1),fe=d+(se+1)+W*J;l.push(Be,Ye,fe),l.push(Ye,$,fe),ie+=6}o.addGroup(p,ie,I),p+=ie,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},gc=class r extends Et{constructor(e=1,t=1,i=4,s=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:a},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),a=Math.max(1,Math.floor(a));let n=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,m=i*2+a,x=s+1,g=new R,f=new R;for(let _=0;_<=m;_++){let T=0,y=0,w=0,E=0;if(_<=i){let I=_/i,C=I*Math.PI/2;y=-h-e*Math.cos(C),w=e*Math.sin(C),E=-e*Math.cos(C),T=I*u}else if(_<=i+a){let I=(_-i)/a;y=-h+I*t,w=e,E=0,T=u+I*d}else{let I=(_-i-a)/i,C=I*Math.PI/2;y=h+e*Math.sin(C),w=e*Math.cos(C),E=e*Math.sin(C),T=u+d+I*u}let v=Math.max(0,Math.min(1,T/p)),b=0;_===0?b=.5/s:_===m&&(b=-.5/s);for(let I=0;I<=s;I++){let C=I/s,D=C*Math.PI*2,B=Math.sin(D),k=Math.cos(D);f.x=-w*k,f.y=y,f.z=w*B,o.push(f.x,f.y,f.z),g.set(-w*k,E,w*B),g.normalize(),l.push(g.x,g.y,g.z),c.push(C+b,v)}if(_>0){let I=(_-1)*x;for(let C=0;C<s;C++){let D=I+C,B=I+C+1,k=_*x+C,L=_*x+C+1;n.push(D,B,k),n.push(B,L,k)}}}this.setIndex(n),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},vc=class r extends Et{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let a=[],n=[],o=[],l=[],c=new R,h=new Q;n.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),n.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(n[d]/e+1)/2,h.y=(n[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Xe(n,3)),this.setAttribute("normal",new Xe(o,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ur=class r extends Et{constructor(e=1,t=1,i=1,s=32,a=1,n=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:n,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let h=[],u=[],d=[],p=[],m=0,x=[],g=i/2,f=0;_(),n===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(p,2));function _(){let y=new R,w=new R,E=0,v=(t-e)/i;for(let b=0;b<=a;b++){let I=[],C=b/a,D=C*(t-e)+e;for(let B=0;B<=s;B++){let k=B/s,L=k*l+o,W=Math.sin(L),Z=Math.cos(L);w.x=D*W,w.y=-C*i+g,w.z=D*Z,u.push(w.x,w.y,w.z),y.set(W,v,Z).normalize(),d.push(y.x,y.y,y.z),p.push(k,1-C),I.push(m++)}x.push(I)}for(let b=0;b<s;b++)for(let I=0;I<a;I++){let C=x[I][b],D=x[I+1][b],B=x[I+1][b+1],k=x[I][b+1];(e>0||I!==0)&&(h.push(C,D,k),E+=3),(t>0||I!==a-1)&&(h.push(D,B,k),E+=3)}c.addGroup(f,E,0),f+=E}function T(y){let w=m,E=new Q,v=new R,b=0,I=y===!0?e:t,C=y===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,g*C,0),d.push(0,C,0),p.push(.5,.5),m++;let D=m;for(let B=0;B<=s;B++){let k=B/s*l+o,L=Math.cos(k),W=Math.sin(k);v.x=I*W,v.y=g*C,v.z=I*L,u.push(v.x,v.y,v.z),d.push(0,C,0),E.x=L*.5+.5,E.y=W*.5*C+.5,p.push(E.x,E.y),m++}for(let B=0;B<s;B++){let k=w+B,L=D+B;y===!0?h.push(L,L+1,k):h.push(L+1,L,k),b+=3}c.addGroup(f,b,y===!0?1:2),f+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Es=class r extends ur{constructor(e=1,t=1,i=32,s=1,a=!1,n=0,o=Math.PI*2){super(0,e,t,i,s,a,n,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:n,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ws=class r extends Et{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let a=[],n=[];o(s),c(i),h(),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(a.slice(),3)),this.setAttribute("uv",new Xe(n,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let T=new R,y=new R,w=new R;for(let E=0;E<t.length;E+=3)p(t[E+0],T),p(t[E+1],y),p(t[E+2],w),l(T,y,w,_)}function l(_,T,y,w){let E=w+1,v=[];for(let b=0;b<=E;b++){v[b]=[];let I=_.clone().lerp(y,b/E),C=T.clone().lerp(y,b/E),D=E-b;for(let B=0;B<=D;B++)B===0&&b===E?v[b][B]=I:v[b][B]=I.clone().lerp(C,B/D)}for(let b=0;b<E;b++)for(let I=0;I<2*(E-b)-1;I++){let C=Math.floor(I/2);I%2===0?(d(v[b][C+1]),d(v[b+1][C]),d(v[b][C])):(d(v[b][C+1]),d(v[b+1][C+1]),d(v[b+1][C]))}}function c(_){let T=new R;for(let y=0;y<a.length;y+=3)T.x=a[y+0],T.y=a[y+1],T.z=a[y+2],T.normalize().multiplyScalar(_),a[y+0]=T.x,a[y+1]=T.y,a[y+2]=T.z}function h(){let _=new R;for(let T=0;T<a.length;T+=3){_.x=a[T+0],_.y=a[T+1],_.z=a[T+2];let y=g(_)/2/Math.PI+.5,w=f(_)/Math.PI+.5;n.push(y,1-w)}m(),u()}function u(){for(let _=0;_<n.length;_+=6){let T=n[_+0],y=n[_+2],w=n[_+4],E=Math.max(T,y,w),v=Math.min(T,y,w);E>.9&&v<.1&&(T<.2&&(n[_+0]+=1),y<.2&&(n[_+2]+=1),w<.2&&(n[_+4]+=1))}}function d(_){a.push(_.x,_.y,_.z)}function p(_,T){let y=_*3;T.x=e[y+0],T.y=e[y+1],T.z=e[y+2]}function m(){let _=new R,T=new R,y=new R,w=new R,E=new Q,v=new Q,b=new Q;for(let I=0,C=0;I<a.length;I+=9,C+=6){_.set(a[I+0],a[I+1],a[I+2]),T.set(a[I+3],a[I+4],a[I+5]),y.set(a[I+6],a[I+7],a[I+8]),E.set(n[C+0],n[C+1]),v.set(n[C+2],n[C+3]),b.set(n[C+4],n[C+5]),w.copy(_).add(T).add(y).divideScalar(3);let D=g(w);x(E,C+0,_,D),x(v,C+2,T,D),x(b,C+4,y,D)}}function x(_,T,y,w){w<0&&_.x===1&&(n[T]=_.x-1),y.x===0&&y.z===0&&(n[T]=w/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.detail)}},_c=class r extends ws{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],n=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,n,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},kl=new R,Vl=new R,ku=new R,Wl=new Ir,yc=class extends Et{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos($l*t),a=e.getIndex(),n=e.getAttribute("position"),o=a?a.count:n.count,l=[0,0,0],c=["a","b","c"],h=new Array(3),u=new Map,d=[];for(let p=0;p<o;p+=3){a?(l[0]=a.getX(p),l[1]=a.getX(p+1),l[2]=a.getX(p+2)):(l[0]=p,l[1]=p+1,l[2]=p+2);let{a:m,b:x,c:g}=Wl;if(m.fromBufferAttribute(n,l[0]),x.fromBufferAttribute(n,l[1]),g.fromBufferAttribute(n,l[2]),Wl.getNormal(ku),h[0]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,h[1]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,h[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let f=0;f<3;f++){let _=(f+1)%3,T=h[f],y=h[_],w=Wl[c[f]],E=Wl[c[_]],v=`${T}_${y}`,b=`${y}_${T}`,I=u.get(b);I?(ku.dot(I.normal)<=s&&(d.push(w.x,w.y,w.z),d.push(E.x,E.y,E.z)),u.set(b,null)):u.has(v)||u.set(v,{index0:l[f],index1:l[_],normal:ku.clone()})}}for(let p of u.values())if(p){let{index0:m,index1:x}=p;kl.fromBufferAttribute(n,m),Vl.fromBufferAttribute(n,x),d.push(kl.x,kl.y,kl.z),d.push(Vl.x,Vl.y,Vl.z)}this.setAttribute("position",new Xe(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},$i=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(s),t.push(a),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,a=i.length,n;t?n=t:n=e*i[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-n,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===n)return s/(a-1);let h=i[s],u=i[s+1]-h,d=(n-h)/u;return(s+d)/(a-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),n=this.getPoint(s),o=t||(a.isVector2?new Q:new R);return o.copy(n).sub(a).normalize(),o}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new R,s=[],a=[],n=[],o=new R,l=new ot;for(let p=0;p<=e;p++){let m=p/e;s[p]=this.getTangentAt(m,new R)}a[0]=new R,n[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],o),n[0].crossVectors(s[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),n[p]=n[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ut(s[p-1].dot(s[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,m))}n[p].crossVectors(s[p],a[p])}if(t===!0){let p=Math.acos(ut(a[0].dot(a[e]),-1,1));p/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let m=1;m<=e;m++)a[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),n[m].crossVectors(s[m],a[m])}return{tangents:s,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ya=class extends $i{constructor(e=0,t=0,i=1,s=1,a=0,n=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Q){let i=t,s=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(n?a=0:a=s),this.aClockwise===!0&&!n&&(a===s?a=-s:a=a-s);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},xc=class extends Ya{constructor(e,t,i,s,a,n){super(e,t,i,i,s,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function Td(){let r=0,e=0,t=0,i=0;function s(a,n,o,l){r=a,e=o,t=-3*a+3*n-2*o-l,i=2*a-2*n+o+l}return{initCatmullRom:function(a,n,o,l,c){s(n,o,c*(o-a),c*(l-n))},initNonuniformCatmullRom:function(a,n,o,l,c,h,u){let d=(n-a)/c-(o-a)/(c+h)+(o-n)/h,p=(o-n)/h-(l-n)/(h+u)+(l-o)/u;d*=h,p*=h,s(n,o,d,p)},calc:function(a){let n=a*a,o=n*a;return r+e*a+t*n+i*o}}}var df=new R,pf=new R,Vu=new Td,Wu=new Td,Xu=new Td,Mc=class extends $i{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new R){let i=t,s=this.points,a=s.length,n=(a-(this.closed?0:1))*e,o=Math.floor(n),l=n-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%a]:(pf.subVectors(s[0],s[1]).add(s[0]),c=pf);let u=s[o%a],d=s[(o+1)%a];if(this.closed||o+2<a?h=s[(o+2)%a]:(df.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=df),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Vu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,x,g),Wu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,x,g),Xu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Vu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Wu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Xu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Vu.calc(l),Wu.calc(l),Xu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ff(r,e,t,i,s){let a=(i-e)*.5,n=(s-t)*.5,o=r*r,l=r*o;return(2*t-2*i+a+n)*l+(-3*t+3*i-2*a-n)*o+a*r+t}function Gg(r,e){let t=1-r;return t*t*e}function kg(r,e){return 2*(1-r)*r*e}function Vg(r,e){return r*r*e}function Yn(r,e,t,i){return Gg(r,e)+kg(r,t)+Vg(r,i)}function Wg(r,e){let t=1-r;return t*t*t*e}function Xg(r,e){let t=1-r;return 3*t*t*r*e}function jg(r,e){return 3*(1-r)*r*r*e}function qg(r,e){return r*r*r*e}function Zn(r,e,t,i,s){return Wg(r,e)+Xg(r,t)+jg(r,i)+qg(r,s)}var vo=class extends $i{constructor(e=new Q,t=new Q,i=new Q,s=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Q){let i=t,s=this.v0,a=this.v1,n=this.v2,o=this.v3;return i.set(Zn(e,s.x,a.x,n.x,o.x),Zn(e,s.y,a.y,n.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sc=class extends $i{constructor(e=new R,t=new R,i=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new R){let i=t,s=this.v0,a=this.v1,n=this.v2,o=this.v3;return i.set(Zn(e,s.x,a.x,n.x,o.x),Zn(e,s.y,a.y,n.y,o.y),Zn(e,s.z,a.z,n.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_o=class extends $i{constructor(e=new Q,t=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Q){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bc=class extends $i{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends $i{constructor(e=new Q,t=new Q,i=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Q){let i=t,s=this.v0,a=this.v1,n=this.v2;return i.set(Yn(e,s.x,a.x,n.x),Yn(e,s.y,a.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xo=class extends $i{constructor(e=new R,t=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new R){let i=t,s=this.v0,a=this.v1,n=this.v2;return i.set(Yn(e,s.x,a.x,n.x),Yn(e,s.y,a.y,n.y),Yn(e,s.z,a.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mo=class extends $i{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Q){let i=t,s=this.points,a=(s.length-1)*e,n=Math.floor(a),o=a-n,l=s[n===0?n:n-1],c=s[n],h=s[n>s.length-2?s.length-1:n+1],u=s[n>s.length-3?s.length-1:n+2];return i.set(ff(o,l.x,c.x,h.x,u.x),ff(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Q().fromArray(s))}return this}},Tc=Object.freeze({__proto__:null,ArcCurve:xc,CatmullRomCurve3:Mc,CubicBezierCurve:vo,CubicBezierCurve3:Sc,EllipseCurve:Ya,LineCurve:_o,LineCurve3:bc,QuadraticBezierCurve:yo,QuadraticBezierCurve3:xo,SplineCurve:Mo}),Ec=class extends $i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),a=0;for(;a<s.length;){if(s[a]>=i){let n=s[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-n/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,a=this.curves;s<a.length;s++){let n=a[s],o=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,l=n.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Tc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ra=class extends Ec{constructor(e){super(),this.type="Path",this.currentPoint=new Q,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new _o(this.currentPoint.clone(),new Q(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let a=new yo(this.currentPoint.clone(),new Q(e,t),new Q(i,s));return this.curves.push(a),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,a,n){let o=new vo(this.currentPoint.clone(),new Q(e,t),new Q(i,s),new Q(a,n));return this.curves.push(o),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Mo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,a,n){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,a,n),this}absarc(e,t,i,s,a,n){return this.absellipse(e,t,i,i,s,a,n),this}ellipse(e,t,i,s,a,n,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,a,n,o,l),this}absellipse(e,t,i,s,a,n,o,l){let c=new Ya(e,t,i,s,a,n,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},sa=class extends ra{constructor(e){super(e),this.uuid=Is(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ra().fromJSON(s))}return this}};function Yg(r,e,t=2){let i=e&&e.length,s=i?e[0]*t:r.length,a=fm(r,0,s,t,!0),n=[];if(!a||a.next===a.prev)return n;let o,l,c;if(i&&(a=Qg(r,e,a,t)),r.length>80*t){o=r[0],l=r[1];let h=o,u=l;for(let d=t;d<s;d+=t){let p=r[d],m=r[d+1];p<o&&(o=p),m<l&&(l=m),p>h&&(h=p),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return So(a,n,t,o,l,c,0),n}function fm(r,e,t,i,s){let a;if(s===hv(r,e,t,i)>0)for(let n=e;n<t;n+=i)a=mf(n/i|0,r[n],r[n+1],a);else for(let n=t-i;n>=e;n-=i)a=mf(n/i|0,r[n],r[n+1],a);return a&&Za(a,a.next)&&(To(a),a=a.next),a}function aa(r,e){if(!r)return r;e||(e=r);let t=r,i;do if(i=!1,!t.steiner&&(Za(t,t.next)||Zt(t.prev,t,t.next)===0)){if(To(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function So(r,e,t,i,s,a,n){if(!r)return;!n&&a&&sv(r,i,s,a);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(a?Jg(r,i,s,a):Zg(r)){e.push(l.i,r.i,c.i),To(r),r=c.next,o=c.next;continue}if(r=c,r===o){n?n===1?(r=Kg(aa(r),e),So(r,e,t,i,s,a,2)):n===2&&$g(r,e,t,i,s,a):So(aa(r),e,t,i,s,a,1);break}}}function Zg(r){let e=r.prev,t=r,i=r.next;if(Zt(e,t,i)>=0)return!1;let s=e.x,a=t.x,n=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,a,n),u=Math.min(o,l,c),d=Math.max(s,a,n),p=Math.max(o,l,c),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&qn(s,o,a,l,n,c,m.x,m.y)&&Zt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Jg(r,e,t,i){let s=r.prev,a=r,n=r.next;if(Zt(s,a,n)>=0)return!1;let o=s.x,l=a.x,c=n.x,h=s.y,u=a.y,d=n.y,p=Math.min(o,l,c),m=Math.min(h,u,d),x=Math.max(o,l,c),g=Math.max(h,u,d),f=Qu(p,m,e,t,i),_=Qu(x,g,e,t,i),T=r.prevZ,y=r.nextZ;for(;T&&T.z>=f&&y&&y.z<=_;){if(T.x>=p&&T.x<=x&&T.y>=m&&T.y<=g&&T!==s&&T!==n&&qn(o,h,l,u,c,d,T.x,T.y)&&Zt(T.prev,T,T.next)>=0||(T=T.prevZ,y.x>=p&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==n&&qn(o,h,l,u,c,d,y.x,y.y)&&Zt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;T&&T.z>=f;){if(T.x>=p&&T.x<=x&&T.y>=m&&T.y<=g&&T!==s&&T!==n&&qn(o,h,l,u,c,d,T.x,T.y)&&Zt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;y&&y.z<=_;){if(y.x>=p&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==n&&qn(o,h,l,u,c,d,y.x,y.y)&&Zt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Kg(r,e){let t=r;do{let i=t.prev,s=t.next.next;!Za(i,s)&&gm(i,t,t.next,s)&&bo(i,s)&&bo(s,i)&&(e.push(i.i,t.i,s.i),To(t),To(t.next),t=r=s),t=t.next}while(t!==r);return aa(t)}function $g(r,e,t,i,s,a){let n=r;do{let o=n.next.next;for(;o!==n.prev;){if(n.i!==o.i&&ov(n,o)){let l=vm(n,o);n=aa(n,n.next),l=aa(l,l.next),So(n,e,t,i,s,a,0),So(l,e,t,i,s,a,0);return}o=o.next}n=n.next}while(n!==r)}function Qg(r,e,t,i){let s=[];for(let a=0,n=e.length;a<n;a++){let o=e[a]*i,l=a<n-1?e[a+1]*i:r.length,c=fm(r,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(nv(c))}s.sort(ev);for(let a=0;a<s.length;a++)t=tv(s[a],t);return t}function ev(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let i=(r.next.y-r.y)/(r.next.x-r.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function tv(r,e){let t=iv(r,e);if(!t)return e;let i=vm(t,r);return aa(i,i.next),aa(t,t.next)}function iv(r,e){let t=e,i=r.x,s=r.y,a=-1/0,n;if(Za(r,t))return t;do{if(Za(r,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>a&&(a=u,n=t.x<t.next.x?t:t.next,u===i))return n}t=t.next}while(t!==e);if(!n)return null;let o=n,l=n.x,c=n.y,h=1/0;t=n;do{if(i>=t.x&&t.x>=l&&i!==t.x&&mm(s<c?i:a,s,l,c,s<c?a:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);bo(t,r)&&(u<h||u===h&&(t.x>n.x||t.x===n.x&&rv(n,t)))&&(n=t,h=u)}t=t.next}while(t!==o);return n}function rv(r,e){return Zt(r.prev,r,e.prev)<0&&Zt(e.next,r,r.next)<0}function sv(r,e,t,i){let s=r;do s.z===0&&(s.z=Qu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==r);s.prevZ.nextZ=null,s.prevZ=null,av(s)}function av(r){let e,t=1;do{let i=r,s;r=null;let a=null;for(e=0;i;){e++;let n=i,o=0;for(let c=0;c<t&&(o++,n=n.nextZ,!!n);c++);let l=t;for(;o>0||l>0&&n;)o!==0&&(l===0||!n||i.z<=n.z)?(s=i,i=i.nextZ,o--):(s=n,n=n.nextZ,l--),a?a.nextZ=s:r=s,s.prevZ=a,a=s;i=n}a.nextZ=null,t*=2}while(e>1);return r}function Qu(r,e,t,i,s){return r=(r-t)*s|0,e=(e-i)*s|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function nv(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function mm(r,e,t,i,s,a,n,o){return(s-n)*(e-o)>=(r-n)*(a-o)&&(r-n)*(i-o)>=(t-n)*(e-o)&&(t-n)*(a-o)>=(s-n)*(i-o)}function qn(r,e,t,i,s,a,n,o){return!(r===n&&e===o)&&mm(r,e,t,i,s,a,n,o)}function ov(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!lv(r,e)&&(bo(r,e)&&bo(e,r)&&cv(r,e)&&(Zt(r.prev,r,e.prev)||Zt(r,e.prev,e))||Za(r,e)&&Zt(r.prev,r,r.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Za(r,e){return r.x===e.x&&r.y===e.y}function gm(r,e,t,i){let s=jl(Zt(r,e,t)),a=jl(Zt(r,e,i)),n=jl(Zt(t,i,r)),o=jl(Zt(t,i,e));return!!(s!==a&&n!==o||s===0&&Xl(r,t,e)||a===0&&Xl(r,i,e)||n===0&&Xl(t,r,i)||o===0&&Xl(t,e,i))}function Xl(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function jl(r){return r>0?1:r<0?-1:0}function lv(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&gm(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function bo(r,e){return Zt(r.prev,r,r.next)<0?Zt(r,e,r.next)>=0&&Zt(r,r.prev,e)>=0:Zt(r,e,r.prev)<0||Zt(r,r.next,e)<0}function cv(r,e){let t=r,i=!1,s=(r.x+e.x)/2,a=(r.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&s<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==r);return i}function vm(r,e){let t=ed(r.i,r.x,r.y),i=ed(e.i,e.x,e.y),s=r.next,a=e.prev;return r.next=e,e.prev=r,t.next=s,s.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function mf(r,e,t,i){let s=ed(r,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function To(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function ed(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hv(r,e,t,i){let s=0;for(let a=e,n=t-i;a<t;a+=i)s+=(r[n]-r[a])*(r[a+1]+r[n+1]),n=a;return s}var td=class{static triangulate(e,t,i=2){return Yg(e,t,i)}},Nr=class r{static area(e){let t=e.length,i=0;for(let s=t-1,a=0;a<t;s=a++)i+=e[s].x*e[a].y-e[a].x*e[s].y;return i*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],s=[],a=[];gf(e),vf(i,e);let n=e.length;t.forEach(gf);for(let l=0;l<t.length;l++)s.push(n),n+=t[l].length,vf(i,t[l]);let o=td.triangulate(i,s);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function gf(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function vf(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Ja=class r extends Et{constructor(e=new sa([new Q(.5,.5),new Q(-.5,.5),new Q(-.5,-.5),new Q(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];n(c)}this.setAttribute("position",new Xe(s,3)),this.setAttribute("uv",new Xe(a,2)),this.computeVertexNormals();function n(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:uv,T,y=!1,w,E,v,b;if(f){T=f.getSpacedPoints(h),y=!0,d=!1;let ae=f.isCatmullRomCurve3?f.closed:!1;w=f.computeFrenetFrames(h,ae),E=new R,v=new R,b=new R}d||(g=0,p=0,m=0,x=0);let I=o.extractPoints(c),C=I.shape,D=I.holes;if(!Nr.isClockWise(C)){C=C.reverse();for(let ae=0,ce=D.length;ae<ce;ae++){let ue=D[ae];Nr.isClockWise(ue)&&(D[ae]=ue.reverse())}}function B(ae){let ce=10000000000000001e-36,ue=ae[0];for(let Te=1;Te<=ae.length;Te++){let we=Te%ae.length,Ue=ae[we],tt=Ue.x-ue.x,at=Ue.y-ue.y,mt=tt*tt+at*at,yt=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(ue.x),Math.abs(ue.y)),zt=ce*yt*yt;if(mt<=zt){ae.splice(we,1),Te--;continue}ue=Ue}}B(C),D.forEach(B);let k=D.length,L=C;for(let ae=0;ae<k;ae++){let ce=D[ae];C=C.concat(ce)}function W(ae,ce,ue){return ce||Je("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(ce,ue)}let Z=C.length;function q(ae,ce,ue){let Te,we,Ue,tt=ae.x-ce.x,at=ae.y-ce.y,mt=ue.x-ae.x,yt=ue.y-ae.y,zt=tt*tt+at*at,O=tt*yt-at*mt;if(Math.abs(O)>Number.EPSILON){let Ut=Math.sqrt(zt),Lt=Math.sqrt(mt*mt+yt*yt),It=ce.x-at/Ut,pe=ce.y+tt/Ut,ii=ue.x-yt/Lt,We=ue.y+mt/Lt,Qe=((ii-It)*yt-(We-pe)*mt)/(tt*yt-at*mt);Te=It+tt*Qe-ae.x,we=pe+at*Qe-ae.y;let A=Te*Te+we*we;if(A<=2)return new Q(Te,we);Ue=Math.sqrt(A/2)}else{let Ut=!1;tt>Number.EPSILON?mt>Number.EPSILON&&(Ut=!0):tt<-Number.EPSILON?mt<-Number.EPSILON&&(Ut=!0):Math.sign(at)===Math.sign(yt)&&(Ut=!0),Ut?(Te=-at,we=tt,Ue=Math.sqrt(zt)):(Te=tt,we=at,Ue=Math.sqrt(zt/2))}return new Q(Te/Ue,we/Ue)}let ie=[];for(let ae=0,ce=L.length,ue=ce-1,Te=ae+1;ae<ce;ae++,ue++,Te++)ue===ce&&(ue=0),Te===ce&&(Te=0),ie[ae]=q(L[ae],L[ue],L[Te]);let Y=[],J,se=ie.concat();for(let ae=0,ce=k;ae<ce;ae++){let ue=D[ae];J=[];for(let Te=0,we=ue.length,Ue=we-1,tt=Te+1;Te<we;Te++,Ue++,tt++)Ue===we&&(Ue=0),tt===we&&(tt=0),J[Te]=q(ue[Te],ue[Ue],ue[tt]);Y.push(J),se=se.concat(J)}let Be;if(g===0)Be=Nr.triangulateShape(L,D);else{let ae=[],ce=[];for(let ue=0;ue<g;ue++){let Te=ue/g,we=p*Math.cos(Te*Math.PI/2),Ue=m*Math.sin(Te*Math.PI/2)+x;for(let tt=0,at=L.length;tt<at;tt++){let mt=W(L[tt],ie[tt],Ue);he(mt.x,mt.y,-we),Te===0&&ae.push(mt)}for(let tt=0,at=k;tt<at;tt++){let mt=D[tt];J=Y[tt];let yt=[];for(let zt=0,O=mt.length;zt<O;zt++){let Ut=W(mt[zt],J[zt],Ue);he(Ut.x,Ut.y,-we),Te===0&&yt.push(Ut)}Te===0&&ce.push(yt)}}Be=Nr.triangulateShape(ae,ce)}let Ye=Be.length,$=m+x;for(let ae=0;ae<Z;ae++){let ce=d?W(C[ae],se[ae],$):C[ae];y?(v.copy(w.normals[0]).multiplyScalar(ce.x),E.copy(w.binormals[0]).multiplyScalar(ce.y),b.copy(T[0]).add(v).add(E),he(b.x,b.y,b.z)):he(ce.x,ce.y,0)}for(let ae=1;ae<=h;ae++)for(let ce=0;ce<Z;ce++){let ue=d?W(C[ce],se[ce],$):C[ce];y?(v.copy(w.normals[ae]).multiplyScalar(ue.x),E.copy(w.binormals[ae]).multiplyScalar(ue.y),b.copy(T[ae]).add(v).add(E),he(b.x,b.y,b.z)):he(ue.x,ue.y,u/h*ae)}for(let ae=g-1;ae>=0;ae--){let ce=ae/g,ue=p*Math.cos(ce*Math.PI/2),Te=m*Math.sin(ce*Math.PI/2)+x;for(let we=0,Ue=L.length;we<Ue;we++){let tt=W(L[we],ie[we],Te);he(tt.x,tt.y,u+ue)}for(let we=0,Ue=D.length;we<Ue;we++){let tt=D[we];J=Y[we];for(let at=0,mt=tt.length;at<mt;at++){let yt=W(tt[at],J[at],Te);y?he(yt.x,yt.y+T[h-1].y,T[h-1].x+ue):he(yt.x,yt.y,u+ue)}}}fe(),Ce();function fe(){let ae=s.length/3;if(d){let ce=0,ue=Z*ce;for(let Te=0;Te<Ye;Te++){let we=Be[Te];Pe(we[2]+ue,we[1]+ue,we[0]+ue)}ce=h+g*2,ue=Z*ce;for(let Te=0;Te<Ye;Te++){let we=Be[Te];Pe(we[0]+ue,we[1]+ue,we[2]+ue)}}else{for(let ce=0;ce<Ye;ce++){let ue=Be[ce];Pe(ue[2],ue[1],ue[0])}for(let ce=0;ce<Ye;ce++){let ue=Be[ce];Pe(ue[0]+Z*h,ue[1]+Z*h,ue[2]+Z*h)}}i.addGroup(ae,s.length/3-ae,0)}function Ce(){let ae=s.length/3,ce=0;Ge(L,ce),ce+=L.length;for(let ue=0,Te=D.length;ue<Te;ue++){let we=D[ue];Ge(we,ce),ce+=we.length}i.addGroup(ae,s.length/3-ae,1)}function Ge(ae,ce){let ue=ae.length;for(;--ue>=0;){let Te=ue,we=ue-1;we<0&&(we=ae.length-1);for(let Ue=0,tt=h+g*2;Ue<tt;Ue++){let at=Z*Ue,mt=Z*(Ue+1),yt=ce+Te+at,zt=ce+we+at,O=ce+we+mt,Ut=ce+Te+mt;wt(yt,zt,O,Ut)}}}function he(ae,ce,ue){l.push(ae),l.push(ce),l.push(ue)}function Pe(ae,ce,ue){Ve(ae),Ve(ce),Ve(ue);let Te=s.length/3,we=_.generateTopUV(i,s,Te-3,Te-2,Te-1);$e(we[0]),$e(we[1]),$e(we[2])}function wt(ae,ce,ue,Te){Ve(ae),Ve(ce),Ve(Te),Ve(ce),Ve(ue),Ve(Te);let we=s.length/3,Ue=_.generateSideWallUV(i,s,we-6,we-3,we-2,we-1);$e(Ue[0]),$e(Ue[1]),$e(Ue[3]),$e(Ue[1]),$e(Ue[2]),$e(Ue[3])}function Ve(ae){s.push(l[ae*3+0]),s.push(l[ae*3+1]),s.push(l[ae*3+2])}function $e(ae){a.push(ae.x),a.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return dv(t,i,e)}static fromJSON(e,t){let i=[];for(let a=0,n=e.shapes.length;a<n;a++){let o=t[e.shapes[a]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Tc[s.type]().fromJSON(s)),new r(i,e.options)}},uv={generateTopUV:function(r,e,t,i,s){let a=e[t*3],n=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new Q(a,n),new Q(o,l),new Q(c,h)]},generateSideWallUV:function(r,e,t,i,s,a){let n=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],p=e[s*3+1],m=e[s*3+2],x=e[a*3],g=e[a*3+1],f=e[a*3+2];return Math.abs(o-h)<Math.abs(n-c)?[new Q(n,1-l),new Q(c,1-u),new Q(d,1-m),new Q(x,1-f)]:[new Q(o,1-l),new Q(h,1-u),new Q(p,1-m),new Q(g,1-f)]}};function dv(r,e,t){if(t.shapes=[],Array.isArray(r))for(let i=0,s=r.length;i<s;i++){let a=r[i];t.shapes.push(a.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var is=class r extends ws{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ka=class r extends Et{constructor(e=[new Q(0,-.5),new Q(.5,0),new Q(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ut(s,0,Math.PI*2);let a=[],n=[],o=[],l=[],c=[],h=1/t,u=new R,d=new Q,p=new R,m=new R,x=new R,g=0,f=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,f=e[_+1].y-e[_].y,p.x=f*1,p.y=-g,p.z=f*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=e[_+1].x-e[_].x,f=e[_+1].y-e[_].y,p.x=f*1,p.y=-g,p.z=f*0,m.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(m)}for(let _=0;_<=t;_++){let T=i+_*h*s,y=Math.sin(T),w=Math.cos(T);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*y,u.y=e[E].y,u.z=e[E].x*w,n.push(u.x,u.y,u.z),d.x=_/t,d.y=E/(e.length-1),o.push(d.x,d.y);let v=l[3*E+0]*y,b=l[3*E+1],I=l[3*E+0]*w;c.push(v,b,I)}}for(let _=0;_<t;_++)for(let T=0;T<e.length-1;T++){let y=T+_*e.length,w=y,E=y+e.length,v=y+e.length+1,b=y+1;a.push(w,E,b),a.push(v,b,E)}this.setIndex(a),this.setAttribute("position",new Xe(n,3)),this.setAttribute("uv",new Xe(o,2)),this.setAttribute("normal",new Xe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},$a=class r extends ws{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},rs=class r extends Et{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let a=e/2,n=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],m=[],x=[],g=[];for(let f=0;f<h;f++){let _=f*d-n;for(let T=0;T<c;T++){let y=T*u-a;m.push(y,-_,0),x.push(0,0,1),g.push(T/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<o;_++){let T=_+c*f,y=_+c*(f+1),w=_+1+c*(f+1),E=_+1+c*f;p.push(T,y,E),p.push(y,w,E)}this.setIndex(p),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},na=class r extends Et{constructor(e=.5,t=1,i=32,s=1,a=0,n=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:a,thetaLength:n},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,p=new R,m=new Q;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let f=a+g/i*n;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<s;x++){let g=x*(i+1);for(let f=0;f<i;f++){let _=f+g,T=_,y=_+i+1,w=_+i+2,E=_+1;o.push(T,y,E),o.push(y,w,E)}}this.setIndex(o),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},wc=class r extends Et{constructor(e=new sa([new Q(0,.5),new Q(-.5,-.5),new Q(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],a=[],n=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Xe(s,3)),this.setAttribute("normal",new Xe(a,3)),this.setAttribute("uv",new Xe(n,2));function c(h){let u=s.length/3,d=h.extractPoints(t),p=d.shape,m=d.holes;Nr.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,f=m.length;g<f;g++){let _=m[g];Nr.isClockWise(_)===!0&&(m[g]=_.reverse())}let x=Nr.triangulateShape(p,m);for(let g=0,f=m.length;g<f;g++){let _=m[g];p=p.concat(_)}for(let g=0,f=p.length;g<f;g++){let _=p[g];s.push(_.x,_.y,0),a.push(0,0,1),n.push(_.x,_.y)}for(let g=0,f=x.length;g<f;g++){let _=x[g],T=_[0]+u,y=_[1]+u,w=_[2]+u;i.push(T,y,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return pv(t,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let n=t[e.shapes[s]];i.push(n)}return new r(i,e.curveSegments)}};function pv(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,i=r.length;t<i;t++){let s=r[t];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e}var ai=class r extends Et{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,n=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:n,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(n+o,Math.PI),c=0,h=[],u=new R,d=new R,p=[],m=[],x=[],g=[];for(let f=0;f<=i;f++){let _=[],T=f/i,y=n+T*o,w=e*Math.cos(y),E=Math.sqrt(e*e-w*w),v=0;f===0&&n===0?v=.5/t:f===i&&l===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){let I=b/t,C=s+I*a;u.x=-E*Math.cos(C),u.y=w,u.z=E*Math.sin(C),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(I+v,1-T),_.push(c++)}h.push(_)}for(let f=0;f<i;f++)for(let _=0;_<t;_++){let T=h[f][_+1],y=h[f][_],w=h[f+1][_],E=h[f+1][_+1];(f!==0||n>0)&&p.push(T,y,E),(f!==i-1||l<Math.PI)&&p.push(y,w,E)}this.setIndex(p),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ac=class r extends ws{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Qi=class r extends Et{constructor(e=1,t=.4,i=12,s=48,a=Math.PI*2,n=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:a,thetaStart:n,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new R,p=new R,m=new R;for(let x=0;x<=i;x++){let g=n+x/i*o;for(let f=0;f<=s;f++){let _=f/s*a;p.x=(e+t*Math.cos(g))*Math.cos(_),p.y=(e+t*Math.cos(g))*Math.sin(_),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),m.subVectors(p,d).normalize(),h.push(m.x,m.y,m.z),u.push(f/s),u.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=s;g++){let f=(s+1)*x+g-1,_=(s+1)*(x-1)+g-1,T=(s+1)*(x-1)+g,y=(s+1)*x+g;l.push(f,_,y),l.push(_,T,y)}this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Rc=class r extends Et{constructor(e=1,t=.4,i=64,s=8,a=2,n=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:s,p:a,q:n},i=Math.floor(i),s=Math.floor(s);let o=[],l=[],c=[],h=[],u=new R,d=new R,p=new R,m=new R,x=new R,g=new R,f=new R;for(let T=0;T<=i;++T){let y=T/i*a*Math.PI*2;_(y,a,n,e,p),_(y+.01,a,n,e,m),g.subVectors(m,p),f.addVectors(m,p),x.crossVectors(g,f),f.crossVectors(x,g),x.normalize(),f.normalize();for(let w=0;w<=s;++w){let E=w/s*Math.PI*2,v=-t*Math.cos(E),b=t*Math.sin(E);u.x=p.x+(v*f.x+b*x.x),u.y=p.y+(v*f.y+b*x.y),u.z=p.z+(v*f.z+b*x.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(T/i),h.push(w/s)}}for(let T=1;T<=i;T++)for(let y=1;y<=s;y++){let w=(s+1)*(T-1)+(y-1),E=(s+1)*T+(y-1),v=(s+1)*T+y,b=(s+1)*(T-1)+y;o.push(w,E,b),o.push(E,v,b)}this.setIndex(o),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(h,2));function _(T,y,w,E,v){let b=Math.cos(T),I=Math.sin(T),C=w/y*T,D=Math.cos(C);v.x=E*(2+D)*.5*b,v.y=E*(2+D)*I*.5,v.z=E*Math.sin(C)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Cc=class r extends Et{constructor(e=new xo(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,i=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:a};let n=e.computeFrenetFrames(t,a);this.tangents=n.tangents,this.normals=n.normals,this.binormals=n.binormals;let o=new R,l=new R,c=new Q,h=new R,u=[],d=[],p=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(p,2));function x(){for(let T=0;T<t;T++)g(T);g(a===!1?t:0),_(),f()}function g(T){h=e.getPointAt(T/t,h);let y=n.normals[T],w=n.binormals[T];for(let E=0;E<=s;E++){let v=E/s*Math.PI*2,b=Math.sin(v),I=-Math.cos(v);l.x=I*y.x+b*w.x,l.y=I*y.y+b*w.y,l.z=I*y.z+b*w.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function f(){for(let T=1;T<=t;T++)for(let y=1;y<=s;y++){let w=(s+1)*(T-1)+(y-1),E=(s+1)*T+(y-1),v=(s+1)*T+y,b=(s+1)*(T-1)+y;m.push(w,E,b),m.push(E,v,b)}}function _(){for(let T=0;T<=t;T++)for(let y=0;y<=s;y++)c.x=T/t,c.y=y/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Tc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Pc=class extends Et{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,s=new R,a=new R;if(e.index!==null){let n=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start,p=u.count;for(let m=d,x=d+p;m<x;m+=3)for(let g=0;g<3;g++){let f=o.getX(m+g),_=o.getX(m+(g+1)%3);s.fromBufferAttribute(n,f),a.fromBufferAttribute(n,_),_f(s,a,i)===!0&&(t.push(s.x,s.y,s.z),t.push(a.x,a.y,a.z))}}}else{let n=e.attributes.position;for(let o=0,l=n.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;s.fromBufferAttribute(n,h),a.fromBufferAttribute(n,u),_f(s,a,i)===!0&&(t.push(s.x,s.y,s.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Xe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function _f(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}var Rb=Object.freeze({__proto__:null,BoxGeometry:Or,CapsuleGeometry:gc,CircleGeometry:vc,ConeGeometry:Es,CylinderGeometry:ur,DodecahedronGeometry:_c,EdgesGeometry:yc,ExtrudeGeometry:Ja,IcosahedronGeometry:is,LatheGeometry:Ka,OctahedronGeometry:$a,PlaneGeometry:rs,PolyhedronGeometry:ws,RingGeometry:na,ShapeGeometry:wc,SphereGeometry:ai,TetrahedronGeometry:Ac,TorusGeometry:Qi,TorusKnotGeometry:Rc,TubeGeometry:Cc,WireframeGeometry:Pc});function pa(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let s=r[t][i];if(yf(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(yf(s[0])){let a=[];for(let n=0,o=s.length;n<o;n++)a[n]=s[n].clone();e[t][i]=a}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Ii(r){let e={};for(let t=0;t<r.length;t++){let i=pa(r[t]);for(let s in i)e[s]=i[s]}return e}function yf(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function fv(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Ed(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var ls={clone:pa,merge:Ii},mv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends br{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mv,this.fragmentShader=gv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pa(e.uniforms),this.uniformsGroups=fv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new te().setHex(s.value);break;case"v2":this.uniforms[i].value=new Q().fromArray(s.value);break;case"v3":this.uniforms[i].value=new R().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ct().fromArray(s.value);break;case"m3":this.uniforms[i].value=new it().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ot().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qa=class extends Kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},di=class extends br{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lh,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bi=class extends di{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Q(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Qs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Qs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Lc=class extends br{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ic=class extends br{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fa(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function ql(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var As=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=t[++i],e<s)break e}n=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let o=i+n>>>1;e<t[o]?n=o:i=o+1}if(s=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s;for(let n=0;n!==s;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Dc=class extends As{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yu,endingEnd:Yu}}intervalChanged_(e,t,i){let s=this.parameterPositions,a=e-2,n=e+1,o=s[a],l=s[n];if(o===void 0)switch(this.getSettings_().endingStart){case Zu:a=e,o=2*t-i;break;case Ju:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Zu:n=e,l=2*i-t;break;case Ju:n=1,l=i+s[1]-s[0];break;default:n=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,i,s){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-t)/(s-t),x=m*m,g=x*m,f=-d*g+2*d*x-d*m,_=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,T=(-1-p)*g+(1.5+p)*x+.5*m,y=p*g-p*x;for(let w=0;w!==o;++w)a[w]=f*n[h+w]+_*n[c+w]+T*n[l+w]+y*n[u+w];return a}},Nc=class extends As{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)a[d]=n[c+d]*u+n[l+d]*h;return a}},Uc=class extends As{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Oc=class extends As{interpolate_(e,t,i,s){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-t)/(s-t),x=1-m;for(let g=0;g!==o;++g)a[g]=n[c+g]*x+n[l+g]*m;return a}let d=o*2,p=e-1;for(let m=0;m!==o;++m){let x=n[c+m],g=n[l+m],f=p*d+m*2,_=u[f],T=u[f+1],y=e*d+m*2,w=h[y],E=h[y+1],v=_v(i,t,_,w,s);a[m]=_m(v,x,T,E,g)}return a}};function _m(r,e,t,i,s){let a=1-r;return a*a*a*e+3*a*a*r*t+3*a*r*r*i+r*r*r*s}function vv(r,e,t,i,s){let a=1-r;return 3*a*a*(t-e)+6*a*r*(i-t)+3*r*r*(s-i)}function _v(r,e,t,i,s){let a=(r-e)/(s-e);for(let n=0;n<8;n++){let o=_m(a,e,t,i,s)-r;if(Math.abs(o)<1e-10)break;let l=vv(a,e,t,i,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var Ki=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fa(t,this.TimeBufferType),this.values=Fa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Fa(e.times,Array),values:Fa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),ql(e.settings)&&(i.settings={inTangents:Fa(e.settings.inTangents,Array),outTangents:Fa(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Oc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Jn:t=this.InterpolantFactoryMethodDiscrete;break;case lc:t=this.InterpolantFactoryMethodLinear;break;case Jl:t=this.InterpolantFactoryMethodSmooth;break;case qu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jn;case this.InterpolantFactoryMethodLinear:return lc;case this.InterpolantFactoryMethodSmooth:return Jl;case this.InterpolantFactoryMethodBezier:return qu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;ql(this.settings)&&(xf(this.settings.inTangents,e),xf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;ql(this.settings)&&(Mf(this.settings.inTangents,e),Mf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,a=0,n=s-1;for(;a!==s&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==s){a>=n&&(n=Math.max(n,1),a=n-1);let o=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*o,n*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,a=i.length;a===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(n!==null&&n>l){Je("KeyframeTrack: Out of order keys.",this,o,l,n),e=!1;break}n=l}if(s!==void 0&&yg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Jl,a=e.length-1,n=1;for(let o=1;o<a;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,p=u+i;for(let m=0;m!==i;++m){let x=t[u+m];if(x!==t[d+m]||x!==t[p+m]){l=!0;break}}}if(l){if(o!==n){e[n]=e[o];let u=o*i,d=n*i;for(let p=0;p!==i;++p)t[d+p]=t[u+p]}++n}}if(a>0){e[n]=e[a];for(let o=a*i,l=n*i,c=0;c!==i;++c)t[l+c]=t[o+c];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,ql(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xf(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]+=e}function Mf(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]*=e}Ki.prototype.ValueTypeName="",Ki.prototype.TimeBufferType=Float32Array,Ki.prototype.ValueBufferType=Float32Array,Ki.prototype.DefaultInterpolation=lc;var bs=class extends Ki{constructor(e,t,i){super(e,t,i)}};bs.prototype.ValueTypeName="bool",bs.prototype.ValueBufferType=Array,bs.prototype.DefaultInterpolation=Jn,bs.prototype.InterpolantFactoryMethodLinear=void 0,bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Fc=class extends Ki{constructor(e,t,i,s){super(e,t,i,s)}};Fc.prototype.ValueTypeName="color";var Bc=class extends Ki{constructor(e,t,i,s){super(e,t,i,s)}};Bc.prototype.ValueTypeName="number";var zc=class extends As{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)lr.slerpFlat(a,0,n,c-o,n,c,l);return a}},Eo=class extends Ki{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new zc(this.times,this.values,this.getValueSize(),e)}};Eo.prototype.ValueTypeName="quaternion",Eo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends Ki{constructor(e,t,i){super(e,t,i)}};Ts.prototype.ValueTypeName="string",Ts.prototype.ValueBufferType=Array,Ts.prototype.DefaultInterpolation=Jn,Ts.prototype.InterpolantFactoryMethodLinear=void 0,Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends Ki{constructor(e,t,i,s){super(e,t,i,s)}};Hc.prototype.ValueTypeName="vector";var Gc=class{constructor(e,t,i){let s=this,a=!1,n=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,a===!1&&s.onStart!==void 0&&s.onStart(h,n,o),a=!0},this.itemEnd=function(h){n++,s.onProgress!==void 0&&s.onProgress(h,n,o),n===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ym=new Gc,kc=class{constructor(e){this.manager=e!==void 0?e:ym,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};kc.DEFAULT_MATERIAL_NAME="__DEFAULT";var en=class extends ri{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new te(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},wo=class extends en{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ri.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ju=new ot,Sf=new R,bf=new R,Ao=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.mapType=zi,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Sf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sf),bf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){ju.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ju,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,n=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;e.coordinateSystem===ka||e.reversedDepth?t.set(.5*n,0,0,.5*n+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*n,0,0,.5*n+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ju)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Yl=new R,Zl=new lr,Lr=new R,tn=class extends ri{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=or,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Yl,Zl,Lr),Lr.x===1&&Lr.y===1&&Lr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yl,Zl,Lr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Yl,Zl,Lr),Lr.x===1&&Lr.y===1&&Lr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yl,Zl,Lr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ss=new R,Tf=new Q,Ef=new Q,Li=class extends tn{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($l*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cc*2*Math.atan(Math.tan($l*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,t){return this.getViewBounds(e,Tf,Ef),t.subVectors(Ef,Tf)}setViewOffset(e,t,i,s,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($l*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s,n=this.view;if(this.view!==null&&this.view.enabled){let l=n.fullWidth,c=n.fullHeight;a+=n.offsetX*s/l,t-=n.offsetY*i/c,s*=n.width/l,i*=n.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var id=class extends Ao{constructor(){super(new Li(90,1,.5,500)),this.isPointLightShadow=!0}},Rs=class extends en{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new id}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},oa=class extends tn{constructor(e=-1,t=1,i=1,s=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-e,n=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,n=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rd=class extends Ao{constructor(){super(new oa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rn=class extends en{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ri.DEFAULT_UP),this.updateMatrix(),this.target=new ri,this.shadow=new rd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Cb=new ot,Pb=new ot,Lb=new ot;var Ba=-90,za=1,sn=class extends ri{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Li(Ba,za,e,t);s.layers=this.layers,this.add(s);let a=new Li(Ba,za,e,t);a.layers=this.layers,this.add(a);let n=new Li(Ba,za,e,t);n.layers=this.layers,this.add(n);let o=new Li(Ba,za,e,t);o.layers=this.layers,this.add(o);let l=new Li(Ba,za,e,t);l.layers=this.layers,this.add(l);let c=new Li(Ba,za,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,a,n,o,l]=t;for(let c of t)this.remove(c);if(e===or)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ka)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Vc=class extends Li{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ro=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=yv.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function yv(){this._document.hidden===!1&&this.reset()}var Ib=new R,Db=new lr,Nb=new R,Ub=new R,Ob=new R;var Fb=new R,Bb=new lr,zb=new R,Hb=new R;var wd="\\[\\]\\.:\\/",xv=new RegExp("["+wd+"]","g"),Ad="[^"+wd+"]",Mv="[^"+wd.replace("\\.","")+"]",Sv=/((?:WC+[\/:])*)/.source.replace("WC",Ad),bv=/(WCOD+)?/.source.replace("WCOD",Mv),Tv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ad),Ev=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ad),wv=new RegExp("^"+Sv+bv+Tv+Ev+"$"),Av=["material","materials","bones","map"],sd=class{constructor(e,t,i){let s=i||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},kt=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xv,"")}static parseTrackName(e){let t=wv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);Av.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let n=0;n<a.length;n++){let o=a[n];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let n=e[s];if(n===void 0){let c=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=n,this.propertyIndex=a}else n.fromArray!==void 0&&n.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=n):Array.isArray(n)?(l=this.BindingType.EntireArray,this.resolvedProperty=n):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=sd,kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray],kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gb=new Float32Array(1);var kb=new ot;var Dd=class Dd{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=s,this}};Dd.prototype.isMatrix2=!0;var ad=Dd,Vb=new Q;var Wb=new R,Xb=new R,jb=new R,qb=new R,Yb=new R,Zb=new R,Jb=new R;var Kb=new R;var $b=new R,Qb=new ot,eT=new ot;var tT=new R,iT=new te,rT=new te;var sT=new R,aT=new R,nT=new R;var oT=new R,lT=new tn;var cT=new cr;var hT=new R;function Rd(r,e,t,i){let s=Rv(i);switch(t){case vd:return r*e;case Kc:return r*e/s.components*s.byteLength;case $c:return r*e/s.components*s.byteLength;case Ls:return r*e*2/s.components*s.byteLength;case Qc:return r*e*2/s.components*s.byteLength;case _d:return r*e*3/s.components*s.byteLength;case Er:return r*e*4/s.components*s.byteLength;case eh:return r*e*4/s.components*s.byteLength;case Oo:case Fo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Bo:case zo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ih:case sh:return Math.max(r,16)*Math.max(e,8)/4;case th:case rh:return Math.max(r,8)*Math.max(e,8)/2;case ah:case nh:case lh:case ch:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case oh:case Ho:case hh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case uh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case dh:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case ph:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case fh:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case mh:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case gh:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case vh:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case _h:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case yh:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case xh:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Mh:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Sh:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case bh:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Th:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Eh:case wh:case Ah:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Rh:case Ch:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Go:case Ph:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rv(r){switch(r){case zi:case pd:return{byteLength:1,components:1};case on:case fd:case pi:return{byteLength:2,components:1};case Zc:case Jc:return{byteLength:2,components:4};case Tr:case Yc:case dr:return{byteLength:4,components:1};case md:case gd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Gm(){let r=null,e=!1,t=null,i=null;function s(a,n){i=r.requestAnimationFrame(s),t(a,n)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(s),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){r=a}}}function Cv(r){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=r.HALF_FLOAT:p=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=r.SHORT;else if(c instanceof Uint32Array)p=r.UNSIGNED_INT;else if(c instanceof Int32Array)p=r.INT;else if(c instanceof Int8Array)p=r.BYTE;else if(c instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,h);else{u.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<u.length;p++){let m=u[d],x=u[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,m=u.length;p<m;p++){let x=u[p];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function n(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:n}}var Pv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lv=`#ifdef USE_ALPHAHASH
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
#endif`,Iv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ov=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Fv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bv=`#ifdef USE_BATCHING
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
#endif`,zv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vv=`#ifdef USE_IRIDESCENCE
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
#endif`,Wv=`#ifdef USE_BUMPMAP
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
#endif`,Xv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qv=`#define PI 3.141592653589793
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
} // validated`,e_=`vec3 transformedNormal = objectNormal;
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
#endif`,t_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,a_="gl_FragColor = linearToOutputTexel( gl_FragColor );",n_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o_=`#ifdef USE_ENVMAP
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
#endif`,l_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,c_=`#ifdef USE_ENVMAP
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
#endif`,h_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u_=`#ifdef USE_ENVMAP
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
#endif`,d_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,v_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,__=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,M_=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,S_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,T_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w_=`PhysicalMaterial material;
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
#endif`,A_=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,R_=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,C_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,P_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,L_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,I_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,z_=`#if defined( USE_POINTS_UV )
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
#endif`,H_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V_=`#if defined( USE_MORPHCOLORS )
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
#endif`,W_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X_=`#ifdef USE_MORPHTARGETS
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
#endif`,j_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Y_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Z_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$_=`#ifdef USE_NORMALMAP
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
#endif`,Q_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,d1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,f1=`float getShadowMask() {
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
}`,m1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g1=`#ifdef USE_SKINNING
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
#endif`,v1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_1=`#ifdef USE_SKINNING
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
#endif`,y1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b1=`#ifdef USE_TRANSMISSION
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
#endif`,T1=`#ifdef USE_TRANSMISSION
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
#endif`,E1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P1=`uniform sampler2D t2D;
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U1=`#include <common>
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
}`,O1=`#if DEPTH_PACKING == 3200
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
}`,F1=`#define DISTANCE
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
}`,B1=`#define DISTANCE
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
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G1=`uniform float scale;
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
}`,k1=`uniform vec3 diffuse;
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
}`,V1=`#include <common>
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
}`,W1=`uniform vec3 diffuse;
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
}`,X1=`#define LAMBERT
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
}`,j1=`#define LAMBERT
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
}`,q1=`#define MATCAP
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
}`,Y1=`#define MATCAP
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
}`,Z1=`#define NORMAL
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
}`,J1=`#define NORMAL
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
}`,K1=`#define PHONG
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
}`,$1=`#define PHONG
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
}`,Q1=`#define STANDARD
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
}`,ey=`#define STANDARD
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
}`,ty=`#define TOON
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
}`,iy=`#define TOON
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
}`,ry=`uniform float size;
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
}`,sy=`uniform vec3 diffuse;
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
}`,ay=`#include <common>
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
}`,ny=`uniform vec3 color;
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
}`,oy=`uniform float rotation;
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
}`,ly=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:Pv,alphahash_pars_fragment:Lv,alphamap_fragment:Iv,alphamap_pars_fragment:Dv,alphatest_fragment:Nv,alphatest_pars_fragment:Uv,aomap_fragment:Ov,aomap_pars_fragment:Fv,batching_pars_vertex:Bv,batching_vertex:zv,begin_vertex:Hv,beginnormal_vertex:Gv,bsdfs:kv,iridescence_fragment:Vv,bumpmap_pars_fragment:Wv,clipping_planes_fragment:Xv,clipping_planes_pars_fragment:jv,clipping_planes_pars_vertex:qv,clipping_planes_vertex:Yv,color_fragment:Zv,color_pars_fragment:Jv,color_pars_vertex:Kv,color_vertex:$v,common:Qv,defaultnormal_vertex:e_,displacementmap_pars_vertex:t_,displacementmap_vertex:i_,emissivemap_fragment:r_,emissivemap_pars_fragment:s_,colorspace_fragment:a_,colorspace_pars_fragment:n_,envmap_fragment:o_,envmap_common_pars_fragment:l_,envmap_pars_fragment:c_,envmap_pars_vertex:h_,envmap_physical_pars_fragment:M_,envmap_vertex:u_,fog_vertex:d_,fog_pars_vertex:p_,fog_fragment:f_,fog_pars_fragment:m_,gradientmap_pars_fragment:g_,lightmap_pars_fragment:v_,lights_lambert_fragment:__,lights_lambert_pars_fragment:y_,lights_pars_begin:x_,lights_toon_fragment:S_,lights_toon_pars_fragment:b_,lights_phong_fragment:T_,lights_phong_pars_fragment:E_,lights_physical_fragment:w_,lights_physical_pars_fragment:A_,lights_fragment_begin:R_,lights_fragment_maps:C_,lights_fragment_end:P_,lightprobes_pars_fragment:L_,logdepthbuf_fragment:I_,logdepthbuf_pars_fragment:D_,logdepthbuf_pars_vertex:N_,logdepthbuf_vertex:U_,map_fragment:O_,map_pars_fragment:F_,map_particle_fragment:B_,map_particle_pars_fragment:z_,metalnessmap_fragment:H_,metalnessmap_pars_fragment:G_,morphinstance_vertex:k_,morphcolor_vertex:V_,morphnormal_vertex:W_,morphtarget_pars_vertex:X_,morphtarget_vertex:j_,normal_fragment_begin:q_,normal_fragment_maps:Y_,normal_pars_fragment:Z_,normal_pars_vertex:J_,normal_vertex:K_,normalmap_pars_fragment:$_,clearcoat_normal_fragment_begin:Q_,clearcoat_normal_fragment_maps:e1,clearcoat_pars_fragment:t1,iridescence_pars_fragment:i1,opaque_fragment:r1,packing:s1,premultiplied_alpha_fragment:a1,project_vertex:n1,dithering_fragment:o1,dithering_pars_fragment:l1,roughnessmap_fragment:c1,roughnessmap_pars_fragment:h1,shadowmap_pars_fragment:u1,shadowmap_pars_vertex:d1,shadowmap_vertex:p1,shadowmask_pars_fragment:f1,skinbase_vertex:m1,skinning_pars_vertex:g1,skinning_vertex:v1,skinnormal_vertex:_1,specularmap_fragment:y1,specularmap_pars_fragment:x1,tonemapping_fragment:M1,tonemapping_pars_fragment:S1,transmission_fragment:b1,transmission_pars_fragment:T1,uv_pars_fragment:E1,uv_pars_vertex:w1,uv_vertex:A1,worldpos_vertex:R1,background_vert:C1,background_frag:P1,backgroundCube_vert:L1,backgroundCube_frag:I1,cube_vert:D1,cube_frag:N1,depth_vert:U1,depth_frag:O1,distance_vert:F1,distance_frag:B1,equirect_vert:z1,equirect_frag:H1,linedashed_vert:G1,linedashed_frag:k1,meshbasic_vert:V1,meshbasic_frag:W1,meshlambert_vert:X1,meshlambert_frag:j1,meshmatcap_vert:q1,meshmatcap_frag:Y1,meshnormal_vert:Z1,meshnormal_frag:J1,meshphong_vert:K1,meshphong_frag:$1,meshphysical_vert:Q1,meshphysical_frag:ey,meshtoon_vert:ty,meshtoon_frag:iy,points_vert:ry,points_frag:sy,shadow_vert:ay,shadow_frag:ny,sprite_vert:oy,sprite_frag:ly},Me={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},zr={basic:{uniforms:Ii([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:Ii([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:Ii([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:Ii([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:Ii([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new te(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:Ii([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:Ii([Me.points,Me.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:Ii([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:Ii([Me.common,Me.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:Ii([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:Ii([Me.sprite,Me.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:Ii([Me.common,Me.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:Ii([Me.lights,Me.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};zr.physical={uniforms:Ii([zr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var Dh={r:0,b:0,g:0},cy=new ot,km=new it;km.set(-1,0,0,0,1,0,0,0,1);function hy(r,e,t,i,s,a){let n=new te(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function p(_){let T=_.isScene===!0?_.background:null;if(T&&T.isTexture){let y=_.backgroundBlurriness>0;T=e.get(T,y)}return T}function m(_){let T=!1,y=p(_);y===null?g(n,o):y&&y.isColor&&(g(y,1),T=!0);let w=r.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(r.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function x(_,T){let y=p(T);y&&y.isCubeTexture?(c===void 0&&(c=new qe(new Or(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:pa(zr.backgroundCube.uniforms),vertexShader:zr.backgroundCube.vertexShader,fragmentShader:zr.backgroundCube.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cy.makeRotationFromEuler(T.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(km),c.material.toneMapped=pt.getTransfer(y.colorSpace)!==Tt,(h!==y||u!==y.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=r.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new qe(new rs(2,2),new Kt({name:"BackgroundMaterial",uniforms:pa(zr.background.uniforms),vertexShader:zr.background.vertexShader,fragmentShader:zr.background.fragmentShader,side:Cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=pt.getTransfer(y.colorSpace)!==Tt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=r.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,T){_.getRGB(Dh,Ed(r)),t.buffers.color.setClear(Dh.r,Dh.g,Dh.b,T,a)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return n},setClearColor:function(_,T=1){n.set(_),o=T,g(n,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(n,o)},render:m,addToRenderList:x,dispose:f}}function uy(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},s=d(null),a=s,n=!1;function o(D,B,k,L,W){let Z=!1,q=u(D,L,k,B);a!==q&&(a=q,c(a.object)),Z=p(D,L,k,W),Z&&m(D,L,k,W),W!==null&&e.update(W,r.ELEMENT_ARRAY_BUFFER),(Z||n)&&(n=!1,y(D,B,k,L),W!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return r.createVertexArray()}function c(D){return r.bindVertexArray(D)}function h(D){return r.deleteVertexArray(D)}function u(D,B,k,L){let W=L.wireframe===!0,Z=i[B.id];Z===void 0&&(Z={},i[B.id]=Z);let q=D.isInstancedMesh===!0?D.id:0,ie=Z[q];ie===void 0&&(ie={},Z[q]=ie);let Y=ie[k.id];Y===void 0&&(Y={},ie[k.id]=Y);let J=Y[W];return J===void 0&&(J=d(l()),Y[W]=J),J}function d(D){let B=[],k=[],L=[];for(let W=0;W<t;W++)B[W]=0,k[W]=0,L[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:k,attributeDivisors:L,object:D,attributes:{},index:null}}function p(D,B,k,L){let W=a.attributes,Z=B.attributes,q=0,ie=k.getAttributes();for(let Y in ie)if(ie[Y].location>=0){let J=W[Y],se=Z[Y];if(se===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(se=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(se=D.instanceColor)),J===void 0||J.attribute!==se||se&&J.data!==se.data)return!0;q++}return a.attributesNum!==q||a.index!==L}function m(D,B,k,L){let W={},Z=B.attributes,q=0,ie=k.getAttributes();for(let Y in ie)if(ie[Y].location>=0){let J=Z[Y];J===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(J=D.instanceColor));let se={};se.attribute=J,J&&J.data&&(se.data=J.data),W[Y]=se,q++}a.attributes=W,a.attributesNum=q,a.index=L}function x(){let D=a.newAttributes;for(let B=0,k=D.length;B<k;B++)D[B]=0}function g(D){f(D,0)}function f(D,B){let k=a.newAttributes,L=a.enabledAttributes,W=a.attributeDivisors;k[D]=1,L[D]===0&&(r.enableVertexAttribArray(D),L[D]=1),W[D]!==B&&(r.vertexAttribDivisor(D,B),W[D]=B)}function _(){let D=a.newAttributes,B=a.enabledAttributes;for(let k=0,L=B.length;k<L;k++)B[k]!==D[k]&&(r.disableVertexAttribArray(k),B[k]=0)}function T(D,B,k,L,W,Z,q){q===!0?r.vertexAttribIPointer(D,B,k,W,Z):r.vertexAttribPointer(D,B,k,L,W,Z)}function y(D,B,k,L){x();let W=L.attributes,Z=k.getAttributes(),q=B.defaultAttributeValues;for(let ie in Z){let Y=Z[ie];if(Y.location>=0){let J=W[ie];if(J===void 0&&(ie==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),ie==="instanceColor"&&D.instanceColor&&(J=D.instanceColor)),J!==void 0){let se=J.normalized,Be=J.itemSize,Ye=e.get(J);if(Ye===void 0)continue;let $=Ye.buffer,fe=Ye.type,Ce=Ye.bytesPerElement,Ge=fe===r.INT||fe===r.UNSIGNED_INT||J.gpuType===Yc;if(J.isInterleavedBufferAttribute){let he=J.data,Pe=he.isInterleavedBuffer===!0?he.stride:he.itemSize,wt=J.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Ve=0;Ve<Y.locationSize;Ve++)f(Y.location+Ve,he.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ve=0;Ve<Y.locationSize;Ve++)g(Y.location+Ve);r.bindBuffer(r.ARRAY_BUFFER,$);for(let Ve=0;Ve<Y.locationSize;Ve++)T(Y.location+Ve,Be/Y.locationSize,fe,se,Pe*Ce,(wt+Be/Y.locationSize*Ve)*Ce,Ge)}else{if(J.isInstancedBufferAttribute){for(let he=0;he<Y.locationSize;he++)f(Y.location+he,J.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let he=0;he<Y.locationSize;he++)g(Y.location+he);r.bindBuffer(r.ARRAY_BUFFER,$);for(let he=0;he<Y.locationSize;he++)T(Y.location+he,Be/Y.locationSize,fe,se,Be*Ce,Be/Y.locationSize*he*Ce,Ge)}}else if(q!==void 0){let se=q[ie];if(se!==void 0)switch(se.length){case 2:r.vertexAttrib2fv(Y.location,se);break;case 3:r.vertexAttrib3fv(Y.location,se);break;case 4:r.vertexAttrib4fv(Y.location,se);break;default:r.vertexAttrib1fv(Y.location,se)}}}}_()}function w(){I();for(let D in i){let B=i[D];for(let k in B){let L=B[k];for(let W in L){let Z=L[W];for(let q in Z)h(Z[q].object),delete Z[q];delete L[W]}}delete i[D]}}function E(D){if(i[D.id]===void 0)return;let B=i[D.id];for(let k in B){let L=B[k];for(let W in L){let Z=L[W];for(let q in Z)h(Z[q].object),delete Z[q];delete L[W]}}delete i[D.id]}function v(D){for(let B in i){let k=i[B];for(let L in k){let W=k[L];if(W[D.id]===void 0)continue;let Z=W[D.id];for(let q in Z)h(Z[q].object),delete Z[q];delete W[D.id]}}}function b(D){for(let B in i){let k=i[B],L=D.isInstancedMesh===!0?D.id:0,W=k[L];if(W!==void 0){for(let Z in W){let q=W[Z];for(let ie in q)h(q[ie].object),delete q[ie];delete W[Z]}delete k[L],Object.keys(k).length===0&&delete i[B]}}}function I(){C(),n=!0,a!==s&&(a=s,c(a.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function dy(r,e,t){let i;function s(l){i=l}function a(l,c){r.drawArrays(i,l,c),t.update(c,i,1)}function n(l,c,h){h!==0&&(r.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,i,1)}this.setMode=s,this.render=a,this.renderInstances=n,this.renderMultiDraw=o}function py(r,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function n(v){return!(v!==Er&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let b=v===pi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==zi&&v!==dr&&!b&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(je("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),f=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),T=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=r.getParameter(r.MAX_SAMPLES),E=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:n,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:y,maxSamples:w,samples:E}}function fy(r){let e=this,t=null,i=0,s=!1,a=!1,n=new Sr,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,f=r.get(u);if(!s||m===null||m.length===0||a&&!g)a?h(null):c();else{let _=a?0:i,T=_*4,y=f.clippingState||null;l.value=y,y=h(m,d,T,p);for(let w=0;w!==T;++w)y[w]=t[w];f.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let f=p+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<f)&&(g=new Float32Array(f));for(let T=0,y=p;T!==x;++T,y+=4)n.copy(u[T]).applyMatrix4(_,o),n.normal.toArray(g,y),g[y+3]=n.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Wo=class extends si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new po(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Or(5,5,5),a=new Kt({name:"CubemapFromEquirect",uniforms:pa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Si,blending:ss});a.uniforms.tEquirect.value=t;let n=new qe(s,a),o=t.minFilter;return t.minFilter===as&&(t.minFilter=Fi),new sn(1,10,this).update(e,n),t.minFilter=o,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,s);e.setRenderTarget(a)}},xm=256,my=3,gy=20,Vm=256,Wm=16,vy=3,_y=new R,yy=new te,hn=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new sn(1,10,null),this._boxMesh=new qe(new Or(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){let{size:n=256,position:o=_y}=a,l=this._renderer;this._setSize(n);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(yy));let g=new sn(i,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=m,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xm,cm(e))}_fromTexture(e,t){e.mapping===ua||e.mapping===nn?this._setSize(e.image.length===0?xm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Mm(e,!1,!1),i=Math.log2(e)-my;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Mm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let n=e.width>>t;e.viewport.set(0,0,n,n),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ua||e.mapping===nn?(this._cubemapMaterial===null&&(this._cubemapMaterial=bm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=xy(),this._integrationMaterial=My());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Wm);for(let n=0;n<=i;n++){let o=r.lodToRoughness(n,i);if(n>i-vy)a.roughness.value=o,this._renderCube(e,n,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Vm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,n,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Sy());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(a,0,i)}};function Mm(r,e,t){return new Wo(r,{minFilter:as,generateMipmaps:e,type:pi,colorSpace:Kn,depthBuffer:t})}function Xo(r,e,t){return new Kt({name:r,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:Si,blending:ss,depthTest:!1,depthWrite:!1})}function xy(){return Xo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vm}u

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
	`)}function My(){return Xo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wm}},`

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
	`)}function Sy(){return Xo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gy}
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
	`)}function Sm(){return Xo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bm(){return Xo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function by(r){let e=new WeakMap,t=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?n(d):a(d)}function a(d){if(d&&d.isTexture){let p=d.mapping;if(p===Xc||p===jc)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new Wo(m.height);return x.fromEquirectangularTexture(r,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function n(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===Xc||p===jc,x=p===ua||p===nn;if(m||x){let g=t.get(d),f=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new hn(r)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return m&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new hn(r)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,p){return p===Xc?d.mapping=ua:p===jc&&(d.mapping=nn),d}function l(d){let p=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&p++;return p===m}function c(d){let p=d.target;p.removeEventListener("dispose",c);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Ty(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=r.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Qs("WebGLRenderer: "+i+" extension not supported."),s}}}function Ey(r,e,t,i){let s={},a=new WeakMap,n=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],n.unregister(m);let x=a.get(m);x&&(e.remove(x),a.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),n.register(x,x.id,x),t.memory.geometries++),x}function h(m){let x=m.attributes;for(let g in x)e.update(x[g],r.ARRAY_BUFFER)}function u(m){let x=m.index,g=m.attributes.position,f=0;if(g===void 0)return;let _=x!==null?x.array.length:g.array.length/3-1,T=g.count>=65535?ao:so,y=new T(Math.ceil(_/3)*6,1),w=y.array;if(x!==null){let v=x.array;f=x.version;for(let b=0,I=0;b<_;b+=3){let C=v[b+0],D=v[b+1],B=v[b+2];w[I++]=C,w[I++]=D,w[I++]=D,w[I++]=B,w[I++]=B,w[I++]=C}}else{f=g.version;for(let v=0,b=0;v<_;v+=3){let I=v+0,C=v+1,D=v+2;w[b++]=I,w[b++]=C,w[b++]=C,w[b++]=D,w[b++]=D,w[b++]=I}}y.version=f;let E=a.get(m);E&&e.remove(E),a.set(m,y)}function d(m){let x=a.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&u(m)}else u(m);return a.get(m)}function p(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function wy(r,e,t){let i;function s(u){i=u}let a,n;function o(u){a=u.type,n=u.bytesPerElement}function l(u,d){r.drawElements(i,d,a,u*n),t.update(d,i,1)}function c(u,d,p){p!==0&&(r.drawElementsInstanced(i,d,a,u*n,p),t.update(d,i,p))}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,a,u,0,p);let m=0;for(let x=0;x<p;x++)m+=d[x];t.update(m,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ay(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,n,o){switch(t.calls++,n){case r.TRIANGLES:t.triangles+=o*(a/3);break;case r.LINES:t.lines+=o*(a/2);break;case r.LINE_STRIP:t.lines+=o*(a-1);break;case r.LINE_LOOP:t.lines+=o*a;break;case r.POINTS:t.points+=o*a;break;default:Je("WebGLInfo: Unknown draw mode:",n);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Ry(r,e,t){let i=new WeakMap,s=new Ct;function a(n,o,l){let c=n.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let p=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",p)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],y=0;m===!0&&(y=1),x===!0&&(y=2),g===!0&&(y=3);let w=o.attributes.position.count*y,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let v=new Float32Array(w*E*4*u),b=new to(v,w,E,u);b.type=dr,b.needsUpdate=!0;let I=y*4;for(let C=0;C<u;C++){let D=f[C],B=_[C],k=T[C],L=w*E*4*C;for(let W=0;W<D.count;W++){let Z=W*I;m===!0&&(s.fromBufferAttribute(D,W),v[L+Z+0]=s.x,v[L+Z+1]=s.y,v[L+Z+2]=s.z,v[L+Z+3]=0),x===!0&&(s.fromBufferAttribute(B,W),v[L+Z+4]=s.x,v[L+Z+5]=s.y,v[L+Z+6]=s.z,v[L+Z+7]=0),g===!0&&(s.fromBufferAttribute(k,W),v[L+Z+8]=s.x,v[L+Z+9]=s.y,v[L+Z+10]=s.z,v[L+Z+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:b,size:new Q(w,E)},i.set(o,d),o.addEventListener("dispose",p)}if(n.isInstancedMesh===!0&&n.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",n.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(r,"morphTargetBaseInfluence",m),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:a}}function Cy(r,e,t,i,s){let a=new WeakMap;function n(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(a.get(d)!==h&&(e.update(d),a.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;a.get(p)!==h&&(p.update(),a.set(p,h))}return d}function o(){a=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:n,dispose:o}}var Py={[Co]:"LINEAR_TONE_MAPPING",[Po]:"REINHARD_TONE_MAPPING",[Lo]:"CINEON_TONE_MAPPING",[ha]:"ACES_FILMIC_TONE_MAPPING",[Do]:"AGX_TONE_MAPPING",[No]:"NEUTRAL_TONE_MAPPING",[Io]:"CUSTOM_TONE_MAPPING"};function Ly(r,e,t,i,s,a){let n=new si(e,t,{type:r,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Et;h.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let u=new Qa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new qe(h,u),p=new oa(-1,1,1,-1,0,1),m=null,x=null,g=!1,f,_=null,T=[],y=!1;this.setSize=function(w,E){n.setSize(w,E),o!==null&&o.setSize(w,E),l!==null&&l.setSize(w,E);for(let v=0;v<T.length;v++){let b=T[v];b.setSize&&b.setSize(w,E)}},this.setEffects=function(w){T=w,y=T.length>0&&T[0].isRenderPass===!0;let E=n.width,v=n.height;T.length>0&&o===null&&(o=new si(E,v,{type:pi,depthBuffer:!1,stencilBuffer:!1}),l=new si(E,v,{type:pi,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&T.some(I=>I.needsDepthTexture===!0);b!==(n.depthTexture!==null)&&(b===!0&&c===null&&(c=new ts(E,v),a===!0&&(c.format=ns,c.type=da)),n.dispose(),n.depthTexture=b?c:null,n.resolveDepthBuffer=b,n.storeMultisampledDepthBuffer=b);for(let I=0;I<T.length;I++){let C=T[I];C.setSize&&C.setSize(E,v),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,E){if(g||w.toneMapping===Fr&&T.length===0)return!1;if(_=E,E!==null){let v=E.width,b=E.height;(n.width!==v||n.height!==b)&&this.setSize(v,b)}return y===!1&&w.setRenderTarget(n),f=w.toneMapping,w.toneMapping=Fr,!0},this.hasRenderPass=function(){return y},this.end=function(w,E){w.toneMapping=f,g=!0;let v=n,b=o;for(let I=0;I<T.length;I++){let C=T[I];C.enabled!==!1&&(C.render(w,b,v,E),C.needsSwap!==!1&&(v=b,b=b===o?l:o))}if(m!==w.outputColorSpace||x!==w.toneMapping){m=w.outputColorSpace,x=w.toneMapping,u.defines={},pt.getTransfer(m)===Tt&&(u.defines.SRGB_TRANSFER="");let I=Py[x];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,w.setRenderTarget(_),w.render(d,p),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){n.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Xm=new Oi,jm=new ts(1,1),qm=new mo(1),Ym=new to,Zm=new dc,Jm=new po,Tm=[],Em=[],wm=new Float32Array(16),Am=new Float32Array(9),Rm=new Float32Array(4);function un(r,e,t){let i=r[0];if(i<=0||i>0)return r;let s=e*t,a=Tm[s];if(a===void 0&&(a=new Float32Array(s),Tm[s]=a),e!==0){i.toArray(a,0);for(let n=1,o=0;n!==e;++n)o+=t,r[n].toArray(a,o)}return a}function fi(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function mi(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Oh(r,e){let t=Em[e];t===void 0&&(t=new Int32Array(e),Em[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function Iy(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Dy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fi(t,e))return;r.uniform2fv(this.addr,e),mi(t,e)}}function Ny(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fi(t,e))return;r.uniform3fv(this.addr,e),mi(t,e)}}function Uy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fi(t,e))return;r.uniform4fv(this.addr,e),mi(t,e)}}function Oy(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(fi(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),mi(t,e)}else{if(fi(t,i))return;Rm.set(i),r.uniformMatrix2fv(this.addr,!1,Rm),mi(t,i)}}function Fy(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(fi(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),mi(t,e)}else{if(fi(t,i))return;Am.set(i),r.uniformMatrix3fv(this.addr,!1,Am),mi(t,i)}}function By(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(fi(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),mi(t,e)}else{if(fi(t,i))return;wm.set(i),r.uniformMatrix4fv(this.addr,!1,wm),mi(t,i)}}function zy(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Hy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fi(t,e))return;r.uniform2iv(this.addr,e),mi(t,e)}}function Gy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fi(t,e))return;r.uniform3iv(this.addr,e),mi(t,e)}}function ky(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fi(t,e))return;r.uniform4iv(this.addr,e),mi(t,e)}}function Vy(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Wy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fi(t,e))return;r.uniform2uiv(this.addr,e),mi(t,e)}}function Xy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fi(t,e))return;r.uniform3uiv(this.addr,e),mi(t,e)}}function jy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fi(t,e))return;r.uniform4uiv(this.addr,e),mi(t,e)}}function Fh(r){return r.version===0&&(r.compareFunction=Md,r.needsUpdate=!0),r}function qy(r,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s);let a;this.type===r.SAMPLER_2D_SHADOW?a=Fh(jm):a=Xm,t.setTexture2D(e||a,s)}function Yy(r,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Zm,s)}function Zy(r,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s);let a;this.type===r.SAMPLER_CUBE_SHADOW?a=Fh(qm):a=Jm,t.setTextureCube(e||a,s)}function Jy(r,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Ym,s)}function Ky(r){switch(r){case 5126:return Iy;case 35664:return Dy;case 35665:return Ny;case 35666:return Uy;case 35674:return Oy;case 35675:return Fy;case 35676:return By;case 5124:case 35670:return zy;case 35667:case 35671:return Hy;case 35668:case 35672:return Gy;case 35669:case 35673:return ky;case 5125:return Vy;case 36294:return Wy;case 36295:return Xy;case 36296:return jy;case 35678:case 36198:case 36298:case 36306:case 35682:return qy;case 35679:case 36299:case 36307:return Yy;case 35680:case 36300:case 36308:case 36293:return Zy;case 36289:case 36303:case 36311:case 36292:return Jy}}function $y(r,e){r.uniform1fv(this.addr,e)}function Qy(r,e){let t=un(e,this.size,2);r.uniform2fv(this.addr,t)}function ex(r,e){let t=un(e,this.size,3);r.uniform3fv(this.addr,t)}function tx(r,e){let t=un(e,this.size,4);r.uniform4fv(this.addr,t)}function ix(r,e){let t=un(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function rx(r,e){let t=un(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function sx(r,e){let t=un(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function ax(r,e){r.uniform1iv(this.addr,e)}function nx(r,e){r.uniform2iv(this.addr,e)}function ox(r,e){r.uniform3iv(this.addr,e)}function lx(r,e){r.uniform4iv(this.addr,e)}function cx(r,e){r.uniform1uiv(this.addr,e)}function hx(r,e){r.uniform2uiv(this.addr,e)}function ux(r,e){r.uniform3uiv(this.addr,e)}function dx(r,e){r.uniform4uiv(this.addr,e)}function px(r,e,t){let i=this.cache,s=e.length,a=Oh(t,s);fi(i,a)||(r.uniform1iv(this.addr,a),mi(i,a));let n;this.type===r.SAMPLER_2D_SHADOW?n=Fh(jm):n=Xm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||n,a[o])}function fx(r,e,t){let i=this.cache,s=e.length,a=Oh(t,s);fi(i,a)||(r.uniform1iv(this.addr,a),mi(i,a));for(let n=0;n!==s;++n)t.setTexture3D(e[n]||Zm,a[n])}function mx(r,e,t){let i=this.cache,s=e.length,a=Oh(t,s);fi(i,a)||(r.uniform1iv(this.addr,a),mi(i,a));let n;this.type===r.SAMPLER_CUBE_SHADOW?n=Fh(qm):n=Jm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||n,a[o])}function gx(r,e,t){let i=this.cache,s=e.length,a=Oh(t,s);fi(i,a)||(r.uniform1iv(this.addr,a),mi(i,a));for(let n=0;n!==s;++n)t.setTexture2DArray(e[n]||Ym,a[n])}function vx(r){switch(r){case 5126:return $y;case 35664:return Qy;case 35665:return ex;case 35666:return tx;case 35674:return ix;case 35675:return rx;case 35676:return sx;case 5124:case 35670:return ax;case 35667:case 35671:return nx;case 35668:case 35672:return ox;case 35669:case 35673:return lx;case 5125:return cx;case 36294:return hx;case 36295:return ux;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return px;case 35679:case 36299:case 36307:return fx;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}var Od=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ky(t.type)}},Fd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vx(t.type)}},Bd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let a=0,n=s.length;a!==n;++a){let o=s[a];o.setValue(e,t[o.id],i)}}},Nd=/(\w+)(\])?(\[|\.)?/g;function Cm(r,e){r.seq.push(e),r.map[e.id]=e}function _x(r,e,t){let i=r.name,s=i.length;for(Nd.lastIndex=0;;){let a=Nd.exec(i),n=Nd.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&n+2===s){Cm(t,c===void 0?new Od(o,r,e):new Fd(o,r,e));break}else{let h=t.map[o];h===void 0&&(h=new Bd(o),Cm(t,h)),t=h}}}var cn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let o=e.getActiveUniform(t,n),l=e.getUniformLocation(t,o.name);_x(o,l,this)}let s=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(n):a.push(n);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,i,s){let a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,n=t.length;a!==n;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,a=e.length;s!==a;++s){let n=e[s];n.id in t&&i.push(n)}return i}};function Pm(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var yx=37297,xx=0;function Mx(r,e){let t=r.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let n=s;n<a;n++){let o=n+1;i.push(`${o===e?">":" "} ${o}: ${t[n]}`)}return i.join(`
`)}var Lm=new it;function Sx(r){pt._getMatrix(Lm,pt.workingColorSpace,r);let e=`mat3( ${Lm.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(r)){case $n:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Im(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let n=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Mx(r.getShaderSource(e),n)}else return s}function bx(r,e){let t=Sx(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Tx={[Co]:"Linear",[Po]:"Reinhard",[Lo]:"Cineon",[ha]:"ACESFilmic",[Do]:"AgX",[No]:"Neutral",[Io]:"Custom"};function Ex(r,e){let t=Tx[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nh=new R;function wx(){pt.getLuminanceCoefficients(Nh);let r=Nh.x.toFixed(4),e=Nh.y.toFixed(4),t=Nh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ax(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vo).join(`
`)}function Rx(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Cx(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=r.getActiveAttrib(e,s),n=a.name,o=1;a.type===r.FLOAT_MAT2&&(o=2),a.type===r.FLOAT_MAT3&&(o=3),a.type===r.FLOAT_MAT4&&(o=4),t[n]={type:a.type,location:r.getAttribLocation(e,n),locationSize:o}}return t}function Vo(r){return r!==""}function Dm(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Nm(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Px=/^[ \t]*#include +<([\w\d./]+)>/gm;function zd(r){return r.replace(Px,Lx)}function Lx(r,e){let t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return zd(t)}var Ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Um(r){return r.replace(Ix,Dx)}function Dx(r,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Om(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Nx={[la]:"SHADOWMAP_TYPE_PCF",[an]:"SHADOWMAP_TYPE_VSM"};function Ux(r){return Nx[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ox={[nn]:"ENVMAP_MODE_REFRACTION"};function Fx(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Ox[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Bx={[ud]:"ENVMAP_BLENDING_MULTIPLY",[Yf]:"ENVMAP_BLENDING_MIX",[Zf]:"ENVMAP_BLENDING_ADD"};function zx(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Bx[r.combine]||"ENVMAP_BLENDING_NONE"}function Hx(r,e,t,i){let s=r.getContext(),a=t.defines,n=t.vertexShader,o=t.fragmentShader,l=Ux(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Fx(t),u=zx(t),d=Ax(t),p=Rx(a),m=s.createProgram(),x,g,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Vo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Vo).join(`
`),g.length>0&&(g+=`
`)):(x=[Om(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vo).join(`
`),g=[Om(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fr?"#define TONE_MAPPING":"",t.toneMapping!==Fr?ht.tonemapping_pars_fragment:"",t.toneMapping!==Fr?Ex("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,bx("linearToOutputTexel",t.outputColorSpace),wx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vo).join(`
`)),n=zd(n),n=Dm(n,t),n=Nm(n,t),o=zd(o),o=Dm(o,t),o=Nm(o,t),n=Um(n),o=Um(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===bd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=f+x+n,T=f+g+o,y=Pm(s,s.VERTEX_SHADER,_),w=Pm(s,s.FRAGMENT_SHADER,T);s.attachShader(m,y),s.attachShader(m,w),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(C){if(r.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",B=s.getShaderInfoLog(y)||"",k=s.getShaderInfoLog(w)||"",L=D.trim(),W=B.trim(),Z=k.trim(),q=!0,ie=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(q=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(s,m,y,w);else{let Y=Im(s,y,"vertex"),J=Im(s,w,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+Y+`
`+J)}else L!==""?je("WebGLProgram: Program Info Log:",L):(W===""||Z==="")&&(ie=!1);ie&&(C.diagnostics={runnable:q,programLog:L,vertexShader:{log:W,prefix:x},fragmentShader:{log:Z,prefix:g}})}s.deleteShader(y),s.deleteShader(w),v=new cn(s,m),b=Cx(s,m)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,yx)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xx++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=w,this}var Gx=0,Hd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Gd(e),t.set(e,i)),i}},Gd=class{constructor(e){this.id=Gx++,this.code=e,this.usedTimes=0}};function kx(r){return r===Ls||r===Ho||r===Go}function Vx(r,e,t,i,s,a){let n=new io,o=new Hd,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,b,I,C,D,B){let k=C.fog,L=D.geometry,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,Z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,q=e.get(v.envMap||W,Z),ie=d[v.type],Y=i.precision;v.precision!==null&&(Y=i.getMaxPrecision(v.precision),Y!==v.precision&&je("WebGLProgram.getParameters:",v.precision,"not supported, using",Y,"instead."));let J=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,se=J!==void 0?J.length:0,Be=0;L.morphAttributes.position!==void 0&&(Be=1),L.morphAttributes.normal!==void 0&&(Be=2),L.morphAttributes.color!==void 0&&(Be=3);let Ye,$,fe,Ce;if(ie){let Ae=zr[ie];Ye=Ae.vertexShader,$=Ae.fragmentShader}else{Ye=v.vertexShader,$=v.fragmentShader;let Ae=o.getVertexShaderStage(v),Ht=o.getFragmentShaderStage(v);o.update(v,Ae,Ht),fe=Ae.id,Ce=Ht.id}let Ge=r.getRenderTarget(),he=r.state.buffers.depth.getReversed(),Pe=D.isInstancedMesh===!0,wt=D.isBatchedMesh===!0,Ve=!!v.map,$e=!!v.matcap,ae=!!q,ce=ae&&q.isPMREMTexture===!0,ue=!!v.aoMap,Te=!!v.lightMap,we=!!v.bumpMap&&v.wireframe===!1,Ue=!!v.normalMap,tt=!!v.displacementMap,at=!!v.emissiveMap,mt=!!v.metalnessMap,yt=!!v.roughnessMap,zt=v.anisotropy>0,O=v.clearcoat>0,Ut=v.diffuseRoughness>0,Lt=v.dispersion>0,It=v.retroreflectivity>0,pe=v.iridescence>0,ii=v.sheen>0,We=v.transmission>0,Qe=zt&&!!v.anisotropyMap,A=O&&!!v.clearcoatMap,M=O&&!!v.clearcoatNormalMap,G=O&&!!v.clearcoatRoughnessMap,ne=Ut&&!!v.diffuseRoughnessMap,K=pe&&!!v.iridescenceMap,ye=pe&&!!v.iridescenceThicknessMap,me=ii&&!!v.sheenColorMap,F=ii&&!!v.sheenRoughnessMap,ee=!!v.specularMap,Ee=!!v.specularColorMap,P=!!v.specularIntensityMap,j=We&&!!v.transmissionMap,re=We&&!!v.thicknessMap,le=!!v.gradientMap,ge=!!v.alphaMap,de=v.alphaTest>0,He=!!v.alphaHash,ve=!!v.extensions,De=Fr;v.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(De=r.toneMapping);let Ze=ce?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,gt={shaderID:ie,shaderType:v.type,shaderName:v.name,vertexShader:Ye,fragmentShader:$,defines:v.defines,customVertexShaderID:fe,customFragmentShaderID:Ce,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Y,batching:wt,batchingColor:wt&&D._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&D.instanceColor!==null,instancingMorph:Pe&&D.morphTexture!==null,outputColorSpace:Ge===null?r.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ve,matcap:$e,envMap:ae,envMapMode:ae&&q.mapping,envMapPMREM:ce,envMapMaxLod:ce?Ze.length-1:null,envMapSize:ce?Ze[0].width:null,aoMap:ue,lightMap:Te,bumpMap:we,normalMap:Ue,displacementMap:tt,emissiveMap:at,normalMapObjectSpace:Ue&&v.normalMapType===$f,normalMapTangentSpace:Ue&&v.normalMapType===Lh,packedNormalMap:Ue&&v.normalMapType===Lh&&kx(v.normalMap.format),metalnessMap:mt,roughnessMap:yt,anisotropy:zt,anisotropyMap:Qe,clearcoat:O,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:G,diffuseRoughness:Ut,diffuseRoughnessMap:ne,dispersion:Lt,retroreflection:It,iridescence:pe,iridescenceMap:K,iridescenceThicknessMap:ye,sheen:ii,sheenColorMap:me,sheenRoughnessMap:F,specularMap:ee,specularColorMap:Ee,specularIntensityMap:P,transmission:We,transmissionMap:j,thicknessMap:re,gradientMap:le,opaque:v.transparent===!1&&v.blending===Ps&&v.alphaToCoverage===!1,alphaMap:ge,alphaTest:de,alphaHash:He,combine:v.combine,mapUv:Ve&&p(v.map.channel),aoMapUv:ue&&p(v.aoMap.channel),lightMapUv:Te&&p(v.lightMap.channel),bumpMapUv:we&&p(v.bumpMap.channel),normalMapUv:Ue&&p(v.normalMap.channel),displacementMapUv:tt&&p(v.displacementMap.channel),emissiveMapUv:at&&p(v.emissiveMap.channel),metalnessMapUv:mt&&p(v.metalnessMap.channel),roughnessMapUv:yt&&p(v.roughnessMap.channel),anisotropyMapUv:Qe&&p(v.anisotropyMap.channel),clearcoatMapUv:A&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:K&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:me&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:F&&p(v.sheenRoughnessMap.channel),specularMapUv:ee&&p(v.specularMap.channel),specularColorMapUv:Ee&&p(v.specularColorMap.channel),specularIntensityMapUv:P&&p(v.specularIntensityMap.channel),transmissionMapUv:j&&p(v.transmissionMap.channel),thicknessMapUv:re&&p(v.thicknessMap.channel),alphaMapUv:ge&&p(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ue||zt),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(Ve||ge),fog:!!k,useFog:v.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&Ue===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:he,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Be,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:B.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:De,decodeVideoTexture:Ve&&v.map.isVideoTexture===!0&&pt.getTransfer(v.map.colorSpace)===Tt,decodeVideoTextureEmissive:at&&v.emissiveMap.isVideoTexture===!0&&pt.getTransfer(v.emissiveMap.colorSpace)===Tt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Vt,flipSided:v.side===Si,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ve&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&v.extensions.multiDraw===!0||wt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt}function x(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)b.push(I),b.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(g(b,v),f(b,v),b.push(r.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function g(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function f(v,b){n.disableAll(),b.instancing&&n.enable(0),b.instancingColor&&n.enable(1),b.instancingMorph&&n.enable(2),b.matcap&&n.enable(3),b.envMap&&n.enable(4),b.normalMapObjectSpace&&n.enable(5),b.normalMapTangentSpace&&n.enable(6),b.clearcoat&&n.enable(7),b.iridescence&&n.enable(8),b.alphaTest&&n.enable(9),b.vertexColors&&n.enable(10),b.vertexAlphas&&n.enable(11),b.vertexUv1s&&n.enable(12),b.vertexUv2s&&n.enable(13),b.vertexUv3s&&n.enable(14),b.vertexTangents&&n.enable(15),b.anisotropy&&n.enable(16),b.alphaHash&&n.enable(17),b.batching&&n.enable(18),b.dispersion&&n.enable(19),b.retroreflection&&n.enable(24),b.diffuseRoughness&&n.enable(25),b.batchingColor&&n.enable(20),b.gradientMap&&n.enable(21),b.packedNormalMap&&n.enable(22),b.vertexNormals&&n.enable(23),v.push(n.mask),n.disableAll(),b.fog&&n.enable(0),b.useFog&&n.enable(1),b.flatShading&&n.enable(2),b.logarithmicDepthBuffer&&n.enable(3),b.reversedDepthBuffer&&n.enable(4),b.skinning&&n.enable(5),b.morphTargets&&n.enable(6),b.morphNormals&&n.enable(7),b.morphColors&&n.enable(8),b.premultipliedAlpha&&n.enable(9),b.shadowMapEnabled&&n.enable(10),b.doubleSided&&n.enable(11),b.flipSided&&n.enable(12),b.useDepthPacking&&n.enable(13),b.dithering&&n.enable(14),b.transmission&&n.enable(15),b.sheen&&n.enable(16),b.opaque&&n.enable(17),b.pointsUvs&&n.enable(18),b.decodeVideoTexture&&n.enable(19),b.decodeVideoTextureEmissive&&n.enable(20),b.alphaToCoverage&&n.enable(21),b.numLightProbeGrids>0&&n.enable(22),b.hasPositionAttribute&&n.enable(23),v.push(n.mask)}function _(v){let b=d[v.type],I;if(b){let C=zr[b];I=ls.clone(C.uniforms)}else I=v.uniforms;return I}function T(v,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new Hx(r,b,v,s),c.push(I),h.set(b,I)),I}function y(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:T,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:E}}function Wx(){let r=new WeakMap;function e(n){return r.has(n)}function t(n){let o=r.get(n);return o===void 0&&(o={},r.set(n,o)),o}function i(n){r.delete(n)}function s(n,o,l){r.get(n)[o]=l}function a(){r=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function Xx(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Fm(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Bm(){let r=[],e=0,t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function n(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,m,x,g,f){let _=r[e];return _===void 0?(_={id:d.id,object:d,geometry:p,material:m,materialVariant:n(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:f},r[e]=_):(_.id=d.id,_.object=d,_.geometry=p,_.material=m,_.materialVariant=n(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=g,_.group=f),e++,_}function l(d,p,m,x,g,f,_){_.reversedDepth===!0&&(g=-g);let T=o(d,p,m,x,g,f);m.transmission>0?i.push(T):m.transparent===!0?s.push(T):t.push(T)}function c(d,p,m,x,g,f){let _=o(d,p,m,x,g,f);m.transmission>0?i.unshift(_):m.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,p){t.length>1&&t.sort(d||Xx),i.length>1&&i.sort(p||Fm),s.length>1&&s.sort(p||Fm)}function u(){for(let d=e,p=r.length;d<p;d++){let m=r[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:u,sort:h}}function jx(){let r=new WeakMap;function e(i,s){let a=r.get(i),n;return a===void 0?(n=new Bm,r.set(i,[n])):s>=a.length?(n=new Bm,a.push(n)):n=a[s],n}function t(){r=new WeakMap}return{get:e,dispose:t}}function qx(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new te};break;case"SpotLight":t={position:new R,direction:new R,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new te,groundColor:new te};break;case"RectAreaLight":t={color:new te,position:new R,halfWidth:new R,halfHeight:new R};break}return r[e.id]=t,t}}}function Yx(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var Zx=0;function Jx(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Kx(r){let e=new qx,t=Yx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new R);let s=new R,a=new ot,n=new ot;function o(c){let h=0,u=0,d=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let p=0,m=0,x=0,g=0,f=0,_=0,T=0,y=0,w=0,E=0,v=0,b=0,I=0,C=0;c.sort(Jx);for(let B=0,k=c.length;B<k;B++){let L=c[B],W=L.color,Z=L.intensity,q=L.distance,ie=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ls?ie=L.shadow.map.texture:ie=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=W.r*Z,u+=W.g*Z,d+=W.b*Z;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(L.sh.coefficients[Y],Z);C++}else if(L.isSunLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,se=t.get(L);se.shadowIntensity=J.intensity,se.shadowBias=J.bias,se.shadowNormalBias=J.normalBias,se.shadowRadius=J.radius,se.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[m]=se,i.sunShadowMap[m]=ie;let Be=J.getViewportCount();for(let Ye=0;Ye<Be;Ye++)i.sunShadowMatrix[x+Ye]=J.getMatrix(Ye),i.sunShadowCascade[x+Ye]=J._cascadeData[Ye];x+=Be,m++}i.sun[p]=Y,p++}else if(L.isDirectionalLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,se=t.get(L);se.shadowIntensity=J.intensity,se.shadowBias=J.bias,se.shadowNormalBias=J.normalBias,se.shadowRadius=J.radius,se.shadowMapSize=J.mapSize,i.directionalShadow[g]=se,i.directionalShadowMap[g]=ie,i.directionalShadowMatrix[g]=L.shadow.matrix,w++}i.directional[g]=Y,g++}else if(L.isSpotLight){let Y=e.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(W).multiplyScalar(Z),Y.distance=q,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,i.spot[_]=Y;let J=L.shadow;if(L.map&&(i.spotLightMap[b]=L.map,b++,J.updateMatrices(L),L.castShadow&&I++),i.spotLightMatrix[_]=J.matrix,L.castShadow){let se=t.get(L);se.shadowIntensity=J.intensity,se.shadowBias=J.bias,se.shadowNormalBias=J.normalBias,se.shadowRadius=J.radius,se.shadowMapSize=J.mapSize,i.spotShadow[_]=se,i.spotShadowMap[_]=ie,v++}_++}else if(L.isRectAreaLight){let Y=e.get(L);Y.color.copy(W).multiplyScalar(Z),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),i.rectArea[T]=Y,T++}else if(L.isPointLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){let J=L.shadow,se=t.get(L);se.shadowIntensity=J.intensity,se.shadowBias=J.bias,se.shadowNormalBias=J.normalBias,se.shadowRadius=J.radius,se.shadowMapSize=J.mapSize,se.shadowCameraNear=J.camera.near,se.shadowCameraFar=J.camera.far,i.pointShadow[f]=se,i.pointShadowMap[f]=ie,i.pointShadowMatrix[f]=L.shadow.matrix,E++}i.point[f]=Y,f++}else if(L.isHemisphereLight){let Y=e.get(L);Y.skyColor.copy(L.color).multiplyScalar(Z),Y.groundColor.copy(L.groundColor).multiplyScalar(Z),i.hemi[y]=Y,y++}}T>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let D=i.hash;(D.sunLength!==p||D.directionalLength!==g||D.pointLength!==f||D.spotLength!==_||D.rectAreaLength!==T||D.hemiLength!==y||D.numSunShadows!==m||D.numDirectionalShadows!==w||D.numPointShadows!==E||D.numSpotShadows!==v||D.numSpotMaps!==b||D.numLightProbes!==C)&&(i.sun.length=p,i.directional.length=g,i.spot.length=_,i.rectArea.length=T,i.point.length=f,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+b-I,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=C,D.sunLength=p,D.directionalLength=g,D.pointLength=f,D.spotLength=_,D.rectAreaLength=T,D.hemiLength=y,D.numSunShadows=m,D.numDirectionalShadows=w,D.numPointShadows=E,D.numSpotShadows=v,D.numSpotMaps=b,D.numLightProbes=C,i.version=Zx++)}function l(c,h){let u=0,d=0,p=0,m=0,x=0,g=0,f=h.matrixWorldInverse;for(let _=0,T=c.length;_<T;_++){let y=c[_];if(y.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(f),u++}else if(y.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),d++}else if(y.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),m++}else if(y.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),n.identity(),a.copy(y.matrixWorld),a.premultiply(f),n.extractRotation(a),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(n),w.halfHeight.applyMatrix4(n),x++}else if(y.isPointLight){let w=i.point[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),p++}else if(y.isHemisphereLight){let w=i.hemi[g];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(f),g++}}}return{setup:o,setupView:l,state:i}}function zm(r){let e=new Kx(r),t=[],i=[],s=[];function a(u){h.camera=u,t.length=0,i.length=0,s.length=0}function n(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:l,setupLightsView:c,pushLight:n,pushShadow:o}}function $x(r){let e=new WeakMap;function t(s,a=0){let n=e.get(s),o;return n===void 0?(o=new zm(r),e.set(s,[o])):a>=n.length?(o=new zm(r),n.push(o)):o=n[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eM=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,tM=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],iM=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],Hm=new ot,ko=new R,Ud=new R;function rM(r,e,t){let i=new es,s=new Q,a=new Q,n=new Ct,o=new Lc,l=new Ic,c={},h=t.maxTextureSize,u={[Cs]:Si,[Si]:Cs,[Vt]:Vt},d=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q},radius:{value:4}},vertexShader:Qx,fragmentShader:eM}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Et;m.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new qe(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=la;let f=this.type;this.render=function(E,v,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Cf&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=la);let I=r.getRenderTarget(),C=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),B=r.state;B.setBlending(ss),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let k=f!==this.type;k&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(W=>W.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,W=E.length;L<W;L++){let Z=E[L],q=Z.shadow;if(q===void 0){je("WebGLShadowMap:",Z,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ie=q.getFrameExtents();s.multiply(ie),a.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/ie.x),s.x=a.x*ie.x,q.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/ie.y),s.y=a.y*ie.y,q.mapSize.y=a.y));let Y=r.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Y,q.map===null||k===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===an){if(Z.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new si(s.x,s.y,{format:Ls,type:pi,minFilter:Fi,magFilter:Fi,generateMipmaps:!1}),q.map.texture.name=Z.name+".shadowMap",q.map.depthTexture=new ts(s.x,s.y,dr),q.map.depthTexture.name=Z.name+".shadowMapDepth",q.map.depthTexture.format=$r,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=_i,q.map.depthTexture.magFilter=_i}else Z.isPointLight?(q.map=new Wo(s.x),q.map.depthTexture=new mo(s.x,Tr)):(q.map=new si(s.x,s.y),q.map.depthTexture=new ts(s.x,s.y,Tr)),q.map.depthTexture.name=Z.name+".shadowMap",q.map.depthTexture.format=$r,this.type===la?(q.map.depthTexture.compareFunction=Y?xd:yd,q.map.depthTexture.minFilter=Fi,q.map.depthTexture.magFilter=Fi):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=_i,q.map.depthTexture.magFilter=_i);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let J=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();Z.isPointLight!==!0&&q.updateMatrices(Z,b);let se=q.camera.layers.mask&4294967294?q.camera.layers:b.layers;for(let Be=0;Be<J;Be++){let Ye=q.getCamera(Be);if(Z.isPointLight){let $=q.camera,fe=q.matrix,Ce=Z.distance||$.far;Ce!==$.far&&($.far=Ce,$.updateProjectionMatrix()),ko.setFromMatrixPosition(Z.matrixWorld),$.position.copy(ko),Ud.copy($.position),Ud.add(tM[Be]),$.up.copy(iM[Be]),$.lookAt(Ud),$.updateMatrixWorld(),fe.makeTranslation(-ko.x,-ko.y,-ko.z),Hm.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Hm,$.coordinateSystem,$.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)r.setRenderTarget(q.map,Be),r.clear();else{Be===0&&(r.setRenderTarget(q.map),r.clear());let $=q.getViewport(Be);n.set(a.x*$.x,a.y*$.y,a.x*$.z,a.y*$.w),B.viewport(n)}i=q.getFrustum(Be),y(v,b,Ye,Z,se,this.type)}q.isPointLightShadow!==!0&&this.type===an&&_(q,b),q.needsUpdate=!1}f=this.type,g.needsUpdate=!1,r.setRenderTarget(I,C,D)};function _(E,v){let b=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new si(s.x,s.y,{format:Ls,type:pi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(v,null,b,d,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(v,null,b,p,x,null)}function T(E,v,b,I){let C=null,D=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)C=D;else if(C=b.isPointLight===!0?l:o,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let B=C.uuid,k=v.uuid,L=c[B];L===void 0&&(L={},c[B]=L);let W=L[k];W===void 0&&(W=C.clone(),L[k]=W,v.addEventListener("dispose",w)),C=W}if(C.visible=v.visible,C.wireframe=v.wireframe,I===an?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:u[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let B=r.properties.get(C);B.light=b}return C}function y(E,v,b,I,C,D){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===an)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let k=e.update(E),L=E.material;if(Array.isArray(L)){let W=k.groups;for(let Z=0,q=W.length;Z<q;Z++){let ie=W[Z],Y=L[ie.materialIndex];if(Y&&Y.visible){let J=T(E,Y,I,D);E.onBeforeShadow(r,E,v,b,k,J,ie),r.renderBufferDirect(b,null,k,J,E,ie),E.onAfterShadow(r,E,v,b,k,J,ie)}}}else if(L.visible){let W=T(E,L,I,D);E.onBeforeShadow(r,E,v,b,k,W,null),r.renderBufferDirect(b,null,k,W,E,null),E.onAfterShadow(r,E,v,b,k,W,null)}}let B=E.children;for(let k=0,L=B.length;k<L;k++)y(B[k],v,b,I,C,D)}function w(E){E.target.removeEventListener("dispose",w);for(let v in c){let b=c[v],I=E.target.uuid;I in b&&(b[I].dispose(),delete b[I])}}}function sM(r,e){function t(){let P=!1,j=new Ct,re=null,le=new Ct(0,0,0,0);return{setMask:function(ge){re!==ge&&!P&&(r.colorMask(ge,ge,ge,ge),re=ge)},setLocked:function(ge){P=ge},setClear:function(ge,de,He,ve,De){De===!0&&(ge*=ve,de*=ve,He*=ve),j.set(ge,de,He,ve),le.equals(j)===!1&&(r.clearColor(ge,de,He,ve),le.copy(j))},reset:function(){P=!1,re=null,le.set(-1,0,0,0)}}}function i(){let P=!1,j=!1,re=null,le=null,ge=null;return{setReversed:function(de){if(j!==de){let He=e.get("EXT_clip_control");de?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),j=de;let ve=ge;ge=null,this.setClear(ve)}},getReversed:function(){return j},setTest:function(de){de?he(r.DEPTH_TEST):Pe(r.DEPTH_TEST)},setMask:function(de){re!==de&&!P&&(r.depthMask(de),re=de)},setFunc:function(de){if(j&&(de=lm[de]),le!==de){switch(de){case Ql:r.depthFunc(r.NEVER);break;case ec:r.depthFunc(r.ALWAYS);break;case tc:r.depthFunc(r.LESS);break;case Ga:r.depthFunc(r.LEQUAL);break;case ic:r.depthFunc(r.EQUAL);break;case rc:r.depthFunc(r.GEQUAL);break;case sc:r.depthFunc(r.GREATER);break;case ac:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}le=de}},setLocked:function(de){P=de},setClear:function(de){ge!==de&&(ge=de,j&&(de=1-de),r.clearDepth(de))},reset:function(){P=!1,re=null,le=null,ge=null,j=!1}}}function s(){let P=!1,j=null,re=null,le=null,ge=null,de=null,He=null,ve=null,De=null;return{setTest:function(Ze){P||(Ze?he(r.STENCIL_TEST):Pe(r.STENCIL_TEST))},setMask:function(Ze){j!==Ze&&!P&&(r.stencilMask(Ze),j=Ze)},setFunc:function(Ze,gt,Ae){(re!==Ze||le!==gt||ge!==Ae)&&(r.stencilFunc(Ze,gt,Ae),re=Ze,le=gt,ge=Ae)},setOp:function(Ze,gt,Ae){(de!==Ze||He!==gt||ve!==Ae)&&(r.stencilOp(Ze,gt,Ae),de=Ze,He=gt,ve=Ae)},setLocked:function(Ze){P=Ze},setClear:function(Ze){De!==Ze&&(r.clearStencil(Ze),De=Ze)},reset:function(){P=!1,j=null,re=null,le=null,ge=null,de=null,He=null,ve=null,De=null}}}let a=new t,n=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,m=[],x=null,g=!1,f=null,_=null,T=null,y=null,w=null,E=null,v=null,b=new te(0,0,0),I=0,C=!1,D=null,B=null,k=null,L=null,W=null,Z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ie=0,Y=r.getParameter(r.VERSION);Y.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(Y)[1]),q=ie>=1):Y.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),q=ie>=2);let J=null,se={},Be=r.getParameter(r.SCISSOR_BOX),Ye=r.getParameter(r.VIEWPORT),$=new Ct().fromArray(Be),fe=new Ct().fromArray(Ye);function Ce(P,j,re,le){let ge=new Uint8Array(4),de=r.createTexture();r.bindTexture(P,de),r.texParameteri(P,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(P,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let He=0;He<re;He++)P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY?r.texImage3D(j,0,r.RGBA,1,1,le,0,r.RGBA,r.UNSIGNED_BYTE,ge):r.texImage2D(j+He,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ge);return de}let Ge={};Ge[r.TEXTURE_2D]=Ce(r.TEXTURE_2D,r.TEXTURE_2D,1),Ge[r.TEXTURE_CUBE_MAP]=Ce(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[r.TEXTURE_2D_ARRAY]=Ce(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ge[r.TEXTURE_3D]=Ce(r.TEXTURE_3D,r.TEXTURE_3D,1,1),a.setClear(0,0,0,1),n.setClear(1),o.setClear(0),he(r.DEPTH_TEST),n.setFunc(Ga),we(!1),Ue(nd),he(r.CULL_FACE),ue(ss);function he(P){h[P]!==!0&&(r.enable(P),h[P]=!0)}function Pe(P){h[P]!==!1&&(r.disable(P),h[P]=!1)}function wt(P,j){return d[P]!==j?(r.bindFramebuffer(P,j),d[P]=j,P===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=j),P===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=j),!0):!1}function Ve(P,j){let re=m,le=!1;if(P){re=p.get(j),re===void 0&&(re=[],p.set(j,re));let ge=P.textures;if(re.length!==ge.length||re[0]!==r.COLOR_ATTACHMENT0){for(let de=0,He=ge.length;de<He;de++)re[de]=r.COLOR_ATTACHMENT0+de;re.length=ge.length,le=!0}}else re[0]!==r.BACK&&(re[0]=r.BACK,le=!0);le&&r.drawBuffers(re)}function $e(P){return x!==P?(r.useProgram(P),x=P,!0):!1}let ae={[ca]:r.FUNC_ADD,[Lf]:r.FUNC_SUBTRACT,[If]:r.FUNC_REVERSE_SUBTRACT};ae[Df]=r.MIN,ae[Nf]=r.MAX;let ce={[Uf]:r.ZERO,[Of]:r.ONE,[Ff]:r.SRC_COLOR,[cd]:r.SRC_ALPHA,[Vf]:r.SRC_ALPHA_SATURATE,[Gf]:r.DST_COLOR,[zf]:r.DST_ALPHA,[Bf]:r.ONE_MINUS_SRC_COLOR,[hd]:r.ONE_MINUS_SRC_ALPHA,[kf]:r.ONE_MINUS_DST_COLOR,[Hf]:r.ONE_MINUS_DST_ALPHA,[Wf]:r.CONSTANT_COLOR,[Xf]:r.ONE_MINUS_CONSTANT_COLOR,[jf]:r.CONSTANT_ALPHA,[qf]:r.ONE_MINUS_CONSTANT_ALPHA};function ue(P,j,re,le,ge,de,He,ve,De,Ze){if(P===ss){g===!0&&(Pe(r.BLEND),g=!1);return}if(g===!1&&(he(r.BLEND),g=!0),P!==Pf){if(P!==f||Ze!==C){if((_!==ca||w!==ca)&&(r.blendEquation(r.FUNC_ADD),_=ca,w=ca),Ze)switch(P){case Ps:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case vt:r.blendFunc(r.ONE,r.ONE);break;case od:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ld:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Je("WebGLState: Invalid blending: ",P);break}else switch(P){case Ps:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case vt:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case od:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ld:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",P);break}T=null,y=null,E=null,v=null,b.set(0,0,0),I=0,f=P,C=Ze}return}ge=ge||j,de=de||re,He=He||le,(j!==_||ge!==w)&&(r.blendEquationSeparate(ae[j],ae[ge]),_=j,w=ge),(re!==T||le!==y||de!==E||He!==v)&&(r.blendFuncSeparate(ce[re],ce[le],ce[de],ce[He]),T=re,y=le,E=de,v=He),(ve.equals(b)===!1||De!==I)&&(r.blendColor(ve.r,ve.g,ve.b,De),b.copy(ve),I=De),f=P,C=!1}function Te(P,j){P.side===Vt?Pe(r.CULL_FACE):he(r.CULL_FACE);let re=P.side===Si;j&&(re=!re),we(re),P.blending===Ps&&P.transparent===!1?ue(ss):ue(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),n.setFunc(P.depthFunc),n.setTest(P.depthTest),n.setMask(P.depthWrite),a.setMask(P.colorWrite);let le=P.stencilWrite;o.setTest(le),le&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),at(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?he(r.SAMPLE_ALPHA_TO_COVERAGE):Pe(r.SAMPLE_ALPHA_TO_COVERAGE)}function we(P){D!==P&&(P?r.frontFace(r.CW):r.frontFace(r.CCW),D=P)}function Ue(P){P!==Af?(he(r.CULL_FACE),P!==B&&(P===nd?r.cullFace(r.BACK):P===Rf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Pe(r.CULL_FACE),B=P}function tt(P){P!==k&&(q&&r.lineWidth(P),k=P)}function at(P,j,re){P?(he(r.POLYGON_OFFSET_FILL),(L!==j||W!==re)&&(L=j,W=re,n.getReversed()&&(j=-j,re=-re),r.polygonOffset(j,re))):Pe(r.POLYGON_OFFSET_FILL)}function mt(P){P?he(r.SCISSOR_TEST):Pe(r.SCISSOR_TEST)}function yt(P){P===void 0&&(P=r.TEXTURE0+Z-1),J!==P&&(r.activeTexture(P),J=P)}function zt(P,j,re){re===void 0&&(J===null?re=r.TEXTURE0+Z-1:re=J);let le=se[re];le===void 0&&(le={type:void 0,texture:void 0},se[re]=le),(le.type!==P||le.texture!==j)&&(J!==re&&(r.activeTexture(re),J=re),r.bindTexture(P,j||Ge[P]),le.type=P,le.texture=j)}function O(){let P=se[J];P!==void 0&&P.type!==void 0&&(r.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Ut(){try{r.compressedTexImage2D(...arguments)}catch(P){Je("WebGLState:",P)}}function Lt(){try{r.compressedTexImage3D(...arguments)}catch(P){Je("WebGLState:",P)}}function It(){try{r.texSubImage2D(...arguments)}catch(P){Je("WebGLState:",P)}}function pe(){try{r.texSubImage3D(...arguments)}catch(P){Je("WebGLState:",P)}}function ii(){try{r.compressedTexSubImage2D(...arguments)}catch(P){Je("WebGLState:",P)}}function We(){try{r.compressedTexSubImage3D(...arguments)}catch(P){Je("WebGLState:",P)}}function Qe(){try{r.texStorage2D(...arguments)}catch(P){Je("WebGLState:",P)}}function A(){try{r.texStorage3D(...arguments)}catch(P){Je("WebGLState:",P)}}function M(){try{r.texImage2D(...arguments)}catch(P){Je("WebGLState:",P)}}function G(){try{r.texImage3D(...arguments)}catch(P){Je("WebGLState:",P)}}function ne(P){return u[P]!==void 0?u[P]:r.getParameter(P)}function K(P,j){u[P]!==j&&(r.pixelStorei(P,j),u[P]=j)}function ye(P){$.equals(P)===!1&&(r.scissor(P.x,P.y,P.z,P.w),$.copy(P))}function me(P){fe.equals(P)===!1&&(r.viewport(P.x,P.y,P.z,P.w),fe.copy(P))}function F(P,j){let re=c.get(j);re===void 0&&(re=new WeakMap,c.set(j,re));let le=re.get(P);le===void 0&&(le=r.getUniformBlockIndex(j,P.name),r.uniformBlockBinding(j,le,le),re.set(P,le))}function ee(P,j,re){let le=c.get(j).get(P);l[le]!==re&&(r.bindBufferBase(r.UNIFORM_BUFFER,le,re),l[le]=re)}function Ee(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},u={},J=null,se={},d={},l={},p=new WeakMap,m=[],x=null,g=!1,f=null,_=null,T=null,y=null,w=null,E=null,v=null,b=new te(0,0,0),I=0,C=!1,D=null,B=null,k=null,L=null,W=null,$.set(0,0,r.canvas.width,r.canvas.height),fe.set(0,0,r.canvas.width,r.canvas.height),a.reset(),n.reset(),o.reset()}return{buffers:{color:a,depth:n,stencil:o},enable:he,disable:Pe,bindFramebuffer:wt,drawBuffers:Ve,useProgram:$e,setBlending:ue,setMaterial:Te,setFlipSided:we,setCullFace:Ue,setLineWidth:tt,setPolygonOffset:at,setScissorTest:mt,activeTexture:yt,bindTexture:zt,unbindTexture:O,compressedTexImage2D:Ut,compressedTexImage3D:Lt,texImage2D:M,texImage3D:G,pixelStorei:K,getParameter:ne,updateUBOMapping:F,uniformBlockBinding:ee,texStorage2D:Qe,texStorage3D:A,texSubImage2D:It,texSubImage3D:pe,compressedTexSubImage2D:ii,compressedTexSubImage3D:We,scissor:ye,viewport:me,reset:Ee}}function aM(r,e,t,i,s,a,n){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Q,h=new WeakMap,u=new Set,d,p=new WeakMap,m=new Set,x=new FinalizationRegistry(A=>m.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function f(A,M){return g?new OffscreenCanvas(A,M):Qn("canvas")}function _(A,M,G){let ne=1,K=Qe(A);if((K.width>G||K.height>G)&&(ne=G/Math.max(K.width,K.height)),ne<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ye=Math.floor(ne*K.width),me=Math.floor(ne*K.height);d===void 0&&(d=f(ye,me));let F=M?f(ye,me):d;return F.width=ye,F.height=me,F.getContext("2d").drawImage(A,0,0,ye,me),je("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ye+"x"+me+")."),F}else return"data"in A&&je("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),A;return A}function T(A){return A.generateMipmaps}function y(A){r.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?r.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function E(A,M,G,ne,K,ye=!1){if(A!==null){if(r[A]!==void 0)return r[A];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let me;ne&&(me=e.get("EXT_texture_norm16"),me||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let F=M;if(M===r.RED&&(G===r.FLOAT&&(F=r.R32F),G===r.HALF_FLOAT&&(F=r.R16F),G===r.UNSIGNED_BYTE&&(F=r.R8),G===r.UNSIGNED_SHORT&&me&&(F=me.R16_EXT),G===r.SHORT&&me&&(F=me.R16_SNORM_EXT)),M===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(F=r.R8UI),G===r.UNSIGNED_SHORT&&(F=r.R16UI),G===r.UNSIGNED_INT&&(F=r.R32UI),G===r.BYTE&&(F=r.R8I),G===r.SHORT&&(F=r.R16I),G===r.INT&&(F=r.R32I)),M===r.RG&&(G===r.FLOAT&&(F=r.RG32F),G===r.HALF_FLOAT&&(F=r.RG16F),G===r.UNSIGNED_BYTE&&(F=r.RG8),G===r.UNSIGNED_SHORT&&me&&(F=me.RG16_EXT),G===r.SHORT&&me&&(F=me.RG16_SNORM_EXT)),M===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(F=r.RG8UI),G===r.UNSIGNED_SHORT&&(F=r.RG16UI),G===r.UNSIGNED_INT&&(F=r.RG32UI),G===r.BYTE&&(F=r.RG8I),G===r.SHORT&&(F=r.RG16I),G===r.INT&&(F=r.RG32I)),M===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(F=r.RGB8UI),G===r.UNSIGNED_SHORT&&(F=r.RGB16UI),G===r.UNSIGNED_INT&&(F=r.RGB32UI),G===r.BYTE&&(F=r.RGB8I),G===r.SHORT&&(F=r.RGB16I),G===r.INT&&(F=r.RGB32I)),M===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(F=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(F=r.RGBA16UI),G===r.UNSIGNED_INT&&(F=r.RGBA32UI),G===r.BYTE&&(F=r.RGBA8I),G===r.SHORT&&(F=r.RGBA16I),G===r.INT&&(F=r.RGBA32I)),M===r.RGB&&(G===r.UNSIGNED_SHORT&&me&&(F=me.RGB16_EXT),G===r.SHORT&&me&&(F=me.RGB16_SNORM_EXT),G===r.UNSIGNED_INT_5_9_9_9_REV&&(F=r.RGB9_E5),G===r.UNSIGNED_INT_10F_11F_11F_REV&&(F=r.R11F_G11F_B10F)),M===r.RGBA){let ee=ye?$n:pt.getTransfer(K);G===r.FLOAT&&(F=r.RGBA32F),G===r.HALF_FLOAT&&(F=r.RGBA16F),G===r.UNSIGNED_BYTE&&(F=ee===Tt?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT&&me&&(F=me.RGBA16_EXT),G===r.SHORT&&me&&(F=me.RGBA16_SNORM_EXT),G===r.UNSIGNED_SHORT_4_4_4_4&&(F=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(F=r.RGB5_A1)}return(F===r.R16F||F===r.R32F||F===r.RG16F||F===r.RG32F||F===r.RGBA16F||F===r.RGBA32F)&&e.get("EXT_color_buffer_float"),F}function v(A,M){let G;return A?M===null||M===Tr||M===da?G=r.DEPTH24_STENCIL8:M===dr?G=r.DEPTH32F_STENCIL8:M===on&&(G=r.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Tr||M===da?G=r.DEPTH_COMPONENT24:M===dr?G=r.DEPTH_COMPONENT32F:M===on&&(G=r.DEPTH_COMPONENT16),G}function b(A,M){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==_i&&A.minFilter!==Fi?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function I(A){let M=new WeakRef(A);i.get(A).__ref=M,m.add(M),x.register(A,M,M)}function C(A){let M=i.get(A).__ref;M!==void 0&&(m.delete(M),x.unregister(M))}function D(A){k(A.target)}function B(A){L(A.target)}function k(A){A.removeEventListener("dispose",D),C(A),Z(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function L(A){A.removeEventListener("dispose",B),C(A),ie(A)}function W(){for(let A of m){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?L(M):k(M))}m.clear(),u.clear()}function Z(A){let M=i.get(A);if(M.__webglInit===void 0)return;let G=A.source,ne=p.get(G);if(ne){let K=ne[M.__cacheKey];K.usedTimes--,K.usedTimes===0&&q(A),Object.keys(ne).length===0&&p.delete(G)}i.remove(A)}function q(A){let M=i.get(A);r.deleteTexture(M.__webglTexture);let G=A.source,ne=p.get(G);delete ne[M.__cacheKey],n.memory.textures--}function ie(A){let M=i.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let G=A.depthTexture;if(G&&G.renderTarget===A&&k(G),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let ye=0;ye<M.__webglFramebuffer[K].length;ye++)r.deleteFramebuffer(M.__webglFramebuffer[K][ye]);else r.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)r.deleteFramebuffer(M.__webglFramebuffer[K]);else r.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&r.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&r.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&r.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ne=A.textures;for(let K=0,ye=ne.length;K<ye;K++){let me=i.get(ne[K]);me.__webglTexture&&(r.deleteTexture(me.__webglTexture),n.memory.textures--),i.remove(ne[K])}i.remove(A)}let Y=0;function J(){Y=0}function se(){return Y}function Be(A){Y=A}function Ye(){let A=Y;return A>=s.maxTextures&&je("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,A}function $(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function fe(A,M){let G=i.get(A);if(A.isVideoTexture&&ii(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){let ne=A.image;if(ne===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(G,A,M);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+M)}function Ce(A,M){let G=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){Te(G,A,M);return}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+M)}function Ge(A,M){let G=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){Te(G,A,M);return}t.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+M)}function he(A,M){let G=i.get(A);if(A.version>0&&G.__version!==A.version){we(G,A,M);return}t.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+M)}let Pe={[nc]:r.REPEAT,[Dr]:r.CLAMP_TO_EDGE,[oc]:r.MIRRORED_REPEAT},wt={[_i]:r.NEAREST,[Jf]:r.NEAREST_MIPMAP_NEAREST,[Uo]:r.NEAREST_MIPMAP_LINEAR,[Fi]:r.LINEAR,[qc]:r.LINEAR_MIPMAP_NEAREST,[as]:r.LINEAR_MIPMAP_LINEAR},Ve={[em]:r.NEVER,[Md]:r.ALWAYS,[tm]:r.LESS,[yd]:r.LEQUAL,[im]:r.EQUAL,[xd]:r.GEQUAL,[rm]:r.GREATER,[sm]:r.NOTEQUAL};function $e(A,M){if(M.type===dr&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Fi||M.magFilter===qc||M.magFilter===Uo||M.magFilter===as||M.minFilter===Fi||M.minFilter===qc||M.minFilter===Uo||M.minFilter===as)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(A,r.TEXTURE_WRAP_S,Pe[M.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,Pe[M.wrapT]),(A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY)&&r.texParameteri(A,r.TEXTURE_WRAP_R,Pe[M.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,wt[M.magFilter]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,wt[M.minFilter]),M.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,Ve[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===_i||M.minFilter!==Uo&&M.minFilter!==as||M.type===dr&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");r.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ae(A,M){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",D),I(M));let ne=M.source,K=p.get(ne);K===void 0&&(K={},p.set(ne,K));let ye=$(M);if(ye!==A.__cacheKey){K[ye]===void 0&&(K[ye]={texture:r.createTexture(),usedTimes:0},n.memory.textures++,G=!0),K[ye].usedTimes++;let me=K[A.__cacheKey];me!==void 0&&(K[A.__cacheKey].usedTimes--,me.usedTimes===0&&q(M)),A.__cacheKey=ye,A.__webglTexture=K[ye].texture}return G}function ce(A,M,G){return Math.floor(Math.floor(A/G)/M)}function ue(A,M,G,ne){let K=A.updateRanges;if(K.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,M.width,M.height,G,ne,M.data);else{K.sort((Ee,P)=>Ee.start-P.start);let ye=0;for(let Ee=1;Ee<K.length;Ee++){let P=K[ye],j=K[Ee],re=P.start+P.count,le=ce(j.start,M.width,4),ge=ce(P.start,M.width,4);j.start<=re+1&&le===ge&&ce(j.start+j.count-1,M.width,4)===le?P.count=Math.max(P.count,j.start+j.count-P.start):(++ye,K[ye]=j)}K.length=ye+1;let me=t.getParameter(r.UNPACK_ROW_LENGTH),F=t.getParameter(r.UNPACK_SKIP_PIXELS),ee=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,M.width);for(let Ee=0,P=K.length;Ee<P;Ee++){let j=K[Ee],re=Math.floor(j.start/4),le=Math.ceil(j.count/4),ge=re%M.width,de=Math.floor(re/M.width),He=le;t.pixelStorei(r.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(r.UNPACK_SKIP_ROWS,de),t.texSubImage2D(r.TEXTURE_2D,0,ge,de,He,1,G,ne,M.data)}A.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,me),t.pixelStorei(r.UNPACK_SKIP_PIXELS,F),t.pixelStorei(r.UNPACK_SKIP_ROWS,ee)}}function Te(A,M,G){let ne=r.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ne=r.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ne=r.TEXTURE_3D);let K=ae(A,M),ye=M.source;t.bindTexture(ne,A.__webglTexture,r.TEXTURE0+G);let me=i.get(ye);if(ye.version!==me.__version||K===!0){if(t.activeTexture(r.TEXTURE0+G),!(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)){let ve=pt.getPrimaries(pt.workingColorSpace),De=M.colorSpace===os?null:pt.getPrimaries(M.colorSpace),Ze=M.colorSpace===os||ve===De?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze)}t.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment);let F=_(M.image,!1,s.maxTextureSize);F=We(M,F);let ee=a.convert(M.format,M.colorSpace),Ee=a.convert(M.type),P=E(M.internalFormat,ee,Ee,M.normalized,M.colorSpace,M.isVideoTexture);$e(ne,M);let j,re=M.mipmaps,le=M.isVideoTexture!==!0,ge=me.__version===void 0||K===!0,de=ye.dataReady,He=b(M,F);if(M.isDepthTexture)P=v(M.format===ns,M.type),ge&&(le?t.texStorage2D(r.TEXTURE_2D,1,P,F.width,F.height):t.texImage2D(r.TEXTURE_2D,0,P,F.width,F.height,0,ee,Ee,null));else if(M.isDataTexture)if(re.length>0){le&&ge&&t.texStorage2D(r.TEXTURE_2D,He,P,re[0].width,re[0].height);for(let ve=0,De=re.length;ve<De;ve++)j=re[ve],le?de&&t.texSubImage2D(r.TEXTURE_2D,ve,0,0,j.width,j.height,ee,Ee,j.data):t.texImage2D(r.TEXTURE_2D,ve,P,j.width,j.height,0,ee,Ee,j.data);M.generateMipmaps=!1}else le?(ge&&t.texStorage2D(r.TEXTURE_2D,He,P,F.width,F.height),de&&ue(M,F,ee,Ee)):t.texImage2D(r.TEXTURE_2D,0,P,F.width,F.height,0,ee,Ee,F.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){le&&ge&&t.texStorage3D(r.TEXTURE_2D_ARRAY,He,P,re[0].width,re[0].height,F.depth);for(let ve=0,De=re.length;ve<De;ve++)if(j=re[ve],M.format!==Er)if(ee!==null)if(le){if(de)if(M.layerUpdates.size>0){let Ze=Rd(j.width,j.height,M.format,M.type);for(let gt of M.layerUpdates){let Ae=j.data.subarray(gt*Ze/j.data.BYTES_PER_ELEMENT,(gt+1)*Ze/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ve,0,0,gt,j.width,j.height,1,ee,Ae)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ve,0,0,0,j.width,j.height,F.depth,ee,j.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ve,P,j.width,j.height,F.depth,0,j.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?de&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ve,0,0,0,j.width,j.height,F.depth,ee,Ee,j.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ve,P,j.width,j.height,F.depth,0,ee,Ee,j.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{le&&ge&&t.texStorage2D(r.TEXTURE_2D,He,P,re[0].width,re[0].height);for(let ve=0,De=re.length;ve<De;ve++)j=re[ve],M.format!==Er?ee!==null?le?de&&t.compressedTexSubImage2D(r.TEXTURE_2D,ve,0,0,j.width,j.height,ee,j.data):t.compressedTexImage2D(r.TEXTURE_2D,ve,P,j.width,j.height,0,j.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?de&&t.texSubImage2D(r.TEXTURE_2D,ve,0,0,j.width,j.height,ee,Ee,j.data):t.texImage2D(r.TEXTURE_2D,ve,P,j.width,j.height,0,ee,Ee,j.data)}else if(M.isDataArrayTexture)if(le){if(ge&&t.texStorage3D(r.TEXTURE_2D_ARRAY,He,P,F.width,F.height,F.depth),de)if(M.layerUpdates.size>0){let ve=Rd(F.width,F.height,M.format,M.type);for(let De of M.layerUpdates){let Ze=F.data.subarray(De*ve/F.data.BYTES_PER_ELEMENT,(De+1)*ve/F.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,De,F.width,F.height,1,ee,Ee,Ze)}M.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,ee,Ee,F.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,P,F.width,F.height,F.depth,0,ee,Ee,F.data);else if(M.isData3DTexture)le?(ge&&t.texStorage3D(r.TEXTURE_3D,He,P,F.width,F.height,F.depth),de&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,ee,Ee,F.data)):t.texImage3D(r.TEXTURE_3D,0,P,F.width,F.height,F.depth,0,ee,Ee,F.data);else if(M.isFramebufferTexture){if(ge)if(le)t.texStorage2D(r.TEXTURE_2D,He,P,F.width,F.height);else{let ve=F.width,De=F.height;for(let Ze=0;Ze<He;Ze++)t.texImage2D(r.TEXTURE_2D,Ze,P,ve,De,0,ee,Ee,null),ve>>=1,De>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in r){let ve=r.canvas;if(ve.hasAttribute("layoutsubtree")||ve.setAttribute("layoutsubtree","true"),F.parentNode!==ve){ve.appendChild(F),u.add(M),ve.onpaint=De=>{let Ze=De.changedElements;for(let gt of u)Ze.includes(gt.image)&&(gt.needsUpdate=!0)},ve.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,F);else{let De=r.RGBA,Ze=r.RGBA,gt=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,De,Ze,gt,F)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(re.length>0){if(le&&ge){let ve=Qe(re[0]);t.texStorage2D(r.TEXTURE_2D,He,P,ve.width,ve.height)}for(let ve=0,De=re.length;ve<De;ve++)j=re[ve],le?de&&t.texSubImage2D(r.TEXTURE_2D,ve,0,0,ee,Ee,j):t.texImage2D(r.TEXTURE_2D,ve,P,ee,Ee,j);M.generateMipmaps=!1}else if(le){if(ge){let ve=Qe(F);t.texStorage2D(r.TEXTURE_2D,He,P,ve.width,ve.height)}de&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ee,Ee,F)}else t.texImage2D(r.TEXTURE_2D,0,P,ee,Ee,F);T(M)&&M.mipmapsAutoUpdate===!0&&y(ne),me.__version=ye.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function we(A,M,G){if(M.image.length!==6)return;let ne=ae(A,M),K=M.source;t.bindTexture(r.TEXTURE_CUBE_MAP,A.__webglTexture,r.TEXTURE0+G);let ye=i.get(K);if(K.version!==ye.__version||ne===!0){t.activeTexture(r.TEXTURE0+G);let me=pt.getPrimaries(pt.workingColorSpace),F=M.colorSpace===os?null:pt.getPrimaries(M.colorSpace),ee=M.colorSpace===os||me===F?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let Ee=M.isCompressedTexture||M.image[0].isCompressedTexture,P=M.image[0]&&M.image[0].isDataTexture,j=[];for(let Ae=0;Ae<6;Ae++)!Ee&&!P?j[Ae]=_(M.image[Ae],!0,s.maxCubemapSize):j[Ae]=P?M.image[Ae].image:M.image[Ae],j[Ae]=We(M,j[Ae]);let re=j[0],le=a.convert(M.format,M.colorSpace),ge=a.convert(M.type),de=E(M.internalFormat,le,ge,M.normalized,M.colorSpace),He=M.isVideoTexture!==!0,ve=ye.__version===void 0||ne===!0,De=K.dataReady,Ze=b(M,re);$e(r.TEXTURE_CUBE_MAP,M);let gt;if(M.isDepthTexture){if(de=v(M.format===ns,M.type),ve)if(He)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,de,re.width,re.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,de,re.width,re.height,0,le,ge,null)}else if(Ee){He&&ve&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ze,de,re.width,re.height);for(let Ae=0;Ae<6;Ae++){gt=j[Ae].mipmaps;for(let Ht=0;Ht<gt.length;Ht++){let qt=gt[Ht];M.format!==Er?le!==null?He?De&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ht,0,0,qt.width,qt.height,le,qt.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ht,de,qt.width,qt.height,0,qt.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?De&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ht,0,0,qt.width,qt.height,le,ge,qt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ht,de,qt.width,qt.height,0,le,ge,qt.data)}}}else{if(gt=M.mipmaps,He&&ve){gt.length>0&&Ze++;let Ae=Qe(j[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ze,de,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(P){He?De&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,j[Ae].width,j[Ae].height,le,ge,j[Ae].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,de,j[Ae].width,j[Ae].height,0,le,ge,j[Ae].data);for(let Ht=0;Ht<gt.length;Ht++){let qt=gt[Ht].image[Ae].image;He?De&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ht+1,0,0,qt.width,qt.height,le,ge,qt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ht+1,de,qt.width,qt.height,0,le,ge,qt.data)}}else{He?De&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,le,ge,j[Ae]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,de,le,ge,j[Ae]);for(let Ht=0;Ht<gt.length;Ht++){let qt=gt[Ht];He?De&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ht+1,0,0,le,ge,qt.image[Ae]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ht+1,de,le,ge,qt.image[Ae])}}}T(M)&&M.mipmapsAutoUpdate===!0&&y(r.TEXTURE_CUBE_MAP),ye.__version=K.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Ue(A,M,G,ne,K,ye){let me=a.convert(G.format,G.colorSpace),F=a.convert(G.type),ee=E(G.internalFormat,me,F,G.normalized,G.colorSpace),Ee=i.get(M),P=i.get(G);if(P.__renderTarget=M,!Ee.__hasExternalTextures){let j=Math.max(1,M.width>>ye),re=Math.max(1,M.height>>ye);K===r.TEXTURE_3D||K===r.TEXTURE_2D_ARRAY?t.texImage3D(K,ye,ee,j,re,M.depth,0,me,F,null):t.texImage2D(K,ye,ee,j,re,0,me,F,null)}t.bindFramebuffer(r.FRAMEBUFFER,A),pe(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ne,K,P.__webglTexture,0,It(M)):(K===r.TEXTURE_2D||K>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ne,K,P.__webglTexture,ye),t.bindFramebuffer(r.FRAMEBUFFER,null)}function tt(A,M,G){if(r.bindRenderbuffer(r.RENDERBUFFER,A),M.depthBuffer){let ne=M.depthTexture,K=ne&&ne.isDepthTexture?ne.type:null,ye=v(M.stencilBuffer,K),me=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;pe(M)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,It(M),ye,M.width,M.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,It(M),ye,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,ye,M.width,M.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,me,r.RENDERBUFFER,A)}else{let ne=M.textures;for(let K=0;K<ne.length;K++){let ye=ne[K],me=a.convert(ye.format,ye.colorSpace),F=a.convert(ye.type),ee=E(ye.internalFormat,me,F,ye.normalized,ye.colorSpace);pe(M)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,It(M),ee,M.width,M.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,It(M),ee,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,ee,M.width,M.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function at(A,M,G){let ne=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=i.get(M.depthTexture);K.__renderTarget=M;let ye=ne?M.depthTexture.image[0]:M.depthTexture.image;(!K.__webglTexture||ye.width!==M.width||ye.height!==M.height)&&(ye.width=M.width,ye.height=M.height,M.depthTexture.needsUpdate=!0),ne?he(M.depthTexture,0):fe(M.depthTexture,0);let me=K.__webglTexture,F=It(M),ee=ne?r.TEXTURE_CUBE_MAP_POSITIVE_X+G:r.TEXTURE_2D,Ee=M.depthTexture.format===ns?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(M.depthTexture.format===$r)pe(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Ee,ee,me,0,F):r.framebufferTexture2D(r.FRAMEBUFFER,Ee,ee,me,0);else if(M.depthTexture.format===ns)pe(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Ee,ee,me,0,F):r.framebufferTexture2D(r.FRAMEBUFFER,Ee,ee,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(A){let M=i.get(A),G=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let ne=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ne){let K=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ne.removeEventListener("dispose",K)};ne.addEventListener("dispose",K),M.__depthDisposeCallback=K}M.__boundDepthTexture=ne}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(G)for(let ne=0;ne<6;ne++)at(M.__webglFramebuffer[ne],A,ne);else A.texture.mipmaps.length>0?at(M.__webglFramebuffer[0],A,0):at(M.__webglFramebuffer,A,0);else if(G){M.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[ne]),M.__webglDepthbuffer[ne]===void 0)M.__webglDepthbuffer[ne]=r.createRenderbuffer(),tt(M.__webglDepthbuffer[ne],A,!1);else{let K=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ye=M.__webglDepthbuffer[ne];r.bindRenderbuffer(r.RENDERBUFFER,ye),r.framebufferRenderbuffer(r.FRAMEBUFFER,K,r.RENDERBUFFER,ye)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=r.createRenderbuffer(),tt(M.__webglDepthbuffer,A,!1);else{let ne=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,K),r.framebufferRenderbuffer(r.FRAMEBUFFER,ne,r.RENDERBUFFER,K)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function yt(A,M,G){let ne=i.get(A);M!==void 0&&Ue(ne.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&mt(A)}function zt(A){let M=A.texture,G=i.get(A),ne=i.get(M);A.addEventListener("dispose",B),I(A);let K=A.textures,ye=A.isWebGLCubeRenderTarget===!0,me=K.length>1;if(me||(ne.__webglTexture===void 0&&(ne.__webglTexture=r.createTexture()),ne.__version=M.version,n.memory.textures++),ye){G.__webglFramebuffer=[];for(let F=0;F<6;F++)if(M.mipmaps.length>0){G.__webglFramebuffer[F]=[];for(let ee=0;ee<M.mipmaps.length;ee++)G.__webglFramebuffer[F][ee]=r.createFramebuffer()}else G.__webglFramebuffer[F]=r.createFramebuffer()}else{if(M.mipmaps.length>0){G.__webglFramebuffer=[];for(let F=0;F<M.mipmaps.length;F++)G.__webglFramebuffer[F]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(me)for(let F=0,ee=K.length;F<ee;F++){let Ee=i.get(K[F]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=r.createTexture(),n.memory.textures++)}if(A.samples>0&&pe(A)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let F=0;F<K.length;F++){let ee=K[F];G.__webglColorRenderbuffer[F]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[F]);let Ee=a.convert(ee.format,ee.colorSpace),P=a.convert(ee.type),j=E(ee.internalFormat,Ee,P,ee.normalized,ee.colorSpace,A.isXRRenderTarget===!0),re=It(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,re,j,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+F,r.RENDERBUFFER,G.__webglColorRenderbuffer[F])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),tt(G.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ye){t.bindTexture(r.TEXTURE_CUBE_MAP,ne.__webglTexture),$e(r.TEXTURE_CUBE_MAP,M);for(let F=0;F<6;F++)if(M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)Ue(G.__webglFramebuffer[F][ee],A,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+F,ee);else Ue(G.__webglFramebuffer[F],A,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);T(M)?y(r.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(me){for(let F=0,ee=K.length;F<ee;F++){let Ee=K[F],P=i.get(Ee),j=r.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(j,P.__webglTexture),$e(j,Ee),Ue(G.__webglFramebuffer,A,Ee,r.COLOR_ATTACHMENT0+F,j,0),T(Ee)&&y(j)}t.unbindTexture()}else{let F=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(F=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(F,ne.__webglTexture),$e(F,M),M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)Ue(G.__webglFramebuffer[ee],A,M,r.COLOR_ATTACHMENT0,F,ee);else Ue(G.__webglFramebuffer,A,M,r.COLOR_ATTACHMENT0,F,0);T(M)?y(F):M.mipmaps.length>0&&r.texParameteri(F,r.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&mt(A)}function O(A){let M=A.textures;for(let G=0,ne=M.length;G<ne;G++){let K=M[G];if(T(K)&&K.mipmapsAutoUpdate===!0){let ye=w(A),me=i.get(K).__webglTexture;t.bindTexture(ye,me),y(ye),t.unbindTexture()}}}let Ut=[];function Lt(A){if(A.samples>0){if(pe(A)===!1){let M=A.textures,G=A.width,ne=A.height,K=r.COLOR_BUFFER_BIT,ye=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,me=i.get(A),F=M.length>1;if(F)for(let ee=0;ee<M.length;ee++)t.bindFramebuffer(r.FRAMEBUFFER,me.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ee,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,me.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ee,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let ee=0;ee<M.length;ee++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(K|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(K|=r.STENCIL_BUFFER_BIT)),F){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,me.__webglColorRenderbuffer[ee]);let Ee=i.get(M[ee]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ee,0)}r.blitFramebuffer(0,0,G,ne,0,0,G,ne,K,r.NEAREST),l===!0&&(Ut.length=0,Ut.push(r.COLOR_ATTACHMENT0+ee),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Ut.push(ye),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ut))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),F)for(let ee=0;ee<M.length;ee++){t.bindFramebuffer(r.FRAMEBUFFER,me.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ee,r.RENDERBUFFER,me.__webglColorRenderbuffer[ee]);let Ee=i.get(M[ee]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,me.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ee,r.TEXTURE_2D,Ee,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[M])}}}function It(A){return Math.min(s.maxSamples,A.samples)}function pe(A){let M=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ii(A){let M=n.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function We(A,M){let G=A.colorSpace,ne=A.format,K=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==Kn&&G!==os&&(pt.getTransfer(G)===Tt?(ne!==Er||K!==zi)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",G)),M}function Qe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ye,this.resetTextureUnits=J,this.getTextureUnits=se,this.setTextureUnits=Be,this.setTexture2D=fe,this.setTexture2DArray=Ce,this.setTexture3D=Ge,this.setTextureCube=he,this.rebindTextures=yt,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=pe,this.dispose=W}function nM(r,e){function t(i,s=os){let a,n=pt.getTransfer(s);if(i===zi)return r.UNSIGNED_BYTE;if(i===Zc)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Jc)return r.UNSIGNED_SHORT_5_5_5_1;if(i===md)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===gd)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===pd)return r.BYTE;if(i===fd)return r.SHORT;if(i===on)return r.UNSIGNED_SHORT;if(i===Yc)return r.INT;if(i===Tr)return r.UNSIGNED_INT;if(i===dr)return r.FLOAT;if(i===pi)return r.HALF_FLOAT;if(i===vd)return r.ALPHA;if(i===_d)return r.RGB;if(i===Er)return r.RGBA;if(i===$r)return r.DEPTH_COMPONENT;if(i===ns)return r.DEPTH_STENCIL;if(i===Kc)return r.RED;if(i===$c)return r.RED_INTEGER;if(i===Ls)return r.RG;if(i===Qc)return r.RG_INTEGER;if(i===eh)return r.RGBA_INTEGER;if(i===Oo||i===Fo||i===Bo||i===zo)if(n===Tt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Oo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Bo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===zo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Oo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Bo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===zo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===th||i===ih||i===rh||i===sh)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===th)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ih)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ah||i===nh||i===oh||i===lh||i===ch||i===Ho||i===hh)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===ah||i===nh)return n===Tt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===oh)return n===Tt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===lh)return a.COMPRESSED_R11_EAC;if(i===ch)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Ho)return a.COMPRESSED_RG11_EAC;if(i===hh)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===uh||i===dh||i===ph||i===fh||i===mh||i===gh||i===vh||i===_h||i===yh||i===xh||i===Mh||i===Sh||i===bh||i===Th)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===uh)return n===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dh)return n===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ph)return n===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fh)return n===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mh)return n===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gh)return n===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vh)return n===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_h)return n===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yh)return n===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xh)return n===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mh)return n===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sh)return n===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bh)return n===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Th)return n===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Eh||i===wh||i===Ah)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Eh)return n===Tt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ah)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rh||i===Ch||i===Go||i===Ph)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Rh)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Ch)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Go)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ph)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===da?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}var oM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lM=`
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

}`,kd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new go(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Kt({vertexShader:oM,fragmentShader:lM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qe(new rs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vd=class extends Ur{constructor(e,t){super();let i=this,s=null,a=1,n=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,x=typeof XRWebGLBinding<"u",g=new kd,f={},_=t.getContextAttributes(),T=null,y=null,w=[],E=[],v=new Q,b=null,I=null,C=new Li;C.viewport=new Ct;let D=new Li;D.viewport=new Ct;let B=[C,D],k=new Vc,L=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let fe=w[$];return fe===void 0&&(fe=new Xa,w[$]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function($){let fe=w[$];return fe===void 0&&(fe=new Xa,w[$]=fe),fe.getGripSpace()},this.getHand=function($){let fe=w[$];return fe===void 0&&(fe=new Xa,w[$]=fe),fe.getHandSpace()};function Z($){let fe=E.indexOf($.inputSource);if(fe===-1)return;let Ce=w[fe];Ce!==void 0&&(Ce.update($.inputSource,$.frame,c||n),Ce.dispatchEvent({type:$.type,data:$.inputSource}))}function q(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",ie);for(let $=0;$<w.length;$++){let fe=E[$];fe!==null&&(E[$]=null,w[$].disconnect(fe))}L=null,W=null,g.reset();for(let $ in f)delete f[$];if(e.setRenderTarget(T),p=null,d=null,u=null,s=null,y=null,Ye.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(v.width,v.height,!1),I!==null){let $=I.camera;$.fov=I.fov,$.zoom=I.zoom,$.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){a=$,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||n},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",q),s.addEventListener("inputsourceschange",ie),_.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Ce=null,Ge=null;_.depth&&(Ge=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=_.stencil?ns:$r,Ce=_.stencil?da:Tr);let he={colorFormat:t.RGBA8,depthFormat:Ge,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(he),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new si(d.textureWidth,d.textureHeight,{format:Er,type:zi,depthTexture:new ts(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let fe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new si(p.framebufferWidth,p.framebufferHeight,{format:Er,type:zi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,n=await s.requestReferenceSpace(o),Ye.setContext(s),Ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ie($){for(let fe=0;fe<$.removed.length;fe++){let Ce=$.removed[fe],Ge=E.indexOf(Ce);Ge>=0&&(E[Ge]=null,w[Ge].disconnect(Ce))}for(let fe=0;fe<$.added.length;fe++){let Ce=$.added[fe],Ge=E.indexOf(Ce);if(Ge===-1){for(let Pe=0;Pe<w.length;Pe++)if(Pe>=E.length){E.push(Ce),Ge=Pe;break}else if(E[Pe]===null){E[Pe]=Ce,Ge=Pe;break}if(Ge===-1)break}let he=w[Ge];he&&he.connect(Ce)}}function Y($,fe){fe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(fe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let fe=$.near,Ce=$.far;g.texture!==null&&(g.depthNear>0&&(fe=g.depthNear),g.depthFar>0&&(Ce=g.depthFar)),k.near=D.near=C.near=fe,k.far=D.far=C.far=Ce,(L!==k.near||W!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),L=k.near,W=k.far),k.layers.mask=$.layers.mask|6,C.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let Ge=$.parent,he=k.cameras;Y(k,Ge);for(let Pe=0;Pe<he.length;Pe++)Y(he[Pe],Ge);k.projectionMatrix.copy(C.projectionMatrix),k.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&$.isPerspectiveCamera&&(I={camera:$,fov:$.fov,zoom:$.zoom}),J($,k,Ge)};function J($,fe,Ce){Ce===null?$.matrix.copy(fe.matrixWorld):($.matrix.copy(Ce.matrixWorld),$.matrix.invert(),$.matrix.multiply(fe.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(fe.projectionMatrix),$.projectionMatrixInverse.copy(fe.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=cc*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function($){return f[$]};let se=null;function Be($,fe){if(h=fe.getViewerPose(c||n),m=fe,h!==null){let Ce=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Ge=!1;Ce.length!==k.cameras.length&&(k.cameras.length=0,Ge=!0);for(let Pe=0;Pe<Ce.length;Pe++){let wt=Ce[Pe],Ve=null;if(p!==null)Ve=p.getViewport(wt);else{let ae=u.getViewSubImage(d,wt);Ve=ae.viewport,Pe===0&&(e.setRenderTargetTextures(y,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(y))}let $e=B[Pe];$e===void 0&&($e=new Li,$e.layers.enable(Pe),$e.viewport=new Ct,B[Pe]=$e),$e.matrix.fromArray(wt.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(wt.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),Pe===0&&(k.matrix.copy($e.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ge===!0&&k.cameras.push($e)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Pe=u.getDepthInformation(Ce[0]);Pe&&Pe.isValid&&Pe.texture&&g.init(Pe,s.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let Pe=0;Pe<Ce.length;Pe++){let wt=Ce[Pe].camera;if(wt){let Ve=f[wt];Ve||(Ve=new go,f[wt]=Ve);let $e=u.getCameraImage(wt);Ve.sourceTexture=$e}}}}for(let Ce=0;Ce<w.length;Ce++){let Ge=E[Ce],he=w[Ce];Ge!==null&&he!==void 0&&he.update(Ge,fe,c||n)}se&&se($,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),m=null}let Ye=new Gm;Ye.setAnimationLoop(Be),this.setAnimationLoop=function($){se=$},this.dispose=function(){}}},cM=new ot,Km=new it;Km.set(-1,0,0,0,1,0,0,0,1);function hM(r,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,Ed(r)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,_,T,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?a(g,f):f.isMeshLambertMaterial?(a(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(a(g,f),u(g,f)):f.isMeshPhongMaterial?(a(g,f),h(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(a(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,y)):f.isMeshMatcapMaterial?(a(g,f),m(g,f)):f.isMeshDepthMaterial?a(g,f):f.isMeshDistanceMaterial?(a(g,f),x(g,f)):f.isMeshNormalMaterial?a(g,f):f.isLineBasicMaterial?(n(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,_,T):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Si&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Si&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let _=e.get(f),T=_.envMap,y=_.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(cM.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Km),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function n(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,_,T){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*_,g.scale.value=T*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,_){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Si&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function x(g,f){let _=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function uM(r,e,t,i){let s={},a={};function n(_,T){let y=T.program;i.uniformBlockBinding(_,y,s[_.id])}function o(_,T){let y=s[_.id];y===void 0&&(m(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",g));let w=T.program;i.updateUBOMapping(_,w);let E=e.render.frame;a[_.id]!==E&&(c(_),a[_.id]=E)}function l(_){let T=r.createBuffer(),y=_.__size,w=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,T),r.bufferData(r.UNIFORM_BUFFER,y,w),r.bindBuffer(r.UNIFORM_BUFFER,null),T}function c(_){let T=s[_.id],y=_.uniforms,w=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,T);for(let E=0,v=y.length;E<v;E++){let b=y[E];if(Array.isArray(b))for(let I=0,C=b.length;I<C;I++)h(b[I],E,I,w);else h(b,E,0,w)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(_,T,y,w){if(d(_,T,y,w)===!0){let E=_.__offset,v=_.value;if(Array.isArray(v)){let b=0;for(let I=0;I<v.length;I++){let C=v[I],D=x(C,!0);u(C,_.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,E,_.__data)}}function u(_,T,y){typeof _=="number"||typeof _=="boolean"?T[y]=_:_.isMatrix3?(T[y]=_.elements[0],T[y+1]=_.elements[1],T[y+2]=_.elements[2],T[y+3]=0,T[y+4]=_.elements[3],T[y+5]=_.elements[4],T[y+6]=_.elements[5],T[y+7]=0,T[y+8]=_.elements[6],T[y+9]=_.elements[7],T[y+10]=_.elements[8],T[y+11]=0):ArrayBuffer.isView(_)?T.set(_.subarray(0,T.length-y),y):_.toArray(T,y)}function d(_,T,y,w){let E=_.value,v=T+"_"+y;if(Array.isArray(E)){w[v]===void 0&&(w[v]=[]);let b=w[v],I=!1;for(let C=0;C<E.length;C++)p(E[C],b,C)===!0&&(I=!0);return I}return p(E,w,v)}function p(_,T,y){if(T[y]===void 0)return typeof _=="number"||typeof _=="boolean"?T[y]=_:ArrayBuffer.isView(_)?T[y]=_.slice():T[y]=_.clone(),!0;{let w=T[y];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return T[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function m(_){let T=_.uniforms,y=0,w=16;for(let v=0,b=T.length;v<b;v++){let I=Array.isArray(T[v])?T[v]:[T[v]];for(let C=0,D=I.length;C<D;C++){let B=I[C],k=Array.isArray(B.value)?B.value:[B.value],L=Array.isArray(T[v])||Array.isArray(B.value),W=y;for(let q=0,ie=k.length;q<ie;q++){let Y=k[q],J=x(Y,L),se=y%w,Be=se%J.boundary,Ye=se+Be;y+=Be,Ye!==0&&w-Ye<J.storage&&(y+=w-Ye),q===0&&(W=y),y+=J.storage}let Z=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new Z((y-W)/Float32Array.BYTES_PER_ELEMENT),B.__offset=W}}let E=y%w;return E>0&&(y+=w-E),_.__size=y,_.__cache={},this}function x(_,T){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):je("WebGLRenderer: Unsupported uniform value type.",_),T===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(_){let T=_.target;T.removeEventListener("dispose",g),r.deleteBuffer(s[T.id]),delete s[T.id],delete a[T.id]}function f(){for(let _ in s)r.deleteBuffer(s[_]);s={},a={}}return{bind:n,update:o,dispose:f}}var dM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Br=null;function pM(){return Br===null&&(Br=new oo(dM,16,16,Ls,pi),Br.name="DFG_LUT",Br.minFilter=Fi,Br.magFilter=Fi,Br.wrapS=Dr,Br.wrapT=Dr,Br.generateMipmaps=!1,Br.needsUpdate=!0),Br}var Uh=class{constructor(e={}){let{canvas:t=am(),context:i=null,depth:s=!0,stencil:a=!1,alpha:n=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=zi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=n;let x=p,g=new Set([eh,Qc,$c]),f=new Set([zi,Tr,on,da,Zc,Jc]),_=new Uint32Array(4),T=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},w=null,E=null,v=[],b=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,B=null,k=null,L=null,W=null;this._outputColorSpace=Pi;let Z=0,q=0,ie=null,Y=-1,J=null,se=new Ct,Be=new Ct,Ye=null,$=new te(0),fe=0,Ce=t.width,Ge=t.height,he=1,Pe=null,wt=null,Ve=new Ct(0,0,Ce,Ge),$e=new Ct(0,0,Ce,Ge),ae=!1,ce=new es,ue=new ho,Te=!1,we=!1,Ue=new ot,tt=new R,at=new Ct,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function zt(){return ie===null?he:1}let O=i;function Ut(S,N){return t.getContext(S,N)}let Lt,It,pe,ii,We,Qe,A,M,G,ne,K,ye,me,F,ee,Ee,P,j,re,le,ge,de,He;try{let S={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${wf}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",gt,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),O===null){let N="webgl2";if(O=Ut(N,S),O===null)throw Ut(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ve()}catch(S){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Je("WebGLRenderer: "+S.message),S}function ve(){Lt=new Ty(O),Lt.init(),ge=new nM(O,Lt),It=new py(O,Lt,e,ge),pe=new sM(O,Lt),It.reversedDepthBuffer&&d&&pe.buffers.depth.setReversed(!0),k=O.createFramebuffer(),L=O.createFramebuffer(),W=O.createFramebuffer(),ii=new Ay(O),We=new Wx,Qe=new aM(O,Lt,pe,We,It,ge,ii),A=new by(C),M=new Cv(O),de=new uy(O,M),G=new Ey(O,M,ii,de),ne=new Cy(O,G,M,de,ii),j=new Ry(O,It,Qe),ee=new fy(We),K=new Vx(C,A,Lt,It,de,ee),ye=new hM(C,We),me=new jx,F=new $x(Lt),P=new hy(C,A,pe,ne,m,l),Ee=new rM(C,ne,It),He=new uM(O,ii,It,pe),re=new dy(O,Lt,ii),le=new wy(O,Lt,ii),ii.programs=K.programs,C.capabilities=It,C.extensions=Lt,C.properties=We,C.renderLists=me,C.shadowMap=Ee,C.state=pe,C.info=ii}x!==zi&&(I=new Ly(x,t.width,t.height,o,s,a));let De=new Vd(C,O);this.xr=De,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let S=Lt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Lt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(S){S!==void 0&&(he=S,this.setSize(Ce,Ge,!1))},this.getSize=function(S){return S.set(Ce,Ge)},this.setSize=function(S,N,V=!0){if(De.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=S,Ge=N,t.width=Math.floor(S*he),t.height=Math.floor(N*he),V===!0&&(t.style.width=S+"px",t.style.height=N+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(Ce*he,Ge*he).floor()},this.setDrawingBufferSize=function(S,N,V){Ce=S,Ge=N,he=V,t.width=Math.floor(S*V),t.height=Math.floor(N*V),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(x===zi){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(se)},this.getViewport=function(S){return S.copy(Ve)},this.setViewport=function(S,N,V,H){S.isVector4?Ve.set(S.x,S.y,S.z,S.w):Ve.set(S,N,V,H),pe.viewport(se.copy(Ve).multiplyScalar(zt()).round())},this.getScissor=function(S){return S.copy($e)},this.setScissor=function(S,N,V,H){S.isVector4?$e.set(S.x,S.y,S.z,S.w):$e.set(S,N,V,H),pe.scissor(Be.copy($e).multiplyScalar(zt()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(S){pe.setScissorTest(ae=S)},this.setOpaqueSort=function(S){Pe=S},this.setTransparentSort=function(S){wt=S},this.getClearColor=function(S){return S.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,V=!0){let H=0;if(S){let z=!1;if(ie!==null){let oe=ie.texture.format;z=g.has(oe)}if(z){let oe=ie.texture.type,xe=f.has(oe),_e=P.getClearColor(),Re=P.getClearAlpha(),ke=_e.r,dt=_e.g,xt=_e.b;xe?(_[0]=ke,_[1]=dt,_[2]=xt,_[3]=Re,O.clearBufferuiv(O.COLOR,0,_)):(T[0]=ke,T[1]=dt,T[2]=xt,T[3]=Re,O.clearBufferiv(O.COLOR,0,T))}else H|=O.COLOR_BUFFER_BIT}N&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),B=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),P.dispose(),me.dispose(),F.dispose(),Qe.dispose(),We.dispose(),A.dispose(),ne.dispose(),G.dispose(),de.dispose(),He.dispose(),K.dispose(),De.dispose(),De.removeEventListener("sessionstart",Pp),De.removeEventListener("sessionend",Lp),Xs.stop()};function Ze(S){S.preventDefault(),eo("WebGLRenderer: Context Lost."),D=!0}function gt(){eo("WebGLRenderer: Context Restored."),D=!1;let S=ii.autoReset,N=Ee.enabled,V=Ee.autoUpdate,H=Ee.needsUpdate,z=Ee.type;ve(),ii.autoReset=S,Ee.enabled=N,Ee.autoUpdate=V,Ee.needsUpdate=H,Ee.type=z}function Ae(S){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ht(S){let N=S.target;N.removeEventListener("dispose",Ht),qt(N)}function qt(S){dg(S),We.remove(S)}function dg(S){let N=We.get(S).programs;N!==void 0&&(N.forEach(function(V){K.releaseProgram(V)}),S.isShaderMaterial&&K.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,V,H,z,oe){N===null&&(N=mt);let xe=z.isMesh&&z.matrixWorld.determinantAffine()<0,_e=mg(S,N,V,H,z);pe.setMaterial(H,xe);let Re=V.index,ke=1;if(H.wireframe===!0){if(Re=G.getWireframeAttribute(V),Re===void 0)return;ke=2}let dt=V.drawRange,xt=V.attributes.position,Le=dt.start*ke,Rt=(dt.start+dt.count)*ke;oe!==null&&(Le=Math.max(Le,oe.start*ke),Rt=Math.min(Rt,(oe.start+oe.count)*ke)),Re!==null?(Le=Math.max(Le,0),Rt=Math.min(Rt,Re.count)):xt!=null&&(Le=Math.max(Le,0),Rt=Math.min(Rt,xt.count));let oi=Rt-Le;if(oi<0||oi===1/0)return;de.setup(z,H,_e,V,Re);let Dt,Ot=re;if(Re!==null&&(Dt=M.get(Re),Ot=le,Ot.setIndex(Dt)),z.isMesh)H.wireframe===!0?(pe.setLineWidth(H.wireframeLinewidth*zt()),Ot.setMode(O.LINES)):Ot.setMode(O.TRIANGLES);else if(z.isLine){let ei=H.linewidth;ei===void 0&&(ei=1),pe.setLineWidth(ei*zt()),z.isLineSegments?Ot.setMode(O.LINES):z.isLineLoop?Ot.setMode(O.LINE_LOOP):Ot.setMode(O.LINE_STRIP)}else z.isPoints?Ot.setMode(O.POINTS):z.isSprite&&Ot.setMode(O.TRIANGLES);if(z.isBatchedMesh)if(Lt.get("WEBGL_multi_draw"))Ot.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let ei=z._multiDrawStarts,ze=z._multiDrawCounts,Di=z._multiDrawCount,js=Re?M.get(Re).bytesPerElement:1,qs=We.get(H).currentProgram.getUniforms();for(let Ai=0;Ai<Di;Ai++)qs.setValue(O,"_gl_DrawID",Ai),Ot.render(ei[Ai]/js,ze[Ai])}else if(z.isInstancedMesh)Ot.renderInstances(Le,oi,z.count);else if(V.isInstancedBufferGeometry){let ei=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,ze=Math.min(V.instanceCount,ei);Ot.renderInstances(Le,oi,ze)}else Ot.render(Le,oi)};function Cp(S,N,V,H){B!==null&&S.isNodeMaterial&&B.setObject(H,S),Te===!0&&ee.setState(S,V,!1),S.transparent===!0&&S.side===Vt&&S.forceSinglePass===!1?(S.side=Si,S.needsUpdate=!0,On(S,N,H),S.side=Cs,S.needsUpdate=!0,On(S,N,H),S.side=Vt):On(S,N,H)}this.compile=function(S,N,V=null){V===null&&(V=S),B!==null&&B.renderStart(S,N,V),E=F.get(V),E.init(N),b.push(E),V.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),S!==V&&S.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),E.setupLights(),B!==null&&B.updateLights(E.state.lightsArray),we=this.localClippingEnabled,Te=ee.init(this.clippingPlanes,we),Te===!0&&ee.setGlobalState(this.clippingPlanes,N),B!==null&&Ee.render(E.state.shadowsArray,V,N);let H=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let oe=z.material;if(oe)if(Array.isArray(oe))for(let xe=0;xe<oe.length;xe++){let _e=oe[xe];Cp(_e,V,N,z),H.add(_e)}else Cp(oe,V,N,z),H.add(oe)}),E=b.pop(),B!==null&&B.renderEnd(),H},this.compileAsync=function(S,N,V=null){let H=this.compile(S,N,V);return new Promise(z=>{function oe(){if(H.forEach(function(xe){let _e=We.get(xe).currentProgram;(_e===void 0||_e.isReady())&&H.delete(xe)}),H.size===0){z(S);return}setTimeout(oe,10)}Lt.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let _u=null;function pg(S){_u&&_u(S)}function Pp(){Xs.stop()}function Lp(){Xs.start()}let Xs=new Gm;Xs.setAnimationLoop(pg),typeof self<"u"&&Xs.setContext(self),this.setAnimationLoop=function(S){_u=S,De.setAnimationLoop(S),S===null?Xs.stop():Xs.start()},De.addEventListener("sessionstart",Pp),De.addEventListener("sessionend",Lp),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;B!==null&&B.renderStart(S,N);let V=De.enabled===!0&&De.isPresenting===!0,H=I!==null&&(ie===null||V)&&I.begin(C,ie);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),De.enabled===!0&&De.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(De.cameraAutoUpdate===!0&&De.updateCamera(N),N=De.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,N,ie),E=F.get(S,b.length),E.init(N),E.state.textureUnits=Qe.getTextureUnits(),b.push(E),Ue.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ue.setFromArrayCamera(N):ce.setFromProjectionMatrix(Ue,or,N.reversedDepth),we=this.localClippingEnabled,Te=ee.init(this.clippingPlanes,we),w=me.get(S,v.length),w.init(),v.push(w),this.info.render.frame++,De.enabled===!0&&De.isPresenting===!0){let oe=C.xr.getDepthSensingMesh();oe!==null&&yu(oe,N,-1/0,C.sortObjects)}yu(S,N,0,C.sortObjects),w.finish(),B!==null&&B.updateLights(E.state.lightsArray),C.sortObjects===!0&&w.sort(Pe,wt),yt=De.enabled===!1||De.isPresenting===!1||De.hasDepthSensing()===!1,yt&&P.addToRenderList(w,S),this.info.autoReset===!0&&this.info.reset(),Te===!0&&ee.beginShadows();let z=E.state.shadowsArray;if(Ee.render(z,S,N),Te===!0&&ee.endShadows(),(H&&I.hasRenderPass())===!1){let oe=w.opaque,xe=w.transmissive;if(E.setupLights(),N.isArrayCamera){let _e=N.cameras;if(xe.length>0)for(let Re=0,ke=_e.length;Re<ke;Re++){let dt=_e[Re];Dp(oe,xe,S,dt)}yt&&P.render(S);for(let Re=0,ke=_e.length;Re<ke;Re++){let dt=_e[Re];Ip(w,S,dt,dt.viewport)}}else xe.length>0&&Dp(oe,xe,S,N),yt&&P.render(S),Ip(w,S,N)}ie!==null&&q===0&&(Qe.updateMultisampleRenderTarget(ie),Qe.updateRenderTargetMipmap(ie)),H&&I.end(C),S.isScene===!0&&S.onAfterRender(C,S,N),de.resetDefaultState(),Y=-1,J=null,b.pop(),b.length>0?(E=b[b.length-1],Qe.setTextureUnits(E.state.textureUnits),Te===!0&&ee.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,B!==null&&B.renderEnd()};function yu(S,N,V,H){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){let oe=N.isArrayCamera?ue:ce;if(!S.frustumCulled||S.intersectsFrustum(oe)){H&&at.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ue);let xe=ne.update(S),_e=S.material;_e.visible&&w.push(S,xe,_e,V,at.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let oe=N.isArrayCamera?ue:ce;if(!S.frustumCulled||S.intersectsFrustum(oe)){let xe=ne.update(S),_e=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),at.copy(S.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),at.copy(xe.boundingSphere.center)),at.applyMatrix4(S.matrixWorld).applyMatrix4(Ue)),Array.isArray(_e)){let Re=xe.groups;for(let ke=0,dt=Re.length;ke<dt;ke++){let xt=Re[ke],Le=_e[xt.materialIndex];Le&&Le.visible&&w.push(S,xe,Le,V,at.z,xt,N)}}else _e.visible&&w.push(S,xe,_e,V,at.z,null,N)}}}let z=S.children;for(let oe=0,xe=z.length;oe<xe;oe++)yu(z[oe],N,V,H)}function Ip(S,N,V,H){let{opaque:z,transmissive:oe,transparent:xe}=S;E.setupLightsView(V),Te===!0&&ee.setGlobalState(C.clippingPlanes,V),H&&pe.viewport(se.copy(H)),z.length>0&&ml(z,N,V),oe.length>0&&ml(oe,N,V),xe.length>0&&ml(xe,N,V),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Dp(S,N,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){let xt=Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new si(1,1,{generateMipmaps:!0,type:xt?pi:zi,minFilter:as,samples:Math.max(4,It.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let z=E.state.transmissionRenderTarget[H.id],oe=H.viewport||se;z.setSize(oe.z*C.transmissionResolutionScale,oe.w*C.transmissionResolutionScale);let xe=C.getRenderTarget(),_e=C.getActiveCubeFace(),Re=C.getActiveMipmapLevel();C.setRenderTarget(z),C.getClearColor($),fe=C.getClearAlpha(),fe<1&&C.setClearColor(16777215,.5),C.clear(),yt&&P.render(V);let ke=C.toneMapping;C.toneMapping=Fr;let dt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),E.setupLightsView(H),Te===!0&&ee.setGlobalState(C.clippingPlanes,H),ml(S,V,H),Qe.updateMultisampleRenderTarget(z),Qe.updateRenderTargetMipmap(z),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let xt=!1;for(let Le=0,Rt=N.length;Le<Rt;Le++){let oi=N[Le],{object:Dt,geometry:Ot,material:ei,group:ze}=oi;if(ei.side===Vt&&Dt.layers.test(H.layers)){let Di=ei.side;ei.side=Si,ei.needsUpdate=!0,Np(Dt,V,H,Ot,ei,ze),ei.side=Di,ei.needsUpdate=!0,xt=!0}}xt===!0&&(Qe.updateMultisampleRenderTarget(z),Qe.updateRenderTargetMipmap(z))}C.setRenderTarget(xe,_e,Re),C.setClearColor($,fe),dt!==void 0&&(H.viewport=dt),C.toneMapping=ke}function ml(S,N,V){let H=N.isScene===!0?N.overrideMaterial:null;for(let z=0,oe=S.length;z<oe;z++){let xe=S[z],{object:_e,geometry:Re,group:ke}=xe,dt=xe.material;dt.allowOverride===!0&&H!==null&&(dt=H),_e.layers.test(V.layers)&&Np(_e,N,V,Re,dt,ke)}}function Np(S,N,V,H,z,oe){B!==null&&z.isNodeMaterial&&B.setObject(S,z),S.onBeforeRender(C,N,V,H,z,oe),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(C,N,V,H,S,oe),z.transparent===!0&&z.side===Vt&&z.forceSinglePass===!1?(z.side=Si,z.needsUpdate=!0,C.renderBufferDirect(V,N,H,z,S,oe),z.side=Cs,z.needsUpdate=!0,C.renderBufferDirect(V,N,H,z,S,oe),z.side=Vt):C.renderBufferDirect(V,N,H,z,S,oe),S.onAfterRender(C,N,V,H,z,oe)}function Up(S){let N=0;for(let V of S)V.texture!==null&&N++;return N}function On(S,N,V){N.isScene!==!0&&(N=mt);let H=We.get(S),z=E.state.lights,oe=E.state.shadowsArray,xe=z.state.version,_e=K.getParameters(S,z.state,oe,N,V,E.state.lightProbeGridArray),Re=K.getProgramCacheKey(_e),ke=H.programs;H.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let dt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;H.envMap=A.get(S.envMap||H.environment,dt),H.envMapRotation=H.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,ke===void 0&&(S.addEventListener("dispose",Ht),ke=new Map,H.programs=ke,H.programVariants=new Map);let xt=ke.get(Re);if(xt!==void 0){if(H.currentProgram===xt&&H.lightsStateVersion===xe)return Fp(S,_e),xt}else _e.uniforms=K.getUniforms(S),B!==null&&S.isNodeMaterial&&B.build(S,V,_e),S.onBeforeCompile(_e,C),xt=K.acquireProgram(_e,Re),ke.set(Re,xt),H.uniforms=_e.uniforms;let Le=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Le.clippingPlanes=ee.uniform),Fp(S,_e),H.needsLights=vg(S),H.lightsStateVersion=xe,H.needsLights&&(Le.ambientLightColor.value=z.state.ambient,Le.lightProbe.value=z.state.probe,Le.sunLights.value=z.state.sun,Le.sunLightShadows.value=z.state.sunShadow,Le.directionalLights.value=z.state.directional,Le.directionalLightShadows.value=z.state.directionalShadow,Le.spotLights.value=z.state.spot,Le.spotLightShadows.value=z.state.spotShadow,Le.rectAreaLights.value=z.state.rectArea,Le.ltc_1.value=z.state.rectAreaLTC1,Le.ltc_2.value=z.state.rectAreaLTC2,Le.pointLights.value=z.state.point,Le.pointLightShadows.value=z.state.pointShadow,Le.hemisphereLights.value=z.state.hemi,Le.sunShadowMatrix.value=z.state.sunShadowMatrix,Le.sunShadowCascade.value=z.state.sunShadowCascade,Le.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Le.spotLightMatrix.value=z.state.spotLightMatrix,Le.spotLightMap.value=z.state.spotLightMap,Le.pointShadowMatrix.value=z.state.pointShadowMatrix),H.numLightProbeGrids=Up(E.state.lightProbeGridArray),H.currentProgram=xt,H.uniformsList=null,xt}function fg(S,N,V,H,z){let oe=We.get(S),xe=oe.currentProgram.id+","+H+","+z,_e=oe.programVariants.get(xe);return _e===void 0?(_e=On(S,N,V),oe.programVariants.set(xe,_e)):(oe.currentProgram=_e,oe.uniformsList=null,oe.outputColorSpace=H,oe.toneMapping=z),_e}function Op(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=cn.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Fp(S,N){let V=We.get(S);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function mg(S,N,V,H,z){N.isScene!==!0&&(N=mt),Qe.resetTextureUnits();let oe=N.fog,xe=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,_e=ie===null?C.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:pt.workingColorSpace,Re=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,ke=A.get(H.envMap||xe,Re),dt=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,xt=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Le=!!V.morphAttributes.position,Rt=!!V.morphAttributes.normal,oi=!!V.morphAttributes.color,Dt=Fr;H.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Dt=C.toneMapping);let Ot=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ei=Ot!==void 0?Ot.length:0,ze=We.get(H),Di=E.state.lights;if(Te===!0&&(we===!0||S!==J)){let Gt=S===J&&H.id===Y;ee.setState(H,S,Gt)}let js=!1,qs=!1;H.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==Di.state.version||z.isBatchedMesh&&ze.batching===!1||!z.isBatchedMesh&&ze.batching===!0||z.isBatchedMesh&&ze.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&ze.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&ze.instancing===!1||!z.isInstancedMesh&&ze.instancing===!0||z.isSkinnedMesh&&ze.skinning===!1||!z.isSkinnedMesh&&ze.skinning===!0||z.isInstancedMesh&&ze.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&ze.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&ze.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&ze.instancingMorph===!1&&z.morphTexture!==null||ze.envMap!==ke||H.fog===!0&&ze.fog!==oe||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ee.numPlanes||ze.numIntersection!==ee.numIntersection)||ze.vertexAlphas!==dt||ze.vertexTangents!==xt||ze.morphTargets!==Le||ze.morphNormals!==Rt||ze.morphColors!==oi||ze.morphTargetsCount!==ei||ze.numLightProbeGrids!==Up(E.state.lightProbeGridArray)?js=!0:(ze.outputColorSpace!==_e||ze.toneMapping!==Dt)&&(qs=!0):(js=!0,ze.__version=H.version);let Ai=ze.currentProgram;(js===!0||qs===!0)&&(Ai=qs===!0?fg(H,N,z,_e,Dt):On(H,N,z),B&&H.isNodeMaterial&&B.onUpdateProgram(H,Ai,ze));let gl=!1,vs=!1,Ys=!1,Mt=Ai.getUniforms(),Mi=ze.uniforms;if(pe.useProgram(Ai.program)&&(gl=!0,vs=!0,Ys=!0),H.id!==Y&&(Y=H.id,vs=!0),gl||J!==S){pe.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Mt.setValue(O,"projectionMatrix",S.projectionMatrix),Mt.setValue(O,"viewMatrix",S.matrixWorldInverse);let Gt=Mt.map.cameraPosition;Gt!==void 0&&Gt.setValue(O,tt.setFromMatrixPosition(S.matrixWorld)),It.logarithmicDepthBuffer&&Mt.setValue(O,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Mt.setValue(O,"isOrthographic",S.isOrthographicCamera===!0),J!==S&&(J=S,vs=!0,Ys=!0)}if(ze.needsLights&&(Di.state.sunShadowMap.length>0&&Mt.setValue(O,"sunShadowMap",Di.state.sunShadowMap,Qe),Di.state.directionalShadowMap.length>0&&Mt.setValue(O,"directionalShadowMap",Di.state.directionalShadowMap,Qe),Di.state.spotShadowMap.length>0&&Mt.setValue(O,"spotShadowMap",Di.state.spotShadowMap,Qe),Di.state.pointShadowMap.length>0&&Mt.setValue(O,"pointShadowMap",Di.state.pointShadowMap,Qe)),z.isSkinnedMesh){Mt.setOptional(O,z,"bindMatrix"),Mt.setOptional(O,z,"bindMatrixInverse");let Gt=z.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),Mt.setValue(O,"boneTexture",Gt.boneTexture,Qe))}z.isBatchedMesh&&(Mt.setOptional(O,z,"batchingTexture"),Mt.setValue(O,"batchingTexture",z._matricesTexture,Qe),Mt.setOptional(O,z,"batchingIdTexture"),Mt.setValue(O,"batchingIdTexture",z._indirectTexture,Qe),Mt.setOptional(O,z,"batchingColorTexture"),z._colorsTexture!==null&&Mt.setValue(O,"batchingColorTexture",z._colorsTexture,Qe));let _r=V.morphAttributes;if((_r.position!==void 0||_r.normal!==void 0||_r.color!==void 0)&&j.update(z,V,Ai),(vs||ze.receiveShadow!==z.receiveShadow)&&(ze.receiveShadow=z.receiveShadow,Mt.setValue(O,"receiveShadow",z.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(Mi.envMapIntensity.value=N.environmentIntensity),Mi.dfgLUT!==void 0&&(Mi.dfgLUT.value=pM()),vs){if(Mt.setValue(O,"toneMappingExposure",C.toneMappingExposure),ze.needsLights&&gg(Mi,Ys),oe&&H.fog===!0&&ye.refreshFogUniforms(Mi,oe),ye.refreshMaterialUniforms(Mi,H,he,Ge,E.state.transmissionRenderTarget[S.id]),ze.needsLights&&ze.numLightProbeGrids>0){let Gt=y,Ni=0;for(let Xr of E.state.lightProbeGridArray)Xr.texture!==null&&(Gt.textures[Ni]=Xr.texture,Gt.min[Ni]=Xr.boundingBox.min,Gt.max[Ni]=Xr.boundingBox.max,Gt.resolution[Ni]=Xr.resolution,Ni++);for(let Xr in Gt)Gt[Xr].length=Ni;Mi.probesSH.value=Gt.textures,Mi.probesMin.value=Gt.min,Mi.probesMax.value=Gt.max,Mi.probesResolution.value=Gt.resolution}cn.upload(O,Op(ze),Mi,Qe)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(cn.upload(O,Op(ze),Mi,Qe),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Mt.setValue(O,"center",z.center),Mt.setValue(O,"modelViewMatrix",z.modelViewMatrix),Mt.setValue(O,"normalMatrix",z.normalMatrix),Mt.setValue(O,"modelMatrix",z.matrixWorld),H.uniformsGroups!==void 0){let Gt=H.uniformsGroups;for(let Ni=0,Xr=Gt.length;Ni<Xr;Ni++){let zp=Gt[Ni];He.update(zp,Ai),He.bind(zp,Ai)}}return Ai}function gg(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function vg(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(S,N,V){let H=We.get(S);H.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),We.get(S.texture).__webglTexture=N,We.get(S.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:V,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let V=We.get(S);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,V=0){ie=S,Z=N,q=V;let H=null,z=!1,oe=!1;if(S){let xe=We.get(S);if(xe.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(O.FRAMEBUFFER,xe.__webglFramebuffer),se.copy(S.viewport),Be.copy(S.scissor),Ye=S.scissorTest,pe.viewport(se),pe.scissor(Be),pe.setScissorTest(Ye),Y=-1;return}else if(xe.__webglFramebuffer===void 0)Qe.setupRenderTarget(S);else if(xe.__hasExternalTextures)Qe.rebindTextures(S,We.get(S.texture).__webglTexture,We.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ke=S.depthTexture;if(xe.__boundDepthTexture!==ke){if(ke!==null&&We.has(ke)&&(S.width!==ke.image.width||S.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(S)}}let _e=S.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(oe=!0);let Re=We.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Re[N])?H=Re[N][V]:H=Re[N],z=!0):S.samples>0&&Qe.useMultisampledRTT(S)===!1?H=We.get(S).__webglMultisampledFramebuffer:Array.isArray(Re)?H=Re[V]:H=Re,se.copy(S.viewport),Be.copy(S.scissor),Ye=S.scissorTest}else se.copy(Ve).multiplyScalar(he).floor(),Be.copy($e).multiplyScalar(he).floor(),Ye=ae;if(V!==0&&(H=k),pe.bindFramebuffer(O.FRAMEBUFFER,H)&&pe.drawBuffers(S,H),pe.viewport(se),pe.scissor(Be),pe.setScissorTest(Ye),z){let xe=We.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,xe.__webglTexture,V)}else if(oe){let xe=N;for(let _e=0;_e<S.textures.length;_e++){let Re=We.get(S.textures[_e]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+_e,Re.__webglTexture,V,xe)}}else if(S!==null&&V!==0){let xe=We.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xe.__webglTexture,V)}Y=-1};function Bp(S){let N=We.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=It.textureFormatReadable(S.format),N.__typeReadable=It.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,V,H,z,oe,xe,_e=0){if(!(S&&S.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=We.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(Re=Re[xe],Array.isArray(Re)&&(Re=Re[0])),Re){pe.bindFramebuffer(O.FRAMEBUFFER,Re);try{let ke=S.textures[_e],dt=ke.format,xt=ke.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+_e);let Le=Bp(ke);if(Le.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-H&&V>=0&&V<=S.height-z&&O.readPixels(N,V,H,z,ge.convert(dt),ge.convert(xt),oe)}finally{let ke=ie!==null?We.get(ie).__webglFramebuffer:null;pe.bindFramebuffer(O.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(S,N,V,H,z,oe,xe,_e=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=We.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(Re=Re[xe],Array.isArray(Re)&&(Re=Re[0])),Re)if(N>=0&&N<=S.width-H&&V>=0&&V<=S.height-z){pe.bindFramebuffer(O.FRAMEBUFFER,Re);let ke=S.textures[_e],dt=ke.format,xt=ke.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+_e);let Le=Bp(ke);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Rt),O.bufferData(O.PIXEL_PACK_BUFFER,oe.byteLength,O.STREAM_READ),O.readPixels(N,V,H,z,ge.convert(dt),ge.convert(xt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let oi=ie!==null?We.get(ie).__webglFramebuffer:null;pe.bindFramebuffer(O.FRAMEBUFFER,oi);let Dt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await om(O,Dt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Rt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,oe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Rt),O.deleteSync(Dt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,V=0){let H=Math.pow(2,-V),z=Math.floor(S.image.width*H),oe=Math.floor(S.image.height*H),xe=N!==null?N.x:0,_e=N!==null?N.y:0;Qe.setTexture2D(S,0),O.copyTexSubImage2D(O.TEXTURE_2D,V,0,0,xe,_e,z,oe),pe.unbindTexture()},this.copyTextureToTexture=function(S,N,V=null,H=null,z=0,oe=0){let xe,_e,Re,ke,dt,xt,Le,Rt,oi,Dt=S.isCompressedTexture?S.mipmaps[oe]:S.image;if(V!==null)xe=V.max.x-V.min.x,_e=V.max.y-V.min.y,Re=V.isBox3?V.max.z-V.min.z:1,ke=V.min.x,dt=V.min.y,xt=V.isBox3?V.min.z:0;else{let Mt=Math.pow(2,-z);xe=Math.floor(Dt.width*Mt),_e=Math.floor(Dt.height*Mt),S.isDataArrayTexture?Re=Dt.depth:S.isData3DTexture?Re=Math.floor(Dt.depth*Mt):Re=1,ke=0,dt=0,xt=0}H!==null?(Le=H.x,Rt=H.y,oi=H.z):(Le=0,Rt=0,oi=0);let Ot=ge.convert(N.format),ei=ge.convert(N.type),ze;N.isData3DTexture?(Qe.setTexture3D(N,0),ze=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Qe.setTexture2DArray(N,0),ze=O.TEXTURE_2D_ARRAY):(Qe.setTexture2D(N,0),ze=O.TEXTURE_2D),pe.activeTexture(O.TEXTURE0),pe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),pe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),pe.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let Di=pe.getParameter(O.UNPACK_ROW_LENGTH),js=pe.getParameter(O.UNPACK_IMAGE_HEIGHT),qs=pe.getParameter(O.UNPACK_SKIP_PIXELS),Ai=pe.getParameter(O.UNPACK_SKIP_ROWS),gl=pe.getParameter(O.UNPACK_SKIP_IMAGES);pe.pixelStorei(O.UNPACK_ROW_LENGTH,Dt.width),pe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Dt.height),pe.pixelStorei(O.UNPACK_SKIP_PIXELS,ke),pe.pixelStorei(O.UNPACK_SKIP_ROWS,dt),pe.pixelStorei(O.UNPACK_SKIP_IMAGES,xt);let vs=S.isDataArrayTexture||S.isData3DTexture,Ys=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let Mt=We.get(S),Mi=We.get(N),_r=We.get(Mt.__renderTarget),Gt=We.get(Mi.__renderTarget);pe.bindFramebuffer(O.READ_FRAMEBUFFER,_r.__webglFramebuffer),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let Ni=0;Ni<Re;Ni++)vs&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,We.get(S).__webglTexture,z,xt+Ni),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,We.get(N).__webglTexture,oe,oi+Ni)),O.blitFramebuffer(ke,dt,ke+xe,dt+_e,Le,Rt,Le+xe,Rt+_e,O.DEPTH_BUFFER_BIT,O.NEAREST);pe.bindFramebuffer(O.READ_FRAMEBUFFER,null),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(z!==0||S.isRenderTargetTexture||We.has(S)){let Mt=We.get(S),Mi=We.get(N);pe.bindFramebuffer(O.READ_FRAMEBUFFER,L),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,W);for(let _r=0;_r<Re;_r++)vs?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Mt.__webglTexture,z,xt+_r):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Mt.__webglTexture,z),Ys?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Mi.__webglTexture,oe,oi+_r):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Mi.__webglTexture,oe),z!==0?O.blitFramebuffer(ke,dt,ke+xe,dt+_e,Le,Rt,Le+xe,Rt+_e,O.COLOR_BUFFER_BIT,O.NEAREST):Ys?O.copyTexSubImage3D(ze,oe,Le,Rt,oi+_r,ke,dt,xe,_e):O.copyTexSubImage2D(ze,oe,Le,Rt,ke,dt,xe,_e);pe.bindFramebuffer(O.READ_FRAMEBUFFER,null),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ys?S.isDataTexture||S.isData3DTexture?O.texSubImage3D(ze,oe,Le,Rt,oi,xe,_e,Re,Ot,ei,Dt.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(ze,oe,Le,Rt,oi,xe,_e,Re,Ot,Dt.data):O.texSubImage3D(ze,oe,Le,Rt,oi,xe,_e,Re,Ot,ei,Dt):S.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,oe,Le,Rt,xe,_e,Ot,ei,Dt.data):S.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,oe,Le,Rt,Dt.width,Dt.height,Ot,Dt.data):O.texSubImage2D(O.TEXTURE_2D,oe,Le,Rt,xe,_e,Ot,ei,Dt);pe.pixelStorei(O.UNPACK_ROW_LENGTH,Di),pe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,js),pe.pixelStorei(O.UNPACK_SKIP_PIXELS,qs),pe.pixelStorei(O.UNPACK_SKIP_ROWS,Ai),pe.pixelStorei(O.UNPACK_SKIP_IMAGES,gl),oe===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(ze),pe.unbindTexture()},this.initRenderTarget=function(S){We.get(S).__webglFramebuffer===void 0&&Qe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Qe.setTextureCube(S,0):S.isData3DTexture?Qe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Qe.setTexture2DArray(S,0):Qe.setTexture2D(S,0),pe.unbindTexture()},this.resetState=function(){Z=0,q=0,ie=null,pe.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return or}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var dn={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var er=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},mM=new oa(-1,1,1,-1,0,1),Wd=class extends Et{constructor(){super(),this.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xe([0,2,0,0,2,0],2))}},gM=new Wd,Ds=class{constructor(e){this._mesh=new qe(gM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,mM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var pn=class extends er{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Kt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ls.clone(e.uniforms),this.material=new Kt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ds(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var jo=class extends er{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let n,o;this.inverse?(n=0,o=1):(n=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),a.buffers.stencil.setFunc(s.ALWAYS,n,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(s.EQUAL,1,4294967295),a.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),a.buffers.stencil.setLocked(!0)}},Bh=class extends er{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var zh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Q);this._width=i.width,this._height=i.height,t=new si(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:pi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new pn(dn),this.copyPass.material.blending=ss,this.timer=new Ro}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,a=this.passes.length;s<a;s++){let n=this.passes[s];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),n.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}jo!==void 0&&(n instanceof jo?i=!0:n instanceof Bh&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Q);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Hh=class extends er{constructor(e,t,i=null,s=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new te}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let a,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),e.autoClear=s}};var $m={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new te(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var fn=class r extends er{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Q(e.x,e.y):new Q(256,256),this.clearColor=new te(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new si(a,n,{type:pi,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new si(a,n,{type:pi,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new si(a,n,{type:pi,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),a=Math.round(a/2),n=Math.round(n/2)}let o=$m;this.highPassUniforms=ls.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Kt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];a=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Q(1/a,1/n),a=Math.round(a/2),n=Math.round(n/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ls.clone(dn.uniforms),this.blendMaterial=new Kt({uniforms:this.copyUniforms,vertexShader:dn.vertexShader,fragmentShader:dn.fragmentShader,premultipliedAlpha:!0,blending:vt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new te,this._oldClearAlpha=1,this._basic=new Ft,this._fsQuad=new Ds(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(i,s),this.renderTargetsVertical[a].setSize(i,s),this.separableBlurMaterials[a].uniforms.invSize.value=new Q(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,a){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let n=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=n}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(i*i))/i);let s=[],a=[];for(let n=1;n<e;n+=2){let o=t[n],l=n+1<e?t[n+1]:0,c=o+l;s.push((n*o+(n+1)*l)/c),a.push(c)}return new Kt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Q(.5,.5)},direction:{value:new Q(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:a}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Kt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};fn.BlurDirectionX=new Q(1,0),fn.BlurDirectionY=new Q(0,1);var qo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Gh=class extends er{constructor(){super(),this.isOutputPass=!0,this.uniforms=ls.clone(qo.uniforms),this.material=new Qa({name:qo.name,uniforms:this.uniforms,vertexShader:qo.vertexShader,fragmentShader:qo.fragmentShader}),this._fsQuad=new Ds(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},pt.getTransfer(this._outputColorSpace)===Tt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Co?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Po?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Lo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ha?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Do?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===No?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Io&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var s0=window.OfflineAudioContext||window.webkitOfflineAudioContext,bi=(r,e)=>r+Math.random()*(e-r),Oe=null,Us,Hr,il,el,hs,kh,Zh,Vh,$h=!1,qd=null,gn=null,Gi={},Ko=null,Wh={};function vM(r){let t=new Float32Array(2048);for(let i=0;i<2048;i++){let s=i/2047*2-1;t[i]=Math.tanh(r*s)/Math.tanh(r)}return t}function St(r,e){let t=new s0(2,Math.ceil(44100*r),44100),i=t.createGain();return i.connect(t.destination),e(t,i,r),new Promise((s,a)=>{let n=!1;t.oncomplete=o=>{n||(n=!0,s(o.renderedBuffer))};try{let o=t.startRendering();o&&o.then&&o.then(l=>{n||(n=!0,s(l))},a)}catch(o){a(o)}}).then(_M)}function _M(r){let e=0;for(let i=0;i<r.numberOfChannels;i++){let s=r.getChannelData(i);for(let a=0;a<s.length;a++){let n=Math.abs(s[a]);n>e&&(e=n)}}if(e>0){let i=.95/e;for(let s=0;s<r.numberOfChannels;s++){let a=r.getChannelData(s);for(let n=0;n<a.length;n++)a[n]*=i}}let t=Math.min(256,r.length);for(let i=0;i<r.numberOfChannels;i++){let s=r.getChannelData(i);for(let a=0;a<t;a++)s[s.length-1-a]*=a/t}return r}function ti(r,e){let t=r.createBuffer(2,Math.ceil(44100*e),44100);for(let i=0;i<2;i++){let s=t.getChannelData(i);for(let a=0;a<s.length;a++)s[a]=Math.random()*2-1}return t}function $o(r,e){let t=r.createBuffer(2,Math.ceil(44100*e),44100);for(let i=0;i<2;i++){let s=t.getChannelData(i),a=0;for(let n=0;n<s.length;n++)a=(a+.02*(Math.random()*2-1))/1.02,s[n]=a*3.5}return t}function Nt(r,e,t=0,i=0,s){let a=r.createBufferSource();return a.buffer=e,s?a.start(t,i,s):a.start(t,i),a}function nt(r,e,t,i=0,s){let a=r.createOscillator();return a.type=e,a.frequency.setValueAtTime(t,i),a.start(i),s&&a.stop(s),a}function Ie(r,e){let t=r.createGain();t.gain.setValueAtTime(e[0][1],e[0][0]);for(let i=1;i<e.length;i++){let[s,a,n]=e[i];n?t.gain.linearRampToValueAtTime(a,s):t.gain.exponentialRampToValueAtTime(Math.max(a,1e-4),s)}return t}function Ke(r,e,t,i=.7){let s=r.createBiquadFilter();return s.type=e,s.frequency.value=t,s.Q.value=i,s}function Ar(r,e){let t=r.createWaveShaper();return t.curve=vM(e),t.oversample="4x",t}function Hi(r,e){let t=r.createStereoPanner();return t.pan.value=e,t}function gi(r,e){let t=r.createGain();return t.gain.value=e,t}var Se=(...r)=>{for(let e=0;e<r.length-1;e++)r[e].connect(r[e+1]);return r[r.length-1]};function Rr(r,e,t,i,s="sine"){let a=nt(r,s,e),n=gi(r,t);return a.connect(n),n.connect(i),a}function Qo(r,e,t,i,s,a,n=1500,o=6e3){let l=ti(r,.5);for(let c=0;c<t;c++){let h=i+Math.pow(Math.random(),1.6)*(s-i),u=bi(.004,.025);Se(Nt(r,l,h,bi(0,.4),u),Ke(r,"bandpass",bi(n,o),1.2),gi(r,a*(1-(h-i)/(s-i))*bi(.3,1)),Hi(r,bi(-.9,.9)),e)}}function Yo(r,e,t,i){Se(Nt(r,ti(r,.08)),Ke(r,"highpass",900),Ie(r,[[0,1],[.06,1e-4]]),gi(r,.9),e);let s=Ke(r,"lowpass",5200-i*1500,.8);s.frequency.setValueAtTime(5200-i*1500,0),s.frequency.exponentialRampToValueAtTime(110,t*.8),Se(Nt(r,$o(r,t)),s,Ar(r,2.5+i),Ie(r,[[0,1e-4],[.012,1,1],[t*.95,1e-4]]),gi(r,1.1),e);let a=nt(r,"sine",100-i*15,0,t);a.frequency.exponentialRampToValueAtTime(28,t*.45),Se(a,Ie(r,[[0,1e-4],[.01,1,1],[t*.5,1e-4]]),gi(r,.9+i*.3),e),Qo(r,e,Math.floor(30+i*40),.06,t*.75,.35)}function jh(r,e,t,i,s,a=1,n=1,o=0){let l=Ke(r,"lowpass",300,1.2);l.frequency.setValueAtTime(300,i),l.frequency.exponentialRampToValueAtTime(2600*a,i+.1),l.frequency.exponentialRampToValueAtTime(1100*a,i+Math.min(.6,s));let c=Ie(r,[[i,1e-4],[i+.05,n,1],[i+s,n*.8,1],[i+s+.3,1e-4]]);for(let h of[-7,-2,3,8]){let u=nt(r,"sawtooth",t*Math.pow(2,(h-40)/1200),i,i+s+.4);u.frequency.exponentialRampToValueAtTime(t*Math.pow(2,h/1200),i+.06),u.connect(l)}Se(l,Ar(r,1.6),c,Hi(r,o),e)}function qh(r,e,t,i,s=1){for(let[a,n,o]of[[1,1,1.8],[1.5,.5,1.1],[1.98,.35,.8],[2.44,.2,.6]]){let l=nt(r,"sine",t*a*1.04,i,i+o+.1);l.frequency.exponentialRampToValueAtTime(t*a,i+.05),Se(l,Ie(r,[[i,1e-4],[i+.005,n*s,1],[i+o,1e-4]]),e)}Se(Nt(r,ti(r,.1),i),Ke(r,"lowpass",1400),Ie(r,[[i,.5*s],[i+.06,1e-4]]),e)}var Qm={shoot:r=>St(.4,(e,t)=>{let i=2500*(1+r*.06);for(let[a,n]of[[0,-.3],[60,.3]]){let o=nt(e,"sawtooth",i+a,0,.35);o.frequency.exponentialRampToValueAtTime(170,.2);let l=nt(e,"square",(i+a)*.5,0,.35);l.frequency.exponentialRampToValueAtTime(85,.24);let c=Ke(e,"bandpass",3400,2.2);c.frequency.exponentialRampToValueAtTime(450,.24),o.connect(c),l.connect(c),Se(c,Ar(e,2.2),Ie(e,[[0,1e-4],[.003,.5,1],[.28,1e-4]]),Hi(e,n),t)}Se(Nt(e,ti(e,.03)),Ke(e,"highpass",3e3),Ie(e,[[0,.4],[.02,1e-4]]),t);let s=nt(e,"sine",190,0,.15);s.frequency.exponentialRampToValueAtTime(45,.1),Se(s,Ie(e,[[0,.7],[.12,1e-4]]),t)}),hit:r=>St(.45,(e,t)=>{Se(Nt(e,ti(e,.1)),Ke(e,"bandpass",1400+r*400,.9),Ie(e,[[0,1],[.08,1e-4]]),t);for(let a of[620,1013,1588,2391])Se(nt(e,"sine",a*(1+r*.07),0,.4),Ie(e,[[0,.25],[bi(.15,.35),1e-4]]),Hi(e,bi(-.4,.4)),t);let i=nt(e,"sine",140,0,.2);i.frequency.exponentialRampToValueAtTime(55,.12),Se(i,Ie(e,[[0,.8],[.15,1e-4]]),t);let s=nt(e,"sawtooth",300,0,.2);s.frequency.exponentialRampToValueAtTime(90,.15),Se(s,Ke(e,"lowpass",900,6),Ie(e,[[0,.35],[.16,1e-4]]),t)}),boom:r=>St(2.2,(e,t,i)=>Yo(e,t,i,.3+r*.2)),big:r=>St(3.6,(e,t,i)=>{Yo(e,t,i,1+r*.3),Se(Nt(e,ti(e,.08),.09),Ke(e,"highpass",600),Ie(e,[[.09,.8],[.16,1e-4]]),t),Se(Nt(e,$o(e,i)),Ke(e,"lowpass",140),Ie(e,[[0,1e-4],[.2,1,1],[i,1e-4]]),gi(e,1.2),t)}),zap:r=>St(.5,(e,t)=>{for(let[i,s]of[[1,-.25],[1.012,.25]]){let a=nt(e,"sine",420*i*(1+r*.1),0,.5);a.frequency.exponentialRampToValueAtTime(1150*i,.3),Rr(e,52,320,a.frequency),Se(a,Ke(e,"bandpass",1300,.9),Ar(e,1.8),Ie(e,[[0,1e-4],[.01,.6,1],[.42,1e-4]]),Hi(e,s),t)}Se(Nt(e,ti(e,.4)),Ke(e,"highpass",4500),Ie(e,[[0,.12],[.3,1e-4]]),t)}),dive:r=>St(1,(e,t)=>{let i=680*(1+r*.12),s=e.createGain();for(let[n,o]of[[1,-.35],[1.008,0],[.991,.35]]){let l=nt(e,"sawtooth",i*n,0,1);l.frequency.linearRampToValueAtTime(i*n*1.9,.15),l.frequency.exponentialRampToValueAtTime(i*n*.7,.9),Rr(e,27+n*3,i*.07,l.frequency),Se(l,Hi(e,o),s)}let a=e.createGain();for(let[n,o,l]of[[900,6,1],[1650,8,.8],[2900,10,.5]])Se(s,Ke(e,"bandpass",n,o),gi(e,l),a);Se(a,Ar(e,4),Ie(e,[[0,1e-4],[.04,1,1],[.5,.6],[.92,1e-4]]),t),Se(Nt(e,ti(e,1)),Ke(e,"bandpass",3200,1.2),Ie(e,[[0,1e-4],[.05,.35,1],[.8,1e-4]]),t)}),roar:r=>St(2.6,(e,t)=>{let i=gi(e,.6);Rr(e,23+r*4,.4,i.gain);let s=e.createGain();for(let[n,o]of[[62,"sawtooth"],[93,"sawtooth"],[31,"square"],[124,"sawtooth"]]){let l=nt(e,o,n*(1+r*.05),0,2.6);l.frequency.linearRampToValueAtTime(n*1.25,.4),l.frequency.exponentialRampToValueAtTime(n*.8,2.4),Rr(e,6.5,n*.05,l.frequency),l.connect(s)}Se(Nt(e,ti(e,2.6)),Ke(e,"bandpass",900,2),gi(e,.6),s);let a=e.createGain();for(let[n,o,l]of[[650,380,5],[1050,720,6],[2500,2e3,7]]){let c=Ke(e,"bandpass",n,l);c.frequency.linearRampToValueAtTime(o,2.2),Se(s,c,a)}Se(a,i,Ar(e,6),Ie(e,[[0,1e-4],[.15,1,1],[1.7,.8,1],[2.5,1e-4]]),t),Se(nt(e,"sine",44,0,2.6),Ie(e,[[0,1e-4],[.2,.9,1],[2.4,1e-4]]),t)}),braam:()=>St(4.5,(r,e)=>{for(let[t,i]of[[36.7,0],[73.4,-.4],[110,.4],[146.8,0]]){let s=Ke(r,"lowpass",180,1.5);s.frequency.exponentialRampToValueAtTime(1800,.5),s.frequency.exponentialRampToValueAtTime(400,4.2);for(let a of[-9,0,9])nt(r,"sawtooth",t*Math.pow(2,a/1200),0,4.5).connect(s);Se(s,Ar(r,3),Ie(r,[[0,1e-4],[.12,1,1],[2.5,.7],[4.4,1e-4]]),Hi(r,i),e)}Yo(r,e,3,.6)}),hurt:()=>St(1.6,(r,e)=>{let t=r.createDelay(.05);t.delayTime.value=.0067;let i=gi(r,.75);t.connect(i),i.connect(t);let s=Se(Nt(r,ti(r,.4)),Ie(r,[[0,1],[.35,1e-4]]));s.connect(t),Se(t,Ke(r,"bandpass",1900,1.4),gi(r,.7),e),s.connect(e);for(let a of[.05,.3]){let n=nt(r,"square",880,a,a+.22);n.frequency.exponentialRampToValueAtTime(330,a+.2),Se(n,Ke(r,"lowpass",2500),Ie(r,[[a,1e-4],[a+.01,.25,1],[a+.2,1e-4]]),e)}Yo(r,e,1.5,.4)}),launch:()=>St(1.8,(r,e)=>{let t=nt(r,"sine",130,0,.3);t.frequency.exponentialRampToValueAtTime(45,.25),Se(t,Ie(r,[[0,1],[.25,1e-4]]),e);let i=Ke(r,"bandpass",300,1.6);i.frequency.exponentialRampToValueAtTime(2600,1.2),Se(Nt(r,$o(r,1.8)),i,Ar(r,2),Ie(r,[[0,1e-4],[.08,1,1],[.6,.8],[1.7,1e-4]]),e),Se(Nt(r,ti(r,1.8)),Ke(r,"highpass",5e3),Ie(r,[[0,1e-4],[.05,.3,1],[1.5,1e-4]]),e),Qo(r,e,30,.05,1.2,.25,2e3,7e3)}),power:()=>St(2,(r,e)=>{[0,4,7,12,16,19,24].forEach((t,i)=>{let s=i*.065,a=587.3*Math.pow(2,t/12),n=nt(r,"sine",a,s,s+1.6),o=nt(r,"sine",a*3.5,s,s+1.6),l=Ie(r,[[s,a*2],[s+1.2,1]]);o.connect(l),l.connect(n.frequency),Se(n,Ie(r,[[s,1e-4],[s+.005,.4,1],[s+1.5,1e-4]]),Hi(r,i%2?.5:-.5),e),Se(nt(r,"sine",a*2,s,s+.9),Ie(r,[[s,.08],[s+.8,1e-4]]),e)})}),wave:()=>St(2.6,(r,e)=>{let t=[146.8,174.6,220,293.7];[[0,.16],[.24,.16],[.48,1.4]].forEach(([i,s],a)=>{t.forEach((n,o)=>jh(r,e,n,i,s,a===2?1.2:.9,.5,(o-1.5)*.3)),qh(r,e,73.4,i,a===2?1:.6)})}),over:()=>St(4.5,(r,e)=>{[[293.7,0],[261.6,.7],[233.1,1.4],[220,2.1]].forEach(([t,i],s)=>{jh(r,e,t,i,s===3?1.8:.6,.7,.6),jh(r,e,t/2,i,s===3?1.8:.6,.6,.5),qh(r,e,73.4*(s===3?.75:1),i,.8)})}),firework:()=>St(2,(r,e)=>{let t=nt(r,"sine",800,0,.45);t.frequency.exponentialRampToValueAtTime(2600,.42),Se(t,Ie(r,[[0,1e-4],[.05,.12,1],[.44,1e-4]]),e),Se(Nt(r,ti(r,.06),.45),Ke(r,"highpass",700),Ie(r,[[.45,1],[.5,1e-4]]),e);let i=Ke(r,"lowpass",2200);i.frequency.setValueAtTime(2200,.45),i.frequency.exponentialRampToValueAtTime(120,1.3),Se(Nt(r,$o(r,1.4),.45),i,Ie(r,[[.45,1e-4],[.46,1,1],[1.4,1e-4]]),e),Qo(r,e,70,.6,1.9,.4,2500,8e3)}),pickup:r=>St(1.2,(e,t)=>{let i=nt(e,"sawtooth",300,0,.35);i.frequency.exponentialRampToValueAtTime(2400,.3),Se(i,Ke(e,"bandpass",1500,3),Ie(e,[[0,1e-4],[.02,.35,1],[.33,1e-4]]),t),[0,7,12,19].forEach((s,a)=>{let n=.12+a*.05,o=880*Math.pow(2,(s+r*2)/12);Se(nt(e,"triangle",o,n,n+.9),Ie(e,[[n,1e-4],[n+.004,.35,1],[n+.85,1e-4]]),Hi(e,a%2?.4:-.4),t)}),Qo(e,t,25,.1,.9,.15,5e3,1e4)}),shotgun:r=>St(.9,(e,t)=>{let i=nt(e,"sine",160,0,.3);i.frequency.exponentialRampToValueAtTime(38,.22),Se(i,Ar(e,3),Ie(e,[[0,1],[.25,1e-4]]),t);let s=Ke(e,"lowpass",6e3,1);s.frequency.exponentialRampToValueAtTime(300,.5),Se(Nt(e,ti(e,.6)),s,Ie(e,[[0,1],[.05,.6],[.55,1e-4]]),t);let a=nt(e,"square",900*(1+r*.05),0,.3);a.frequency.exponentialRampToValueAtTime(120,.25),Se(a,Ke(e,"bandpass",1200,2),Ie(e,[[0,.4],[.25,1e-4]]),t)}),lightning:r=>St(.8,(e,t)=>{Qo(e,t,90,0,.6,.6,1500,9e3);let i=Se(Nt(e,ti(e,.7)),Ke(e,"highpass",1800),Ie(e,[[0,1],[.03,.3],[.6,1e-4]])),s=gi(e,.5);Rr(e,70+r*20,.5,s.gain),Se(i,s,t);let a=nt(e,"sawtooth",120,0,.6);Rr(e,37,60,a.frequency),Se(a,Ke(e,"lowpass",1400,4),Ar(e,4),Ie(e,[[0,.6],[.5,1e-4]]),t)}),beam:()=>St(2,(r,e)=>{let t=r.createGain();for(let[a,n,o]of[[55,"sawtooth",.7],[110,"sawtooth",.5],[111,"sawtooth",.4],[220,"square",.15],[330,"sawtooth",.2]])Se(nt(r,n,a,0,2),gi(r,o),t);let i=Ke(r,"lowpass",1600,5);Rr(r,4,600,i.frequency),Se(t,i,Ar(r,2.5),gi(r,.8),e);let s=gi(r,.2);Rr(r,8,.15,s.gain),Se(Nt(r,ti(r,2)),Ke(r,"bandpass",4e3,1.5),s,e)}),swarm:r=>St(1,(e,t)=>{for(let s=0;s<4;s++){let a=s*.07,n=Ke(e,"bandpass",600,3);n.frequency.setValueAtTime(600,a),n.frequency.exponentialRampToValueAtTime(3500,a+.35),Se(Nt(e,ti(e,.4),a),n,Ie(e,[[a,1e-4],[a+.02,.9,1],[a+.4,1e-4]]),Hi(e,(s-1.5)*.4),t)}let i=nt(e,"sine",120,0,.2);i.frequency.exponentialRampToValueAtTime(50,.15),Se(i,Ie(e,[[0,.7],[.18,1e-4]]),t)}),shield:()=>St(1.6,(r,e)=>{for(let[t,i]of[[110,-.4],[165,.4],[220.5,0]]){let s=nt(r,"sawtooth",t*.5,0,1.6);s.frequency.exponentialRampToValueAtTime(t*2,.6);let a=Ke(r,"lowpass",300,8);a.frequency.exponentialRampToValueAtTime(3e3,.6),a.frequency.exponentialRampToValueAtTime(500,1.5),Se(s,a,Ie(r,[[0,1e-4],[.3,.6,1],[1.5,1e-4]]),Hi(r,i),e)}}),nova:()=>St(3.2,(r,e,t)=>{Se(Nt(r,ti(r,.5)),Ke(r,"bandpass",1200,1),Ie(r,[[0,1e-4],[.45,.8,1],[.5,1e-4]]),e),Yo(r,e,t,1.3);let i=nt(r,"sine",90,.5,2.5);i.frequency.exponentialRampToValueAtTime(25,2.4),Se(i,Ie(r,[[.5,1e-4],[.52,1,1],[2.4,1e-4]]),e);let s=nt(r,"sawtooth",600,.5,2);s.frequency.exponentialRampToValueAtTime(60,1.8),Se(s,Ke(r,"lowpass",2e3),Ie(r,[[.5,.3],[1.8,1e-4]]),e)}),slowmo:()=>St(2.2,(r,e)=>{for(let[t,i]of[[440,-.3],[554,.3],[659,0]]){let s=nt(r,"sawtooth",t,0,2.2);s.frequency.exponentialRampToValueAtTime(t/4,1.8),Se(s,Ke(r,"lowpass",1800,2),Ie(r,[[0,1e-4],[.05,.4,1],[2.1,1e-4]]),Hi(r,i),e)}qh(r,e,55,0,.8)}),powerdown:()=>St(.7,(r,e)=>{[0,-5,-12].forEach((t,i)=>{let s=i*.1,a=660*Math.pow(2,t/12);Se(nt(r,"square",a,s,s+.12),Ke(r,"lowpass",2e3),Ie(r,[[s,1e-4],[s+.005,.3,1],[s+.11,1e-4]]),e)})}),distant:()=>St(4,(r,e)=>{Se(Nt(r,$o(r,4)),Ke(r,"lowpass",180),Ie(r,[[0,1e-4],[.08,1,1],[3.8,1e-4]]),gi(r,1.3),e),Se(nt(r,"sine",38,0,3),Ie(r,[[0,1e-4],[.05,.8,1],[2.5,1e-4]]),e)})},Jh={shoot:[.2,.1,4,3],hit:[.45,.15,5,3],boom:[.55,.3,6,3],big:[.85,.35,4,2],zap:[.28,.2,5,2],dive:[.32,.25,3,3],roar:[.95,.4,2,2],braam:[.9,.4,1,1],hurt:[.8,.25,2,1],launch:[.55,.3,3,1],power:[.45,.45,2,1],wave:[.55,.45,1,1],over:[.65,.5,1,1],firework:[.45,.4,4,2],distant:[.8,.5,3,1],pickup:[.5,.35,3,2],shotgun:[.42,.15,3,2],lightning:[.45,.25,3,2],beam:[.3,.2,1,1],swarm:[.45,.2,2,1],shield:[.5,.35,1,1],nova:[.95,.4,1,1],slowmo:[.6,.45,1,1],powerdown:[.4,.2,2,1]},Xd=73.42,jd=146.83,Zo=293.66,e0={str:()=>St(4.5,(r,e)=>{let t=Ke(r,"lowpass",2200,.5);for(let i=0;i<7;i++){let s=nt(r,"sawtooth",jd*Math.pow(2,bi(-14,14)/1200),0,4.5);Rr(r,bi(4.5,5.8),jd*.004,s.frequency),Se(s,Hi(r,bi(-.8,.8)),t)}Se(t,Ke(r,"highpass",90),Ie(r,[[0,1e-4],[.5,1,1],[4.5,.9,1]]),e)}),ost:()=>St(.4,(r,e)=>{let t=Ke(r,"lowpass",3500,1.5);t.frequency.exponentialRampToValueAtTime(500,.2);for(let i of[-8,0,8])nt(r,"sawtooth",Xd*Math.pow(2,i/1200),0,.4).connect(t);nt(r,"square",Xd/2,0,.4).connect(gi(r,.5)).connect(t),Se(t,Ie(r,[[0,1e-4],[.006,1,1],[.3,1e-4]]),e),Se(Nt(r,ti(r,.05)),Ke(r,"bandpass",2500,1),Ie(r,[[0,.15],[.04,1e-4]]),e)}),brass:()=>St(2.5,(r,e)=>jh(r,e,jd,0,1.9,1,1)),horn:()=>St(2.5,(r,e)=>{let t=Ke(r,"lowpass",900,.8);t.frequency.linearRampToValueAtTime(1500,.2);for(let i of[-5,5]){let s=nt(r,"sawtooth",Zo*Math.pow(2,i/1200),0,2.5);Rr(r,5.2,Zo*.005,s.frequency),s.connect(t)}nt(r,"triangle",Zo,0,2.5).connect(t),Se(t,Ie(r,[[0,1e-4],[.08,1,1],[2.3,.85,1],[2.5,1e-4]]),e)}),choir:()=>St(6,(r,e)=>{let t=r.createGain();for(let s=0;s<5;s++){let a=nt(r,s%2?"sawtooth":"square",Zo*Math.pow(2,bi(-10,10)/1200),0,6);Rr(r,bi(4.8,5.8),Zo*.008,a.frequency),Se(a,Hi(r,bi(-.7,.7)),t)}let i=r.createGain();for(let[s,a,n]of[[720,6,1],[1150,7,.6],[2650,9,.35]])Se(t,Ke(r,"bandpass",s,a),gi(r,n),i);Se(i,Ie(r,[[0,1e-4],[.8,1,1],[6,.9,1]]),e),Se(Nt(r,ti(r,6)),Ke(r,"bandpass",5e3,2),Ie(r,[[0,1e-4],[.8,.04,1],[6,.03,1]]),e)}),taiko:()=>St(1.6,(r,e)=>{let t=nt(r,"sine",92,0,1.6);t.frequency.exponentialRampToValueAtTime(48,.35),Se(t,Ie(r,[[0,1e-4],[.004,1,1],[1.3,1e-4]]),e);let i=nt(r,"triangle",140,0,.5);i.frequency.exponentialRampToValueAtTime(70,.2),Se(i,Ie(r,[[0,.5],[.3,1e-4]]),e);let s=Nt(r,ti(r,.3));Se(s,Ke(r,"lowpass",1300),Ie(r,[[0,.8],[.12,1e-4]]),e),Se(s,Ke(r,"bandpass",105,9),gi(r,6),Ie(r,[[0,1],[.6,1e-4]]),e)}),drum:()=>St(.5,(r,e)=>{let t=nt(r,"sine",210,0,.5);t.frequency.exponentialRampToValueAtTime(120,.12),Se(t,Ie(r,[[0,1e-4],[.003,.8,1],[.35,1e-4]]),e),Se(Nt(r,ti(r,.2)),Ke(r,"bandpass",900,1.2),Ie(r,[[0,.7],[.12,1e-4]]),e)}),timp:()=>St(2.6,(r,e)=>qh(r,e,Xd,0,1)),swell:()=>St(2.6,(r,e)=>{let t=Ke(r,"highpass",2500);Se(Nt(r,ti(r,2.6)),t,Ie(r,[[0,1e-4],[2.45,1],[2.55,1e-4]]),e)})};function Zd(){if(Ko||!s0)return Ko;let r=[];for(let e in Qm){let t=Jh[e][3];Gi[e]=[];for(let i=0;i<t;i++)r.push(Qm[e](i).then(s=>Gi[e].push(s)))}for(let e in e0)r.push(e0[e]().then(t=>{Gi[e]=[t]}));return Ko=Promise.all(r).catch(e=>console.warn("audio render failed",e)),Ko}try{Zd()}catch(r){}function yM(r=2.8){let e=Math.floor(Oe.sampleRate*r),t=Oe.createBuffer(2,e,Oe.sampleRate);for(let s=0;s<2;s++){let a=t.getChannelData(s),n=0;for(let o=0;o<e;o++){let l=o/Oe.sampleRate,c=Math.min(.97,.15+l*.35);n=n*c+(Math.random()*2-1)*(1-c),a[o]=n*Math.pow(1-o/e,2.2)*(l<.015?0:1)*2.5}}let i=Oe.createConvolver();return i.buffer=t,i}function us(){if(!Oe){try{Oe=new(window.AudioContext||window.webkitAudioContext)}catch(e){return}Hr=Oe.createDynamicsCompressor(),Hr.threshold.value=-14,Hr.knee.value=10,Hr.ratio.value=4,Hr.attack.value=.003,Hr.release.value=.25,Us=Oe.createGain(),Us.gain.value=$h?0:.9,Hr.connect(Us),Us.connect(Oe.destination),gn=Oe.createAnalyser(),gn.fftSize=2048,Us.connect(gn),il=Oe.createGain(),il.connect(Hr),hs=Oe.createGain(),hs.gain.value=.42,hs.connect(Hr),el=Oe.createGain(),el.connect(hs),kh=yM();let r=Oe.createGain();r.gain.value=.55,kh.connect(r),r.connect(Hr),Zh=Oe.createGain(),Zh.connect(kh),Vh=Oe.createGain(),Vh.gain.value=.32,hs.connect(Vh),Vh.connect(kh),Zd()}if(Oe.state!=="running")try{let r=Oe.resume();r&&r.catch&&r.catch(()=>{})}catch(r){}}var Yd=!1,wr=null,xM="data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQgAAAAAAAAAAAAAAA==";function MM(){if(us(),!!Oe){try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch(r){}if(!wr)try{wr=document.createElement("audio"),wr.setAttribute("playsinline",""),wr.setAttribute("x-webkit-airplay","deny"),wr.loop=!0,wr.preload="auto",wr.src=xM}catch(r){wr=null}if(wr&&wr.paused)try{let r=wr.play();r&&r.catch&&r.catch(()=>{})}catch(r){}if(!Yd)try{let r=Oe.createBuffer(1,1,Oe.sampleRate),e=Oe.createBufferSource();e.buffer=r,e.connect(Oe.destination),e.start(0)}catch(r){}Oe.state==="running"&&(Yd=!0)}}if(typeof window!="undefined"){for(let r of["pointerup","touchend","click","keydown","mousedown"])window.addEventListener(r,MM,{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{if(Oe&&!document.hidden&&(Yd=!1,Oe.state!=="running"))try{Oe.resume().catch(()=>{})}catch(r){}})}function Jd(r){$h=r,Us&&Us.gain.setTargetAtTime(r?0:.9,Oe.currentTime,.05)}function a0(r){qd=r}function $t(r,e,t=1,i=1){if(!Oe||$h)return;if(Oe.state!=="running"){try{Oe.resume().catch(()=>{})}catch(m){}return}let s=Gi[r];if(!s||!s.length)return;let[a,n,o]=Jh[r];if((Wh[r]||0)>=o)return;let l=a*t,c=0;if(e&&qd){let m=qd(e);l*=m.gain,c=m.pan}if(l<.01)return;let h=Oe.createBufferSource();h.buffer=s[Math.floor(Math.random()*s.length)],h.playbackRate.value=i*bi(.94,1.06);let u=Oe.createGain();u.gain.value=l;let d=Oe.createStereoPanner?Oe.createStereoPanner():null;d?(d.pan.value=c,h.connect(u),u.connect(d),d.connect(il)):(h.connect(u),u.connect(il));let p=Oe.createGain();p.gain.value=n,u.connect(p),p.connect(Zh),Wh[r]=(Wh[r]||0)+1,h.onended=()=>{Wh[r]--},h.start()}function Jo(r,e){if(!hs)return;let t=Oe.currentTime;hs.gain.cancelScheduledValues(t),hs.gain.setTargetAtTime(.42*(1-r),t,.02),hs.gain.setTargetAtTime(.42,t+e,.4)}var et={shoot:()=>$t("shoot"),hit:r=>$t("hit",r),boom:r=>$t("boom",r),big:r=>{$t("big",r),Jo(.45,.6)},zap:r=>$t("zap",r),dive:r=>$t("dive",r),hurt:()=>{$t("hurt"),Jo(.5,.8)},wave:()=>$t("wave"),power:()=>$t("power"),launch:()=>$t("launch"),roar:r=>{$t("roar",r),Jo(.4,1.5)},braam:()=>{$t("braam"),Jo(.6,2.5)},over:()=>$t("over"),firework:r=>$t("firework",r),distant:r=>$t("distant",null,r,bi(.8,1.1)),pickup:()=>$t("pickup"),shotgun:()=>$t("shotgun"),lightning:()=>$t("lightning"),swarm:()=>$t("swarm"),shield:()=>$t("shield"),nova:()=>{$t("nova"),Jo(.6,1.2)},slowmo:()=>$t("slowmo"),powerdown:()=>$t("powerdown"),beam(r){if(r&&!cs){if(!Oe||$h||Oe.state!=="running"||!Gi.beam||!Gi.beam.length)return;cs=Oe.createBufferSource(),cs.buffer=Gi.beam[0],cs.loop=!0,Ns=Oe.createGain(),Ns.gain.value=0,Ns.gain.setTargetAtTime(Jh.beam[0],Oe.currentTime,.03),cs.connect(Ns),Ns.connect(il);let e=Oe.createGain();e.gain.value=Jh.beam[1],Ns.connect(e),e.connect(Zh),cs.start()}else if(!r&&cs){Ns.gain.setTargetAtTime(0,Oe.currentTime,.04);try{cs.stop(Oe.currentTime+.3)}catch(e){}cs=null,Ns=null}}},cs=null,Ns=null,SM=96,tl=60/SM,n0=tl/4,Xh=tl*4,bM=[{root:0,pad:[0,3,7],top:7},{root:-4,pad:[-4,0,3],top:8},{root:3,pad:[-2,3,7],top:10},{root:-2,pad:[-2,2,5],top:14}],TM=[[0,0,1.5],[1.5,3,.5],[2,7,2],[4,5,1],[5,3,1],[6,0,2],[8,3,1.5],[9.5,5,.5],[10,7,2],[12,10,2],[14,7,1],[15,5,1]],EM=[1,.45,.6,1,.45,.6,1,.45,1,.45,.6,1,.45,.6,1,.7],t0=[{pad:.75,choir:.5,ost:0,drum:0,brass:0},{pad:.55,choir:.35,ost:.6,drum:.65,brass:.35},{pad:.65,choir:.6,ost:.9,drum:1,brass:.85}],Kh=!1,Os=0,Yh=0,mn=0,wM=null,fa=null;function pr(r,e,t,i,s,a,n=.01,o=.3){let l=Gi[r]&&Gi[r][0];if(!l)return;let c=Oe.createBufferSource();c.buffer=l,c.playbackRate.value=Math.pow(2,e/12);let h=Oe.createGain();h.gain.setValueAtTime(0,t),h.gain.linearRampToValueAtTime(s,t+n),h.gain.setValueAtTime(s,t+i),h.gain.linearRampToValueAtTime(0,t+i+o),c.connect(h),h.connect(a),c.start(t),c.stop(t+i+o+.05)}function AM(r,e){let t=Math.floor(r/16),i=r%16,s=bM[t],a=fa;if(i===0&&(s.pad.forEach(o=>pr("str",o,e,Xh,.3,a.pad,.35,.9)),s.pad.forEach(o=>pr("str",o-12,e,Xh,.18,a.pad,.35,.9)),pr("choir",s.top,e,Xh,.35,a.choir,.5,1),t===3&&pr("swell",0,e,Xh-.05,.25,a.drum,.01,.05),t===0&&pr("timp",0,e,2,.7,a.drum,.005,.5)),pr("ost",s.root+(i===14?12:0),e,n0*.9,.38*EM[i],a.ost,.004,.08),(Os>=2?[0,3,6,8,10,11,14]:[0,6,8]).includes(i)?pr("taiko",bi(-.4,.4),e,1.2,i===0?.9:.6,a.drum,.002,.3):(Os>=2&&i%2===0||i===4||i===12)&&pr("drum",bi(-.5,.5),e,.3,.3,a.drum,.002,.1),t===3&&i>=12&&pr("drum",2+(i-12),e,.25,.4,a.drum,.002,.1),i===0&&(Os>=2||t===0)&&s.pad.forEach(o=>pr("brass",o,e,tl*1.2,.3,a.brass,.03,.4)),Os>=2&&i===10&&s.pad.forEach(o=>pr("brass",o,e,tl*.5,.25,a.brass,.02,.2)),Os>=2)for(let[o,l,c]of TM)Math.round(o*4)===t*16+i&&pr("horn",l,e,c*tl*.95,.38,a.brass,.06,.25)}function i0(){if(!(!Oe||!Kh))for(mn<Oe.currentTime-.05&&(mn=Oe.currentTime+.05);mn<Oe.currentTime+.7;)AM(Yh,mn),Yh=(Yh+1)%64,mn+=n0}function r0(r,e){let t=Oe.currentTime;for(let i in t0[r])fa[i].gain.setTargetAtTime(t0[r][i],t,e)}var Gr={start(){if(!(!Oe||Kh)){if(!Gi.str||!Gi.choir||!Gi.taiko){Zd()&&Ko.then(()=>Gr.start());return}fa={};for(let r of["pad","choir","ost","drum","brass"])fa[r]=Oe.createGain(),fa[r].gain.value=0,fa[r].connect(el);Kh=!0,Yh=0,mn=Oe.currentTime+.1,r0(Os,.5),wM=setInterval(i0,50),i0()}},setLevel(r){Os=r,fa&&r0(r,r===2?.3:1.2)},pause(r){el&&el.gain.setTargetAtTime(r?.3:1,Oe.currentTime,.2)}};function o0(){if(!gn)return{ready:Object.keys(Gi).length,state:"none"};let r=new Float32Array(gn.fftSize);gn.getFloatTimeDomainData(r);let e=0,t=0;for(let i of r)e=Math.max(e,Math.abs(i)),t+=i*i;return{ready:Object.keys(Gi).length,state:Oe.state,peak:e,rms:Math.sqrt(t/r.length),music:Kh,level:Os}}function l0(){let r=Oe.createMediaStreamDestination();return Us.connect(r),r.stream}var CA=new R;var st=r=>document.getElementById(r),ui=(r,e,t)=>r<e?e:r>t?t:r,U=(r,e)=>r+Math.random()*(e-r),Gs=r=>r[Math.floor(Math.random()*r.length)],ct=Math.PI*2,Kd=Math.PI/180,wi=matchMedia("(pointer: coarse)").matches,Ne=()=>new R,Ei;try{Ei=new Uh({antialias:!wi,powerPreference:"high-performance"})}catch(r){throw st("loading").innerHTML=`<div style="text-align:center;padding:20px">Your browser can't do 3D graphics \u{1F622}<br><br><a style="color:#ffef5a" href="classic.html">Play the classic 2D version</a></div>`,r}Ei.setPixelRatio(Math.min(devicePixelRatio||1,wi?1.35:2));Ei.setSize(innerWidth,innerHeight);Ei.toneMapping=ha;Ei.toneMappingExposure=1.05;Ei.outputColorSpace=Pi;Ei.shadowMap.enabled=!0;Ei.shadowMap.type=la;st("stage").appendChild(Ei.domElement);var be=new ja;be.background=new te(131336);var M0=new te(3879480);be.fog=new ro(M0,.0019);var In=new R(700,420,-1e3).normalize(),op=60,At=new Li(op,innerWidth/innerHeight,.1,3e3);At.position.set(0,3,15);var Dn=new zh(Ei,new si(innerWidth*Ei.getPixelRatio(),innerHeight*Ei.getPixelRatio(),{type:pi,samples:wi?0:4}));Dn.addPass(new Hh(be,At));var RM=new fn(new Q(innerWidth,innerHeight),.42,.45,1);Dn.addPass(RM);Dn.addPass(new Gh);var dp=new pn({uniforms:{tDiffuse:{value:null},uTime:{value:0},uSlow:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime; uniform float uSlow; varying vec2 vUv;
    void main(){
      vec2 c = vUv - 0.5; float r2 = dot(c, c); vec2 off = c * r2 * 0.012;
      vec3 col = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
      col *= mix(1.0, 0.6, smoothstep(0.08, 0.5, r2));
      float g = fract(sin(dot(vUv * 1000.0 + fract(uTime) * 61.7, vec2(12.9898, 78.233))) * 43758.5453);
      col += (g - 0.5) * 0.03;
      float lum = dot(col, vec3(0.3, 0.59, 0.11));
      col = mix(col, lum * vec3(0.7, 0.95, 1.35) + vec3(0.0, 0.02, 0.06) * smoothstep(0.1, 0.5, r2), uSlow * 0.6);
      gl_FragColor = vec4(col, 1.0);
    }`});Dn.addPass(dp);var CM=new wo(10135248,6968902,1.15);be.add(CM);var ms=new rn(16772829,3.4);ms.castShadow=!0;ms.shadow.mapSize.set(wi?1024:2048,wi?1024:2048);{let r=ms.shadow.camera,e=wi?80:110;r.left=-e,r.right=e,r.top=e,r.bottom=-e,r.near=50,r.far=900}ms.shadow.bias=-6e-4;ms.shadow.normalBias=.12;be.add(ms);be.add(ms.target);function S0(r){ms.position.copy(r).addScaledVector(In,420),ms.target.position.copy(r)}S0(Ne());var b0=new rn(9412560,.7);b0.position.copy(In).multiplyScalar(-100).setY(60);be.add(b0);var PM=wi?3:5,LM=`
varying vec3 vRockP; uniform float uFreq, uBump, uVar, uCrack, uTime; uniform vec3 uVein;
float rh3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float rvn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(rh3(i), rh3(i + vec3(1,0,0)), f.x), mix(rh3(i + vec3(0,1,0)), rh3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(rh3(i + vec3(0,0,1)), rh3(i + vec3(1,0,1)), f.x), mix(rh3(i + vec3(0,1,1)), rh3(i + vec3(1,1,1)), f.x), f.y), f.z); }
float rfbm(vec3 p, float fp){ float a = 0.5, s = 0.0, f = 1.0;
  for (int i = 0; i < ${PM}; i++){ s += a * clamp(1.5 - fp * f * 3.0, 0.0, 1.0) * rvn(p); p = p * 2.03 + vec3(1.7, 9.2, 3.1); f *= 2.03; a *= 0.5; }
  return s; }
// thin wiggly lines: cracks in rock, veins in skin
float rline(vec3 p){ return 1.0 - abs(rvn(p) * 2.0 - 1.0); }
float rridge(vec3 p, float fp){
  float a = pow(rline(p + vec3(rvn(p * 3.1) * 0.35)), 40.0), b = pow(rline(p * 2.7 + 5.1), 40.0);
  return (a * clamp(1.5 - fp * 6.0, 0.0, 1.0) + b * 0.6 * clamp(1.5 - fp * 16.0, 0.0, 1.0)); }
vec3 rPerturb(vec3 sp, vec3 n, vec2 dH, float fd){
  vec3 sx = normalize(dFdx(sp)), sy = normalize(dFdy(sp));
  vec3 r1 = cross(sy, n), r2 = cross(n, sx); float det = dot(sx, r1) * fd;
  return normalize(abs(det) * n - sign(det) * (dH.x * r1 + dH.y * r2)); }
`,T0={value:0};function IM(r){let e=this.userData.detail;r.uniforms.uFreq={value:e[0]},r.uniforms.uBump={value:e[1]},r.uniforms.uVar={value:e[2]},r.uniforms.uCrack={value:e[3]},r.uniforms.uVein={value:e[4]},r.uniforms.uTime=T0,r.vertexShader=`varying vec3 vRockP;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRockP = position;`),r.fragmentShader=LM+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec3 rdx = dFdx(-vViewPosition), rdy = dFdy(-vViewPosition);
      float rlx = max(length(rdx), 1e-5), rly = max(length(rdy), 1e-5), rfp = max(rlx, rly) * uFreq;
      vec3 rp = vRockP * uFreq;
      float rh = rfbm(rp, rfp);
      float rc = rfbm(rp * 0.21 + vec3(5.3, 1.1, 7.7), rfp * 0.21);
      diffuseColor.rgb *= mix(1.0 - uVar, 1.0 + uVar, rc) * (0.82 + 0.36 * rh);
      float rv = rridge(rp * 1.6 + vec3(2.0, 7.0, 1.0), rfp * 1.6);
      diffuseColor.rgb *= 1.0 - uCrack * rv;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      totalEmissiveRadiance += uVein * rv * (0.45 + 0.55 * pow(0.5 + 0.5 * sin(uTime * 3.2 - rp.y * 0.9 + rp.x * 0.6), 2.0));`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      normal = rPerturb(-vViewPosition, normal, vec2(dFdx(rh) / rlx, dFdy(rh) / rly) * uBump, faceDirection);`)}function ar(r,e,t,i,s=.35,a=null){return r.userData.detail=[e,t,i,s,a?new te(...a):new te(0,0,0)],r.onBeforeCompile=IM,r}var E0=r=>(r.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),r),cu=[];for(let r=0;r<3;r++){let e=new Rs(16751168,0,45,1.6);be.add(e),cu.push(e)}function Nn(r,e,t,i=!0){let s=document.createElement("canvas");s.width=r,s.height=e,t(s.getContext("2d"),r,e);let a=new fo(s);return i&&(a.colorSpace=Pi),a.anisotropy=4,a}var qi=Nn(128,128,r=>{let e=r.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.2,"rgba(255,255,255,0.65)"),e.addColorStop(.5,"rgba(255,255,255,0.15)"),e.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=e,r.fillRect(0,0,128,128)}),DM=r=>[parseInt(r.slice(1,3),16),parseInt(r.slice(3,5),16),parseInt(r.slice(5,7),16)],NM=Nn(1024,512,(r,e,t)=>{let i=["#7a3a1e","#b8693a","#e3b07a","#f6e3bf","#c98552","#9a4f2a","#e8c595","#d49a62"].map(DM),s=[U(0,9),U(0,9),U(0,9)];for(let a=0;a<t;a++){let n=a/t,o=Math.sin(n*31+s[0])*.5+Math.sin(n*83+s[1])*.25+Math.sin(n*11+s[2])*.6;o=ui((o+1.35)/2.7,0,.999)*(i.length-1);let l=Math.floor(o),c=o-l,h=i[l],u=i[l+1];r.fillStyle=`rgb(${h[0]+(u[0]-h[0])*c|0},${h[1]+(u[1]-h[1])*c|0},${h[2]+(u[2]-h[2])*c|0})`,r.fillRect(0,a,e,1)}for(let a=0;a<900;a++){let n=Gs(i);r.fillStyle=`rgba(${n[0]},${n[1]},${n[2]},${U(.05,.22)})`,r.beginPath(),r.ellipse(U(0,e),U(0,t),U(20,160),U(.8,3.5),0,0,ct),r.fill()}r.fillStyle="rgba(160,60,30,0.85)",r.beginPath(),r.ellipse(690,320,58,24,0,0,ct),r.fill(),r.fillStyle="rgba(230,140,90,0.7)",r.beginPath(),r.ellipse(690,320,36,13,0,0,ct),r.fill()}),UM=Nn(512,4,(r,e,t)=>{for(let i=0;i<e;i++){let s=i<12||i>e-8?0:ui(.25+Math.sin(i*.09)*.25+Math.sin(i*.53)*.2+U(-.1,.1),0,.9)*(i>300&&i<330?.1:1);r.fillStyle=`rgba(${220+U(-20,20)|0},${190+U(-20,20)|0},${150+U(-20,20)|0},${s})`,r.fillRect(i,0,1,t)}}),OM=Nn(512,256,(r,e,t)=>{r.fillStyle="#8d8a92",r.fillRect(0,0,e,t);for(let i=0;i<260;i++){let s=U(0,e),a=U(0,t),n=Math.pow(Math.random(),3)*26+2;r.fillStyle=`rgba(40,38,48,${U(.15,.4)})`,r.beginPath(),r.arc(s,a,n,0,ct),r.fill(),r.fillStyle=`rgba(220,220,230,${U(.08,.2)})`,r.beginPath(),r.arc(s-n*.25,a-n*.25,n*.8,0,ct),r.fill()}}),w0=Nn(128,128,r=>{r.strokeStyle="#9ff3ff",r.lineWidth=5,r.beginPath(),r.arc(64,64,40,0,ct),r.stroke(),r.lineWidth=6;for(let[e,t,i,s]of[[64,6,64,34],[64,94,64,122],[6,64,34,64],[94,64,122,64]])r.beginPath(),r.moveTo(e,t),r.lineTo(i,s),r.stroke();r.fillStyle="#fff",r.beginPath(),r.arc(64,64,5,0,ct),r.fill()}),lt={sphere:new ai(1,40,28),sphereLo:new ai(1,16,12),cyl:new ur(1,1,1,14),taper:new ur(1,.55,1,12),cone:new Es(1,1,18),dome:new ai(1,40,24,0,ct,0,Math.PI*.6),box:new Or(1,1,1),torus:new Qi(1,.18,10,24,Math.PI),chunk:new is(1,0)},sr=(r,e,t)=>new Ft({color:new te(r,e,t)}),bt={eyeWhite:new Bi({color:16777215,roughness:.15,clearcoat:1}),pupil:new di({color:328965,roughness:.05,metalness:.3}),glowYellow:sr(5,4.2,.8),glowOrange:sr(6,1.8,.25),gold:new di({color:16763210,metalness:1,roughness:.22}),darkMetal:new di({color:2830396,metalness:.9,roughness:.35}),tooth:new di({color:16774880,roughness:.3}),mouth:new di({color:666130,roughness:.6})};function Fe(r,e,t=[0,0,0],i=[1,1,1]){let s=new qe(r,e);return s.position.set(t[0],t[1],t[2]),typeof i=="number"?s.scale.setScalar(i):s.scale.set(i[0],i[1],i[2]),s}var Bt={blob:{r:1.9,hp:1,pts:100,col:[.25,1,.35]},squid:{r:2.1,hp:2,pts:200,col:[.7,.3,1]},brute:{r:2.8,hp:3,pts:400,col:[1,.25,.15]},boss:{r:9.5,hp:60,pts:5e3,col:[1,.3,.9]}},FM=(r,e,t)=>Math.sin(r*1.7+e*.3)*Math.sin(e*1.9+t*.7)*Math.sin(t*1.3+r*.5)+.5*Math.sin(r*3.1+t*2.3+e*1.1)*Math.sin(e*2.7-r*1.3)+.25*Math.sin(r*6.3-e*5.1+t*4.7);function $d(r,e,t,i){let s=r.attributes.position,a=Ne();for(let n=0;n<s.count;n++)a.fromBufferAttribute(s,n),a.multiplyScalar(1+e*FM(a.x*t+i,a.y*t+i*.7,a.z*t-i)),s.setXYZ(n,a.x,a.y,a.z);return r.computeVertexNormals(),r}var wn=(r,e={})=>new Bi(Object.assign({color:r,roughness:.5,clearcoat:.9,clearcoatRoughness:.22,sheen:.4,sheenColor:8941696},e));Object.assign(bt,{fang:new Bi({color:15129268,roughness:.3,clearcoat:.7}),bone:new Bi({color:12562570,roughness:.45,clearcoat:.4}),gum:new Bi({color:4852754,roughness:.35,clearcoat:1,clearcoatRoughness:.05}),throat:new Ft({color:524290}),redEye:sr(7,.45,.12),amberEye:sr(6,2.4,.15),slitEye:new Bi({color:3813376,emissive:new te(1.6,1.15,.1),roughness:.1,clearcoat:1}),pod:sr(4.5,1.6,.25)});var tr={lump:$d(new ai(1,48,32),.07,3.2,1),lump2:$d(new ai(1,48,32),.06,2.2,7),dome:$d(new ai(1,48,28,0,ct,0,Math.PI*.62),.06,2.6,4),ring:new Qi(1,.28,12,32)};function An(r,e,t,i,s,a,n,o=.35){for(let l=0;l<e;l++){let c=e===1?.5:l/(e-1),h=(c-.5)*2*t,u=a*(.65+.7*Math.sin(c*Math.PI))*U(.8,1.15),d=Fe(lt.cone,bt.fang,[h,i+n*u*.45,s-h/t*(h/t)*t*o],[a*.2,u,a*.2]);n<0&&(d.rotation.x=Math.PI),d.rotation.x+=n*.15,r.add(d)}}function pp(r,e,t,i,s,a,n,o){let l=new ft;l.position.set(...t),r.add(l),l.add(Fe(lt.taper,e,[0,-i/2,0],[a,i,a]));let c=new ft;if(c.position.y=-i,l.add(c),c.add(Fe(lt.sphereLo,e,[0,0,0],a*1.15)),c.add(Fe(lt.taper,e,[0,-s/2,0],[a*.8,s,a*.8])),n){let h=Fe(lt.cone,n,[0,-s-o/2+.05,0],[a*.7,o,a*.7]);h.rotation.x=Math.PI,c.add(h)}return{hip:l,knee:c}}function BM(){let r=new ft,e=ar(wn(5923400,{emissive:263682,sheenColor:10528888}),3.5,.08,.45,.5,[2.2,.25,.05]),t=ar(wn(2893858,{roughness:.38}),4,.05,.3),i=Fe(tr.lump,e,[0,.15,-.45],[1.3,1,1.55]);r.add(i);let s=new ft;s.position.set(0,.2,.95),r.add(s),s.add(Fe(tr.lump,e,[0,.22,.1],[.92,.6,.85])),s.add(Fe(lt.sphere,bt.gum,[0,-.12,.35],[.7,.32,.55])),s.add(Fe(lt.sphereLo,bt.throat,[0,-.12,.62],[.42,.2,.15])),An(s,8,.6,-.02,.85,.42,-1);let a=new ft;a.position.set(0,-.1,-.1),s.add(a),a.add(Fe(tr.lump,t,[0,-.22,.5],[.78,.26,.72])),An(a,7,.5,-.08,1.02,.36,1);let n=[];for(let[l,c,h,u]of[[-.32,.55,.72,.15],[.32,.55,.72,.15],[-.6,.42,.55,.1],[.6,.42,.55,.1],[-.16,.76,.6,.08],[.16,.76,.6,.08],[-.45,.68,.45,.07],[.45,.68,.45,.07]]){let d=Fe(lt.sphereLo,bt.redEye,[l,c,h],u);s.add(d),n.push(d)}for(let l=0;l<6;l++){let c=Fe(lt.cone,t,[0,1.05-l*.06,.5-l*.42],[.14,.75-l*.07,.14]);c.rotation.x=-.55,r.add(c)}let o=[];for(let l of[-1,1])for(let c=0;c<3;c++){let h=pp(r,t,[l*.95,.05,.5-c*.7],1.1,1.9,.12,bt.bone,.35);h.base=-l*(1-c)*.55,h.s=l,h.ph=c*2.1+(l>0?0:Math.PI),h.hip.rotation.order="YXZ",o.push(h)}return r.userData={mats:[e,t],anim:l=>{a.rotation.x=.12+Math.max(0,Math.sin(l*3.2))*.55;let c=1+Math.sin(l*4)*.04;i.scale.set(1.3*c,1*c,1.55),o.forEach(h=>{let u=Math.sin(l*11+h.ph);h.hip.rotation.y=h.base+u*.22,h.hip.rotation.z=h.s*(2.15+Math.max(0,u)*.25),h.knee.rotation.z=-h.s*(1.85+Math.max(0,u)*.2)}),n.forEach((h,u)=>h.visible=Math.sin(l*1.3+u*1.7)>-.97)}},r}function zM(){let r=new ft,e=ar(wn(4995666,{emissive:655880,sheenColor:11563152,iridescence:.25,roughness:.42}),2.8,.14,.6,.5,[.35,.9,2.6]),t=ar(wn(3417658,{roughness:.4}),3,.06,.35);r.add(Fe(tr.dome,e,[0,-.2,0],[1.9,2.15,1.9]));for(let n=0;n<4;n++)r.add(Fe(tr.lump,e,[(n-1.5)*.5,1.5-Math.abs(n-1.5)*.18,-.15],[.3,.34,1.15]));r.add(Fe(tr.lump,t,[0,-.85,0],[1.85,.4,1.85]));for(let n of[-1,1]){let o=Fe(lt.sphere,bt.slitEye,[n*.68,.4,1.5],[.4,.26,.2]);o.rotation.z=n*.4,o.add(Fe(lt.box,bt.pupil,[0,0,.85],[.16,.95,.3])),r.add(o);let l=Fe(tr.lump,t,[n*.68,.7,1.45],[.55,.16,.3]);l.rotation.z=-n*.45,r.add(l)}let i=new ft;i.position.set(0,-.45,1.45),i.rotation.x=.35,r.add(i),i.add(Fe(tr.ring,bt.gum,[0,0,0],[.52,.52,.7])),i.add(Fe(lt.sphereLo,bt.throat,[0,0,-.08],[.45,.45,.12]));let s=new ft;i.add(s);for(let n=0;n<14;n++){let o=n/14*ct,l=Fe(lt.cone,bt.fang,[Math.cos(o)*.36,Math.sin(o)*.36,.06],[.06,.3,.06]);l.rotation.z=o+Math.PI/2,s.add(l)}let a=[];for(let n=0;n<8;n++){let o=n/8*ct+.2,l=new ft;l.position.set(Math.cos(o)*1.1,-.95,Math.sin(o)*1.1),r.add(l);let c=[],h=.26;for(let d=0;d<4;d++){let p=new ft;p.add(Fe(lt.taper,t,[0,-.42,0],[h,.9,h])),l.add(p),c.push(p);let m=new ft;m.position.y=-.85,p.add(m),l=m,h*=.75}let u=Fe(lt.cone,bt.bone,[0,-.15,.08],[.07,.4,.07]);u.rotation.x=Math.PI-.6,l.add(u),a.push({chain:c,a:o})}return r.userData={mats:[e,t],anim:n=>{s.rotation.z=n*1.5;let o=1+Math.sin(n*5)*.12;i.scale.set(o,o,1),a.forEach((l,c)=>l.chain.forEach((h,u)=>{h.rotation.x=Math.sin(n*5.5+c+u*1.1)*.4*Math.sin(l.a)+(u===0?.35*Math.sin(l.a):0),h.rotation.z=Math.cos(n*5.5+c+u*1.1)*.4*Math.cos(l.a)-(u===0?.35*Math.cos(l.a):0)}))}},r}function HM(){let r=new ft,e=ar(new Bi({color:3810850,metalness:.15,roughness:.32,clearcoat:1,clearcoatRoughness:.08,emissive:524288}),1.6,.06,.3,.6,[1.2,.3,.05]),t=ar(wn(7223856,{emissive:655874}),3,.06,.4,.5,[2.6,.8,.1]);r.add(Fe(tr.lump,t,[0,-.1,-.2],[1.9,1.4,1.7]));for(let n=0;n<4;n++){let o=Fe(lt.dome,e,[0,.35-n*.05,-1+n*.6],[2.05-n*.12,1.45-n*.1,.95]);o.rotation.x=-.25,r.add(o)}for(let n=0;n<4;n++){let o=Fe(lt.cone,e,[0,1.6-n*.05,-.9+n*.55],[.2,.9,.2]);o.rotation.x=-.5,r.add(o)}let i=new ft;i.position.set(0,.25,1.45),r.add(i),i.add(Fe(tr.lump,e,[0,.1,.25],[1.15,.85,.95])),i.add(Fe(lt.sphere,bt.gum,[0,-.35,.75],[.7,.3,.4])),An(i,9,.6,-.25,1.08,.38,-1,.5),An(i,8,.52,-.55,1,.3,1,.5);for(let[n,o]of[[-.62,-.4],[-.25,-.15],[.25,.15],[.62,.4]]){let l=Fe(lt.sphereLo,bt.amberEye,[n,.42,1.08-Math.abs(n)*.25],[.2,.06,.08]);l.rotation.z=o,i.add(l)}let s=[];for(let n of[-1,1]){let o=new ft;o.position.set(n*.65,-.35,1),i.add(o);let l=Fe(lt.cone,bt.bone,[0,0,.75],[.2,1.6,.2]);l.rotation.x=Math.PI/2,l.rotation.z=-n*.25,o.add(l),s.push({pv:o,s:n});let c=Fe(lt.cone,bt.bone,[n*.7,1.15,-.1],[.28,1.9,.28]);c.rotation.set(-.75,0,-n*.45),i.add(c)}let a=[];for(let n of[-1,1]){let o=pp(r,e,[n*1.9,.6,.6],1.4,1.6,.2,bt.bone,1.3);o.s=n,a.push(o)}return r.userData={mats:[e,t],anim:n=>{s.forEach(o=>o.pv.rotation.y=o.s*(.15+Math.max(0,Math.sin(n*4))*.45)),a.forEach((o,l)=>{let c=Math.sin(n*2.5+l*Math.PI);o.hip.rotation.z=o.s*(2.5+c*.15),o.hip.rotation.x=-.4,o.knee.rotation.x=1.2+Math.max(0,c)*.9})}},r}function A0(){let r=new ft,e=ar(wn(2891564,{emissive:655880,sheenColor:9457776,iridescence:.3,clearcoat:1}),.7,.14,.45,.5,[2.8,.2,1.8]),t=ar(new Bi({color:1840664,roughness:.28,clearcoat:1,clearcoatRoughness:.08,metalness:.3,emissive:327682}),.9,.09,.3,.6,[2.2,.15,.08]);r.add(Fe(tr.lump2,e,[0,-.6,-2.2],[5,4,5.8]));for(let h=0;h<5;h++){let u=Fe(lt.dome,t,[0,1.2-h*.2,-5.2+h*1.5],[5-h*.3,3.6-h*.25,2.4]);u.rotation.x=-.25,r.add(u)}let i=[];for(let h=0;h<14;h++){let u=U(.3,2.8)*(h%2?1:-1),d=U(-6,.5),p=Fe(lt.sphereLo,bt.pod,[Math.sin(u)*4.9,-1.2+Math.cos(u)*1.5,d],U(.25,.5));r.add(p),i.push(p)}let s=new ft;s.position.set(0,1,3.2),r.add(s),s.add(Fe(tr.lump2,t,[0,.4,.6],[3.4,2.6,3]));for(let h=0;h<7;h++){let u=(h-3)*.85,d=Fe(lt.cone,t,[u,3.2-Math.abs(h-3)*.3,-1.2],[.55,6.5-Math.abs(h-3)*1.1,.55]);d.rotation.set(-1.05,0,-u*.12),s.add(d)}let a=[];for(let[h,u,d]of[[-1,1.7,.42],[1,1.7,.42],[-1.9,1.3,.32],[1.9,1.3,.32],[-.45,2.3,.26],[.45,2.3,.26],[-1.45,2.1,.22],[1.45,2.1,.22]]){let p=Fe(lt.sphereLo,bt.redEye,[h,u,3.3-Math.abs(h)*.35],d);s.add(p),a.push(p)}s.add(Fe(lt.sphere,bt.gum,[0,-.5,2.2],[2.2,1,1.3])),s.add(Fe(lt.sphereLo,bt.throat,[0,-.5,3.1],[1.3,.6,.4])),An(s,12,2,.2,3.35,1.3,-1,.35);let n=new ft;n.position.set(0,-.6,.4),s.add(n),n.add(Fe(tr.lump2,t,[0,-.7,1.6],[2.3,.8,2.1])),An(n,11,1.8,-.4,3.45,1.1,1,.35);let o=[];for(let h of[-1,1]){let u=new ft;u.position.set(h*2.4,-.6,2.4),s.add(u);let d=Fe(lt.cone,bt.bone,[0,0,1.4],[.45,3,.45]);d.rotation.x=Math.PI/2,d.rotation.z=-h*.3,u.add(d),o.push({pv:u,s:h})}let l=[];for(let h of[-1,1])for(let u=0;u<2;u++){let d=pp(r,t,[h*4.4,1-u*1.2,1.5-u*2.8],4.5,5,.55,bt.bone,3.5);d.s=h,d.ph=u*1.7+(h>0?0:.8),l.push(d)}let c=[];for(let h=0;h<6;h++){let u=h/6*ct+.3,d=new ft;d.position.set(Math.cos(u)*3,-4,Math.sin(u)*3-2),r.add(d);let p=[],m=.7;for(let g=0;g<4;g++){let f=new ft;f.add(Fe(lt.taper,e,[0,-1.1,0],[m,2.3,m])),d.add(f),p.push(f);let _=new ft;_.position.y=-2.2,f.add(_),d=_,m*=.75}let x=Fe(lt.cone,bt.bone,[0,-.5,0],[.25,1.2,.25]);x.rotation.x=Math.PI,d.add(x),c.push({chain:p,a:u})}return r.userData={mats:[e,t],anim:h=>{n.rotation.x=.1+Math.pow(Math.max(0,Math.sin(h*1.3)),3)*.6,o.forEach(u=>u.pv.rotation.y=u.s*(.1+Math.max(0,Math.sin(h*2.6))*.35)),l.forEach(u=>{let d=Math.sin(h*1.6+u.ph);u.hip.rotation.z=u.s*(2.4+d*.12),u.hip.rotation.x=-.5+d*.15,u.knee.rotation.x=1.3+Math.max(0,d)*.8}),i.forEach((u,d)=>u.scale.setScalar(.35+.1*Math.sin(h*3+d))),a.forEach((u,d)=>u.visible=Math.sin(h*.9+d*2.3)>-.98),c.forEach((u,d)=>u.chain.forEach((p,m)=>{p.rotation.x=Math.sin(h*2.2+d+m*.8)*.3*Math.sin(u.a)+(m===0?.35*Math.sin(u.a):0),p.rotation.z=Math.cos(h*2.2+d+m*.8)*.3*Math.cos(u.a)-(m===0?.35*Math.cos(u.a):0)}))}},r}var Fs={blob:BM,squid:zM,brute:HM,boss:A0};for(let r in Fs){let e=Fs[r];Fs[r]=()=>E0(e())}function GM(){let r=new ft,e=[[0,-.55],[.9,-.6],[1.7,-.45],[2.45,-.18],[2.85,0],[2.45,.2],[1.6,.42],[.9,.52],[0,.55]].map(([f,_])=>new Q(f,_)),t=ar(new Bi({color:14015462,metalness:1,roughness:.24,clearcoat:.8,clearcoatRoughness:.06,anisotropy:.8}),2.5,.004,.08,.25),i=new qe(new Ka(e,72),t);r.add(i);let s=Fe(new Qi(2.82,.07,10,90),bt.darkMetal);s.rotation.x=Math.PI/2,r.add(s);let a=new ft;r.add(a),a.add(Fe(new Qi(3.05,.02,6,90),sr(.15,.8,1.1)).rotateX(Math.PI/2));for(let f=0;f<16;f++){let _=f/16*ct,T=Fe(lt.box,bt.darkMetal,[Math.cos(_)*3.05,0,Math.sin(_)*3.05],[.32,.08,.1]);T.rotation.y=-_,a.add(T)}let n=Fe(new Qi(1.75,.05,8,72),bt.darkMetal,[0,.4,0]);n.rotation.x=Math.PI/2,r.add(n);let o=new Bi({color:5111658,roughness:.3,clearcoat:1,emissive:667664}),l=Fe(lt.sphere,o,[0,.95,0],.48);r.add(l);for(let f of[-1,1]){r.add(Fe(lt.sphereLo,bt.pupil,[f*.18,1,-.4],[.12,.16,.1]));let _=Fe(lt.cyl,o,[f*.18,1.55,0],[.04,.5,.04]);_.rotation.z=-f*.3,r.add(_),r.add(Fe(lt.sphereLo,bt.glowYellow,[f*.27,1.8,0],.08))}let c=new Bi({color:10479871,metalness:0,roughness:.03,transparent:!0,opacity:.28,clearcoat:1,envMapIntensity:2.5,depthWrite:!1,side:Vt}),h=Fe(new ai(1.2,48,24,0,ct,0,Math.PI/2),c,[0,.48,0]);h.renderOrder=2,r.add(h);let u=new ft;r.add(u);let d=[[6,.5,.8],[6,5,.5],[.5,6,1.5],[.5,3,6],[4,.6,6]],p=[];for(let f=0;f<12;f++){let _=f/12*ct,T=new Ft({color:new te(...d[f%5])}),y=Fe(lt.sphereLo,T,[Math.cos(_)*2.6,.06,Math.sin(_)*2.6],.13);u.add(y),p.push({m:T,c:new te(...d[f%5])})}let m=Fe(new Qi(.9,.16,10,48),sr(.6,4,5),[0,-.58,0]);m.rotation.x=Math.PI/2,r.add(m);let x=new yi(new ci({map:qi,color:new te(.3,2.5,3),blending:vt,transparent:!0,depthWrite:!1}));x.scale.set(4,2.2,1),x.position.y=-.9,r.add(x);let g=new Rs(6750190,18,9,1.5);return g.position.y=-1.2,r.add(g),r.userData={anim:f=>{u.rotation.y=f*1.6,a.rotation.y=-f*4.5,m.scale.setScalar(1+Math.sin(f*22)*.08),g.intensity=16+Math.sin(f*22)*5,l.position.y=.95+Math.sin(f*3)*.04,p.forEach((_,T)=>_.m.color.copy(_.c).multiplyScalar(Math.floor(f*8+T)%3===0?1:.12)),x.material.opacity=.7+Math.sin(f*14)*.2}},r.scale.setScalar(.72),r}var au=class{constructor(e,t,i){this.max=e,this.list=[];let s=new Et;this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.alpha=new Float32Array(e),s.setAttribute("position",new Jt(this.pos,3).setUsage(ln)),s.setAttribute("pcolor",new Jt(this.col,3).setUsage(ln)),s.setAttribute("size",new Jt(this.size,1).setUsage(ln)),s.setAttribute("alpha",new Jt(this.alpha,1).setUsage(ln)),this.mat=new Kt({uniforms:{uScale:{value:1},uSoft:{value:i}},vertexShader:`attribute float size; attribute float alpha; attribute vec3 pcolor; varying vec3 vC; varying float vA; uniform float uScale;
        void main(){ vC=pcolor; vA=alpha; vec4 mv=modelViewMatrix*vec4(position,1.0); gl_PointSize=size*uScale/max(0.5,-mv.z); gl_Position=projectionMatrix*mv; }`,fragmentShader:`varying vec3 vC; varying float vA; uniform float uSoft;
        void main(){ float r=length(gl_PointCoord-0.5)*2.0; if(r>1.0) discard; gl_FragColor=vec4(vC, vA*pow(1.0-r,uSoft)); }`,transparent:!0,depthWrite:!1,blending:t?vt:Ps}),this.points=new ia(s,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=t?4:3,this.geo=s,be.add(this.points)}add(e){this.list.length<this.max&&(e.t=0,this.list.push(e))}update(e){let t=this.list;for(let i=t.length-1;i>=0;i--){let s=t[i];if(s.t+=e,s.t>=s.life){t[i]=t[t.length-1],t.pop();continue}let a=Math.exp(-s.drag*e);s.vx*=a,s.vy*=a,s.vz*=a,s.vy+=(s.lift||0)*e,s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e}for(let i=0;i<t.length;i++){let s=t[i],a=s.t/s.life;this.pos[i*3]=s.x,this.pos[i*3+1]=s.y,this.pos[i*3+2]=s.z,this.col[i*3]=s.c0[0]+(s.c1[0]-s.c0[0])*a,this.col[i*3+1]=s.c0[1]+(s.c1[1]-s.c0[1])*a,this.col[i*3+2]=s.c0[2]+(s.c1[2]-s.c0[2])*a,this.size[i]=s.s0+(s.s1-s.s0)*a,this.alpha[i]=s.a*(a<.1&&s.fadeIn?a/.1:1-a*a)}for(let i of["position","pcolor","size","alpha"])this.geo.attributes[i].needsUpdate=!0;this.geo.setDrawRange(0,t.length)}clear(){this.list.length=0}},hi=new au(4e3,!0,1.6),gs=new au(2400,!1,1.2),ru=[],R0=[];function kM(r){let e=R0.pop()||new qe(lt.chunk);return e.material=r,e.visible=!0,be.add(e),e}var fs=[],Un=new na(.85,1,64);function _a(r,e,t){let[i,s,a]=e;t*=ui(At.position.distanceTo(r)/40,.4,1);let n=Math.floor(45*t);for(let c=0;c<n;c++){let h=Ne().randomDirection().multiplyScalar(U(3,15)*t),u=Math.random()<.5;hi.add({x:r.x,y:r.y,z:r.z,vx:h.x,vy:h.y,vz:h.z,drag:3.2,life:U(.45,1.1)*(.8+t*.2),c0:u?[4,3.2,2.2]:[3.5,1.6,.4],c1:[.6,.08,.02],s0:U(1.4,3.2)*t,s1:U(.3,1)*t,a:1})}for(let c=0;c<22*t;c++){let h=Ne().randomDirection().multiplyScalar(U(14,32)*Math.sqrt(t));hi.add({x:r.x,y:r.y,z:r.z,vx:h.x,vy:h.y,vz:h.z,drag:1.4,life:U(.4,.9),c0:[i*5,s*5,a*5],c1:[i,s,a],s0:.45,s1:.1,a:1})}for(let c=0;c<14*t;c++){let h=Ne().randomDirection().multiplyScalar(U(1,5)*t);gs.add({x:r.x+h.x*.2,y:r.y+h.y*.2,z:r.z+h.z*.2,vx:h.x,vy:h.y,vz:h.z,drag:1.5,lift:.8,life:U(1.3,2.4),c0:[.16,.13,.17],c1:[.05,.05,.07],s0:U(1.5,2.5)*t,s1:U(4,7)*t,a:.55,fadeIn:!0})}let o=new qe(Un,new Ft({color:new te(3,1.8,.8),transparent:!0,blending:vt,depthWrite:!1,side:Vt}));o.position.copy(r),o.lookAt(At.position),be.add(o),fs.push({m:o,t:0,life:.5,max:9*t});let l=cu.reduce((c,h)=>c.intensity<h.intensity?c:h);l.position.copy(r),l.intensity=Math.min(450,350*t*t),l.color.setRGB(1,.6,.3)}function VM(r,e){let t=new qe(Un,new Ft({color:new te(e[0]*3,e[1]*3,e[2]*3),transparent:!0,blending:vt,depthWrite:!1,side:Vt}));t.position.copy(r),t.lookAt(At.position),be.add(t),fs.push({m:t,t:0,life:.6,max:7});for(let i=0;i<18;i++){let s=Ne().randomDirection().multiplyScalar(U(4,10));hi.add({x:r.x+s.x*.5,y:r.y+s.y*.5,z:r.z+s.z*.5,vx:-s.x,vy:-s.y,vz:-s.z,drag:2,life:.45,c0:[e[0]*5,e[1]*5,e[2]*5],c1:[1,1,1],s0:.7,s1:.1,a:1})}}function nu(r,e,t){_a(r,Bt[e]?Bt[e].col:[.4,1,1],t)}function ma(r,e){for(let t=0;t<10;t++){let i=Ne().randomDirection().multiplyScalar(U(6,16));i.z=Math.abs(i.z),hi.add({x:r.x,y:r.y,z:r.z,vx:i.x,vy:i.y,vz:i.z,drag:3,life:.3,c0:[e[0]*5,e[1]*5,e[2]*5],c1:[1,.5,.2],s0:.5,s1:.1,a:1})}}function fp(r,e,t){for(let i=0;i<t;i++){let s=kM(Gs(e));s.position.copy(r),s.scale.setScalar(U(.2,.55));let a=Ne().randomDirection().multiplyScalar(U(6,16));ru.push({m:s,v:a,spin:Ne().set(U(-8,8),U(-8,8),U(-8,8)),t:0,life:U(1,1.8),s:s.scale.x})}}var _n=localStorage.getItem("saucerMuted2")==="1";Jd(_n);var Qd=new R,c0=new R;a0(r=>{Qd.copy(r).sub(At.position);let e=Qd.length();return c0.set(1,0,0).applyQuaternion(At.quaternion),{pan:e>.1?ui(Qd.dot(c0)/e,-1,1)*.85:0,gain:Math.max(.06,1/(1+Math.max(0,e-25)/45))}});var vr=new ft;be.add(vr);var C0=new Kt({side:Si,depthWrite:!1,fog:!1,uniforms:{uHaze:{value:M0},uTop:{value:new te(131336)},uSun:{value:In},uGlow:{value:new te(1.6,.95,.55)},uGround:{value:new te(6969932)}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uHaze, uTop, uSun, uGlow, uGround; varying vec3 vDir;
    void main(){
      vec3 d = normalize(vDir); float y = d.y, s = max(dot(d, uSun), 0.0);
      vec3 col = mix(uHaze * 1.25, uTop, smoothstep(-0.02, 0.42, y));
      col += uGlow * (pow(s, 6.0) * 0.55 + pow(s, 60.0) * 1.5) * (1.0 - smoothstep(0.3, 0.9, y));
      col = mix(col, uGround, smoothstep(0.0, -0.08, y));
      gl_FragColor = vec4(col, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),P0=new qe(new ai(2400,48,24),C0);P0.renderOrder=-10;vr.add(P0);var L0=new Kt({uniforms:{uTime:{value:0}},transparent:!0,depthWrite:!1,side:Vt,blending:vt,fog:!1,vertexShader:`uniform float uTime; attribute float aBand; varying vec2 vUv; varying float vBand;
    void main(){ vUv = uv; vBand = aBand;
      float a = mix(-0.9, 0.9, uv.x) + aBand * 0.7 + 1.35;
      float R = 1500.0 + aBand * 120.0 + sin(uv.x * 7.0 + uTime * 0.35 + aBand) * 90.0;
      vec3 p = vec3(cos(a) * R, 260.0 + aBand * 70.0 + uv.y * (260.0 + 60.0 * sin(uv.x * 5.0 + uTime * 0.5)), sin(a) * R);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,fragmentShader:`uniform float uTime; varying vec2 vUv; varying float vBand;
    void main(){
      float x = vUv.x, y = vUv.y;
      float rays = 0.55 + 0.45 * sin(x * 160.0 + sin(x * 23.0 + uTime * 0.9) * 4.0 + uTime * 1.3);
      rays *= 0.6 + 0.4 * sin(x * 47.0 - uTime * 0.7 + vBand * 3.0);
      float fade = smoothstep(0.0, 0.18, y) * pow(1.0 - y, 1.6) * smoothstep(0.0, 0.12, x) * smoothstep(1.0, 0.88, x);
      vec3 col = mix(vec3(0.15, 1.6, 0.7), vec3(1.1, 0.25, 1.4), smoothstep(0.35, 1.0, y));
      gl_FragColor = vec4(col * rays * fade * 0.55, 1.0);
    }`});{let r=[];for(let e=0;e<3;e++){let t=new rs(1,1,160,1),i=t.attributes.position,s=t.attributes.uv,a=new Float32Array(i.count).fill(e);t.setAttribute("aBand",new Jt(a,1));let n=new qe(t,L0);n.frustumCulled=!1,n.renderOrder=-9,vr.add(n)}}{let r=new ja;r.add(new qe(new ai(100,48,24),C0));let e=new qe(new ai(4,16,12),new Ft({color:new te(60,50,38)}));e.position.copy(In).multiplyScalar(90),r.add(e);let t=new hn(Ei);be.environment=t.fromScene(r,.02).texture,be.environmentIntensity=.9,t.dispose()}var Rn=new qe(new ai(110,96,64),new di({map:NM,roughness:1,metalness:0,fog:!1}));Rn.position.set(-330,170,-760);Rn.rotation.z=.35;vr.add(Rn);{let t=new na(140,250,160,1),i=t.attributes.position,s=t.attributes.uv,a=Ne();for(let l=0;l<i.count;l++)a.fromBufferAttribute(i,l),s.setXY(l,(a.length()-140)/110,.5);let n=new qe(t,new di({map:UM,transparent:!0,opacity:.75,side:Vt,roughness:1,fog:!1,depthWrite:!1}));n.position.copy(Rn.position),n.rotation.set(-Math.PI/2+.32,.25,.35),vr.add(n);let o=new yi(new ci({map:qi,color:new te(1,.6,.35),blending:vt,transparent:!0,opacity:.35,fog:!1,depthWrite:!1}));o.scale.setScalar(330),o.position.copy(Rn.position).add(new R(0,0,-60)),vr.add(o)}var mp=new qe(new ai(16,48,32),new di({map:OM,roughness:1,fog:!1}));mp.position.set(260,190,-420);vr.add(mp);var gp=new yi(new ci({map:qi,color:new te(2.6,2,1.4),blending:vt,transparent:!0,fog:!1,depthWrite:!1}));gp.scale.setScalar(160);gp.position.copy(In).multiplyScalar(1290);vr.add(gp);var vp=new yi(new ci({map:qi,color:new te(12,10,8),blending:vt,transparent:!0,fog:!1,depthWrite:!1}));vp.scale.setScalar(34);vp.position.copy(In).multiplyScalar(1280);vr.add(vp);for(let[r,e,t,i,s,a]of[[-300,300,-1100,900,[.5,.15,.9],.16],[350,200,-1100,800,[.1,.35,.9],.14],[900,300,300,800,[.9,.2,.6],.12],[-1e3,250,200,800,[.2,.6,.9],.12],[0,350,1100,900,[.6,.2,.8],.14]]){let n=new yi(new ci({map:qi,color:new te(...s),blending:vt,transparent:!0,opacity:a*.45,fog:!1,depthWrite:!1}));n.scale.setScalar(i),n.position.set(r,e,t),vr.add(n)}{let e=new Float32Array(10500),t=new Float32Array(3500*3);for(let s=0;s<3500;s++){let a=Ne().randomDirection().multiplyScalar(U(1300,1600));a.y=Math.abs(a.y)*.9+20,e.set([a.x,a.y,a.z],s*3);let n=Math.random(),o=U(.5,1.6);t.set(n<.15?[o,o*.8,o*.6]:n<.35?[o*.7,o*.85,o*1.2]:[o,o,o],s*3)}let i=new Et;i.setAttribute("position",new Jt(e,3)),i.setAttribute("color",new Jt(t,3)),vr.add(new ia(i,new ta({size:2.2*Ei.getPixelRatio(),sizeAttenuation:!1,vertexColors:!0,map:qi,transparent:!0,depthWrite:!1,fog:!1,blending:vt})))}var jt=-40,Yi=165,mr=new R(0,jt,0),Qh=(r,e)=>{let t=Math.sin(r*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function I0(r,e){let t=Math.floor(r),i=Math.floor(e),s=r-t,a=e-i,n=s*s*(3-2*s),o=a*a*(3-2*a),l=Qh(t,i),c=Qh(t+1,i),h=Qh(t,i+1),u=Qh(t+1,i+1);return l+(c-l)*n+(h-l)*o+(l-c-h+u)*n*o}function nl(r,e,t){let i=0,s=.5;for(let a=0;a<t;a++)i+=s*I0(r,e),r=r*2.02+3.1,e=e*2.02+7.7,s*=.5;return i}function D0(r,e){let t=0,i=.5,s=1;for(let a=0;a<6;a++){let n=1-Math.abs(I0(r,e)*2-1);n*=n*s,s=ui(n*2,0,1),t+=n*i,r=r*2.03+1.3,e=e*2.03+4.1,i*=.5}return t}var N0=(r,e,t)=>{let i=ui((t-r)/(e-r),0,1);return i*i*(3-2*i)},WM=[[-20,40,16,4],[70,10,11,3],[-95,-20,20,5],[30,-70,9,2.5],[-40,-120,14,3.5],[120,110,18,4],[-140,100,12,3],[150,-20,10,2.5],[5,140,13,3],[240,-200,40,9],[-260,180,35,8],[-230,-240,30,7],[260,230,28,6]];function cl(r,e){let t=Math.hypot(r,e),i=(nl(r*.012,e*.012,4)-.5)*2.2+(nl(r*.08+9,e*.08,3)-.5)*.5;for(let[a,n,o,l]of WM){let c=Math.hypot(r-a,e-n)/o;c<1.8&&(i+=c<1?-l*(1-c*c)+.9*c**6:.9*Math.exp(-(c-1)*4))}let s=N0(330,620,t);return s>0&&(i+=s*(D0(r*.0045+7,e*.0045)*300+nl(r*.02,e*.02,3)*30)),Math.min(i,t<200?1.6:1e9)}var U0=ar(new di({vertexColors:!0,roughness:.96,metalness:0}),.32,.55,.35,.45),zA=(()=>{let e=wi?220:330,t=new rs(1900,1900,e,e);t.rotateX(-Math.PI/2);let i=t.attributes.position;for(let u=0;u<i.count;u++)i.setY(u,cl(i.getX(u),i.getZ(u)));t.computeVertexNormals();let s=t.attributes.normal,a=new Float32Array(i.count*3),n=new te(9207926),o=new te(5130308),l=new te(6116687),c=new te;for(let u=0;u<i.count;u++){let d=i.getX(u),p=i.getZ(u),m=N0(.92,.7,s.getY(u));c.copy(n).lerp(l,ui(-i.getY(u)*.25,0,.7)).lerp(o,m),c.multiplyScalar(.85+.3*nl(d*.03+50,p*.03,3)),a.set([c.r,c.g,c.b],u*3)}t.setAttribute("color",new Jt(a,3));let h=new qe(t,U0);return h.position.y=jt,h.receiveShadow=!0,be.add(h),h})(),O0=[],F0=r=>(O0.push(r),r),h0=[16777215,16766660,13951743,16773320,15261142,14471918];{let r=ar(new di({color:6971996,roughness:.93}),.9,.18,.3,.55),e=[];for(let n=0;n<4;n++){let o=new is(1,3),l=o.attributes.position,c=Ne(),h=U(0,99);for(let u=0;u<l.count;u++)c.fromBufferAttribute(l,u),c.multiplyScalar(1+.22*(nl(c.x*1.6+h,c.z*1.6+c.y*1.3,3)-.5)*2),c.y*=.62,l.setXYZ(u,c.x,c.y,c.z);o.computeVertexNormals(),e.push(o)}let t=wi?140:260,i=new ri;for(let n of e){let o=new co(n,r,t/4);for(let l=0;l<t/4;l++){let c=U(0,ct),h=U(8,420),u=Math.pow(Math.random(),2.5)*5+.3,d=Math.cos(c)*h,p=Math.sin(c)*h;i.position.set(d,jt+cl(d,p)+u*.15,p),i.scale.set(u*U(.8,1.3),u*U(.7,1.1),u*U(.8,1.3)),i.rotation.set(U(-.3,.3),U(0,ct),U(-.3,.3)),i.updateMatrix(),o.setMatrixAt(l,i.matrix)}o.castShadow=!0,o.receiveShadow=!0,be.add(o)}let s=[[.2,1.6,2.2],[1.9,.35,1.6],[.35,1.9,.7]].map(n=>F0({color:2240576,emissive:new te(...n),emissiveIntensity:1.4,roughness:.08,clearcoat:1,flatShading:!0})),a=new Es(1,1,6);for(let n=0;n<26;n++){let o=U(0,ct),l=U(20,320),c=Gs(s);for(let h=0;h<3;h++){let u=U(3,8),d=new qe(a,c),p=Math.cos(o)*l+U(-2.5,2.5),m=Math.sin(o)*l+U(-2.5,2.5);d.scale.set(U(.6,1.1),u,U(.6,1.1)),d.position.set(p,jt+cl(p,m)+u*.4,m),d.rotation.set(U(-.35,.35),U(0,ct),U(-.35,.35)),d.castShadow=!0,be.add(d)}}}var B0=new Ft({color:new te(.15,.7,.95),wireframe:!0,transparent:!0,opacity:.03,blending:vt,depthWrite:!1,fog:!1}),_p=new qe(new ai(Yi+6,40,20,0,ct,0,Math.PI/2),B0);_p.position.copy(mr);_p.visible=!1;be.add(_p);var hu=new qe(new Qi(Yi+6,.5,8,160),sr(.4,2.2,2.8));hu.rotation.x=Math.PI/2;hu.position.y=jt+.3;hu.visible=!1;be.add(hu);var xn=(r,e,t)=>Math.sin(r*1.7+e*.3)*Math.sin(e*1.9+t*.7)*Math.sin(t*1.3+r*.5)+.5*Math.sin(r*3.1+t*2.3+e*1.1)*Math.sin(e*2.7-r*1.3),z0=ar(new di({vertexColors:!0,roughness:.93,metalness:0}),.22,1.1,.3,.6),XM=ar(new di({vertexColors:!0,roughness:.9,metalness:0}),.3,1,.3,.8,[5,1.3,.15]);function H0(r,e,t){let i=r.attributes.position,s=new Float32Array(i.count*3),a=new te(e);for(let n=0;n<i.count;n++){let o=.68+.2*xn(i.getX(n)*t,i.getY(n)*t,i.getZ(n)*t)+Math.random()*.07;s[n*3]=a.r*o,s[n*3+1]=a.g*o,s[n*3+2]=a.b*o}r.setAttribute("color",new Jt(s,3))}var uu=[];function G0(r,e,t,i,s){let a=new is(1,wi?5:6),n=a.attributes.position,o=Ne(),l=U(0,50),c=U(0,50);for(let u=0;u<n.count;u++)o.fromBufferAttribute(n,u),o.multiplyScalar(i*(1+.12*xn(o.x*2.2+l,o.y*2.2,o.z*2.2+c)+.04*xn(o.x*7,o.y*7+l,o.z*7)+.05*(D0(o.x*3+o.y*1.7+l,o.z*3-o.y*1.3+c)-.35))),n.setXYZ(u,o.x,o.y,o.z);a.computeVertexNormals(),H0(a,s?9866629:9077112,.12);let h=new qe(a,s?XM:z0);if(h.castShadow=h.receiveShadow=!0,h.position.set(r,s?e:jt+i*.55,t),s){let u=new Rs(16742954,220,i*3.2,2);h.add(u)}h.rotation.set(U(0,ct),U(0,ct),U(0,ct)),be.add(h),uu.push({c:h.position,r:i*1.02,m:h,spin:s?Ne().set(U(-.06,.06),U(-.1,.1),U(-.06,.06)):null})}var du=[],jM=8,k0=21,V0=jt+13,qM=[[.4,3,4],[3.5,.6,3],[.6,3.5,1.2],[4,3,.5]].map(r=>{let e=sr(...r);return e.userData.base=e.color.clone(),F0(e)});function yp(r,e,t,i){let s=new sa,a=new ra;for(let u=0;u<28;u++){let d=u/28*ct,p=19+U(-1.2,1.2);u?s.lineTo(Math.cos(d)*p,Math.sin(d)*p):s.moveTo(Math.cos(d)*p,Math.sin(d)*p)}s.closePath();for(let u=0;u<22;u++){let d=u/22*ct,p=9.3+U(0,.7);u?a.lineTo(Math.cos(d)*p,Math.sin(d)*p):a.moveTo(Math.cos(d)*p,Math.sin(d)*p)}a.closePath(),s.holes.push(a);let n=new Ja(s,{depth:i,steps:Math.ceil(i/4),bevelEnabled:!0,bevelThickness:2.5,bevelSize:1.5,bevelSegments:2,curveSegments:4});n.translate(0,0,-i/2);let o=n.attributes.position;for(let u=0;u<o.count;u++){let d=o.getX(u),p=o.getY(u),m=o.getZ(u);o.setXYZ(u,d+xn(d*.22,p*.22+3,m*.22)*1.1,p+xn(m*.22+1,d*.22,p*.22)*1.1,m+xn(p*.2,m*.2+2,d*.2)*.8)}n.computeVertexNormals(),H0(n,8682355,.1);let l=new qe(n,z0);l.castShadow=l.receiveShadow=!0,l.position.set(r,V0,e),l.rotation.y=t,be.add(l);let c=new Rs(Gs([6737151,16738013,7864217]),160,45,2);l.add(c);let h=new Es(.7,3.2,6);for(let u=0;u<7;u++){let d=U(.2,Math.PI-.2)+(u%2?Math.PI:0),p=-i/2+4+u*(i-8)/6,m=new qe(h,Gs(qM));m.position.set(Math.cos(d)*8.6,Math.sin(d)*8.6,p),m.quaternion.setFromUnitVectors(new R(0,1,0),new R(-Math.cos(d),-Math.sin(d),0)),l.add(m)}du.push({pos:l.position,yaw:t,L:i,cos:Math.cos(t),sin:Math.sin(t)})}yp(62,-42,.4,50);yp(-82,28,1.9,46);yp(8,-112,1.2,40);for(let[r,e,t]of[[-42,-58,17],[104,38,22],[-112,-62,19],[34,92,15],[-62,100,23],[118,-84,17],[-134,8,14]])G0(r,0,e,t,!1);for(let[r,e,t,i]of[[0,58,-24,13],[-72,62,-82,11],[84,48,60,12],[-32,74,72,9]])G0(r,e,t,i,!0);var eu=Ne();function ks(r,e){let t=!1;for(let i of uu){eu.copy(r).sub(i.c);let s=eu.length(),a=i.r+e;s<a&&(s<.001&&eu.set(0,1,0),r.copy(i.c).addScaledVector(eu.normalize(),a),t=!0)}for(let i of du){let s=r.x-i.pos.x,a=r.y-i.pos.y,n=r.z-i.pos.z,o=s*i.cos-n*i.sin,l=s*i.sin+n*i.cos,c=a,h=i.L/2+2.5+e;if(Math.abs(l)>=h)continue;let u=Math.hypot(o,c),d=jM-e,p=k0+e;if(u<=d||u>=p)continue;let m=u-d,x=p-u,g=h-Math.abs(l);if(g<m&&g<x)l=Math.sign(l||1)*h;else{let f=m<x?Math.max(d,0):p,_=u<.001?0:f/u;o*=_,c=u<.001?f:c*_}r.x=i.pos.x+o*i.cos+l*i.sin,r.z=i.pos.z-o*i.sin+l*i.cos,r.y=i.pos.y+c,t=!0}return t}var YM=Ne(),Vs=(r,e=0)=>ks(YM.copy(r),e),pu=700,sl=120,W0=new Float32Array(pu*3),X0=new Float32Array(pu*3);for(let r=0;r<pu*3;r++)W0[r]=U(0,sl);var xp=new Et;xp.setAttribute("position",new Jt(X0,3));var j0=new ia(xp,new ta({size:.32,color:13162751,map:qi,transparent:!0,opacity:.7,depthWrite:!1,blending:vt}));j0.frustumCulled=!1;be.add(j0);var Qt="title",Yt=0,gr=0,Mn=+(localStorage.getItem("saucerBestArena")||0),Pt=0,Vr=3,_t=0,hl=0,Cn=!1,lp=!1,ga=[],Ti=[],rt=[],ol=0,fu=!1,cp=0,fl=!1,ir=null,q0=10,mu=3,Wi=0,ll=0,Bs=[],ou=!1,ki=E0(GM());ki.rotation.order="YXZ";be.add(ki);var X={pos:Ne(),vel:Ne(),yaw:0,bank:0,inv:0,cool:0,dead:0},xi=Ne(),Sn=Ne();function Y0(){xi.set(-Math.sin(X.yaw),0,-Math.cos(X.yaw)),Sn.set(Math.cos(X.yaw),0,-Math.sin(X.yaw))}var Xt=null,ps=new yi(new ci({map:w0,color:new te(2.2,.5,.4),transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1,fog:!1}));ps.renderOrder=10;be.add(ps);var Ws=new yi(new ci({map:w0,color:new te(1,1.3,1.3),transparent:!0,opacity:.35,depthTest:!1,depthWrite:!1,fog:!1}));Ws.renderOrder=10;Ws.scale.setScalar(3);be.add(Ws);var ZM=new ur(.13,.13,3.2,8),JM=sr(.5,3.5,4),KM=sr(6,2.4,.5),$M=new ci({map:qi,color:new te(3,1.2,.2),blending:vt,transparent:!0,depthWrite:!1}),QM=new ci({map:qi,color:new te(.3,2,2.5),blending:vt,transparent:!0,depthWrite:!1}),eS=new ai(.42,16,12),tS={pink:sr(5,.8,3.5),orange:sr(6,2,.4)},iS={pink:new ci({map:qi,color:new te(2.5,.3,1.8),blending:vt,transparent:!0,depthWrite:!1}),orange:new ci({map:qi,color:new te(3,1,.2),blending:vt,transparent:!0,depthWrite:!1})},ul=[];function rS(){ul.forEach(t=>be.remove(t));let r=At.aspect<.8,e=r?4.9:5.7;ul=["blob","squid","brute","blob"].map((t,i)=>{let s=Fs[t]();return s.position.set((i-1.5)*e,1.4,r?-20:-10),be.add(s),s})}function sS(r){r.y<jt+6&&(r.y=jt+6),r.y>100&&(r.y=100),ep.copy(r).sub(mr),ep.length()>Yi&&r.copy(mr).add(ep.setLength(Yi))}var ep=Ne();function Pn(r,e){st(r).classList.toggle("show",e)}function Wr(){st("score").textContent="SCORE "+gr,st("best").textContent="BEST "+Math.max(Mn,gr),st("lives").textContent="\u{1F6F8}".repeat(Math.max(0,Vr)),st("rocketCount").textContent="\u{1F680} \xD7 "+Wi,st("rocketFill").style.width=(Wi>=mu?100:ll/q0*100)+"%",st("rocketBtnN").textContent=Wi,st("rocketBtn").classList.toggle("ready",Wi>0);let r="";if(ji){let i=fr[ji];r+=`<div class="pw wpn" style="--c:${lu(i.col)}">${i.emoji} ${i.name} <b>${Math.ceil(xa)}</b><i style="width:${ui(xa/i.time,0,1)*100}%"></i></div>`}for(let i in Wt)if(Wt[i]>0){let s=fr[i];r+=`<span class="pw" style="--c:${lu(s.col)}">${s.emoji} ${Math.ceil(Wt[i])}</span>`}let e=st("pwHud");e.innerHTML!==r&&(e.innerHTML=r),st("wave").textContent=fu?ir?"AREA "+Pt+" \u2022 \u26A0 BOSS!":"AREA "+Pt+" \u2022 \u{1F47E} "+rt.length+" LEFT":"AREA "+Pt;let t=!!ir&&Qt==="play";st("bossBar").classList.toggle("hidden",!t),t&&(st("bossFill").style.width=Math.max(0,ir.hp/ir.max*100)+"%")}function Z0(){st("muteBtn").textContent=_n?"\u{1F507}":"\u{1F50A}"}function J0(){_n=!_n,localStorage.setItem("saucerMuted2",_n?"1":"0"),Jd(_n),Z0()}function ya(r){if(Cn=r,Pn("paused",r&&Qt==="play"),Gr.pause(r&&Qt==="play"),r&&et.beam(!1),st("pauseBtn").textContent=r?"\u25B6":"\u275A\u275A",r){for(let e in ni)ni[e]=!1;rr.id=null,rr.x=rr.y=0,st("knob").style.transform="",Ap=Rp=!1}}function gu(r,e){let t=st("banner");t.querySelector(".b1").textContent=r,t.querySelector(".b2").textContent=e||"",t.classList.remove("on"),t.offsetWidth,t.classList.add("on")}var vn=Ne();function Mp(r,e,t){if(vn.copy(r).project(At),vn.z>1||Math.abs(vn.x)>1.1||Math.abs(vn.y)>1.1)return;let i=document.createElement("div");i.className="float",i.textContent=e,i.style.color=t||"#fff",i.style.left=(vn.x+1)/2*innerWidth+"px",i.style.top=(1-vn.y)/2*innerHeight+"px",document.body.appendChild(i),setTimeout(()=>i.remove(),950)}function aS(){let r=st("hurt");r.style.transition="none",r.style.opacity=1,requestAnimationFrame(()=>{r.style.transition="opacity .6s",r.style.opacity=0})}function Sp(r){for(let e of["hud","wave","pauseBtn","rocketBtn","radar"])st(e).classList.toggle("hidden",!r);r||st("bossBar").classList.add("hidden"),st("ver").classList.toggle("hidden",r),st("touchCtl").classList.toggle("hidden",!(r&&wi))}var al=st("radar"),nS=al.getContext("2d"),tu=200,oS={blob:"#54ff6a",squid:"#c77bff",brute:"#ff5b4d",boss:"#ff3df0"};function lS(){let r=Math.min(devicePixelRatio||1,2),e=al.clientWidth;al.width!==Math.round(e*r)&&(al.width=al.height=Math.round(e*r));let t=nS,i=e/2;t.setTransform(r,0,0,r,0,0),t.clearRect(0,0,e,e),t.fillStyle="rgba(0,25,40,0.6)",t.beginPath(),t.arc(i,i,i-1,0,ct),t.fill(),t.strokeStyle="rgba(120,230,255,0.35)",t.lineWidth=1;for(let u of[.33,.66,1])t.beginPath(),t.arc(i,i,(i-2)*u,0,ct),t.stroke();t.beginPath(),t.moveTo(i,2),t.lineTo(i,e-2),t.moveTo(2,i),t.lineTo(e-2,i),t.stroke();let s=Yt*2.2;t.fillStyle="rgba(120,230,255,0.12)",t.beginPath(),t.moveTo(i,i),t.arc(i,i,i-2,s,s+.5),t.fill();let a=Math.sin(X.yaw),n=Math.cos(X.yaw),o=X.pos.x,l=X.pos.z,c=(i-6)/tu,h=(u,d)=>{let p=u-o,m=d-l,x=p*n-m*a,g=-p*a-m*n,f=Math.hypot(x,g)*c;return f>i-6&&(x*=(i-6)/f,g*=(i-6)/f),[i+x*c,i-g*c]};t.strokeStyle="rgba(80,220,255,0.6)",t.lineWidth=1.5,t.beginPath();for(let u=0;u<=48;u++){let d=u/48*ct,[p,m]=h(Math.cos(d)*Yi,Math.sin(d)*Yi),x=p-i,g=m-i;if(Math.hypot(x,g)>i-3){t.moveTo(p,m);continue}u===0?t.moveTo(p,m):t.lineTo(p,m)}t.stroke(),t.fillStyle="rgba(170,160,185,0.45)";for(let u of uu){if(Math.hypot(u.c.x-o,u.c.z-l)>tu)continue;let[d,p]=h(u.c.x,u.c.z);t.beginPath(),t.arc(d,p,Math.max(2,u.r*c),0,ct),t.fill()}t.lineCap="butt";for(let u of du){if(Math.hypot(u.pos.x-o,u.pos.z-l)>tu)continue;let[d,p]=h(u.pos.x-u.sin*u.L/2,u.pos.z-u.cos*u.L/2),[m,x]=h(u.pos.x+u.sin*u.L/2,u.pos.z+u.cos*u.L/2);t.strokeStyle="rgba(170,160,185,0.5)",t.lineWidth=k0*2*c,t.beginPath(),t.moveTo(d,p),t.lineTo(m,x),t.stroke(),t.strokeStyle="rgba(255,230,120,0.7)",t.lineWidth=1.5,t.setLineDash([3,3]),t.beginPath(),t.moveTo(d,p),t.lineTo(m,x),t.stroke(),t.setLineDash([])}for(let u of rt){let[d,p]=h(u.pos.x,u.pos.z),m=u.pos.y-X.pos.y;t.fillStyle=oS[u.type],t.beginPath(),m>10?(t.moveTo(d,p-5),t.lineTo(d+4.5,p+3),t.lineTo(d-4.5,p+3)):m<-10?(t.moveTo(d,p+5),t.lineTo(d+4.5,p-3),t.lineTo(d-4.5,p-3)):t.arc(d,p,u.type==="boss"?7:u.type==="brute"?4.5:3.5,0,ct),t.fill()}for(let u of Pr){if(Math.hypot(u.pos.x-o,u.pos.z-l)>tu)continue;let[d,p]=h(u.pos.x,u.pos.z),m=3.5+Math.sin(Yt*6)*1;t.fillStyle=lu(fr[u.id].col),t.beginPath(),t.moveTo(d,p-m),t.lineTo(d+m,p),t.lineTo(d,p+m),t.lineTo(d-m,p),t.fill()}if(ir){let[u,d]=h(ir.pos.x,ir.pos.z);t.strokeStyle="rgba(255,61,240,"+(.5+Math.sin(Yt*8)*.4)+")",t.lineWidth=2,t.beginPath(),t.arc(u,d,10+Math.sin(Yt*8)*2,0,ct),t.stroke()}t.fillStyle="#fff",t.beginPath(),t.moveTo(i,i-7),t.lineTo(i+5,i+5),t.lineTo(i-5,i+5),t.fill()}st("howto").innerHTML=wi?"Left stick: fly &amp; turn \u2022 \u25B2 \u25BC buttons: up &amp; down<br>Fires by itself when an alien is in your sights!<br><small>Find and blast ALL the aliens in each area \u2014 use the radar! Zap 10 aliens to earn a \u{1F680} \u2022 Grab glowing power-ups for super weapons!</small>":"\u2191 \u2193 or W S: forward &amp; back \u2022 \u2190 \u2192 or A D: turn \u2022 E / Q: up &amp; down<br>Hold SPACE to fire (it locks on to aliens!) \u2022 R = rocket<br><small>Find and blast ALL the aliens in each area \u2014 use the radar! Zap 10 aliens to earn a \u{1F680} \u2022 Fly into glowing power-ups for super weapons! &nbsp;P = pause, M = mute</small>";st("goText").textContent=wi?"TAP TO START":"PRESS SPACE OR CLICK TO START";st("againText").textContent=wi?"TAP TO PLAY AGAIN":"PRESS SPACE OR CLICK TO PLAY AGAIN";st("resumeText").textContent=wi?"Tap to keep playing":"Press SPACE or P to keep playing";function cS(){Qt="title",Gr.setLevel(0),st("bestTitle").textContent=Mn>0?"Best score: "+Mn:"",Pn("title",!0),Pn("over",!1),Sp(!1),ps.visible=!1,Ws.visible=!1,ki.visible=!0,X.pos.set(0,0,0),X.yaw=0,rS()}function hS(){rt.forEach(r=>be.remove(r.g)),rt=[],ga.forEach(r=>be.remove(r.m)),ga=[],Ti.forEach(r=>be.remove(r.m)),Ti=[],Bs.forEach(r=>be.remove(r.g)),Bs=[],ir=null,fl=!1,Vi.visible=!1}function K0(){us(),Gr.setLevel(1),Gr.start(),ul.forEach(r=>be.remove(r)),ul=[],hS(),gr=0,Pt=0,Vr=3,lp=!1,Wi=0,ll=0,ou=!1,IS(),X.pos.set(0,0,40),X.vel.set(0,0,0),X.yaw=0,X.bank=0,X.inv=2.5,X.cool=0,X.dead=0,Y0(),At.position.set(0,6,55),su.set(0,1.5,28),ki.visible=!0,Qt="play",ya(!1),Pn("title",!1),Pn("over",!1),Sp(!0),bp()}function uS(){return Pt>=6?3:Pt>=3?2:1}function u0(){let r=Math.random();return Pt>=3&&r<.12+Pt*.02?"brute":r<(Pt===1?.25:.5)?"squid":"blob"}function bp(){Pt++;let r=[];Pt===3&&r.push("DOUBLE SHOT UNLOCKED!"),Pt===6&&r.push("TRIPLE SHOT UNLOCKED!"),Pt>1&&Pt%2===1&&Vr<6&&(Vr++,r.push("+1 EXTRA LIFE!")),gu("AREA "+Pt,r.length?r.join("   "):"Find and destroy every alien!"),r.length?et.power():et.wave(),U0.color.setHex(h0[(Pt-1)%h0.length]),Ti.forEach(e=>be.remove(e.m)),Ti=[],fl=!1,ir=null,dS(),CS(),ol=6,Wr()}function dS(){let r=Math.min(40,8+Pt*4),e=0;for(let t of du){if(Math.random()<.35)continue;let i=u0(),s=Bt[i],a=s.hp+(i==="brute"?Math.floor(Pt/5):0),n=Fs[i]();n.position.set(t.pos.x+t.sin*U(-t.L/4,t.L/4),V0-1,t.pos.z+t.cos*U(-t.L/4,t.L/4)),n.scale.setScalar(.01),be.add(n),rt.push({type:i,g:n,pos:n.position,home:n.position.clone(),hp:a,max:a,state:"idle",t:U(0,10),age:-e*.1,ph:U(0,ct),flash:0,shootT:U(2,6),vel:Ne(),chargeT:0,small:!0}),e++}for(;e<r;){let t=Math.min(r-e,2+Math.floor(Math.random()*4)),i=Ne();for(let s=0;s<40;s++){let a=U(0,ct),n=U(20,135);if(i.set(Math.cos(a)*n,U(-18,65),Math.sin(a)*n),i.distanceTo(mr)<Yi-15&&i.distanceTo(X.pos)>55&&!Vs(i,12))break}for(let s=0;s<t;s++){let a=u0(),n=Bt[a],o=n.hp+(a==="brute"?Math.floor(Pt/5):0),l=Fs[a]();l.position.copy(i).add({x:U(-9,9),y:U(-4,4),z:U(-9,9)}),ks(l.position,n.r+1.5),l.scale.setScalar(.01),be.add(l),rt.push({type:a,g:l,pos:l.position,home:l.position.clone(),hp:o,max:o,state:"idle",t:U(0,10),age:-s*.15-e*.03,ph:U(0,ct),flash:0,shootT:U(2,6),vel:Ne(),chargeT:0}),e++}}fu=!0}var Vi=new qe(new ur(1,1,1,32,1,!0),new Ft({color:new te(3,.5,2.4),transparent:!0,blending:vt,depthWrite:!1,side:Vt,fog:!1}));Vi.scale.set(7,300,7);Vi.visible=!1;be.add(Vi);function pS(){return 40+Pt*20}function fS(){fl=!0;let r=Bt.boss,e=Ne();for(let s=0;s<60;s++){let a=X.yaw+U(-.6,.6),n=U(60,80);if(e.set(X.pos.x-Math.sin(a)*n,ui(X.pos.y+U(5,15),jt+14,70),X.pos.z-Math.cos(a)*n),e.distanceTo(mr)>Yi-20&&e.sub(mr).setLength(Yi-20).add(mr),!Vs(e,r.r+3))break}let t=A0();t.position.copy(e),t.position.y+=110,t.scale.setScalar(.01),be.add(t);let i=pS();Vi.position.set(e.x,jt+150,e.z),Vi.visible=!0,Vi.material.opacity=1,ir={type:"boss",g:t,pos:t.position,home:t.position.clone(),hp:i,max:i,state:"boss",t:0,age:0,entry:2.4,land:e.clone(),ph:U(0,ct),flash:0,shootT:3,ringT:7,minionT:10,vel:Ne(),chargeT:0,orbit:U(0,ct)},rt.push(ir),gu("\u26A0 BOSS ALIEN! \u26A0","The Alien Queen is here \u2014 blast her!"),et.braam(),Gr.setLevel(2),_t=Math.max(_t,1),ol=5,Wr()}var d0=[[3,.4,.4],[.4,3,.6],[.5,1.2,3.5],[3,2.6,.4],[3,.4,2.8],[.4,3,3]];function mS(){if(Qt!=="play")return;let r=X.yaw+U(-1.2,1.2),e=U(45,90),t=Ne().set(X.pos.x-Math.sin(r)*e,X.pos.y+U(18,45),X.pos.z-Math.cos(r)*e),i=Gs(d0),s=Gs(d0);for(let n=0;n<110;n++){let o=Ne().randomDirection().multiplyScalar(U(14,20)),l=n%3?i:s;hi.add({x:t.x,y:t.y,z:t.z,vx:o.x,vy:o.y,vz:o.z,drag:1.6,lift:-5,life:U(1.2,2),c0:[l[0]*2,l[1]*2,l[2]*2],c1:[l[0]*.3,l[1]*.3,l[2]*.3],s0:1.3,s1:.3,a:1})}let a=cu.reduce((n,o)=>n.intensity<o.intensity?n:o);a.position.copy(t),a.intensity=300,a.color.setRGB(i[0]/3,i[1]/3,i[2]/3),et.firework(t)}function gS(){let r=1e3*Pt;gr+=r;let e=Wi<mu;e&&Wi++,gu("AREA CLEARED!","+"+r+" BONUS"+(e?"   +1 \u{1F680}":""));for(let t=0;t<10;t++)setTimeout(mS,150+t*260+U(0,150));et.power(),fu=!1,cp=3,Wr()}function vS(){Qt="over",hl=0,gr>Mn&&(Mn=gr,lp=!0,localStorage.setItem("saucerBestArena",Mn)),st("finalScore").textContent="Score: "+gr,st("finalWave").textContent="You reached area "+Pt,st("newBest").classList.toggle("hidden",!lp),st("againText").classList.add("hidden"),Pn("over",!0),Sp(!1),ps.visible=!1,Ws.visible=!1,et.over(),Gr.setLevel(0),dl=!1,et.beam(!1),Hs.visible=va.visible=En.visible=!1,kr.visible=!1}function tp(){nu(X.pos,null,2),fp(X.pos,[bt.darkMetal,ki.children[0].material],14),et.hurt(),et.big(),aS(),_t=1.6,Vr--,Wr(),X.dead=1.8,ki.visible=!1,ps.visible=!1,Ws.visible=!1,Ti.forEach(r=>be.remove(r.m)),Ti=[];for(let r of rt)r.state==="charge"&&(r.state="return")}function zs(r,e){let t=Bt[r.type],i=(r.state==="charge"?2:1)*(Wt.double>0?2:1),s=t.pts*i;if(gr+=s,r.type!=="boss"&&PS(r),e||yS(),Mp(r.pos,(i>1?"x"+i+" ":"")+s,i>1?"#ffef5a":"#fff"),r.type!=="boss"&&(pl=Math.max(pl,r.type==="brute"?.09:.05)),r.g.userData.mats.forEach(n=>n.emissive&&n.emissive.setRGB(0,0,0)),r.type==="boss"){_S(r);return}let a=r.type==="brute";nu(r.pos,r.type,(a?1.8:1)*(e?.5:1)),fp(r.pos,r.g.userData.mats,a?12:7),a?(et.big(r.pos),_t=Math.max(_t,.8)):(et.boom(r.pos),_t=Math.max(_t,.35)),be.remove(r.g),Xt===r&&(Xt=null),setTimeout(Wr,0)}function _S(r){let e=r.pos.clone();up=1.1,Gr.setLevel(1),Mp(e,"BOSS DEFEATED!","#ff3df0");for(let t=0;t<6;t++)setTimeout(()=>{let i=e.clone().add({x:U(-6,6),y:U(-5,5),z:U(-6,6)});nu(i,"boss",t===5?2:1.1),et.big(i),_t=Math.max(_t,1.2)},t*180);fp(e,r.g.userData.mats.concat([bt.gold,bt.darkMetal]),26);for(let t=0;t<4;t++){let i=e.clone().add({x:U(-8,8),y:U(-3,4),z:U(-8,8)});ks(i,4),Ep(Tp(),i,!0)}be.remove(r.g),Xt===r&&(Xt=null),ir=null;for(let t of rt)t!==r&&t.hp>0&&(t.hp=0,gr+=Bt[t.type].pts,nu(t.pos,t.type,.8),be.remove(t.g),Xt===t&&(Xt=null));Ti.forEach(t=>be.remove(t.m)),Ti=[],setTimeout(Wr,0)}function yS(){Wi>=mu||(ll++,ll>=q0&&(ll=0,Wi++,et.power(),gu(ou?"ROCKET READY!":"ROCKET UNLOCKED!",wi?"Tap the \u{1F680} button to fire it!":"Press R to fire it!"),ou=!0))}var xS=new di({color:15921906,metalness:.35,roughness:.3}),ip=new di({color:14688284,metalness:.35,roughness:.3}),MS=new ci({map:qi,color:new te(5,2.2,.5),blending:vt,transparent:!0,depthWrite:!1});function $0(){let r=new ft;r.add(Fe(lt.cyl,xS,[0,0,0],[.32,2.2,.32])),r.add(Fe(lt.cone,ip,[0,1.5,0],[.32,.8,.32])),r.add(Fe(lt.cyl,ip,[0,.45,0],[.335,.22,.335])),r.add(Fe(lt.cyl,bt.darkMetal,[0,-1.2,0],[.22,.25,.22]));for(let t=0;t<4;t++){let i=t/4*ct,s=Fe(lt.box,ip,[Math.cos(i)*.45,-.8,Math.sin(i)*.45],[.5,.65,.06]);s.rotation.y=-i,r.add(s)}let e=new yi(MS);return e.scale.set(1.3,2.6,1),e.position.y=-1.9,r.add(e),r.userData.flame=e,r.scale.setScalar(1.15),r}function Q0(){if(Xt&&Xt.hp>0&&rt.includes(Xt))return Xt;let r=null,e=-1e9;for(let t of rt){if(t.hp<=0)continue;let i=SS.copy(t.pos).sub(X.pos),s=i.length(),a=i.normalize().dot(xi)*2-s/100;a>e&&(e=a,r=t)}return r}var SS=Ne();function eg(){if(Wi<=0||Qt!=="play"||Cn||X.dead>0)return;Wi--,Wr();let r=$0();r.position.copy(X.pos).add({x:0,y:.8,z:0}).addScaledVector(xi,1.5),be.add(r),Bs.push({g:r,v:xi.clone().multiplyScalar(18).add({x:0,y:6,z:0}),t:0,target:Q0()}),et.launch()}function bS(r){_a(r,[1,.6,.15],2.4),_a(r,[1,.95,.4],1.2),et.big(r),et.boom(r),_t=Math.max(_t,1.5),Mp(r,"KABOOM!","#ff9a2e");let e=12;for(let t of rt)t.hp>0&&t.pos.distanceTo(r)<e+Bt[t.type].r&&(t.hp-=5,t.flash=.12,t.hp<=0&&zs(t,!0));rt=rt.filter(t=>t.hp>0)}var ds=Ne();function TS(r){for(let e=Bs.length-1;e>=0;e--){let t=Bs[e];t.t+=r,(!t.target||t.target.hp<=0||!rt.includes(t.target))&&(t.target=Q0());let i=t.mini?Math.min(75,30+t.t*90):Math.min(85,22+t.t*70);if(t.target&&t.t>.15){let c=ds.copy(t.target.pos).sub(t.g.position).normalize().multiplyScalar(i);t.v.lerp(c,Math.min(1,r*(t.mini?4+t.t*6:5)))}t.v.setLength(i),t.g.position.addScaledVector(t.v,r),ds.copy(t.v).normalize(),t.g.quaternion.setFromUnitVectors(Ma,ds),t.g.userData.flame.scale.set(1.2+Math.random()*.4,2.2+Math.random()*1.2,1);let s=t.g.position,a=s.x-ds.x*2.2,n=s.y-ds.y*2.2,o=s.z-ds.z*2.2;for(let c=0;c<(t.mini?1:3);c++)hi.add({x:a,y:n,z:o,vx:U(-2,2)-ds.x*6,vy:U(-2,2)-ds.y*6,vz:U(-2,2)-ds.z*6,drag:4,life:U(.15,.35),c0:[5,3,1],c1:[1.2,.2,.05],s0:U(.8,1.4),s1:.3,a:1});gs.add({x:a,y:n,z:o,vx:U(-1,1),vy:U(-1,1),vz:U(-1,1),drag:1.5,lift:.5,life:U(1,1.6),c0:[.55,.52,.55],c1:[.12,.11,.14],s0:.8,s1:U(3,4.5),a:.45,fadeIn:!0}),(t.target&&s.distanceTo(t.target.pos)<Bt[t.target.type].r+1.2||t.t>5||s.y<jt+1||Vs(s))&&(t.mini?BS(s.clone()):bS(s.clone()),be.remove(t.g),Bs.splice(e,1))}}var fr={shotgun:{kind:"weapon",name:"PLASMA SHOTGUN",emoji:"\u{1F4A5}",col:[1,.45,.1],time:18,w:10,tip:"Huge spray of fire bolts!"},lightning:{kind:"weapon",name:"LIGHTNING GUN",emoji:"\u26A1",col:[.45,.7,1],time:18,w:10,tip:"Zaps jump from alien to alien!"},beam:{kind:"weapon",name:"MEGA BEAM",emoji:"\u{1F506}",col:[1,.25,.85],time:14,w:8,tip:"Hold fire to burn through everything!"},swarm:{kind:"weapon",name:"SWARM MISSILES",emoji:"\u{1F3AF}",col:[1,.85,.2],time:18,w:8,tip:"Heat-seeking missiles find their own targets!"},shield:{kind:"timed",name:"SHIELD",emoji:"\u{1F6E1}\uFE0F",col:[.3,.9,1],time:14,w:10,tip:"Nothing can hurt you!"},rapid:{kind:"timed",name:"RAPID FIRE",emoji:"\u{1F525}",col:[1,.35,.15],time:14,w:10,tip:"Shoot twice as fast!"},speed:{kind:"timed",name:"SPEED BOOST",emoji:"\u{1F4A8}",col:[.4,1,.6],time:14,w:7,tip:"Zoom zoom!"},slow:{kind:"timed",name:"TIME SLOW",emoji:"\u23F3",col:[.6,.5,1],time:9,w:6,tip:"Aliens move in slow motion!"},double:{kind:"timed",name:"DOUBLE POINTS",emoji:"\u{1F4B0}",col:[1,.9,.3],time:18,w:7,tip:"Every alien is worth x2!"},nova:{kind:"instant",name:"NOVA BLAST",emoji:"\u2622\uFE0F",col:[1,.95,.5],w:6,tip:"KA-BOOOOM!"},life:{kind:"instant",name:"EXTRA LIFE",emoji:"\u2764\uFE0F",col:[1,.25,.35],w:3,tip:"+1 saucer!"},rocket:{kind:"instant",name:"+1 ROCKET",emoji:"\u{1F680}",col:[1,.55,.25],w:6,tip:"Rocket loaded!"}},ji=null,xa=0,dl=!1,Wt={shield:0,rapid:0,speed:0,slow:0,double:0},Pr=[],bn=[],Tn=[];function Tp(){let r=0;for(let t in fr)r+=fr[t].w;let e=Math.random()*r;for(let t in fr)if(e-=fr[t].w,e<=0)return t;return"shield"}var rp={};function ES(r){return rp[r]?rp[r]:rp[r]=Nn(128,128,e=>{e.font='92px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(r,64,70)})}var wS=new $a(1,0),AS=new is(2.3,1),p0=new Qi(2.7,.1,8,48),tg=new ur(.35,.35,1,8,1,!0);tg.translate(0,-.5,0);var sp={};function RS(r){if(sp[r])return sp[r];let[e,t,i]=fr[r].col,s={transparent:!0,blending:vt,depthWrite:!1};return sp[r]={core:new Ft({color:new te(e*4,t*4,i*4)}),shell:new Ft({color:new te(e*1.6,t*1.6,i*1.6),wireframe:!0,opacity:.55,...s}),ring:new Ft({color:new te(e*3,t*3,i*3),opacity:.9,...s}),pillar:new Ft({color:new te(e,t,i),opacity:.18,side:Vt,...s}),glow:new ci({map:qi,color:new te(e*2,t*2,i*2),...s}),icon:new ci({map:ES(fr[r].emoji),transparent:!0,depthWrite:!1})}}function Ep(r,e,t){let i=RS(r),s=new ft,a=new qe(wS,i.core);a.scale.set(.7,1.1,.7),s.add(a);let n=new qe(AS,i.shell);s.add(n);let o=new qe(p0,i.ring);s.add(o);let l=new qe(p0,i.ring);l.scale.setScalar(.8),s.add(l);let c=new yi(i.glow);c.scale.setScalar(9),s.add(c);let h=new yi(i.icon);h.scale.setScalar(3.2),h.position.y=4.2,h.renderOrder=5,s.add(h);let u=new qe(tg,i.pillar);u.scale.y=60,s.add(u),s.position.copy(e),s.scale.setScalar(.01),be.add(s),Pr.push({id:r,g:s,pos:s.position,t:0,life:t?22:1e9,parts:{core:a,shell:n,ring:o,ring2:l,glow:c,icon:h},vel:Ne()})}function CS(){Pr.forEach(e=>be.remove(e.g)),Pr=[];let r=Math.min(7,3+Math.floor(Pt/2));for(let e=0;e<r;e++){let t=U(0,ct),i=U(25,Yi*.8),s=Ne().set(mr.x+Math.cos(t)*i,jt+U(12,45),mr.z+Math.sin(t)*i);ks(s,4),Ep(Tp(),s,!1)}}function PS(r){let e=r.type==="brute"?.35:r.type==="squid"?.16:.12;Math.random()<e&&Ep(Tp(),r.pos.clone(),!0)}function ig(r,e,t){let i=st("toast");i.querySelector(".t1").textContent=r,i.querySelector(".t2").textContent=e||"",i.style.setProperty("--c",t),i.classList.remove("on"),i.offsetWidth,i.classList.add("on")}var lu=r=>`rgb(${Math.min(255,r[0]*255|0)},${Math.min(255,r[1]*255|0)},${Math.min(255,r[2]*255|0)})`;function LS(r){let e=fr[r.id],t=e.col;be.remove(r.g);let i=new qe(Un,new Ft({color:new te(t[0]*3,t[1]*3,t[2]*3),transparent:!0,blending:vt,depthWrite:!1,side:Vt}));i.position.copy(X.pos),i.lookAt(At.position),be.add(i),fs.push({m:i,t:0,life:.6,max:14});for(let s=0;s<40;s++){let a=Ne().randomDirection().multiplyScalar(U(6,18));hi.add({x:r.pos.x,y:r.pos.y,z:r.pos.z,vx:a.x,vy:a.y,vz:a.z,drag:2.5,life:U(.4,.8),c0:[t[0]*5,t[1]*5,t[2]*5],c1:[1,1,1],s0:.8,s1:.1,a:1})}et.pickup(),ig(e.emoji+" "+e.name+"!",e.tip,lu(t)),rg(r.id)}function rg(r){let e=fr[r];if(e.kind==="weapon"){let t=ji===r;t||(X.cool=0),ji=r,xa=t?Math.min(e.time*2,xa+e.time):e.time,et.power()}else e.kind==="timed"?(Wt[r]=Math.min(e.time*2,Wt[r]+e.time),r==="shield"?et.shield():r==="slow"?et.slowmo():et.power()):r==="nova"?HS(X.pos.clone()):r==="life"?(Vr<6?Vr++:gr+=1e3,et.power()):r==="rocket"&&(Wi<mu?(Wi++,ou=!0):gr+=500,et.power());Wr()}function IS(){ji=null,xa=0,dl=!1,et.beam(!1);for(let r in Wt)Wt[r]=0;Pr.forEach(r=>be.remove(r.g)),Pr=[],bn.forEach(r=>be.remove(r.m)),bn=[],Tn.forEach(r=>be.remove(r.m)),Tn=[],Hs.visible=!1,kr.visible=!1}var wp=new ur(1,1,1,16,1,!0);wp.translate(0,.5,0);var Hs=new ft;Hs.visible=!1;be.add(Hs);var sg=new qe(wp,new Ft({color:new te(3,.5,2.4),transparent:!0,opacity:.45,blending:vt,depthWrite:!1,side:Vt})),ag=new qe(wp,new Ft({color:new te(5,3.5,5),transparent:!0,opacity:.9,blending:vt,depthWrite:!1})),va=new yi(new ci({map:qi,color:new te(4,1,3.4),blending:vt,transparent:!0,depthWrite:!1})),En=new yi(va.material);Hs.add(sg,ag);be.add(va,En);va.visible=En.visible=!1;var f0=Ne(),DS=Ne(),m0=Ne();function NS(r){let e=dl&&ji==="beam"&&X.dead<=0;if(et.beam(e),Hs.visible=va.visible=En.visible=e,!e)return;let t=DS.copy(X.pos).addScaledVector(xi,2);t.y+=.2;let i=Xt?f0.copy(Xt.pos).sub(t).normalize():f0.copy(xi),s=180;for(let o=2;o<180;o+=2)if(Vs(m0.copy(t).addScaledVector(i,o))){s=o;break}let a=m0.copy(t).addScaledVector(i,s);Hs.position.copy(t),Hs.quaternion.setFromUnitVectors(Ma,i);let n=1+Math.sin(Yt*60)*.15+Math.random()*.1;sg.scale.set(.9*n,s,.9*n),ag.scale.set(.3*n,s,.3*n),va.position.copy(a),va.scale.setScalar(7+Math.random()*3),En.position.copy(t),En.scale.setScalar(5+Math.random()*2);for(let o=0;o<4;o++){let l=Math.random()*s;hi.add({x:t.x+i.x*l,y:t.y+i.y*l,z:t.z+i.z*l,vx:U(-3,3),vy:U(-3,3),vz:U(-3,3),drag:3,life:.3,c0:[4,1,3.5],c1:[.6,.1,.6],s0:.9,s1:.1,a:1})}for(let o=0;o<3;o++){let l=Ne().randomDirection().multiplyScalar(U(5,14));hi.add({x:a.x,y:a.y,z:a.z,vx:l.x,vy:l.y,vz:l.z,drag:3,life:.35,c0:[5,2,4],c1:[1,.3,.1],s0:1,s1:.1,a:1})}for(let o of rt){if(o.hp<=0||o.age<.3)continue;let l=ui(Xi.copy(o.pos).sub(t).dot(i),0,s);if(!(Xi.copy(t).addScaledVector(i,l).distanceTo(o.pos)>Bt[o.type].r*.85+1.2))for(o.beamAcc=(o.beamAcc||0)+r*(Wt.rapid>0?16:11),o.flash=.05,Math.random()<r*20&&ma(o.pos,[1,.3,.9]);o.beamAcc>=1&&o.hp>0;)o.beamAcc-=1,o.hp--,o.hitT=.2,o.knock=(o.knock||Ne()).copy(i).setLength(o.type==="boss"?.5:4),o.hp<=0?zs(o):Math.random()<.3&&et.hit(o.pos)}_t=Math.max(_t,.12)}var US=new qa({color:new te(2.5,3.5,6),transparent:!0,blending:vt,depthWrite:!1});function g0(r,e){let t=[],i=Math.max(4,Math.round(r.distanceTo(e)/2.5));for(let s=0;s<=i;s++){let a=r.clone().lerp(e,s/i);s>0&&s<i&&a.add(Ne().randomDirection().multiplyScalar(U(.4,1.6))),t.push(a),s%2===0&&hi.add({x:a.x,y:a.y,z:a.z,vx:U(-2,2),vy:U(-2,2),vz:U(-2,2),drag:3,life:U(.15,.3),c0:[2.5,3.5,7],c1:[.4,.6,2],s0:1.5,s1:.2,a:1})}for(let s=0;s<2;s++){let a=new uo(new Et().setFromPoints(s?t.map(n=>n.clone().add(Ne().randomDirection().multiplyScalar(.35))):t),US);be.add(a),bn.push({m:a,t:0})}}function OS(r){let e=[],t=Xt&&Xt.hp>0?Xt:null;if(!t){let s=1e9;for(let a of rt){if(a.hp<=0||a.age<.6)continue;let n=Xi.copy(a.pos).sub(r),o=n.length();o>75||n.normalize().dot(xi)<.75||o<s&&cg(r,a.pos)&&(s=o,t=a)}}if(!t){g0(r,r.clone().addScaledVector(xi,35));return}let i=r.clone();for(;t&&e.length<5;){e.push(t),g0(i,t.pos.clone()),i=t.pos.clone();let s=null,a=32;for(let n of rt){if(n.hp<=0||e.includes(n))continue;let o=n.pos.distanceTo(i);o<a&&(a=o,s=n)}t=s}for(let s of e)s.hp-=2,s.flash=.12,s.hitT=.35,s.knock=(s.knock||Ne()).copy(s.pos).sub(r).setLength(s.type==="boss"?1:7),ma(s.pos,[.5,.7,1]),s.hp<=0?zs(s):et.hit(s.pos);rt=rt.filter(s=>s.hp>0)}function FS(r){let e=rt.filter(t=>t.hp>0&&t.age>.6).map(t=>({e:t,s:Xi.copy(t.pos).sub(X.pos).normalize().dot(xi)*2-t.pos.distanceTo(X.pos)/80})).sort((t,i)=>i.s-t.s).map(t=>t.e);for(let t=0;t<4;t++){let i=$0();i.scale.setScalar(.5);let s=(t-1.5)*.9;i.position.copy(r).addScaledVector(Sn,s),be.add(i);let a=xi.clone().multiplyScalar(30).addScaledVector(Sn,s*8).add({x:0,y:U(4,10),z:0});Bs.push({g:i,v:a,t:0,target:e.length?e[t%e.length]:null,mini:!0})}et.swarm()}function BS(r){_a(r,[1,.8,.2],.8),et.boom(r),_t=Math.max(_t,.4);for(let e of rt)e.hp>0&&e.pos.distanceTo(r)<5+Bt[e.type].r&&(e.hp-=2,e.flash=.12,e.hitT=.3,e.knock=(e.knock||Ne()).copy(e.pos).sub(r).setLength(e.type==="boss"?1:8),e.hp<=0&&zs(e));rt=rt.filter(e=>e.hp>0)}var zS=new ai(1,48,24);function HS(r){let e=new qe(zS,new Ft({color:new te(3,2.6,1.2),transparent:!0,opacity:.5,blending:vt,depthWrite:!1,side:Vt}));e.position.copy(r),be.add(e),Tn.push({m:e,p:r,t:0,hit:new Set});for(let t=0;t<3;t++){let i=new qe(Un,new Ft({color:new te(3,2.5,1),transparent:!0,blending:vt,depthWrite:!1,side:Vt}));i.position.copy(r),i.rotation.set(t===0?-Math.PI/2:U(0,3),U(0,3),0),be.add(i),fs.push({m:i,t:0,life:1,max:95})}_a(r,[1,.9,.5],2.5),et.nova(),_t=Math.max(_t,2),pl=.08,Ti.forEach(t=>{ma(t.m.position,[1,.9,.5]),be.remove(t.m)}),Ti=[]}function GS(r){for(let e=Tn.length-1;e>=0;e--){let t=Tn[e];t.t+=r;let i=4+t.t*140;t.m.scale.setScalar(i),t.m.material.opacity=Math.max(0,.5*(1-t.t/.7));for(let s of rt)s.hp<=0||t.hit.has(s)||s.pos.distanceTo(t.p)>i||(t.hit.add(s),s.hp-=s.type==="boss"?12:8,s.flash=.15,s.hitT=.4,s.knock=(s.knock||Ne()).copy(s.pos).sub(t.p).setLength(s.type==="boss"?2:25),s.hp<=0&&zs(s));t.t>.7&&(be.remove(t.m),t.m.material.dispose(),Tn.splice(e,1))}rt=rt.filter(e=>e.hp>0)}var kr=new qe(new ai(3.4,40,24),new Kt({uniforms:{uTime:{value:0},uFade:{value:1}},vertexShader:`varying vec3 vN; varying vec3 vV; varying vec3 vP;
    void main(){ vec4 wp = modelMatrix * vec4(position, 1.0); vP = position; vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - wp.xyz);
      gl_Position = projectionMatrix * viewMatrix * wp; }`,fragmentShader:`uniform float uTime; uniform float uFade; varying vec3 vN; varying vec3 vV; varying vec3 vP;
    void main(){
      float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.2);
      vec3 p = vP * 2.2; float hexes = abs(sin(p.x + uTime) * sin(p.y * 1.15 - uTime * 0.7) * sin(p.z + uTime * 0.5));
      float lines = smoothstep(0.08, 0.0, hexes) * 0.6;
      float sweep = smoothstep(0.15, 0.0, abs(fract(vP.y * 0.15 - uTime * 0.6) - 0.5));
      float a = (f * 0.75 + lines * (0.15 + f * 0.6) + sweep * 0.12) * uFade;
      gl_FragColor = vec4(vec3(0.35, 1.3, 2.2) * a, a);
    }`,transparent:!0,blending:vt,depthWrite:!1,side:Vt}));kr.visible=!1;be.add(kr);function kS(r){ji&&(xa-=r,xa<=0&&(ji=null,et.powerdown(),ig("LASERS","Power weapon used up \u2014 find another!","#9ff3ff")));for(let t in Wt)Wt[t]>0&&(Wt[t]-=r,Wt[t]<=0&&(Wt[t]=0,et.powerdown()));NS(r),GS(r);for(let t=bn.length-1;t>=0;t--){let i=bn[t];i.t+=r,i.t>.12&&(be.remove(i.m),i.m.geometry.dispose(),bn.splice(t,1))}if(kr.visible=Wt.shield>0&&X.dead<=0,kr.visible&&(kr.position.copy(X.pos),kr.material.uniforms.uTime.value=Yt,kr.material.uniforms.uFade.value=Wt.shield<2.5&&Math.floor(Yt*8)%2?.25:1,kr.scale.setScalar(1+Math.sin(Yt*5)*.03)),Wt.speed>0&&X.dead<=0&&X.vel.length()>8)for(let t=0;t<3;t++)hi.add({x:X.pos.x+U(-1.5,1.5),y:X.pos.y+U(-.5,.5),z:X.pos.z+U(-1.5,1.5),vx:-X.vel.x*.6,vy:-X.vel.y*.6,vz:-X.vel.z*.6,drag:1,life:.4,c0:[.8,4,2],c1:[.1,.5,.3],s0:.9,s1:.1,a:.8});let e=dp.uniforms.uSlow;e.value+=((Wt.slow>0?1:0)-e.value)*Math.min(1,r*4);for(let t=Pr.length-1;t>=0;t--){let i=Pr[t];i.t+=r,i.life-=r;let s=ui(i.t/.5,.01,1)*(i.life<4&&Math.floor(Yt*6)%2?.6:1);i.g.scale.setScalar(s);let a=i.parts;if(a.core.rotation.y+=r*2.5,a.shell.rotation.y-=r*.6,a.shell.rotation.x+=r*.3,a.ring.rotation.set(Math.PI/2+Math.sin(i.t*1.3)*.5,i.t*1.5,0),a.ring2.rotation.set(i.t*2,Math.PI/3,i.t),a.glow.scale.setScalar(8+Math.sin(i.t*5)*1.5),a.icon.position.y=4.2+Math.sin(i.t*2.2)*.4,i.g.position.y+=Math.sin(i.t*1.7)*r*1.2,i.life<=0){be.remove(i.g),Pr.splice(t,1);continue}if(Qt!=="play"||X.dead>0)continue;let n=i.pos.distanceTo(X.pos);n<24&&(i.vel.add(Xi.copy(X.pos).sub(i.pos).setLength(r*(140/Math.max(3,n))*10)),i.vel.multiplyScalar(Math.exp(-r*3)),i.pos.addScaledVector(i.vel,r)),n<4.2&&(Pr.splice(t,1),LS(i))}}function VS(){let r=Wt.rapid>0?.45:1,e=Cr.copy(X.pos).addScaledVector(xi,2);e.y+=.3;let t=Xt?v0.copy(Xt.pos).sub(e).normalize():v0.copy(xi);if(ji==="shotgun"){X.cool=.36*r;for(let s=0;s<9;s++){let a=t.clone().add(Ne().randomDirection().multiplyScalar(U(.03,.13))).normalize();rl(e.clone().addScaledVector(Sn,U(-.6,.6)),a,{mat:KM,glow:$M,spd:U(120,140),life:.6,scale:.8})}et.shotgun(),_t=Math.max(_t,.25),hi.add({x:e.x,y:e.y,z:e.z,vx:X.vel.x,vy:X.vel.y,vz:X.vel.z,drag:0,life:.1,c0:[8,4,1],c1:[2,.5,.1],s0:4.5,s1:1,a:1});return}if(ji==="lightning"){X.cool=.3*r,OS(e.clone()),et.lightning(),hi.add({x:e.x,y:e.y,z:e.z,vx:X.vel.x,vy:X.vel.y,vz:X.vel.z,drag:0,life:.1,c0:[3,4,8],c1:[.5,.8,2],s0:3.5,s1:1,a:1});return}if(ji==="swarm"){X.cool=.95*r,FS(e.clone());return}X.cool=.16*r;let i=uS();if(i===1)rl(e,t);else if(i===2)for(let s of[-1,1])rl(e.clone().addScaledVector(Sn,s*.9),t);else{rl(e,t);for(let s of[-1,1])rl(e.clone().addScaledVector(Sn,s*.9),t.clone().applyAxisAngle(Ma,s*.05))}et.shoot(),hi.add({x:e.x,y:e.y,z:e.z,vx:X.vel.x,vy:X.vel.y,vz:X.vel.z,drag:0,life:.07,c0:[3,6,8],c1:[.6,1.5,2],s0:2.6,s1:.8,a:1})}var ni={},vu=!1,Ap=!1,Rp=!1,rr={id:null,x:0,y:0};addEventListener("keydown",r=>{ni[r.code]=!0,["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","PageUp","PageDown"].includes(r.code)&&r.preventDefault(),us(),r.code==="KeyM"&&J0(),r.code==="KeyR"&&!r.repeat&&eg(),(r.code==="KeyP"||r.code==="Escape")&&Qt==="play"&&ya(!Cn),(r.code==="Space"||r.code==="Enter")&&!r.repeat&&(Qt==="title"||Qt==="over"&&hl>1.2?K0():Cn&&ya(!1))});addEventListener("keyup",r=>{ni[r.code]=!1});addEventListener("blur",()=>{for(let r in ni)ni[r]=!1;vu=!1,Qt==="play"&&ya(!0)});document.addEventListener("visibilitychange",()=>{document.hidden&&Qt==="play"&&ya(!0)});st("rocketBtn").addEventListener("pointerdown",r=>{r.stopPropagation(),r.preventDefault(),us(),eg()});st("muteBtn").addEventListener("pointerdown",r=>{r.stopPropagation(),us(),J0()});st("pauseBtn").addEventListener("pointerdown",r=>{r.stopPropagation(),Qt==="play"&&ya(!Cn)});for(let r of["title","over"])st(r).addEventListener("pointerdown",e=>{e.target.closest("a")||(e.preventDefault(),(Qt==="title"||Qt==="over"&&hl>1.2)&&K0())});st("paused").addEventListener("pointerdown",r=>{r.preventDefault(),ya(!1)});Ei.domElement.addEventListener("pointerdown",r=>{r.preventDefault(),us(),r.pointerType==="mouse"&&Qt==="play"&&(vu=!0)});addEventListener("pointerup",r=>{r.pointerType==="mouse"&&(vu=!1)});addEventListener("contextmenu",r=>r.preventDefault());var Ln=st("stick"),ng=st("knob");function og(r){let e=Ln.getBoundingClientRect(),t=e.width/2,i=(r.clientX-(e.left+t))/t,s=(r.clientY-(e.top+t))/t,a=Math.hypot(i,s);a>1&&(i/=a,s/=a),rr.x=i,rr.y=s,ng.style.transform=`translate(${i*t*.6}px, ${s*t*.6}px)`}Ln.addEventListener("pointerdown",r=>{r.preventDefault(),r.stopPropagation(),us(),rr.id=r.pointerId,og(r);try{Ln.setPointerCapture(r.pointerId)}catch(e){}});Ln.addEventListener("pointermove",r=>{rr.id===r.pointerId&&og(r)});var lg=r=>{rr.id===r.pointerId&&(rr.id=null,rr.x=rr.y=0,ng.style.transform="")};Ln.addEventListener("pointerup",lg);Ln.addEventListener("pointercancel",lg);for(let[r,e]of[["upBtn",t=>Ap=t],["downBtn",t=>Rp=t]]){let t=st(r);t.addEventListener("pointerdown",i=>{i.preventDefault(),i.stopPropagation(),us(),e(!0);try{t.setPointerCapture(i.pointerId)}catch(s){}});for(let i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,()=>e(!1))}function WS(){let r=s=>Math.abs(s)<.15?0:s,e=(ni.ArrowUp||ni.KeyW?1:0)-(ni.ArrowDown||ni.KeyS?1:0)-r(rr.y),t=(ni.ArrowLeft||ni.KeyA?1:0)-(ni.ArrowRight||ni.KeyD?1:0)-r(rr.x),i=(ni.KeyE||ni.PageUp||Ap?1:0)-(ni.KeyQ||ni.PageDown||Rp?1:0);return{fwd:ui(e,-1,1),turn:ui(t,-1,1),lift:i,fire:ni.Space||ni.KeyJ||ni.KeyK||vu}}var Cr=Ne(),Xi=Ne(),v0=Ne(),Ma=new R(0,1,0);function rl(r,e,t={}){let i=new qe(ZM,t.mat||JM);i.quaternion.setFromUnitVectors(Ma,e);let s=new yi(t.glow||QM);s.scale.set(1.4,1.4,1),i.add(s),t.scale&&i.scale.setScalar(t.scale),i.position.copy(r),be.add(i),ga.push({m:i,v:e.clone().multiplyScalar(t.spd||150),prev:r.clone(),t:0,life:t.life||1.3,dmg:t.dmg||1})}var XS=Ne();function cg(r,e){for(let t=1;t<10;t++)if(Vs(XS.copy(r).lerp(e,t/10)))return!1;return!0}function jS(){let r=null,e=-1e9;for(let t of rt){if(t.hp<=0||t.age<.6)continue;let i=t.pos.x-X.pos.x,s=t.pos.y-X.pos.y,a=t.pos.z-X.pos.z,n=Math.hypot(i,a),o=Math.hypot(n,s);if(o>140||n<.5)continue;let l=(i*xi.x+a*xi.z)/n;if(l<(o<25?.9:.966)||Math.abs(Math.atan2(s,n))>.95)continue;let c=l*4-o/140;c>e&&cg(X.pos,t.pos)&&(e=c,r=t)}return r}function _0(){let r=[X.pos.x,X.pos.y,X.pos.z];for(let e=0;e<pu;e++)for(let t=0;t<3;t++){let i=W0[e*3+t];X0[e*3+t]=r[t]+((i-r[t])%sl+sl)%sl-sl/2}xp.attributes.position.needsUpdate=!0}var iu=[],ap=2;function qS(r){if(ap-=r,ap<=0){ap=U(1.5,4.5);let e=Math.random()<.3,t=U(0,ct),i=e?U(260,380):U(500,800),s=Ne().set(X.pos.x+Math.cos(t)*i,X.pos.y+(e?260:U(250,420)),X.pos.z+Math.sin(t)*i),a=Ne().set(-Math.sin(t)+U(-.6,.6),e?-1.1:U(-.45,-.15),Math.cos(t)+U(-.6,.6)).normalize();iu.push({p:s,v:a.multiplyScalar(e?160:U(300,450)),life:e?4:U(.8,1.4),crash:e,big:e?1:U(.4,.8)})}for(let e=iu.length-1;e>=0;e--){let t=iu[e];t.life-=r,t.p.addScaledVector(t.v,r);let i=Math.ceil(r*90);for(let a=0;a<i;a++){let n=t.p.clone().addScaledVector(t.v,-r*a/i);hi.add({x:n.x,y:n.y,z:n.z,vx:U(-2,2),vy:U(-2,2),vz:U(-2,2),drag:1,life:t.crash?1.2:.5,c0:t.crash?[5,2.2,.6]:[4,4,5],c1:[.4,.1,.05],s0:30*t.big,s1:4,a:.9})}t.crash&&Math.random()<r*30&&gs.add({x:t.p.x,y:t.p.y,z:t.p.z,vx:0,vy:0,vz:0,drag:1,lift:.5,life:3,c0:[.2,.17,.16],c1:[.08,.08,.09],s0:8,s1:30,a:.35,fadeIn:!0});let s=jt+cl(t.p.x,t.p.z);if(t.crash&&t.p.y<=s){t.p.y=s,_a(t.p,[1,.5,.15],4);let a=new qe(Un,new Ft({color:new te(4,2,.6),transparent:!0,blending:vt,depthWrite:!1,side:Vt}));a.position.copy(t.p),a.position.y+=1,a.rotation.x=-Math.PI/2,be.add(a),fs.push({m:a,t:0,life:1.4,max:90});for(let o=0;o<40;o++)gs.add({x:t.p.x+U(-6,6),y:t.p.y+U(0,6),z:t.p.z+U(-6,6),vx:U(-12,12),vy:U(4,18),vz:U(-12,12),drag:.9,lift:1.2,life:U(3,5),c0:[.3,.24,.2],c1:[.1,.09,.09],s0:10,s1:40,a:.5,fadeIn:!0});let n=t.p.distanceTo(X.pos);_t=Math.max(_t,ui(1.6-n/300,.2,1.2)),setTimeout(()=>et.distant(ui(300/n,.3,1)),n*2),t.life=0}t.life<=0&&iu.splice(e,1)}}var YS=[0,1,2].map(r=>({p:Ne().set(U(-120,120),0,U(-120,120)),v:Ne().set(U(-1,1),0,U(-1,1)).setLength(6),a:0,h:U(22,34)}));function ZS(r){for(let e of YS){if(e.v.applyAxisAngle(Ma,U(-.6,.6)*r),e.p.addScaledVector(e.v,r),Math.hypot(e.p.x,e.p.z)>150&&e.v.set(-e.p.x,0,-e.p.z).setLength(6),e.p.distanceTo(X.pos)>260)continue;let t=jt+cl(e.p.x,e.p.z);for(let i=0;i<3;i++){e.a+=.9;let s=Math.pow(Math.random(),1.6)*e.h,a=1+s*.3,n=Math.cos(e.a),o=Math.sin(e.a);gs.add({x:e.p.x+n*a,y:t+s,z:e.p.z+o*a,vx:-o*a*3+e.v.x,vy:3+s*.1,vz:n*a*3+e.v.z,drag:.4,lift:.6,life:U(1.2,2),c0:[.5,.44,.38],c1:[.3,.27,.24],s0:1.5+s*.15,s1:3+s*.25,a:.22,fadeIn:!0})}}}function JS(r){Yt+=r,_t=Math.max(0,_t-r*2.5),Rn.rotation.y+=r*.01,mp.rotation.y+=r*.03,qS(r),ZS(r),L0.uniforms.uTime.value=Yt,O0.forEach((i,s)=>{let a=.65+.5*Math.sin(Yt*2.2+s*1.3)+.25*Math.sin(Yt*7.1+s);i.isMeshBasicMaterial?i.color.copy(i.userData.base).multiplyScalar(a):i.emissiveIntensity=1.4*a});for(let i of uu)i.spin&&(i.m.rotation.x+=i.spin.x*r,i.m.rotation.y+=i.spin.y*r,i.m.rotation.z+=i.spin.z*r);hi.update(r),gs.update(r);for(let i=ru.length-1;i>=0;i--){let s=ru[i];s.t+=r,s.m.position.addScaledVector(s.v,r),s.v.multiplyScalar(Math.exp(-.8*r)),s.v.y-=6*r,s.m.position.y<jt+.3&&(s.m.position.y=jt+.3,s.v.y=Math.abs(s.v.y)*.4,s.v.x*=.6,s.v.z*=.6),s.m.rotation.x+=s.spin.x*r,s.m.rotation.y+=s.spin.y*r,s.m.rotation.z+=s.spin.z*r,s.m.scale.setScalar(s.s*ui((s.life-s.t)/.4,0,1)),Math.random()<r*12&&gs.add({x:s.m.position.x,y:s.m.position.y,z:s.m.position.z,vx:0,vy:0,vz:0,drag:1,life:.6,c0:[.25,.2,.2],c1:[.06,.06,.08],s0:.5,s1:1.4,a:.4}),s.t>s.life&&(be.remove(s.m),R0.push(s.m),ru.splice(i,1))}for(let i=fs.length-1;i>=0;i--){let s=fs[i];s.t+=r;let a=s.t/s.life;s.m.scale.setScalar(.5+s.max*a),s.m.material.opacity=1-a,a>=1&&(be.remove(s.m),s.m.material.dispose(),fs.splice(i,1))}for(let i of cu)i.intensity*=Math.exp(-r*9);if(ki.userData.anim(Yt),Qt==="title"){ki.position.set(0,-2.2+Math.sin(Yt*1.6)*.35,2),ki.rotation.set(.18+Math.sin(Yt*.9)*.05,0,Math.sin(Yt*1.1)*.08),ul.forEach((i,s)=>{i.userData.anim(Yt+s),i.position.y=1.4+Math.sin(Yt*2+s)*.5,i.rotation.y=Math.sin(Yt*.8+s)*.5}),_0();return}if(Qt==="over"){hl+=r,hl>1.2&&st("againText").classList.remove("hidden"),y0(r,!1);return}let e=WS();if(dl=!1,X.dead>0){if(X.dead-=r,X.dead<=0){if(Vr<=0){vS();return}X.inv=2.5,X.vel.set(0,0,0),ki.visible=!0}}else{let i=Wt.speed>0?1.75:1;X.yaw+=e.turn*2.2*(Wt.speed>0?1.3:1)*r,Y0();let s=Cr.copy(xi).multiplyScalar((e.fwd>0?e.fwd*32:e.fwd*18)*i);s.y=e.lift*16*i,X.vel.lerp(s,Math.min(1,r*3)),X.pos.addScaledVector(X.vel,r),sS(X.pos),ks(X.pos,2.2)&&X.vel.multiplyScalar(.6),X.inv-=r,X.cool-=r,X.bank+=(e.turn*.45-X.bank)*Math.min(1,r*5),ki.position.copy(X.pos);let a=X.vel.length();Math.random()<r*(15+a*3)&&hi.add({x:X.pos.x+U(-.4,.4),y:X.pos.y-.5,z:X.pos.z+U(-.4,.4),vx:-X.vel.x*.3+U(-1,1),vy:-3+U(-1,1),vz:-X.vel.z*.3+U(-1,1),drag:2,life:U(.35,.7),c0:[.6,3,4],c1:[.1,.2,.6],s0:1.1,s1:.1,a:.9}),ki.rotation.set(-.16*e.fwd-.08*e.lift,X.yaw,X.bank),ki.visible=!(X.inv>0&&Math.floor(Yt*14)%2===0),Xt=jS(),ps.visible=!!Xt,Ws.visible=!Xt,Xt?(ps.position.copy(Xt.pos),ps.scale.setScalar(Bt[Xt.type].r*3.2),ps.material.rotation=Yt*2):Ws.position.copy(X.pos).addScaledVector(xi,40);let n=e.fire||wi&&Xt;dl=n&&ji==="beam",n&&X.cool<=0&&ji!=="beam"&&VS()}_0(),B0.opacity=.03+ui((X.pos.distanceTo(mr)-Yi*.75)/(Yi*.25),0,1)*.3;for(let i of ga)i.t+=r,i.prev.copy(i.m.position),i.m.position.addScaledVector(i.v,r);TS(r);let t=Wt.slow>0?r*.3:r;for(let i of Ti)i.t+=t,i.m.position.addScaledVector(i.v,t);fu?rt.length===0&&(fl?gS():fS()):(cp-=r,cp<=0&&bp()),y0(t,!0),kS(r);for(let i of ga){for(let s of rt){if(s.hp<=0)continue;let a=Bt[s.type].r+.5,n=Cr.copy(i.prev).add(i.m.position).multiplyScalar(.5);if(i.m.position.distanceTo(s.pos)<a||n.distanceTo(s.pos)<a){i.dead=!0,s.hp-=i.dmg,s.flash=.09,s.hitT=.35,s.knock=(s.knock||Ne()).copy(i.v).setLength(s.type==="boss"?1.5:9),ma(i.m.position,Bt[s.type].col),s.hp<=0?zs(s):et.hit(s.pos);break}}!i.dead&&Vs(i.m.position)&&(i.dead=!0,ma(i.m.position,[.55,.5,.6])),(i.t>i.life||i.m.position.y<jt)&&(i.dead=!0)}if(ga=ga.filter(i=>(i.dead&&be.remove(i.m),!i.dead)),rt=rt.filter(i=>i.hp>0),X.dead<=0&&Wt.shield>0){Ti=Ti.filter(i=>i.m.position.distanceTo(X.pos)<3.6+i.r?(ma(i.m.position,[.4,1,1]),be.remove(i.m),et.hit(),!1):!0);for(let i of rt)if(!(i.hp<=0||i.pos.distanceTo(X.pos)>Bt[i.type].r*.8+3.4)){if(i.type==="boss"){X.pos.add(Cr.copy(X.pos).sub(i.pos).setLength(6)),_t=Math.max(_t,.8),et.hit();continue}i.hp=0,zs(i)}rt=rt.filter(i=>i.hp>0)}if(X.dead<=0&&X.inv<=0&&Wt.shield<=0){for(let i of Ti)if(i.m.position.distanceTo(X.pos)<1.5+i.r){tp();break}if(X.dead<=0){for(let i of rt)if(i.pos.distanceTo(X.pos)<Bt[i.type].r*.8+1.7){if(i.type==="boss"){tp(),X.pos.add(Cr.copy(X.pos).sub(i.pos).setLength(8));break}i.hp=0,zs(i),tp();break}}rt=rt.filter(i=>i.hp>0)}Ti=Ti.filter(i=>{let s=Vs(i.m.position);s&&ma(i.m.position,[1,.3,.7]);let a=!s&&i.t<5&&i.m.position.y>jt;return a||be.remove(i.m),a})}var yn=Ne();function hp(r,e,t,i,s,a){let n=new qe(eS,tS[s]),o=new yi(iS[s]);o.scale.setScalar(a?5:3),n.add(o),a&&n.scale.setScalar(1.8),n.position.copy(r).addScaledVector(e,t),be.add(n),Ti.push({m:n,v:e.clone().multiplyScalar(i),r:a?.8:.42,t:0})}function KS(r,e,t,i,s){if(r.entry>0){r.entry-=e;let h=1-Math.max(0,r.entry)/2.4;if(r.pos.copy(r.land),r.pos.y+=110*(1-h*h),r.g.lookAt(X.pos),r.g.rotateZ(Math.sin(r.t*9)*.15*(1-h)),Vi.material.opacity=.5+Math.sin(r.t*30)*.2,Vi.scale.x=Vi.scale.z=7+Math.sin(r.t*12)*1.5,Math.random()<e*40&&hi.add({x:r.pos.x+U(-7,7),y:r.pos.y+U(-8,8),z:r.pos.z+U(-7,7),vx:0,vy:U(10,30),vz:0,drag:.5,life:.8,c0:[3,.6,2.4],c1:[.4,.05,.3],s0:2.5,s1:.4,a:1}),r.entry<=0){let u=new qe(Un,new Ft({color:new te(3,.6,2.4),transparent:!0,blending:vt,depthWrite:!1,side:Vt}));u.position.copy(r.pos),u.rotation.x=-Math.PI/2,be.add(u),fs.push({m:u,t:0,life:1.1,max:70}),_a(r.pos,[1,.3,.9],2.2);for(let d=0;d<60;d++){let p=U(0,ct),m=U(10,30);gs.add({x:r.pos.x,y:Math.max(jt+2,r.pos.y-6),z:r.pos.z,vx:Math.cos(p)*m,vy:U(0,4),vz:Math.sin(p)*m,drag:1.4,lift:.4,life:U(1.5,2.8),c0:[.32,.28,.26],c1:[.12,.11,.1],s0:4,s1:12,a:.45,fadeIn:!0})}et.roar(r.pos),et.big(r.pos),_t=Math.max(_t,2.2)}return}Vi.visible&&(Vi.material.opacity-=e*1.2,Vi.material.opacity<=0&&(Vi.visible=!1)),r.orbit+=e*(.18+s*.01);let a=42;yn.set(X.pos.x+Math.cos(r.orbit)*a,ui(X.pos.y+8+Math.sin(r.t*.7)*6,jt+14,80),X.pos.z+Math.sin(r.orbit)*a),Xi.copy(yn).sub(mr),Xi.length()>Yi-15&&yn.copy(mr).add(Xi.setLength(Yi-15));let n=Xi.copy(yn).sub(r.pos),o=n.length();if(o>.1&&r.age>0&&r.pos.addScaledVector(n.normalize(),Math.min(o,(10+s)*e)),ks(r.pos,Bt.boss.r*.85),r.g.lookAt(X.pos),!i||X.dead>0||r.age<1.5||t>130)return;let l=1+(s-1)*.08,c=Math.min(34,20+s*1.5);if(r.shootT-=e,r.shootT<=0){r.shootT=U(1.8,2.8)/l;let h=Ne().copy(X.pos).sub(r.pos).normalize(),u=s>=4?5:3;for(let d=0;d<u;d++)hp(r.pos,h.clone().applyAxisAngle(Ma,(d-(u-1)/2)*.13),Bt.boss.r,c,d%2?"orange":"pink");et.zap(r.pos)}if(r.ringT-=e,r.ringT<=0){r.ringT=U(6,8)/l;let h=12+Math.min(8,s),u=(X.pos.y-r.pos.y)/Math.max(10,t);for(let d=0;d<h;d++){let p=d/h*ct;hp(r.pos,Ne().set(Math.cos(p),u,Math.sin(p)).normalize(),Bt.boss.r,14+s,"orange",!0)}et.roar(r.pos)}if(r.minionT-=e,Pt>=2&&r.minionT<=0&&(r.minionT=U(11,15),rt.length<5))for(let h=0;h<2;h++){let u=Pt>=4&&h===0?"squid":"blob",d=Fs[u]();d.position.copy(r.pos).add({x:U(-10,10),y:U(-3,5),z:U(-10,10)}),ks(d.position,Bt[u].r+1.5),d.scale.setScalar(.01),be.add(d),rt.push({type:u,g:d,pos:d.position,home:d.position.clone(),hp:Bt[u].hp,max:Bt[u].hp,state:"idle",t:U(0,10),age:0,ph:U(0,ct),flash:0,shootT:U(2,5),vel:Ne(),chargeT:0})}}function y0(r,e){let t=Math.max(1,Pt);if(e&&X.dead<=0&&(ol-=r,ol<=0)){ol=Math.max(1.1,4.8-t*.35)*U(.7,1.3);let s=rt.filter(a=>a.state==="idle"&&a.age>1&&a.pos.distanceTo(X.pos)<90);if(s.length){let a=Gs(s);a.state="charge",a.chargeT=4,a.vel.set(0,0,0),et.dive(a.pos)}}let i=1+(t-1)*.1;for(let s of rt){if(s.t+=r,s.age+=r,s.flash-=r,s.g.scale.setScalar(s.type==="boss"?ui(s.age/2,.01,1)*1.3:ui(s.age/.8,.01,1)),s.age>=0&&!s.warped&&(s.warped=!0,s.type!=="boss"&&s.pos.distanceTo(X.pos)<220&&VM(s.pos,Bt[s.type].col)),s.hitT>0){s.hitT-=r;let n=Math.sin(s.hitT*50)*s.hitT*.9;s.g.scale.x*=1+n,s.g.scale.y*=1-n,s.g.scale.z*=1+n,s.pos.addScaledVector(s.knock,r),s.knock.multiplyScalar(Math.exp(-7*r))}if(s.state==="charge"&&Math.random()<r*30){let n=Bt[s.type].col;hi.add({x:s.pos.x+U(-.6,.6),y:s.pos.y+U(-.6,.6),z:s.pos.z+U(-.6,.6),vx:0,vy:0,vz:0,drag:1,life:.5,c0:[n[0]*3,n[1]*3,n[2]*3],c1:[.4,.05,.05],s0:1.4,s1:.2,a:.8})}s.g.userData.anim(s.t);for(let n of s.g.userData.mats)n.emissive&&(n.userData.base||(n.userData.base=n.emissive.clone()),s.flash>0?n.emissive.setRGB(2.5,2.5,2.5):n.emissive.copy(n.userData.base));let a=s.pos.distanceTo(X.pos);if(s.type==="boss"){KS(s,r,a,e,t);continue}if(s.state==="idle"){let n=s.small?1.5:5;yn.set(s.home.x+Math.sin(s.t*.45+s.ph)*n,s.home.y+Math.sin(s.t*1.1+s.ph)*1.5,s.home.z+Math.cos(s.t*.45+s.ph)*n),s.pos.lerp(yn,Math.min(1,r*1.2))}else if(s.state==="charge"){let n=Math.min(34,15+t*2)*(s.type==="brute"?.6:1),o=Xi.copy(X.pos).sub(s.pos).normalize().multiplyScalar(n);s.vel.lerp(o,Math.min(1,r*2)),s.pos.addScaledVector(s.vel,r),s.chargeT-=r,(s.chargeT<=0||X.dead>0)&&(s.state="return")}else{let n=Xi.copy(s.home).sub(s.pos),o=n.length();o<1?s.state="idle":s.pos.addScaledVector(n.normalize(),Math.min(o,18*r))}if(s.pos.y<jt+3&&(s.pos.y=jt+3),ks(s.pos,Bt[s.type].r*.85),a<150?s.g.lookAt(X.pos):s.g.rotation.y+=r*.5,s.state==="charge"&&s.g.rotateZ(Math.sin(s.t*5)*.3),e&&X.dead<=0&&s.age>1.5&&a<75&&s.state!=="return"&&(s.shootT-=r,s.shootT<=0)){let n=s.type!=="blob"||t>=4;if(s.shootT=(s.type==="brute"?U(2.5,5):s.type==="squid"?U(3,6):U(4,7))/i,n){let o=Math.min(36,20+t*1.5),l=Ne().copy(X.pos).sub(s.pos).normalize(),c=s.type==="brute"?"orange":"pink",h=s.type==="brute"?[-.12,0,.12].map(u=>l.clone().applyAxisAngle(Ma,u)):[l];for(let u of h)hp(s.pos,u,Bt[s.type].r,o,c);et.zap(s.pos)}}}}var su=Ne();function $S(r){if(Qt==="title")At.position.set(Math.sin(Yt*.25)*5,2.6+Math.sin(Yt*.4)*.8,13),su.set(0,.6,-6);else{Cr.copy(X.pos).addScaledVector(xi,-15),Cr.y+=6,At.position.lerp(Cr,1-Math.exp(-r*5)),At.position.y<jt+2&&(At.position.y=jt+2),Xi.copy(X.pos).addScaledVector(xi,12),Xi.y+=1.5,su.lerp(Xi,1-Math.exp(-r*8)),Cr.copy(X.pos),Cr.y+=1.5;for(let e=0;e<12&&Vs(At.position,1);e++)At.position.lerp(Cr,.25)}At.lookAt(su),_t>0&&(At.position.x+=U(-_t,_t)*.5,At.position.y+=U(-_t,_t)*.5,At.rotation.z+=U(-_t,_t)*.02),vr.position.copy(At.position)}function hg(){At.aspect=innerWidth/innerHeight,At.fov=At.aspect>=1.2?op:Math.min(72,2*Math.atan(Math.tan(op/2*Kd)*1.2/At.aspect)/Kd),At.updateProjectionMatrix(),Ei.setSize(innerWidth,innerHeight),Dn.setSize(innerWidth,innerHeight);let r=innerHeight*Ei.getPixelRatio()/(2*Math.tan(At.fov/2*Kd));hi.mat.uniforms.uScale.value=r,gs.mat.uniforms.uScale.value=r,ki.scale.setScalar(At.aspect<.8?.62:.72)}addEventListener("resize",hg);var x0=performance.now(),np=0,pl=0,up=0,QS=Ne();function ug(r){let e=Math.min(.05,(r-x0)/1e3);x0=r,pl>0?(pl-=e,e*=.06):up>0&&(up-=e,e*=.3),T0.value+=e,Cn||JS(e),$S(e),Qt==="play"&&(lS(),np-=e,np<=0&&(np=.25,Wr())),S0(QS.copy(At.position).lerp(X.pos,.7)),dp.uniforms.uTime.value=r/1e3,Dn.render(),requestAnimationFrame(ug)}hg();Z0();Wr();cS();window.__ss={player:X,scene:be,camera:At,MAKERS:Fs,audioDebug:o0,audioTap:l0,SFX:et,Music:Gr,get boss(){return ir},get bossPhase(){return fl},get enemies(){return rt},get state(){return Qt},get score(){return gr},get lives(){return Vr},set lives(r){Vr=r},set inv(r){X.inv=r},get rockets(){return Wi},get flying(){return Bs.length},get lock(){return Xt},get pickups(){return Pr},get weapon(){return ji},get buffs(){return Wt},givePower:rg,POWERS:fr,get area(){return Pt},setArea(r){Pt=r-1,rt.forEach(e=>be.remove(e.g)),rt=[],bp()}};st("loading").style.display="none";requestAnimationFrame(ug);})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
