(()=>{var ze=0,f9=1,be=2;var z9=1,Me=2,G2=3,i3=0,R0=1,v2=2,h3=0,I3=1,b9=2,M9=3,x9=4,xe=5,C3=100,we=101,ye=102,Ce=103,Ae=104,Le=200,Se=201,_e=202,He=203,F6=204,Z6=205,Ve=206,Ee=207,ke=208,Te=209,Fe=210,Ze=211,Re=212,Pe=213,De=214,r7=0,n7=1,h7=2,N3=3,o7=4,u7=5,m7=6,p7=7,w9=0,Be=1,Ie=2,o3=0,Ne=1,Oe=2,Ue=3,Ge=4,qe=5,We=6,g7=7;var y9=300,j3=301,X3=302,v7=303,d7=304,U5=306,M4=1e3,y3=1001,R6=1002,Q0=1003,je=1004;var G5=1005;var u2=1006,f7=1007;var V3=1008;var k2=1009,C9=1010,A9=1011,k4=1012,z7=1013,E3=1014,T2=1015,T4=1016,b7=1017,M7=1018,F4=1020,L9=35902,S9=35899,_9=1021,H9=1022,a2=1023,x4=1026,Z4=1027,x7=1028,w7=1029,V9=1030,y7=1031;var C7=1033,q5=33776,W5=33777,j5=33778,X5=33779,A7=35840,L7=35841,S7=35842,_7=35843,H7=36196,V7=37492,E7=37496,k7=37808,T7=37809,F7=37810,Z7=37811,R7=37812,P7=37813,D7=37814,B7=37815,I7=37816,N7=37817,O7=37818,U7=37819,G7=37820,q7=37821,W7=36492,j7=36494,X7=36495,Y7=36283,K7=36284,J7=36285,$7=36286;var p5=2300,P6=2301,T6=2302,a9=2400,c9=2401,s9=2402;var Xe=3200,Ye=3201;var E9=0,Ke=1,u3="",V0="srgb",O3="srgb-linear",g5="linear",v0="srgb";var B3=7680;var i9=519,Je=512,$e=513,Qe=514,k9=515,ta=516,ea=517,aa=518,ca=519,l9=35044;var T9="300 es",S2=2e3,v5=2001;var l3=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let c=this._listeners;c[t]===void 0&&(c[t]=[]),c[t].indexOf(e)===-1&&c[t].push(e)}hasEventListener(t,e){let c=this._listeners;return c===void 0?!1:c[t]!==void 0&&c[t].indexOf(e)!==-1}removeEventListener(t,e){let c=this._listeners;if(c===void 0)return;let s=c[t];if(s!==void 0){let i=s.indexOf(e);i!==-1&&s.splice(i,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let c=e[t.type];if(c!==void 0){t.target=this;let s=c.slice(0);for(let i=0,l=s.length;i<l;i++)s[i].call(this,t);t.target=null}}},D0=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var H8=Math.PI/180,D6=180/Math.PI;function R4(){let a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,c=Math.random()*4294967295|0;return(D0[a&255]+D0[a>>8&255]+D0[a>>16&255]+D0[a>>24&255]+"-"+D0[t&255]+D0[t>>8&255]+"-"+D0[t>>16&15|64]+D0[t>>24&255]+"-"+D0[e&63|128]+D0[e>>8&255]+"-"+D0[e>>16&255]+D0[e>>24&255]+D0[c&255]+D0[c>>8&255]+D0[c>>16&255]+D0[c>>24&255]).toLowerCase()}function s0(a,t,e){return Math.max(t,Math.min(e,a))}function ts(a,t){return(a%t+t)%t}function V8(a,t,e){return(1-e)*a+e*t}function c5(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function J0(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}var p1=class a{constructor(t=0,e=0){a.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,c=this.y,s=t.elements;return this.x=s[0]*e+s[3]*c+s[6],this.y=s[1]*e+s[4]*c+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=s0(this.x,t.x,e.x),this.y=s0(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=s0(this.x,t,e),this.y=s0(this.y,t,e),this}clampLength(t,e){let c=this.length();return this.divideScalar(c||1).multiplyScalar(s0(c,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let c=this.dot(t)/e;return Math.acos(s0(c,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,c=this.y-t.y;return e*e+c*c}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,c){return this.x=t.x+(e.x-t.x)*c,this.y=t.y+(e.y-t.y)*c,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let c=Math.cos(e),s=Math.sin(e),i=this.x-t.x,l=this.y-t.y;return this.x=i*c-l*s+t.x,this.y=i*s+l*c+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},r3=class{constructor(t=0,e=0,c=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=c,this._w=s}static slerpFlat(t,e,c,s,i,l,r){let h=c[s+0],n=c[s+1],o=c[s+2],u=c[s+3],m=i[l+0],p=i[l+1],d=i[l+2],f=i[l+3];if(r===0){t[e+0]=h,t[e+1]=n,t[e+2]=o,t[e+3]=u;return}if(r===1){t[e+0]=m,t[e+1]=p,t[e+2]=d,t[e+3]=f;return}if(u!==f||h!==m||n!==p||o!==d){let v=1-r,g=h*m+n*p+o*d+u*f,x=g>=0?1:-1,b=1-g*g;if(b>Number.EPSILON){let L=Math.sqrt(b),S=Math.atan2(L,g*x);v=Math.sin(v*S)/L,r=Math.sin(r*S)/L}let z=r*x;if(h=h*v+m*z,n=n*v+p*z,o=o*v+d*z,u=u*v+f*z,v===1-r){let L=1/Math.sqrt(h*h+n*n+o*o+u*u);h*=L,n*=L,o*=L,u*=L}}t[e]=h,t[e+1]=n,t[e+2]=o,t[e+3]=u}static multiplyQuaternionsFlat(t,e,c,s,i,l){let r=c[s],h=c[s+1],n=c[s+2],o=c[s+3],u=i[l],m=i[l+1],p=i[l+2],d=i[l+3];return t[e]=r*d+o*u+h*p-n*m,t[e+1]=h*d+o*m+n*u-r*p,t[e+2]=n*d+o*p+r*m-h*u,t[e+3]=o*d-r*u-h*m-n*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,c,s){return this._x=t,this._y=e,this._z=c,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let c=t._x,s=t._y,i=t._z,l=t._order,r=Math.cos,h=Math.sin,n=r(c/2),o=r(s/2),u=r(i/2),m=h(c/2),p=h(s/2),d=h(i/2);switch(l){case"XYZ":this._x=m*o*u+n*p*d,this._y=n*p*u-m*o*d,this._z=n*o*d+m*p*u,this._w=n*o*u-m*p*d;break;case"YXZ":this._x=m*o*u+n*p*d,this._y=n*p*u-m*o*d,this._z=n*o*d-m*p*u,this._w=n*o*u+m*p*d;break;case"ZXY":this._x=m*o*u-n*p*d,this._y=n*p*u+m*o*d,this._z=n*o*d+m*p*u,this._w=n*o*u-m*p*d;break;case"ZYX":this._x=m*o*u-n*p*d,this._y=n*p*u+m*o*d,this._z=n*o*d-m*p*u,this._w=n*o*u+m*p*d;break;case"YZX":this._x=m*o*u+n*p*d,this._y=n*p*u+m*o*d,this._z=n*o*d-m*p*u,this._w=n*o*u-m*p*d;break;case"XZY":this._x=m*o*u-n*p*d,this._y=n*p*u-m*o*d,this._z=n*o*d+m*p*u,this._w=n*o*u+m*p*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let c=e/2,s=Math.sin(c);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(c),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,c=e[0],s=e[4],i=e[8],l=e[1],r=e[5],h=e[9],n=e[2],o=e[6],u=e[10],m=c+r+u;if(m>0){let p=.5/Math.sqrt(m+1);this._w=.25/p,this._x=(o-h)*p,this._y=(i-n)*p,this._z=(l-s)*p}else if(c>r&&c>u){let p=2*Math.sqrt(1+c-r-u);this._w=(o-h)/p,this._x=.25*p,this._y=(s+l)/p,this._z=(i+n)/p}else if(r>u){let p=2*Math.sqrt(1+r-c-u);this._w=(i-n)/p,this._x=(s+l)/p,this._y=.25*p,this._z=(h+o)/p}else{let p=2*Math.sqrt(1+u-c-r);this._w=(l-s)/p,this._x=(i+n)/p,this._y=(h+o)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let c=t.dot(e)+1;return c<1e-8?(c=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=c):(this._x=0,this._y=-t.z,this._z=t.y,this._w=c)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=c),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(s0(this.dot(t),-1,1)))}rotateTowards(t,e){let c=this.angleTo(t);if(c===0)return this;let s=Math.min(1,e/c);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let c=t._x,s=t._y,i=t._z,l=t._w,r=e._x,h=e._y,n=e._z,o=e._w;return this._x=c*o+l*r+s*n-i*h,this._y=s*o+l*h+i*r-c*n,this._z=i*o+l*n+c*h-s*r,this._w=l*o-c*r-s*h-i*n,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let c=this._x,s=this._y,i=this._z,l=this._w,r=l*t._w+c*t._x+s*t._y+i*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=l,this._x=c,this._y=s,this._z=i,this;let h=1-r*r;if(h<=Number.EPSILON){let p=1-e;return this._w=p*l+e*this._w,this._x=p*c+e*this._x,this._y=p*s+e*this._y,this._z=p*i+e*this._z,this.normalize(),this}let n=Math.sqrt(h),o=Math.atan2(n,r),u=Math.sin((1-e)*o)/n,m=Math.sin(e*o)/n;return this._w=l*u+this._w*m,this._x=c*u+this._x*m,this._y=s*u+this._y*m,this._z=i*u+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,c){return this.copy(t).slerp(e,c)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),c=Math.random(),s=Math.sqrt(1-c),i=Math.sqrt(c);return this.set(s*Math.sin(t),s*Math.cos(t),i*Math.sin(e),i*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class a{constructor(t=0,e=0,c=0){a.prototype.isVector3=!0,this.x=t,this.y=e,this.z=c}set(t,e,c){return c===void 0&&(c=this.z),this.x=t,this.y=e,this.z=c,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gt.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gt.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,c=this.y,s=this.z,i=t.elements;return this.x=i[0]*e+i[3]*c+i[6]*s,this.y=i[1]*e+i[4]*c+i[7]*s,this.z=i[2]*e+i[5]*c+i[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,c=this.y,s=this.z,i=t.elements,l=1/(i[3]*e+i[7]*c+i[11]*s+i[15]);return this.x=(i[0]*e+i[4]*c+i[8]*s+i[12])*l,this.y=(i[1]*e+i[5]*c+i[9]*s+i[13])*l,this.z=(i[2]*e+i[6]*c+i[10]*s+i[14])*l,this}applyQuaternion(t){let e=this.x,c=this.y,s=this.z,i=t.x,l=t.y,r=t.z,h=t.w,n=2*(l*s-r*c),o=2*(r*e-i*s),u=2*(i*c-l*e);return this.x=e+h*n+l*u-r*o,this.y=c+h*o+r*n-i*u,this.z=s+h*u+i*o-l*n,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,c=this.y,s=this.z,i=t.elements;return this.x=i[0]*e+i[4]*c+i[8]*s,this.y=i[1]*e+i[5]*c+i[9]*s,this.z=i[2]*e+i[6]*c+i[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=s0(this.x,t.x,e.x),this.y=s0(this.y,t.y,e.y),this.z=s0(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=s0(this.x,t,e),this.y=s0(this.y,t,e),this.z=s0(this.z,t,e),this}clampLength(t,e){let c=this.length();return this.divideScalar(c||1).multiplyScalar(s0(c,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,c){return this.x=t.x+(e.x-t.x)*c,this.y=t.y+(e.y-t.y)*c,this.z=t.z+(e.z-t.z)*c,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let c=t.x,s=t.y,i=t.z,l=e.x,r=e.y,h=e.z;return this.x=s*h-i*r,this.y=i*l-c*h,this.z=c*r-s*l,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let c=t.dot(this)/e;return this.copy(t).multiplyScalar(c)}projectOnPlane(t){return E8.copy(this).projectOnVector(t),this.sub(E8)}reflect(t){return this.sub(E8.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let c=this.dot(t)/e;return Math.acos(s0(c,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,c=this.y-t.y,s=this.z-t.z;return e*e+c*c+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,c){let s=Math.sin(e)*t;return this.x=s*Math.sin(c),this.y=Math.cos(e)*t,this.z=s*Math.cos(c),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,c){return this.x=t*Math.sin(e),this.y=c,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),c=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=c,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,c=Math.sqrt(1-e*e);return this.x=c*Math.cos(t),this.y=e,this.z=c*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},E8=new j,Gt=new r3,X1=class a{constructor(t,e,c,s,i,l,r,h,n){a.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,c,s,i,l,r,h,n)}set(t,e,c,s,i,l,r,h,n){let o=this.elements;return o[0]=t,o[1]=s,o[2]=r,o[3]=e,o[4]=i,o[5]=h,o[6]=c,o[7]=l,o[8]=n,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,c=t.elements;return e[0]=c[0],e[1]=c[1],e[2]=c[2],e[3]=c[3],e[4]=c[4],e[5]=c[5],e[6]=c[6],e[7]=c[7],e[8]=c[8],this}extractBasis(t,e,c){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),c.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let c=t.elements,s=e.elements,i=this.elements,l=c[0],r=c[3],h=c[6],n=c[1],o=c[4],u=c[7],m=c[2],p=c[5],d=c[8],f=s[0],v=s[3],g=s[6],x=s[1],b=s[4],z=s[7],L=s[2],S=s[5],V=s[8];return i[0]=l*f+r*x+h*L,i[3]=l*v+r*b+h*S,i[6]=l*g+r*z+h*V,i[1]=n*f+o*x+u*L,i[4]=n*v+o*b+u*S,i[7]=n*g+o*z+u*V,i[2]=m*f+p*x+d*L,i[5]=m*v+p*b+d*S,i[8]=m*g+p*z+d*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],c=t[1],s=t[2],i=t[3],l=t[4],r=t[5],h=t[6],n=t[7],o=t[8];return e*l*o-e*r*n-c*i*o+c*r*h+s*i*n-s*l*h}invert(){let t=this.elements,e=t[0],c=t[1],s=t[2],i=t[3],l=t[4],r=t[5],h=t[6],n=t[7],o=t[8],u=o*l-r*n,m=r*h-o*i,p=n*i-l*h,d=e*u+c*m+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let f=1/d;return t[0]=u*f,t[1]=(s*n-o*c)*f,t[2]=(r*c-s*l)*f,t[3]=m*f,t[4]=(o*e-s*h)*f,t[5]=(s*i-r*e)*f,t[6]=p*f,t[7]=(c*h-n*e)*f,t[8]=(l*e-c*i)*f,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,c,s,i,l,r){let h=Math.cos(i),n=Math.sin(i);return this.set(c*h,c*n,-c*(h*l+n*r)+l+t,-s*n,s*h,-s*(-n*l+h*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(k8.makeScale(t,e)),this}rotate(t){return this.premultiply(k8.makeRotation(-t)),this}translate(t,e){return this.premultiply(k8.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),c=Math.sin(t);return this.set(e,-c,0,c,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,c=t.elements;for(let s=0;s<9;s++)if(e[s]!==c[s])return!1;return!0}fromArray(t,e=0){for(let c=0;c<9;c++)this.elements[c]=t[c+e];return this}toArray(t=[],e=0){let c=this.elements;return t[e]=c[0],t[e+1]=c[1],t[e+2]=c[2],t[e+3]=c[3],t[e+4]=c[4],t[e+5]=c[5],t[e+6]=c[6],t[e+7]=c[7],t[e+8]=c[8],t}clone(){return new this.constructor().fromArray(this.elements)}},k8=new X1;function F9(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function d5(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function sa(){let a=d5("canvas");return a.style.display="block",a}var qt={};function w4(a){a in qt||(qt[a]=!0,console.warn(a))}function ia(a,t,e){return new Promise(function(c,s){function i(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:s();break;case a.TIMEOUT_EXPIRED:setTimeout(i,e);break;default:c()}}setTimeout(i,e)})}var Wt=new X1().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jt=new X1().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function es(){let a={enabled:!0,workingColorSpace:O3,spaces:{},convert:function(s,i,l){return this.enabled===!1||i===l||!i||!l||(this.spaces[i].transfer===v0&&(s.r=s3(s.r),s.g=s3(s.g),s.b=s3(s.b)),this.spaces[i].primaries!==this.spaces[l].primaries&&(s.applyMatrix3(this.spaces[i].toXYZ),s.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===v0&&(s.r=b4(s.r),s.g=b4(s.g),s.b=b4(s.b))),s},workingToColorSpace:function(s,i){return this.convert(s,this.workingColorSpace,i)},colorSpaceToWorking:function(s,i){return this.convert(s,i,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===u3?g5:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,i=this.workingColorSpace){return s.fromArray(this.spaces[i].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,i,l){return s.copy(this.spaces[i].toXYZ).multiply(this.spaces[l].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,i){return w4("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(s,i)},toWorkingColorSpace:function(s,i){return w4("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(s,i)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],c=[.3127,.329];return a.define({[O3]:{primaries:t,whitePoint:c,transfer:g5,toXYZ:Wt,fromXYZ:jt,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:V0},outputColorSpaceConfig:{drawingBufferColorSpace:V0}},[V0]:{primaries:t,whitePoint:c,transfer:v0,toXYZ:Wt,fromXYZ:jt,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:V0}}}),a}var o0=es();function s3(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function b4(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}var l4,B6=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let c;if(t instanceof HTMLCanvasElement)c=t;else{l4===void 0&&(l4=d5("canvas")),l4.width=t.width,l4.height=t.height;let s=l4.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),c=l4}return c.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=d5("canvas");e.width=t.width,e.height=t.height;let c=e.getContext("2d");c.drawImage(t,0,0,t.width,t.height);let s=c.getImageData(0,0,t.width,t.height),i=s.data;for(let l=0;l<i.length;l++)i[l]=s3(i[l]/255)*255;return c.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let c=0;c<e.length;c++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[c]=Math.floor(s3(e[c]/255)*255):e[c]=s3(e[c]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},as=0,y4=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:as++}),this.uuid=R4(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let c={uuid:this.uuid,url:""},s=this.data;if(s!==null){let i;if(Array.isArray(s)){i=[];for(let l=0,r=s.length;l<r;l++)s[l].isDataTexture?i.push(T8(s[l].image)):i.push(T8(s[l]))}else i=T8(s);c.url=i}return e||(t.images[this.uuid]=c),c}};function T8(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?B6.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cs=0,F8=new j,W0=class a extends l3{constructor(t=a.DEFAULT_IMAGE,e=a.DEFAULT_MAPPING,c=y3,s=y3,i=u2,l=V3,r=a2,h=k2,n=a.DEFAULT_ANISOTROPY,o=u3){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cs++}),this.uuid=R4(),this.name="",this.source=new y4(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=c,this.wrapT=s,this.magFilter=i,this.minFilter=l,this.anisotropy=n,this.format=r,this.internalFormat=null,this.type=h,this.offset=new p1(0,0),this.repeat=new p1(1,1),this.center=new p1(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new X1,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=o,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(F8).x}get height(){return this.source.getSize(F8).y}get depth(){return this.source.getSize(F8).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let c=t[e];if(c===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&c&&s.isVector2&&c.isVector2||s&&c&&s.isVector3&&c.isVector3||s&&c&&s.isMatrix3&&c.isMatrix3?s.copy(c):this[e]=c}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let c={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(c.userData=this.userData),e||(t.textures[this.uuid]=c),c}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==y9)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case M4:t.x=t.x-Math.floor(t.x);break;case y3:t.x=t.x<0?0:1;break;case R6:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case M4:t.y=t.y-Math.floor(t.y);break;case y3:t.y=t.y<0?0:1;break;case R6:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};W0.DEFAULT_IMAGE=null;W0.DEFAULT_MAPPING=y9;W0.DEFAULT_ANISOTROPY=1;var A0=class a{constructor(t=0,e=0,c=0,s=1){a.prototype.isVector4=!0,this.x=t,this.y=e,this.z=c,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,c,s){return this.x=t,this.y=e,this.z=c,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,c=this.y,s=this.z,i=this.w,l=t.elements;return this.x=l[0]*e+l[4]*c+l[8]*s+l[12]*i,this.y=l[1]*e+l[5]*c+l[9]*s+l[13]*i,this.z=l[2]*e+l[6]*c+l[10]*s+l[14]*i,this.w=l[3]*e+l[7]*c+l[11]*s+l[15]*i,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,c,s,i,h=t.elements,n=h[0],o=h[4],u=h[8],m=h[1],p=h[5],d=h[9],f=h[2],v=h[6],g=h[10];if(Math.abs(o-m)<.01&&Math.abs(u-f)<.01&&Math.abs(d-v)<.01){if(Math.abs(o+m)<.1&&Math.abs(u+f)<.1&&Math.abs(d+v)<.1&&Math.abs(n+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(n+1)/2,z=(p+1)/2,L=(g+1)/2,S=(o+m)/4,V=(u+f)/4,F=(d+v)/4;return b>z&&b>L?b<.01?(c=0,s=.707106781,i=.707106781):(c=Math.sqrt(b),s=S/c,i=V/c):z>L?z<.01?(c=.707106781,s=0,i=.707106781):(s=Math.sqrt(z),c=S/s,i=F/s):L<.01?(c=.707106781,s=.707106781,i=0):(i=Math.sqrt(L),c=V/i,s=F/i),this.set(c,s,i,e),this}let x=Math.sqrt((v-d)*(v-d)+(u-f)*(u-f)+(m-o)*(m-o));return Math.abs(x)<.001&&(x=1),this.x=(v-d)/x,this.y=(u-f)/x,this.z=(m-o)/x,this.w=Math.acos((n+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=s0(this.x,t.x,e.x),this.y=s0(this.y,t.y,e.y),this.z=s0(this.z,t.z,e.z),this.w=s0(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=s0(this.x,t,e),this.y=s0(this.y,t,e),this.z=s0(this.z,t,e),this.w=s0(this.w,t,e),this}clampLength(t,e){let c=this.length();return this.divideScalar(c||1).multiplyScalar(s0(c,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,c){return this.x=t.x+(e.x-t.x)*c,this.y=t.y+(e.y-t.y)*c,this.z=t.z+(e.z-t.z)*c,this.w=t.w+(e.w-t.w)*c,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},I6=class extends l3{constructor(t=1,e=1,c={}){super(),c=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:u2,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},c),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=c.depth,this.scissor=new A0(0,0,t,e),this.scissorTest=!1,this.viewport=new A0(0,0,t,e);let s={width:t,height:e,depth:c.depth},i=new W0(s);this.textures=[];let l=c.count;for(let r=0;r<l;r++)this.textures[r]=i.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(c),this.depthBuffer=c.depthBuffer,this.stencilBuffer=c.stencilBuffer,this.resolveDepthBuffer=c.resolveDepthBuffer,this.resolveStencilBuffer=c.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=c.depthTexture,this.samples=c.samples,this.multiview=c.multiview}_setTextureOptions(t={}){let e={minFilter:u2,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let c=0;c<this.textures.length;c++)this.textures[c].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,c=1){if(this.width!==t||this.height!==e||this.depth!==c){this.width=t,this.height=e,this.depth=c;for(let s=0,i=this.textures.length;s<i;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=c,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,c=t.textures.length;e<c;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new y4(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},B2=class extends I6{constructor(t=1,e=1,c={}){super(t,e,c),this.isWebGLRenderTarget=!0}},f5=class extends W0{constructor(t=null,e=1,c=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:c,depth:s},this.magFilter=Q0,this.minFilter=Q0,this.wrapR=y3,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var N6=class extends W0{constructor(t=null,e=1,c=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:c,depth:s},this.magFilter=Q0,this.minFilter=Q0,this.wrapR=y3,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var I2=class{constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,c=t.length;e<c;e+=3)this.expandByPoint(C2.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,c=t.count;e<c;e++)this.expandByPoint(C2.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,c=t.length;e<c;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let c=C2.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(c),this.max.copy(t).add(c),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let c=t.geometry;if(c!==void 0){let i=c.getAttribute("position");if(e===!0&&i!==void 0&&t.isInstancedMesh!==!0)for(let l=0,r=i.count;l<r;l++)t.isMesh===!0?t.getVertexPosition(l,C2):C2.fromBufferAttribute(i,l),C2.applyMatrix4(t.matrixWorld),this.expandByPoint(C2);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),u6.copy(t.boundingBox)):(c.boundingBox===null&&c.computeBoundingBox(),u6.copy(c.boundingBox)),u6.applyMatrix4(t.matrixWorld),this.union(u6)}let s=t.children;for(let i=0,l=s.length;i<l;i++)this.expandByObject(s[i],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,C2),C2.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,c;return t.normal.x>0?(e=t.normal.x*this.min.x,c=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,c=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,c+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,c+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,c+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,c+=t.normal.z*this.min.z),e<=-t.constant&&c>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(s5),m6.subVectors(this.max,s5),r4.subVectors(t.a,s5),n4.subVectors(t.b,s5),h4.subVectors(t.c,s5),d3.subVectors(n4,r4),f3.subVectors(h4,n4),Z3.subVectors(r4,h4);let e=[0,-d3.z,d3.y,0,-f3.z,f3.y,0,-Z3.z,Z3.y,d3.z,0,-d3.x,f3.z,0,-f3.x,Z3.z,0,-Z3.x,-d3.y,d3.x,0,-f3.y,f3.x,0,-Z3.y,Z3.x,0];return!Z8(e,r4,n4,h4,m6)||(e=[1,0,0,0,1,0,0,0,1],!Z8(e,r4,n4,h4,m6))?!1:(p6.crossVectors(d3,f3),e=[p6.x,p6.y,p6.z],Z8(e,r4,n4,h4,m6))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,C2).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(C2).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($2[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$2[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$2[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$2[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$2[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$2[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$2[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$2[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($2),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$2=[new j,new j,new j,new j,new j,new j,new j,new j],C2=new j,u6=new I2,r4=new j,n4=new j,h4=new j,d3=new j,f3=new j,Z3=new j,s5=new j,m6=new j,p6=new j,R3=new j;function Z8(a,t,e,c,s){for(let i=0,l=a.length-3;i<=l;i+=3){R3.fromArray(a,i);let r=s.x*Math.abs(R3.x)+s.y*Math.abs(R3.y)+s.z*Math.abs(R3.z),h=t.dot(R3),n=e.dot(R3),o=c.dot(R3);if(Math.max(-Math.max(h,n,o),Math.min(h,n,o))>r)return!1}return!0}var ss=new I2,i5=new j,R8=new j,A3=class{constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let c=this.center;e!==void 0?c.copy(e):ss.setFromPoints(t).getCenter(c);let s=0;for(let i=0,l=t.length;i<l;i++)s=Math.max(s,c.distanceToSquared(t[i]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let c=this.center.distanceToSquared(t);return e.copy(t),c>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;i5.subVectors(t,this.center);let e=i5.lengthSq();if(e>this.radius*this.radius){let c=Math.sqrt(e),s=(c-this.radius)*.5;this.center.addScaledVector(i5,s/c),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(R8.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(i5.copy(t.center).add(R8)),this.expandByPoint(i5.copy(t.center).sub(R8))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Q2=new j,P8=new j,g6=new j,z3=new j,D8=new j,v6=new j,B8=new j,z5=class{constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Q2)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let c=e.dot(this.direction);return c<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,c)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Q2.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Q2.copy(this.origin).addScaledVector(this.direction,e),Q2.distanceToSquared(t))}distanceSqToSegment(t,e,c,s){P8.copy(t).add(e).multiplyScalar(.5),g6.copy(e).sub(t).normalize(),z3.copy(this.origin).sub(P8);let i=t.distanceTo(e)*.5,l=-this.direction.dot(g6),r=z3.dot(this.direction),h=-z3.dot(g6),n=z3.lengthSq(),o=Math.abs(1-l*l),u,m,p,d;if(o>0)if(u=l*h-r,m=l*r-h,d=i*o,u>=0)if(m>=-d)if(m<=d){let f=1/o;u*=f,m*=f,p=u*(u+l*m+2*r)+m*(l*u+m+2*h)+n}else m=i,u=Math.max(0,-(l*m+r)),p=-u*u+m*(m+2*h)+n;else m=-i,u=Math.max(0,-(l*m+r)),p=-u*u+m*(m+2*h)+n;else m<=-d?(u=Math.max(0,-(-l*i+r)),m=u>0?-i:Math.min(Math.max(-i,-h),i),p=-u*u+m*(m+2*h)+n):m<=d?(u=0,m=Math.min(Math.max(-i,-h),i),p=m*(m+2*h)+n):(u=Math.max(0,-(l*i+r)),m=u>0?i:Math.min(Math.max(-i,-h),i),p=-u*u+m*(m+2*h)+n);else m=l>0?-i:i,u=Math.max(0,-(l*m+r)),p=-u*u+m*(m+2*h)+n;return c&&c.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(P8).addScaledVector(g6,m),p}intersectSphere(t,e){Q2.subVectors(t.center,this.origin);let c=Q2.dot(this.direction),s=Q2.dot(Q2)-c*c,i=t.radius*t.radius;if(s>i)return null;let l=Math.sqrt(i-s),r=c-l,h=c+l;return h<0?null:r<0?this.at(h,e):this.at(r,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let c=-(this.origin.dot(t.normal)+t.constant)/e;return c>=0?c:null}intersectPlane(t,e){let c=this.distanceToPlane(t);return c===null?null:this.at(c,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let c,s,i,l,r,h,n=1/this.direction.x,o=1/this.direction.y,u=1/this.direction.z,m=this.origin;return n>=0?(c=(t.min.x-m.x)*n,s=(t.max.x-m.x)*n):(c=(t.max.x-m.x)*n,s=(t.min.x-m.x)*n),o>=0?(i=(t.min.y-m.y)*o,l=(t.max.y-m.y)*o):(i=(t.max.y-m.y)*o,l=(t.min.y-m.y)*o),c>l||i>s||((i>c||isNaN(c))&&(c=i),(l<s||isNaN(s))&&(s=l),u>=0?(r=(t.min.z-m.z)*u,h=(t.max.z-m.z)*u):(r=(t.max.z-m.z)*u,h=(t.min.z-m.z)*u),c>h||r>s)||((r>c||c!==c)&&(c=r),(h<s||s!==s)&&(s=h),s<0)?null:this.at(c>=0?c:s,e)}intersectsBox(t){return this.intersectBox(t,Q2)!==null}intersectTriangle(t,e,c,s,i){D8.subVectors(e,t),v6.subVectors(c,t),B8.crossVectors(D8,v6);let l=this.direction.dot(B8),r;if(l>0){if(s)return null;r=1}else if(l<0)r=-1,l=-l;else return null;z3.subVectors(this.origin,t);let h=r*this.direction.dot(v6.crossVectors(z3,v6));if(h<0)return null;let n=r*this.direction.dot(D8.cross(z3));if(n<0||h+n>l)return null;let o=-r*z3.dot(B8);return o<0?null:this.at(o/l,i)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},m0=class a{constructor(t,e,c,s,i,l,r,h,n,o,u,m,p,d,f,v){a.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,c,s,i,l,r,h,n,o,u,m,p,d,f,v)}set(t,e,c,s,i,l,r,h,n,o,u,m,p,d,f,v){let g=this.elements;return g[0]=t,g[4]=e,g[8]=c,g[12]=s,g[1]=i,g[5]=l,g[9]=r,g[13]=h,g[2]=n,g[6]=o,g[10]=u,g[14]=m,g[3]=p,g[7]=d,g[11]=f,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new a().fromArray(this.elements)}copy(t){let e=this.elements,c=t.elements;return e[0]=c[0],e[1]=c[1],e[2]=c[2],e[3]=c[3],e[4]=c[4],e[5]=c[5],e[6]=c[6],e[7]=c[7],e[8]=c[8],e[9]=c[9],e[10]=c[10],e[11]=c[11],e[12]=c[12],e[13]=c[13],e[14]=c[14],e[15]=c[15],this}copyPosition(t){let e=this.elements,c=t.elements;return e[12]=c[12],e[13]=c[13],e[14]=c[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,c){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),c.setFromMatrixColumn(this,2),this}makeBasis(t,e,c){return this.set(t.x,e.x,c.x,0,t.y,e.y,c.y,0,t.z,e.z,c.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,c=t.elements,s=1/o4.setFromMatrixColumn(t,0).length(),i=1/o4.setFromMatrixColumn(t,1).length(),l=1/o4.setFromMatrixColumn(t,2).length();return e[0]=c[0]*s,e[1]=c[1]*s,e[2]=c[2]*s,e[3]=0,e[4]=c[4]*i,e[5]=c[5]*i,e[6]=c[6]*i,e[7]=0,e[8]=c[8]*l,e[9]=c[9]*l,e[10]=c[10]*l,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,c=t.x,s=t.y,i=t.z,l=Math.cos(c),r=Math.sin(c),h=Math.cos(s),n=Math.sin(s),o=Math.cos(i),u=Math.sin(i);if(t.order==="XYZ"){let m=l*o,p=l*u,d=r*o,f=r*u;e[0]=h*o,e[4]=-h*u,e[8]=n,e[1]=p+d*n,e[5]=m-f*n,e[9]=-r*h,e[2]=f-m*n,e[6]=d+p*n,e[10]=l*h}else if(t.order==="YXZ"){let m=h*o,p=h*u,d=n*o,f=n*u;e[0]=m+f*r,e[4]=d*r-p,e[8]=l*n,e[1]=l*u,e[5]=l*o,e[9]=-r,e[2]=p*r-d,e[6]=f+m*r,e[10]=l*h}else if(t.order==="ZXY"){let m=h*o,p=h*u,d=n*o,f=n*u;e[0]=m-f*r,e[4]=-l*u,e[8]=d+p*r,e[1]=p+d*r,e[5]=l*o,e[9]=f-m*r,e[2]=-l*n,e[6]=r,e[10]=l*h}else if(t.order==="ZYX"){let m=l*o,p=l*u,d=r*o,f=r*u;e[0]=h*o,e[4]=d*n-p,e[8]=m*n+f,e[1]=h*u,e[5]=f*n+m,e[9]=p*n-d,e[2]=-n,e[6]=r*h,e[10]=l*h}else if(t.order==="YZX"){let m=l*h,p=l*n,d=r*h,f=r*n;e[0]=h*o,e[4]=f-m*u,e[8]=d*u+p,e[1]=u,e[5]=l*o,e[9]=-r*o,e[2]=-n*o,e[6]=p*u+d,e[10]=m-f*u}else if(t.order==="XZY"){let m=l*h,p=l*n,d=r*h,f=r*n;e[0]=h*o,e[4]=-u,e[8]=n*o,e[1]=m*u+f,e[5]=l*o,e[9]=p*u-d,e[2]=d*u-p,e[6]=r*o,e[10]=f*u+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(is,t,ls)}lookAt(t,e,c){let s=this.elements;return n2.subVectors(t,e),n2.lengthSq()===0&&(n2.z=1),n2.normalize(),b3.crossVectors(c,n2),b3.lengthSq()===0&&(Math.abs(c.z)===1?n2.x+=1e-4:n2.z+=1e-4,n2.normalize(),b3.crossVectors(c,n2)),b3.normalize(),d6.crossVectors(n2,b3),s[0]=b3.x,s[4]=d6.x,s[8]=n2.x,s[1]=b3.y,s[5]=d6.y,s[9]=n2.y,s[2]=b3.z,s[6]=d6.z,s[10]=n2.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let c=t.elements,s=e.elements,i=this.elements,l=c[0],r=c[4],h=c[8],n=c[12],o=c[1],u=c[5],m=c[9],p=c[13],d=c[2],f=c[6],v=c[10],g=c[14],x=c[3],b=c[7],z=c[11],L=c[15],S=s[0],V=s[4],F=s[8],w=s[12],y=s[1],R=s[5],Z=s[9],U=s[13],W=s[2],J=s[6],a1=s[10],l1=s[14],D=s[3],z1=s[7],w1=s[11],S1=s[15];return i[0]=l*S+r*y+h*W+n*D,i[4]=l*V+r*R+h*J+n*z1,i[8]=l*F+r*Z+h*a1+n*w1,i[12]=l*w+r*U+h*l1+n*S1,i[1]=o*S+u*y+m*W+p*D,i[5]=o*V+u*R+m*J+p*z1,i[9]=o*F+u*Z+m*a1+p*w1,i[13]=o*w+u*U+m*l1+p*S1,i[2]=d*S+f*y+v*W+g*D,i[6]=d*V+f*R+v*J+g*z1,i[10]=d*F+f*Z+v*a1+g*w1,i[14]=d*w+f*U+v*l1+g*S1,i[3]=x*S+b*y+z*W+L*D,i[7]=x*V+b*R+z*J+L*z1,i[11]=x*F+b*Z+z*a1+L*w1,i[15]=x*w+b*U+z*l1+L*S1,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],c=t[4],s=t[8],i=t[12],l=t[1],r=t[5],h=t[9],n=t[13],o=t[2],u=t[6],m=t[10],p=t[14],d=t[3],f=t[7],v=t[11],g=t[15];return d*(+i*h*u-s*n*u-i*r*m+c*n*m+s*r*p-c*h*p)+f*(+e*h*p-e*n*m+i*l*m-s*l*p+s*n*o-i*h*o)+v*(+e*n*u-e*r*p-i*l*u+c*l*p+i*r*o-c*n*o)+g*(-s*r*o-e*h*u+e*r*m+s*l*u-c*l*m+c*h*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,c){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=c),this}invert(){let t=this.elements,e=t[0],c=t[1],s=t[2],i=t[3],l=t[4],r=t[5],h=t[6],n=t[7],o=t[8],u=t[9],m=t[10],p=t[11],d=t[12],f=t[13],v=t[14],g=t[15],x=u*v*n-f*m*n+f*h*p-r*v*p-u*h*g+r*m*g,b=d*m*n-o*v*n-d*h*p+l*v*p+o*h*g-l*m*g,z=o*f*n-d*u*n+d*r*p-l*f*p-o*r*g+l*u*g,L=d*u*h-o*f*h-d*r*m+l*f*m+o*r*v-l*u*v,S=e*x+c*b+s*z+i*L;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/S;return t[0]=x*V,t[1]=(f*m*i-u*v*i-f*s*p+c*v*p+u*s*g-c*m*g)*V,t[2]=(r*v*i-f*h*i+f*s*n-c*v*n-r*s*g+c*h*g)*V,t[3]=(u*h*i-r*m*i-u*s*n+c*m*n+r*s*p-c*h*p)*V,t[4]=b*V,t[5]=(o*v*i-d*m*i+d*s*p-e*v*p-o*s*g+e*m*g)*V,t[6]=(d*h*i-l*v*i-d*s*n+e*v*n+l*s*g-e*h*g)*V,t[7]=(l*m*i-o*h*i+o*s*n-e*m*n-l*s*p+e*h*p)*V,t[8]=z*V,t[9]=(d*u*i-o*f*i-d*c*p+e*f*p+o*c*g-e*u*g)*V,t[10]=(l*f*i-d*r*i+d*c*n-e*f*n-l*c*g+e*r*g)*V,t[11]=(o*r*i-l*u*i-o*c*n+e*u*n+l*c*p-e*r*p)*V,t[12]=L*V,t[13]=(o*f*s-d*u*s+d*c*m-e*f*m-o*c*v+e*u*v)*V,t[14]=(d*r*s-l*f*s-d*c*h+e*f*h+l*c*v-e*r*v)*V,t[15]=(l*u*s-o*r*s+o*c*h-e*u*h-l*c*m+e*r*m)*V,this}scale(t){let e=this.elements,c=t.x,s=t.y,i=t.z;return e[0]*=c,e[4]*=s,e[8]*=i,e[1]*=c,e[5]*=s,e[9]*=i,e[2]*=c,e[6]*=s,e[10]*=i,e[3]*=c,e[7]*=s,e[11]*=i,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],c=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,c,s))}makeTranslation(t,e,c){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,c,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),c=Math.sin(t);return this.set(1,0,0,0,0,e,-c,0,0,c,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),c=Math.sin(t);return this.set(e,0,c,0,0,1,0,0,-c,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),c=Math.sin(t);return this.set(e,-c,0,0,c,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let c=Math.cos(e),s=Math.sin(e),i=1-c,l=t.x,r=t.y,h=t.z,n=i*l,o=i*r;return this.set(n*l+c,n*r-s*h,n*h+s*r,0,n*r+s*h,o*r+c,o*h-s*l,0,n*h-s*r,o*h+s*l,i*h*h+c,0,0,0,0,1),this}makeScale(t,e,c){return this.set(t,0,0,0,0,e,0,0,0,0,c,0,0,0,0,1),this}makeShear(t,e,c,s,i,l){return this.set(1,c,i,0,t,1,l,0,e,s,1,0,0,0,0,1),this}compose(t,e,c){let s=this.elements,i=e._x,l=e._y,r=e._z,h=e._w,n=i+i,o=l+l,u=r+r,m=i*n,p=i*o,d=i*u,f=l*o,v=l*u,g=r*u,x=h*n,b=h*o,z=h*u,L=c.x,S=c.y,V=c.z;return s[0]=(1-(f+g))*L,s[1]=(p+z)*L,s[2]=(d-b)*L,s[3]=0,s[4]=(p-z)*S,s[5]=(1-(m+g))*S,s[6]=(v+x)*S,s[7]=0,s[8]=(d+b)*V,s[9]=(v-x)*V,s[10]=(1-(m+f))*V,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,c){let s=this.elements,i=o4.set(s[0],s[1],s[2]).length(),l=o4.set(s[4],s[5],s[6]).length(),r=o4.set(s[8],s[9],s[10]).length();this.determinant()<0&&(i=-i),t.x=s[12],t.y=s[13],t.z=s[14],A2.copy(this);let n=1/i,o=1/l,u=1/r;return A2.elements[0]*=n,A2.elements[1]*=n,A2.elements[2]*=n,A2.elements[4]*=o,A2.elements[5]*=o,A2.elements[6]*=o,A2.elements[8]*=u,A2.elements[9]*=u,A2.elements[10]*=u,e.setFromRotationMatrix(A2),c.x=i,c.y=l,c.z=r,this}makePerspective(t,e,c,s,i,l,r=S2,h=!1){let n=this.elements,o=2*i/(e-t),u=2*i/(c-s),m=(e+t)/(e-t),p=(c+s)/(c-s),d,f;if(h)d=i/(l-i),f=l*i/(l-i);else if(r===S2)d=-(l+i)/(l-i),f=-2*l*i/(l-i);else if(r===v5)d=-l/(l-i),f=-l*i/(l-i);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return n[0]=o,n[4]=0,n[8]=m,n[12]=0,n[1]=0,n[5]=u,n[9]=p,n[13]=0,n[2]=0,n[6]=0,n[10]=d,n[14]=f,n[3]=0,n[7]=0,n[11]=-1,n[15]=0,this}makeOrthographic(t,e,c,s,i,l,r=S2,h=!1){let n=this.elements,o=2/(e-t),u=2/(c-s),m=-(e+t)/(e-t),p=-(c+s)/(c-s),d,f;if(h)d=1/(l-i),f=l/(l-i);else if(r===S2)d=-2/(l-i),f=-(l+i)/(l-i);else if(r===v5)d=-1/(l-i),f=-i/(l-i);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return n[0]=o,n[4]=0,n[8]=0,n[12]=m,n[1]=0,n[5]=u,n[9]=0,n[13]=p,n[2]=0,n[6]=0,n[10]=d,n[14]=f,n[3]=0,n[7]=0,n[11]=0,n[15]=1,this}equals(t){let e=this.elements,c=t.elements;for(let s=0;s<16;s++)if(e[s]!==c[s])return!1;return!0}fromArray(t,e=0){for(let c=0;c<16;c++)this.elements[c]=t[c+e];return this}toArray(t=[],e=0){let c=this.elements;return t[e]=c[0],t[e+1]=c[1],t[e+2]=c[2],t[e+3]=c[3],t[e+4]=c[4],t[e+5]=c[5],t[e+6]=c[6],t[e+7]=c[7],t[e+8]=c[8],t[e+9]=c[9],t[e+10]=c[10],t[e+11]=c[11],t[e+12]=c[12],t[e+13]=c[13],t[e+14]=c[14],t[e+15]=c[15],t}},o4=new j,A2=new m0,is=new j(0,0,0),ls=new j(1,1,1),b3=new j,d6=new j,n2=new j,Xt=new m0,Yt=new r3,_2=class a{constructor(t=0,e=0,c=0,s=a.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=c,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,c,s=this._order){return this._x=t,this._y=e,this._z=c,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,c=!0){let s=t.elements,i=s[0],l=s[4],r=s[8],h=s[1],n=s[5],o=s[9],u=s[2],m=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(s0(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-o,p),this._z=Math.atan2(-l,i)):(this._x=Math.atan2(m,n),this._z=0);break;case"YXZ":this._x=Math.asin(-s0(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(r,p),this._z=Math.atan2(h,n)):(this._y=Math.atan2(-u,i),this._z=0);break;case"ZXY":this._x=Math.asin(s0(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-l,n)):(this._y=0,this._z=Math.atan2(h,i));break;case"ZYX":this._y=Math.asin(-s0(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,p),this._z=Math.atan2(h,i)):(this._x=0,this._z=Math.atan2(-l,n));break;case"YZX":this._z=Math.asin(s0(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-o,n),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(r,p));break;case"XZY":this._z=Math.asin(-s0(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(m,n),this._y=Math.atan2(r,i)):(this._x=Math.atan2(-o,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,c===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,c){return Xt.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xt,e,c)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yt.setFromEuler(this),this.setFromQuaternion(Yt,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_2.DEFAULT_ORDER="XYZ";var C4=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rs=0,Kt=new j,u4=new r3,t3=new m0,f6=new j,l5=new j,ns=new j,hs=new r3,Jt=new j(1,0,0),$t=new j(0,1,0),Qt=new j(0,0,1),te={type:"added"},os={type:"removed"},m4={type:"childadded",child:null},I8={type:"childremoved",child:null},j0=class a extends l3{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rs++}),this.uuid=R4(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a.DEFAULT_UP.clone();let t=new j,e=new _2,c=new r3,s=new j(1,1,1);function i(){c.setFromEuler(e,!1)}function l(){e.setFromQuaternion(c,void 0,!1)}e._onChange(i),c._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:c},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new m0},normalMatrix:{value:new X1}}),this.matrix=new m0,this.matrixWorld=new m0,this.matrixAutoUpdate=a.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=a.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new C4,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return u4.setFromAxisAngle(t,e),this.quaternion.multiply(u4),this}rotateOnWorldAxis(t,e){return u4.setFromAxisAngle(t,e),this.quaternion.premultiply(u4),this}rotateX(t){return this.rotateOnAxis(Jt,t)}rotateY(t){return this.rotateOnAxis($t,t)}rotateZ(t){return this.rotateOnAxis(Qt,t)}translateOnAxis(t,e){return Kt.copy(t).applyQuaternion(this.quaternion),this.position.add(Kt.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jt,t)}translateY(t){return this.translateOnAxis($t,t)}translateZ(t){return this.translateOnAxis(Qt,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(t3.copy(this.matrixWorld).invert())}lookAt(t,e,c){t.isVector3?f6.copy(t):f6.set(t,e,c);let s=this.parent;this.updateWorldMatrix(!0,!1),l5.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?t3.lookAt(l5,f6,this.up):t3.lookAt(f6,l5,this.up),this.quaternion.setFromRotationMatrix(t3),s&&(t3.extractRotation(s.matrixWorld),u4.setFromRotationMatrix(t3),this.quaternion.premultiply(u4.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(te),m4.child=t,this.dispatchEvent(m4),m4.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let c=0;c<arguments.length;c++)this.remove(arguments[c]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(os),I8.child=t,this.dispatchEvent(I8),I8.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),t3.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),t3.multiply(t.parent.matrixWorld)),t.applyMatrix4(t3),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(te),m4.child=t,this.dispatchEvent(m4),m4.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let c=0,s=this.children.length;c<s;c++){let l=this.children[c].getObjectByProperty(t,e);if(l!==void 0)return l}}getObjectsByProperty(t,e,c=[]){this[t]===e&&c.push(this);let s=this.children;for(let i=0,l=s.length;i<l;i++)s[i].getObjectsByProperty(t,e,c);return c}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(l5,t,ns),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(l5,hs,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let c=0,s=e.length;c<s;c++)e[c].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let c=0,s=e.length;c<s;c++)e[c].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let c=0,s=e.length;c<s;c++)e[c].updateMatrixWorld(t)}updateWorldMatrix(t,e){let c=this.parent;if(t===!0&&c!==null&&c.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let i=0,l=s.length;i<l;i++)s[i].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",c={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},c.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(r=>({...r})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function i(r,h){return r[h.uuid]===void 0&&(r[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=i(t.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let h=r.shapes;if(Array.isArray(h))for(let n=0,o=h.length;n<o;n++){let u=h[n];i(t.shapes,u)}else i(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let h=0,n=this.material.length;h<n;h++)r.push(i(t.materials,this.material[h]));s.material=r}else s.material=i(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){let h=this.animations[r];s.animations.push(i(t.animations,h))}}if(e){let r=l(t.geometries),h=l(t.materials),n=l(t.textures),o=l(t.images),u=l(t.shapes),m=l(t.skeletons),p=l(t.animations),d=l(t.nodes);r.length>0&&(c.geometries=r),h.length>0&&(c.materials=h),n.length>0&&(c.textures=n),o.length>0&&(c.images=o),u.length>0&&(c.shapes=u),m.length>0&&(c.skeletons=m),p.length>0&&(c.animations=p),d.length>0&&(c.nodes=d)}return c.object=s,c;function l(r){let h=[];for(let n in r){let o=r[n];delete o.metadata,h.push(o)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let c=0;c<t.children.length;c++){let s=t.children[c];this.add(s.clone())}return this}};j0.DEFAULT_UP=new j(0,1,0);j0.DEFAULT_MATRIX_AUTO_UPDATE=!0;j0.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var L2=new j,e3=new j,N8=new j,a3=new j,p4=new j,g4=new j,ee=new j,O8=new j,U8=new j,G8=new j,q8=new A0,W8=new A0,j8=new A0,w3=class a{constructor(t=new j,e=new j,c=new j){this.a=t,this.b=e,this.c=c}static getNormal(t,e,c,s){s.subVectors(c,e),L2.subVectors(t,e),s.cross(L2);let i=s.lengthSq();return i>0?s.multiplyScalar(1/Math.sqrt(i)):s.set(0,0,0)}static getBarycoord(t,e,c,s,i){L2.subVectors(s,e),e3.subVectors(c,e),N8.subVectors(t,e);let l=L2.dot(L2),r=L2.dot(e3),h=L2.dot(N8),n=e3.dot(e3),o=e3.dot(N8),u=l*n-r*r;if(u===0)return i.set(0,0,0),null;let m=1/u,p=(n*h-r*o)*m,d=(l*o-r*h)*m;return i.set(1-p-d,d,p)}static containsPoint(t,e,c,s){return this.getBarycoord(t,e,c,s,a3)===null?!1:a3.x>=0&&a3.y>=0&&a3.x+a3.y<=1}static getInterpolation(t,e,c,s,i,l,r,h){return this.getBarycoord(t,e,c,s,a3)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(i,a3.x),h.addScaledVector(l,a3.y),h.addScaledVector(r,a3.z),h)}static getInterpolatedAttribute(t,e,c,s,i,l){return q8.setScalar(0),W8.setScalar(0),j8.setScalar(0),q8.fromBufferAttribute(t,e),W8.fromBufferAttribute(t,c),j8.fromBufferAttribute(t,s),l.setScalar(0),l.addScaledVector(q8,i.x),l.addScaledVector(W8,i.y),l.addScaledVector(j8,i.z),l}static isFrontFacing(t,e,c,s){return L2.subVectors(c,e),e3.subVectors(t,e),L2.cross(e3).dot(s)<0}set(t,e,c){return this.a.copy(t),this.b.copy(e),this.c.copy(c),this}setFromPointsAndIndices(t,e,c,s){return this.a.copy(t[e]),this.b.copy(t[c]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,c,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,c),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return L2.subVectors(this.c,this.b),e3.subVectors(this.a,this.b),L2.cross(e3).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return a.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return a.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,c,s,i){return a.getInterpolation(t,this.a,this.b,this.c,e,c,s,i)}containsPoint(t){return a.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return a.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let c=this.a,s=this.b,i=this.c,l,r;p4.subVectors(s,c),g4.subVectors(i,c),O8.subVectors(t,c);let h=p4.dot(O8),n=g4.dot(O8);if(h<=0&&n<=0)return e.copy(c);U8.subVectors(t,s);let o=p4.dot(U8),u=g4.dot(U8);if(o>=0&&u<=o)return e.copy(s);let m=h*u-o*n;if(m<=0&&h>=0&&o<=0)return l=h/(h-o),e.copy(c).addScaledVector(p4,l);G8.subVectors(t,i);let p=p4.dot(G8),d=g4.dot(G8);if(d>=0&&p<=d)return e.copy(i);let f=p*n-h*d;if(f<=0&&n>=0&&d<=0)return r=n/(n-d),e.copy(c).addScaledVector(g4,r);let v=o*d-p*u;if(v<=0&&u-o>=0&&p-d>=0)return ee.subVectors(i,s),r=(u-o)/(u-o+(p-d)),e.copy(s).addScaledVector(ee,r);let g=1/(v+f+m);return l=f*g,r=m*g,e.copy(c).addScaledVector(p4,l).addScaledVector(g4,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},la={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},M3={h:0,s:0,l:0},z6={h:0,s:0,l:0};function X8(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}var J1=class{constructor(t,e,c){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,c)}set(t,e,c){if(e===void 0&&c===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,c);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=V0){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,o0.colorSpaceToWorking(this,e),this}setRGB(t,e,c,s=o0.workingColorSpace){return this.r=t,this.g=e,this.b=c,o0.colorSpaceToWorking(this,s),this}setHSL(t,e,c,s=o0.workingColorSpace){if(t=ts(t,1),e=s0(e,0,1),c=s0(c,0,1),e===0)this.r=this.g=this.b=c;else{let i=c<=.5?c*(1+e):c+e-c*e,l=2*c-i;this.r=X8(l,i,t+1/3),this.g=X8(l,i,t),this.b=X8(l,i,t-1/3)}return o0.colorSpaceToWorking(this,s),this}setStyle(t,e=V0){function c(i){i!==void 0&&parseFloat(i)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let i,l=s[1],r=s[2];switch(l){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return c(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,e);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return c(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,e);break;case"hsl":case"hsla":if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return c(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let i=s[1],l=i.length;if(l===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,e);if(l===6)return this.setHex(parseInt(i,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=V0){let c=la[t.toLowerCase()];return c!==void 0?this.setHex(c,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=s3(t.r),this.g=s3(t.g),this.b=s3(t.b),this}copyLinearToSRGB(t){return this.r=b4(t.r),this.g=b4(t.g),this.b=b4(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=V0){return o0.workingToColorSpace(B0.copy(this),t),Math.round(s0(B0.r*255,0,255))*65536+Math.round(s0(B0.g*255,0,255))*256+Math.round(s0(B0.b*255,0,255))}getHexString(t=V0){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=o0.workingColorSpace){o0.workingToColorSpace(B0.copy(this),e);let c=B0.r,s=B0.g,i=B0.b,l=Math.max(c,s,i),r=Math.min(c,s,i),h,n,o=(r+l)/2;if(r===l)h=0,n=0;else{let u=l-r;switch(n=o<=.5?u/(l+r):u/(2-l-r),l){case c:h=(s-i)/u+(s<i?6:0);break;case s:h=(i-c)/u+2;break;case i:h=(c-s)/u+4;break}h/=6}return t.h=h,t.s=n,t.l=o,t}getRGB(t,e=o0.workingColorSpace){return o0.workingToColorSpace(B0.copy(this),e),t.r=B0.r,t.g=B0.g,t.b=B0.b,t}getStyle(t=V0){o0.workingToColorSpace(B0.copy(this),t);let e=B0.r,c=B0.g,s=B0.b;return t!==V0?`color(${t} ${e.toFixed(3)} ${c.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(c*255)},${Math.round(s*255)})`}offsetHSL(t,e,c){return this.getHSL(M3),this.setHSL(M3.h+t,M3.s+e,M3.l+c)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,c){return this.r=t.r+(e.r-t.r)*c,this.g=t.g+(e.g-t.g)*c,this.b=t.b+(e.b-t.b)*c,this}lerpHSL(t,e){this.getHSL(M3),t.getHSL(z6);let c=V8(M3.h,z6.h,e),s=V8(M3.s,z6.s,e),i=V8(M3.l,z6.l,e);return this.setHSL(c,s,i),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,c=this.g,s=this.b,i=t.elements;return this.r=i[0]*e+i[3]*c+i[6]*s,this.g=i[1]*e+i[4]*c+i[7]*s,this.b=i[2]*e+i[5]*c+i[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},B0=new J1;J1.NAMES=la;var us=0,L3=class extends l3{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:us++}),this.uuid=R4(),this.name="",this.type="Material",this.blending=I3,this.side=i3,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=F6,this.blendDst=Z6,this.blendEquation=C3,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J1(0,0,0),this.blendAlpha=0,this.depthFunc=N3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=i9,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=B3,this.stencilZFail=B3,this.stencilZPass=B3,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let c=t[e];if(c===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(c):s&&s.isVector3&&c&&c.isVector3?s.copy(c):this[e]=c}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let c={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};c.uuid=this.uuid,c.type=this.type,this.name!==""&&(c.name=this.name),this.color&&this.color.isColor&&(c.color=this.color.getHex()),this.roughness!==void 0&&(c.roughness=this.roughness),this.metalness!==void 0&&(c.metalness=this.metalness),this.sheen!==void 0&&(c.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(c.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(c.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(c.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(c.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(c.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(c.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(c.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(c.shininess=this.shininess),this.clearcoat!==void 0&&(c.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(c.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(c.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(c.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(c.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,c.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(c.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(c.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(c.dispersion=this.dispersion),this.iridescence!==void 0&&(c.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(c.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(c.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(c.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(c.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(c.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(c.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(c.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(c.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(c.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(c.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(c.lightMap=this.lightMap.toJSON(t).uuid,c.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(c.aoMap=this.aoMap.toJSON(t).uuid,c.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(c.bumpMap=this.bumpMap.toJSON(t).uuid,c.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(c.normalMap=this.normalMap.toJSON(t).uuid,c.normalMapType=this.normalMapType,c.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(c.displacementMap=this.displacementMap.toJSON(t).uuid,c.displacementScale=this.displacementScale,c.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(c.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(c.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(c.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(c.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(c.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(c.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(c.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(c.combine=this.combine)),this.envMapRotation!==void 0&&(c.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(c.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(c.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(c.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(c.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(c.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(c.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(c.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(c.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(c.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(c.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(c.size=this.size),this.shadowSide!==null&&(c.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(c.sizeAttenuation=this.sizeAttenuation),this.blending!==I3&&(c.blending=this.blending),this.side!==i3&&(c.side=this.side),this.vertexColors===!0&&(c.vertexColors=!0),this.opacity<1&&(c.opacity=this.opacity),this.transparent===!0&&(c.transparent=!0),this.blendSrc!==F6&&(c.blendSrc=this.blendSrc),this.blendDst!==Z6&&(c.blendDst=this.blendDst),this.blendEquation!==C3&&(c.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(c.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(c.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(c.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(c.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(c.blendAlpha=this.blendAlpha),this.depthFunc!==N3&&(c.depthFunc=this.depthFunc),this.depthTest===!1&&(c.depthTest=this.depthTest),this.depthWrite===!1&&(c.depthWrite=this.depthWrite),this.colorWrite===!1&&(c.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(c.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==i9&&(c.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(c.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(c.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==B3&&(c.stencilFail=this.stencilFail),this.stencilZFail!==B3&&(c.stencilZFail=this.stencilZFail),this.stencilZPass!==B3&&(c.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(c.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(c.rotation=this.rotation),this.polygonOffset===!0&&(c.polygonOffset=!0),this.polygonOffsetFactor!==0&&(c.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(c.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(c.linewidth=this.linewidth),this.dashSize!==void 0&&(c.dashSize=this.dashSize),this.gapSize!==void 0&&(c.gapSize=this.gapSize),this.scale!==void 0&&(c.scale=this.scale),this.dithering===!0&&(c.dithering=!0),this.alphaTest>0&&(c.alphaTest=this.alphaTest),this.alphaHash===!0&&(c.alphaHash=!0),this.alphaToCoverage===!0&&(c.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(c.premultipliedAlpha=!0),this.forceSinglePass===!0&&(c.forceSinglePass=!0),this.wireframe===!0&&(c.wireframe=!0),this.wireframeLinewidth>1&&(c.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(c.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(c.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(c.flatShading=!0),this.visible===!1&&(c.visible=!1),this.toneMapped===!1&&(c.toneMapped=!1),this.fog===!1&&(c.fog=!1),Object.keys(this.userData).length>0&&(c.userData=this.userData);function s(i){let l=[];for(let r in i){let h=i[r];delete h.metadata,l.push(h)}return l}if(e){let i=s(t.textures),l=s(t.images);i.length>0&&(c.textures=i),l.length>0&&(c.images=l)}return c}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,c=null;if(e!==null){let s=e.length;c=new Array(s);for(let i=0;i!==s;++i)c[i]=e[i].clone()}return this.clippingPlanes=c,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},t2=class extends L3{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new J1(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _2,this.combine=w9,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var H0=new j,b6=new p1,ms=0,$0=class{constructor(t,e,c=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ms++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=c,this.usage=l9,this.updateRanges=[],this.gpuType=T2,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,c){t*=this.itemSize,c*=e.itemSize;for(let s=0,i=this.itemSize;s<i;s++)this.array[t+s]=e.array[c+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,c=this.count;e<c;e++)b6.fromBufferAttribute(this,e),b6.applyMatrix3(t),this.setXY(e,b6.x,b6.y);else if(this.itemSize===3)for(let e=0,c=this.count;e<c;e++)H0.fromBufferAttribute(this,e),H0.applyMatrix3(t),this.setXYZ(e,H0.x,H0.y,H0.z);return this}applyMatrix4(t){for(let e=0,c=this.count;e<c;e++)H0.fromBufferAttribute(this,e),H0.applyMatrix4(t),this.setXYZ(e,H0.x,H0.y,H0.z);return this}applyNormalMatrix(t){for(let e=0,c=this.count;e<c;e++)H0.fromBufferAttribute(this,e),H0.applyNormalMatrix(t),this.setXYZ(e,H0.x,H0.y,H0.z);return this}transformDirection(t){for(let e=0,c=this.count;e<c;e++)H0.fromBufferAttribute(this,e),H0.transformDirection(t),this.setXYZ(e,H0.x,H0.y,H0.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let c=this.array[t*this.itemSize+e];return this.normalized&&(c=c5(c,this.array)),c}setComponent(t,e,c){return this.normalized&&(c=J0(c,this.array)),this.array[t*this.itemSize+e]=c,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=c5(e,this.array)),e}setX(t,e){return this.normalized&&(e=J0(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=c5(e,this.array)),e}setY(t,e){return this.normalized&&(e=J0(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=c5(e,this.array)),e}setZ(t,e){return this.normalized&&(e=J0(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=c5(e,this.array)),e}setW(t,e){return this.normalized&&(e=J0(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,c){return t*=this.itemSize,this.normalized&&(e=J0(e,this.array),c=J0(c,this.array)),this.array[t+0]=e,this.array[t+1]=c,this}setXYZ(t,e,c,s){return t*=this.itemSize,this.normalized&&(e=J0(e,this.array),c=J0(c,this.array),s=J0(s,this.array)),this.array[t+0]=e,this.array[t+1]=c,this.array[t+2]=s,this}setXYZW(t,e,c,s,i){return t*=this.itemSize,this.normalized&&(e=J0(e,this.array),c=J0(c,this.array),s=J0(s,this.array),i=J0(i,this.array)),this.array[t+0]=e,this.array[t+1]=c,this.array[t+2]=s,this.array[t+3]=i,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==l9&&(t.usage=this.usage),t}};var b5=class extends $0{constructor(t,e,c){super(new Uint16Array(t),e,c)}};var M5=class extends $0{constructor(t,e,c){super(new Uint32Array(t),e,c)}};var n0=class extends $0{constructor(t,e,c){super(new Float32Array(t),e,c)}},ps=0,M2=new m0,Y8=new j0,v4=new j,h2=new I2,r5=new I2,T0=new j,F0=class a extends l3{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ps++}),this.uuid=R4(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(F9(t)?M5:b5)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,c=0){this.groups.push({start:t,count:e,materialIndex:c})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let c=this.attributes.normal;if(c!==void 0){let i=new X1().getNormalMatrix(t);c.applyNormalMatrix(i),c.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return M2.makeRotationFromQuaternion(t),this.applyMatrix4(M2),this}rotateX(t){return M2.makeRotationX(t),this.applyMatrix4(M2),this}rotateY(t){return M2.makeRotationY(t),this.applyMatrix4(M2),this}rotateZ(t){return M2.makeRotationZ(t),this.applyMatrix4(M2),this}translate(t,e,c){return M2.makeTranslation(t,e,c),this.applyMatrix4(M2),this}scale(t,e,c){return M2.makeScale(t,e,c),this.applyMatrix4(M2),this}lookAt(t){return Y8.lookAt(t),Y8.updateMatrix(),this.applyMatrix4(Y8.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(v4).negate(),this.translate(v4.x,v4.y,v4.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let c=[];for(let s=0,i=t.length;s<i;s++){let l=t[s];c.push(l.x,l.y,l.z||0)}this.setAttribute("position",new n0(c,3))}else{let c=Math.min(t.length,e.count);for(let s=0;s<c;s++){let i=t[s];e.setXYZ(s,i.x,i.y,i.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new I2);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let c=0,s=e.length;c<s;c++){let i=e[c];h2.setFromBufferAttribute(i),this.morphTargetsRelative?(T0.addVectors(this.boundingBox.min,h2.min),this.boundingBox.expandByPoint(T0),T0.addVectors(this.boundingBox.max,h2.max),this.boundingBox.expandByPoint(T0)):(this.boundingBox.expandByPoint(h2.min),this.boundingBox.expandByPoint(h2.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new A3);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){let c=this.boundingSphere.center;if(h2.setFromBufferAttribute(t),e)for(let i=0,l=e.length;i<l;i++){let r=e[i];r5.setFromBufferAttribute(r),this.morphTargetsRelative?(T0.addVectors(h2.min,r5.min),h2.expandByPoint(T0),T0.addVectors(h2.max,r5.max),h2.expandByPoint(T0)):(h2.expandByPoint(r5.min),h2.expandByPoint(r5.max))}h2.getCenter(c);let s=0;for(let i=0,l=t.count;i<l;i++)T0.fromBufferAttribute(t,i),s=Math.max(s,c.distanceToSquared(T0));if(e)for(let i=0,l=e.length;i<l;i++){let r=e[i],h=this.morphTargetsRelative;for(let n=0,o=r.count;n<o;n++)T0.fromBufferAttribute(r,n),h&&(v4.fromBufferAttribute(t,n),T0.add(v4)),s=Math.max(s,c.distanceToSquared(T0))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let c=e.position,s=e.normal,i=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $0(new Float32Array(4*c.count),4));let l=this.getAttribute("tangent"),r=[],h=[];for(let F=0;F<c.count;F++)r[F]=new j,h[F]=new j;let n=new j,o=new j,u=new j,m=new p1,p=new p1,d=new p1,f=new j,v=new j;function g(F,w,y){n.fromBufferAttribute(c,F),o.fromBufferAttribute(c,w),u.fromBufferAttribute(c,y),m.fromBufferAttribute(i,F),p.fromBufferAttribute(i,w),d.fromBufferAttribute(i,y),o.sub(n),u.sub(n),p.sub(m),d.sub(m);let R=1/(p.x*d.y-d.x*p.y);isFinite(R)&&(f.copy(o).multiplyScalar(d.y).addScaledVector(u,-p.y).multiplyScalar(R),v.copy(u).multiplyScalar(p.x).addScaledVector(o,-d.x).multiplyScalar(R),r[F].add(f),r[w].add(f),r[y].add(f),h[F].add(v),h[w].add(v),h[y].add(v))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let F=0,w=x.length;F<w;++F){let y=x[F],R=y.start,Z=y.count;for(let U=R,W=R+Z;U<W;U+=3)g(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let b=new j,z=new j,L=new j,S=new j;function V(F){L.fromBufferAttribute(s,F),S.copy(L);let w=r[F];b.copy(w),b.sub(L.multiplyScalar(L.dot(w))).normalize(),z.crossVectors(S,w);let R=z.dot(h[F])<0?-1:1;l.setXYZW(F,b.x,b.y,b.z,R)}for(let F=0,w=x.length;F<w;++F){let y=x[F],R=y.start,Z=y.count;for(let U=R,W=R+Z;U<W;U+=3)V(t.getX(U+0)),V(t.getX(U+1)),V(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let c=this.getAttribute("normal");if(c===void 0)c=new $0(new Float32Array(e.count*3),3),this.setAttribute("normal",c);else for(let m=0,p=c.count;m<p;m++)c.setXYZ(m,0,0,0);let s=new j,i=new j,l=new j,r=new j,h=new j,n=new j,o=new j,u=new j;if(t)for(let m=0,p=t.count;m<p;m+=3){let d=t.getX(m+0),f=t.getX(m+1),v=t.getX(m+2);s.fromBufferAttribute(e,d),i.fromBufferAttribute(e,f),l.fromBufferAttribute(e,v),o.subVectors(l,i),u.subVectors(s,i),o.cross(u),r.fromBufferAttribute(c,d),h.fromBufferAttribute(c,f),n.fromBufferAttribute(c,v),r.add(o),h.add(o),n.add(o),c.setXYZ(d,r.x,r.y,r.z),c.setXYZ(f,h.x,h.y,h.z),c.setXYZ(v,n.x,n.y,n.z)}else for(let m=0,p=e.count;m<p;m+=3)s.fromBufferAttribute(e,m+0),i.fromBufferAttribute(e,m+1),l.fromBufferAttribute(e,m+2),o.subVectors(l,i),u.subVectors(s,i),o.cross(u),c.setXYZ(m+0,o.x,o.y,o.z),c.setXYZ(m+1,o.x,o.y,o.z),c.setXYZ(m+2,o.x,o.y,o.z);this.normalizeNormals(),c.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,c=t.count;e<c;e++)T0.fromBufferAttribute(t,e),T0.normalize(),t.setXYZ(e,T0.x,T0.y,T0.z)}toNonIndexed(){function t(r,h){let n=r.array,o=r.itemSize,u=r.normalized,m=new n.constructor(h.length*o),p=0,d=0;for(let f=0,v=h.length;f<v;f++){r.isInterleavedBufferAttribute?p=h[f]*r.data.stride+r.offset:p=h[f]*o;for(let g=0;g<o;g++)m[d++]=n[p++]}return new $0(m,o,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new a,c=this.index.array,s=this.attributes;for(let r in s){let h=s[r],n=t(h,c);e.setAttribute(r,n)}let i=this.morphAttributes;for(let r in i){let h=[],n=i[r];for(let o=0,u=n.length;o<u;o++){let m=n[o],p=t(m,c);h.push(p)}e.morphAttributes[r]=h}e.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let r=0,h=l.length;r<h;r++){let n=l[r];e.addGroup(n.start,n.count,n.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let n in h)h[n]!==void 0&&(t[n]=h[n]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let c=this.attributes;for(let h in c){let n=c[h];t.data.attributes[h]=n.toJSON(t.data)}let s={},i=!1;for(let h in this.morphAttributes){let n=this.morphAttributes[h],o=[];for(let u=0,m=n.length;u<m;u++){let p=n[u];o.push(p.toJSON(t.data))}o.length>0&&(s[h]=o,i=!0)}i&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(t.data.groups=JSON.parse(JSON.stringify(l)));let r=this.boundingSphere;return r!==null&&(t.data.boundingSphere=r.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let c=t.index;c!==null&&this.setIndex(c.clone());let s=t.attributes;for(let n in s){let o=s[n];this.setAttribute(n,o.clone(e))}let i=t.morphAttributes;for(let n in i){let o=[],u=i[n];for(let m=0,p=u.length;m<p;m++)o.push(u[m].clone(e));this.morphAttributes[n]=o}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let n=0,o=l.length;n<o;n++){let u=l[n];this.addGroup(u.start,u.count,u.materialIndex)}let r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ae=new m0,P3=new z5,M6=new A3,ce=new j,x6=new j,w6=new j,y6=new j,K8=new j,C6=new j,se=new j,A6=new j,i0=class extends j0{constructor(t=new F0,e=new t2){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,c=Object.keys(e);if(c.length>0){let s=e[c[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,l=s.length;i<l;i++){let r=s[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=i}}}}getVertexPosition(t,e){let c=this.geometry,s=c.attributes.position,i=c.morphAttributes.position,l=c.morphTargetsRelative;e.fromBufferAttribute(s,t);let r=this.morphTargetInfluences;if(i&&r){C6.set(0,0,0);for(let h=0,n=i.length;h<n;h++){let o=r[h],u=i[h];o!==0&&(K8.fromBufferAttribute(u,t),l?C6.addScaledVector(K8,o):C6.addScaledVector(K8.sub(e),o))}e.add(C6)}return e}raycast(t,e){let c=this.geometry,s=this.material,i=this.matrixWorld;s!==void 0&&(c.boundingSphere===null&&c.computeBoundingSphere(),M6.copy(c.boundingSphere),M6.applyMatrix4(i),P3.copy(t.ray).recast(t.near),!(M6.containsPoint(P3.origin)===!1&&(P3.intersectSphere(M6,ce)===null||P3.origin.distanceToSquared(ce)>(t.far-t.near)**2))&&(ae.copy(i).invert(),P3.copy(t.ray).applyMatrix4(ae),!(c.boundingBox!==null&&P3.intersectsBox(c.boundingBox)===!1)&&this._computeIntersections(t,e,P3)))}_computeIntersections(t,e,c){let s,i=this.geometry,l=this.material,r=i.index,h=i.attributes.position,n=i.attributes.uv,o=i.attributes.uv1,u=i.attributes.normal,m=i.groups,p=i.drawRange;if(r!==null)if(Array.isArray(l))for(let d=0,f=m.length;d<f;d++){let v=m[d],g=l[v.materialIndex],x=Math.max(v.start,p.start),b=Math.min(r.count,Math.min(v.start+v.count,p.start+p.count));for(let z=x,L=b;z<L;z+=3){let S=r.getX(z),V=r.getX(z+1),F=r.getX(z+2);s=L6(this,g,t,c,n,o,u,S,V,F),s&&(s.faceIndex=Math.floor(z/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),f=Math.min(r.count,p.start+p.count);for(let v=d,g=f;v<g;v+=3){let x=r.getX(v),b=r.getX(v+1),z=r.getX(v+2);s=L6(this,l,t,c,n,o,u,x,b,z),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(l))for(let d=0,f=m.length;d<f;d++){let v=m[d],g=l[v.materialIndex],x=Math.max(v.start,p.start),b=Math.min(h.count,Math.min(v.start+v.count,p.start+p.count));for(let z=x,L=b;z<L;z+=3){let S=z,V=z+1,F=z+2;s=L6(this,g,t,c,n,o,u,S,V,F),s&&(s.faceIndex=Math.floor(z/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),f=Math.min(h.count,p.start+p.count);for(let v=d,g=f;v<g;v+=3){let x=v,b=v+1,z=v+2;s=L6(this,l,t,c,n,o,u,x,b,z),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};function gs(a,t,e,c,s,i,l,r){let h;if(t.side===R0?h=c.intersectTriangle(l,i,s,!0,r):h=c.intersectTriangle(s,i,l,t.side===i3,r),h===null)return null;A6.copy(r),A6.applyMatrix4(a.matrixWorld);let n=e.ray.origin.distanceTo(A6);return n<e.near||n>e.far?null:{distance:n,point:A6.clone(),object:a}}function L6(a,t,e,c,s,i,l,r,h,n){a.getVertexPosition(r,x6),a.getVertexPosition(h,w6),a.getVertexPosition(n,y6);let o=gs(a,t,e,c,x6,w6,y6,se);if(o){let u=new j;w3.getBarycoord(se,x6,w6,y6,u),s&&(o.uv=w3.getInterpolatedAttribute(s,r,h,n,u,new p1)),i&&(o.uv1=w3.getInterpolatedAttribute(i,r,h,n,u,new p1)),l&&(o.normal=w3.getInterpolatedAttribute(l,r,h,n,u,new j),o.normal.dot(c.direction)>0&&o.normal.multiplyScalar(-1));let m={a:r,b:h,c:n,normal:new j,materialIndex:0};w3.getNormal(x6,w6,y6,m.normal),o.face=m,o.barycoord=u}return o}var e2=class a extends F0{constructor(t=1,e=1,c=1,s=1,i=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:c,widthSegments:s,heightSegments:i,depthSegments:l};let r=this;s=Math.floor(s),i=Math.floor(i),l=Math.floor(l);let h=[],n=[],o=[],u=[],m=0,p=0;d("z","y","x",-1,-1,c,e,t,l,i,0),d("z","y","x",1,-1,c,e,-t,l,i,1),d("x","z","y",1,1,t,c,e,s,l,2),d("x","z","y",1,-1,t,c,-e,s,l,3),d("x","y","z",1,-1,t,e,c,s,i,4),d("x","y","z",-1,-1,t,e,-c,s,i,5),this.setIndex(h),this.setAttribute("position",new n0(n,3)),this.setAttribute("normal",new n0(o,3)),this.setAttribute("uv",new n0(u,2));function d(f,v,g,x,b,z,L,S,V,F,w){let y=z/V,R=L/F,Z=z/2,U=L/2,W=S/2,J=V+1,a1=F+1,l1=0,D=0,z1=new j;for(let w1=0;w1<a1;w1++){let S1=w1*R-U;for(let F1=0;F1<J;F1++){let $1=F1*y-Z;z1[f]=$1*x,z1[v]=S1*b,z1[g]=W,n.push(z1.x,z1.y,z1.z),z1[f]=0,z1[v]=0,z1[g]=S>0?1:-1,o.push(z1.x,z1.y,z1.z),u.push(F1/V),u.push(1-w1/F),l1+=1}}for(let w1=0;w1<F;w1++)for(let S1=0;S1<V;S1++){let F1=m+S1+J*w1,$1=m+S1+J*(w1+1),$=m+(S1+1)+J*(w1+1),I=m+(S1+1)+J*w1;h.push(F1,$1,I),h.push($1,$,I),D+=6}r.addGroup(p,D,w),p+=D,m+=l1}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Y3(a){let t={};for(let e in a){t[e]={};for(let c in a[e]){let s=a[e][c];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][c]=null):t[e][c]=s.clone():Array.isArray(s)?t[e][c]=s.slice():t[e][c]=s}}return t}function O0(a){let t={};for(let e=0;e<a.length;e++){let c=Y3(a[e]);for(let s in c)t[s]=c[s]}return t}function vs(a){let t=[];for(let e=0;e<a.length;e++)t.push(a[e].clone());return t}function Z9(a){let t=a.getRenderTarget();return t===null?a.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:o0.workingColorSpace}var ra={clone:Y3,merge:O0},ds=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fs=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,H2=class extends L3{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ds,this.fragmentShader=fs,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Y3(t.uniforms),this.uniformsGroups=vs(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let l=this.uniforms[s].value;l&&l.isTexture?e.uniforms[s]={type:"t",value:l.toJSON(t).uuid}:l&&l.isColor?e.uniforms[s]={type:"c",value:l.getHex()}:l&&l.isVector2?e.uniforms[s]={type:"v2",value:l.toArray()}:l&&l.isVector3?e.uniforms[s]={type:"v3",value:l.toArray()}:l&&l.isVector4?e.uniforms[s]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?e.uniforms[s]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?e.uniforms[s]={type:"m4",value:l.toArray()}:e.uniforms[s]={value:l}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let c={};for(let s in this.extensions)this.extensions[s]===!0&&(c[s]=!0);return Object.keys(c).length>0&&(e.extensions=c),e}},x5=class extends j0{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new m0,this.projectionMatrix=new m0,this.projectionMatrixInverse=new m0,this.coordinateSystem=S2,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},x3=new j,ie=new p1,le=new p1,I0=class extends x5{constructor(t=50,e=1,c=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=c,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=D6*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(H8*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return D6*2*Math.atan(Math.tan(H8*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,c){x3.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(x3.x,x3.y).multiplyScalar(-t/x3.z),x3.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),c.set(x3.x,x3.y).multiplyScalar(-t/x3.z)}getViewSize(t,e){return this.getViewBounds(t,ie,le),e.subVectors(le,ie)}setViewOffset(t,e,c,s,i,l){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=c,this.view.offsetY=s,this.view.width=i,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(H8*.5*this.fov)/this.zoom,c=2*e,s=this.aspect*c,i=-.5*s,l=this.view;if(this.view!==null&&this.view.enabled){let h=l.fullWidth,n=l.fullHeight;i+=l.offsetX*s/h,e-=l.offsetY*c/n,s*=l.width/h,c*=l.height/n}let r=this.filmOffset;r!==0&&(i+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+s,e,e-c,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},d4=-90,f4=1,O6=class extends j0{constructor(t,e,c){super(),this.type="CubeCamera",this.renderTarget=c,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new I0(d4,f4,t,e);s.layers=this.layers,this.add(s);let i=new I0(d4,f4,t,e);i.layers=this.layers,this.add(i);let l=new I0(d4,f4,t,e);l.layers=this.layers,this.add(l);let r=new I0(d4,f4,t,e);r.layers=this.layers,this.add(r);let h=new I0(d4,f4,t,e);h.layers=this.layers,this.add(h);let n=new I0(d4,f4,t,e);n.layers=this.layers,this.add(n)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[c,s,i,l,r,h]=e;for(let n of e)this.remove(n);if(t===S2)c.up.set(0,1,0),c.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===v5)c.up.set(0,-1,0),c.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let n of e)this.add(n),n.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:c,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[i,l,r,h,n,o]=this.children,u=t.getRenderTarget(),m=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let f=c.texture.generateMipmaps;c.texture.generateMipmaps=!1,t.setRenderTarget(c,0,s),t.render(e,i),t.setRenderTarget(c,1,s),t.render(e,l),t.setRenderTarget(c,2,s),t.render(e,r),t.setRenderTarget(c,3,s),t.render(e,h),t.setRenderTarget(c,4,s),t.render(e,n),c.texture.generateMipmaps=f,t.setRenderTarget(c,5,s),t.render(e,o),t.setRenderTarget(u,m,p),t.xr.enabled=d,c.texture.needsPMREMUpdate=!0}},w5=class extends W0{constructor(t=[],e=j3,c,s,i,l,r,h,n,o){super(t,e,c,s,i,l,r,h,n,o),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},U6=class extends B2{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let c={width:t,height:t,depth:1},s=[c,c,c,c,c,c];this.texture=new w5(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let c={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new e2(5,5,5),i=new H2({name:"CubemapFromEquirect",uniforms:Y3(c.uniforms),vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,side:R0,blending:h3});i.uniforms.tEquirect.value=e;let l=new i0(s,i),r=e.minFilter;return e.minFilter===V3&&(e.minFilter=u2),new O6(1,10,this).update(t,l),e.minFilter=r,l.geometry.dispose(),l.material.dispose(),this}clear(t,e=!0,c=!0,s=!0){let i=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(e,c,s);t.setRenderTarget(i)}},N0=class extends j0{constructor(){super(),this.isGroup=!0,this.type="Group"}},zs={type:"move"},A4=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new N0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new N0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new N0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let c of t.hand.values())this._getHandJoint(e,c)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,c){let s=null,i=null,l=null,r=this._targetRay,h=this._grip,n=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(n&&t.hand){l=!0;for(let f of t.hand.values()){let v=e.getJointPose(f,c),g=this._getHandJoint(n,f);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let o=n.joints["index-finger-tip"],u=n.joints["thumb-tip"],m=o.position.distanceTo(u.position),p=.02,d=.005;n.inputState.pinching&&m>p+d?(n.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!n.inputState.pinching&&m<=p-d&&(n.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(i=e.getPose(t.gripSpace,c),i!==null&&(h.matrix.fromArray(i.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,i.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(i.linearVelocity)):h.hasLinearVelocity=!1,i.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(i.angularVelocity)):h.hasAngularVelocity=!1));r!==null&&(s=e.getPose(t.targetRaySpace,c),s===null&&i!==null&&(s=i),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(zs)))}return r!==null&&(r.visible=s!==null),h!==null&&(h.visible=i!==null),n!==null&&(n.visible=l!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let c=new N0;c.matrixAutoUpdate=!1,c.visible=!1,t.joints[e.jointName]=c,t.add(c)}return t.joints[e.jointName]}};var L4=class extends j0{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _2,this.environmentIntensity=1,this.environmentRotation=new _2,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var S4=class extends W0{constructor(t=null,e=1,c=1,s,i,l,r,h,n=Q0,o=Q0,u,m){super(null,l,r,h,n,o,s,i,u,m),this.isDataTexture=!0,this.image={data:t,width:e,height:c},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var y5=class extends $0{constructor(t,e,c,s=1){super(t,e,c),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},z4=new m0,re=new m0,S6=[],ne=new I2,bs=new m0,n5=new i0,h5=new A3,S3=class extends i0{constructor(t,e,c){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new y5(new Float32Array(c*16),16),this.instanceColor=null,this.morphTexture=null,this.count=c,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<c;s++)this.setMatrixAt(s,bs)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new I2),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let c=0;c<e;c++)this.getMatrixAt(c,z4),ne.copy(t.boundingBox).applyMatrix4(z4),this.boundingBox.union(ne)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new A3),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let c=0;c<e;c++)this.getMatrixAt(c,z4),h5.copy(t.boundingSphere).applyMatrix4(z4),this.boundingSphere.union(h5)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let c=e.morphTargetInfluences,s=this.morphTexture.source.data.data,i=c.length+1,l=t*i+1;for(let r=0;r<c.length;r++)c[r]=s[l+r]}raycast(t,e){let c=this.matrixWorld,s=this.count;if(n5.geometry=this.geometry,n5.material=this.material,n5.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),h5.copy(this.boundingSphere),h5.applyMatrix4(c),t.ray.intersectsSphere(h5)!==!1))for(let i=0;i<s;i++){this.getMatrixAt(i,z4),re.multiplyMatrices(c,z4),n5.matrixWorld=re,n5.raycast(t,S6);for(let l=0,r=S6.length;l<r;l++){let h=S6[l];h.instanceId=i,h.object=this,e.push(h)}S6.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new y5(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let c=e.morphTargetInfluences,s=c.length+1;this.morphTexture===null&&(this.morphTexture=new S4(new Float32Array(s*this.count),s,this.count,x7,T2));let i=this.morphTexture.source.data.data,l=0;for(let n=0;n<c.length;n++)l+=c[n];let r=this.geometry.morphTargetsRelative?1:1-l,h=s*t;i[h]=r,i.set(c,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},J8=new j,Ms=new j,xs=new X1,D2=class{constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,c,s){return this.normal.set(t,e,c),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,c){let s=J8.subVectors(c,e).cross(Ms.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let c=t.delta(J8),s=this.normal.dot(c);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let i=-(t.start.dot(this.normal)+this.constant)/s;return i<0||i>1?null:e.copy(t.start).addScaledVector(c,i)}intersectsLine(t){let e=this.distanceToPoint(t.start),c=this.distanceToPoint(t.end);return e<0&&c>0||c<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let c=e||xs.getNormalMatrix(t),s=this.coplanarPoint(J8).applyMatrix4(t),i=this.normal.applyMatrix3(c).normalize();return this.constant=-s.dot(i),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},D3=new A3,ws=new p1(.5,.5),_6=new j,_4=class{constructor(t=new D2,e=new D2,c=new D2,s=new D2,i=new D2,l=new D2){this.planes=[t,e,c,s,i,l]}set(t,e,c,s,i,l){let r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(c),r[3].copy(s),r[4].copy(i),r[5].copy(l),this}copy(t){let e=this.planes;for(let c=0;c<6;c++)e[c].copy(t.planes[c]);return this}setFromProjectionMatrix(t,e=S2,c=!1){let s=this.planes,i=t.elements,l=i[0],r=i[1],h=i[2],n=i[3],o=i[4],u=i[5],m=i[6],p=i[7],d=i[8],f=i[9],v=i[10],g=i[11],x=i[12],b=i[13],z=i[14],L=i[15];if(s[0].setComponents(n-l,p-o,g-d,L-x).normalize(),s[1].setComponents(n+l,p+o,g+d,L+x).normalize(),s[2].setComponents(n+r,p+u,g+f,L+b).normalize(),s[3].setComponents(n-r,p-u,g-f,L-b).normalize(),c)s[4].setComponents(h,m,v,z).normalize(),s[5].setComponents(n-h,p-m,g-v,L-z).normalize();else if(s[4].setComponents(n-h,p-m,g-v,L-z).normalize(),e===S2)s[5].setComponents(n+h,p+m,g+v,L+z).normalize();else if(e===v5)s[5].setComponents(h,m,v,z).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),D3.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),D3.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(D3)}intersectsSprite(t){D3.center.set(0,0,0);let e=ws.distanceTo(t.center);return D3.radius=.7071067811865476+e,D3.applyMatrix4(t.matrixWorld),this.intersectsSphere(D3)}intersectsSphere(t){let e=this.planes,c=t.center,s=-t.radius;for(let i=0;i<6;i++)if(e[i].distanceToPoint(c)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let c=0;c<6;c++){let s=e[c];if(_6.x=s.normal.x>0?t.max.x:t.min.x,_6.y=s.normal.y>0?t.max.y:t.min.y,_6.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_6)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let c=0;c<6;c++)if(e[c].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var C5=class extends W0{constructor(t,e,c,s,i,l,r,h,n){super(t,e,c,s,i,l,r,h,n),this.isCanvasTexture=!0,this.needsUpdate=!0}},A5=class extends W0{constructor(t,e,c=E3,s,i,l,r=Q0,h=Q0,n,o=x4,u=1){if(o!==x4&&o!==Z4)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:u};super(m,s,i,l,r,h,o,c,n),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new y4(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},L5=class extends W0{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var S5=class a extends F0{constructor(t=1,e=32,c=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:c,thetaLength:s},e=Math.max(3,e);let i=[],l=[],r=[],h=[],n=new j,o=new p1;l.push(0,0,0),r.push(0,0,1),h.push(.5,.5);for(let u=0,m=3;u<=e;u++,m+=3){let p=c+u/e*s;n.x=t*Math.cos(p),n.y=t*Math.sin(p),l.push(n.x,n.y,n.z),r.push(0,0,1),o.x=(l[m]/t+1)/2,o.y=(l[m+1]/t+1)/2,h.push(o.x,o.y)}for(let u=1;u<=e;u++)i.push(u,u+1,0);this.setIndex(i),this.setAttribute("position",new n0(l,3)),this.setAttribute("normal",new n0(r,3)),this.setAttribute("uv",new n0(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.radius,t.segments,t.thetaStart,t.thetaLength)}},n3=class a extends F0{constructor(t=1,e=1,c=1,s=32,i=1,l=!1,r=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:c,radialSegments:s,heightSegments:i,openEnded:l,thetaStart:r,thetaLength:h};let n=this;s=Math.floor(s),i=Math.floor(i);let o=[],u=[],m=[],p=[],d=0,f=[],v=c/2,g=0;x(),l===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(o),this.setAttribute("position",new n0(u,3)),this.setAttribute("normal",new n0(m,3)),this.setAttribute("uv",new n0(p,2));function x(){let z=new j,L=new j,S=0,V=(e-t)/c;for(let F=0;F<=i;F++){let w=[],y=F/i,R=y*(e-t)+t;for(let Z=0;Z<=s;Z++){let U=Z/s,W=U*h+r,J=Math.sin(W),a1=Math.cos(W);L.x=R*J,L.y=-y*c+v,L.z=R*a1,u.push(L.x,L.y,L.z),z.set(J,V,a1).normalize(),m.push(z.x,z.y,z.z),p.push(U,1-y),w.push(d++)}f.push(w)}for(let F=0;F<s;F++)for(let w=0;w<i;w++){let y=f[w][F],R=f[w+1][F],Z=f[w+1][F+1],U=f[w][F+1];(t>0||w!==0)&&(o.push(y,R,U),S+=3),(e>0||w!==i-1)&&(o.push(R,Z,U),S+=3)}n.addGroup(g,S,0),g+=S}function b(z){let L=d,S=new p1,V=new j,F=0,w=z===!0?t:e,y=z===!0?1:-1;for(let Z=1;Z<=s;Z++)u.push(0,v*y,0),m.push(0,y,0),p.push(.5,.5),d++;let R=d;for(let Z=0;Z<=s;Z++){let W=Z/s*h+r,J=Math.cos(W),a1=Math.sin(W);V.x=w*a1,V.y=v*y,V.z=w*J,u.push(V.x,V.y,V.z),m.push(0,y,0),S.x=J*.5+.5,S.y=a1*.5*y+.5,p.push(S.x,S.y),d++}for(let Z=0;Z<s;Z++){let U=L+Z,W=R+Z;z===!0?o.push(W,W+1,U):o.push(W+1,W,U),F+=3}n.addGroup(g,F,z===!0?1:2),g+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var m2=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let c=this.getUtoTmapping(t);return this.getPoint(c,e)}getPoints(t=5){let e=[];for(let c=0;c<=t;c++)e.push(this.getPoint(c/t));return e}getSpacedPoints(t=5){let e=[];for(let c=0;c<=t;c++)e.push(this.getPointAt(c/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],c,s=this.getPoint(0),i=0;e.push(0);for(let l=1;l<=t;l++)c=this.getPoint(l/t),i+=c.distanceTo(s),e.push(i),s=c;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let c=this.getLengths(),s=0,i=c.length,l;e?l=e:l=t*c[i-1];let r=0,h=i-1,n;for(;r<=h;)if(s=Math.floor(r+(h-r)/2),n=c[s]-l,n<0)r=s+1;else if(n>0)h=s-1;else{h=s;break}if(s=h,c[s]===l)return s/(i-1);let o=c[s],m=c[s+1]-o,p=(l-o)/m;return(s+p)/(i-1)}getTangent(t,e){let s=t-1e-4,i=t+1e-4;s<0&&(s=0),i>1&&(i=1);let l=this.getPoint(s),r=this.getPoint(i),h=e||(l.isVector2?new p1:new j);return h.copy(r).sub(l).normalize(),h}getTangentAt(t,e){let c=this.getUtoTmapping(t);return this.getTangent(c,e)}computeFrenetFrames(t,e=!1){let c=new j,s=[],i=[],l=[],r=new j,h=new m0;for(let p=0;p<=t;p++){let d=p/t;s[p]=this.getTangentAt(d,new j)}i[0]=new j,l[0]=new j;let n=Number.MAX_VALUE,o=Math.abs(s[0].x),u=Math.abs(s[0].y),m=Math.abs(s[0].z);o<=n&&(n=o,c.set(1,0,0)),u<=n&&(n=u,c.set(0,1,0)),m<=n&&c.set(0,0,1),r.crossVectors(s[0],c).normalize(),i[0].crossVectors(s[0],r),l[0].crossVectors(s[0],i[0]);for(let p=1;p<=t;p++){if(i[p]=i[p-1].clone(),l[p]=l[p-1].clone(),r.crossVectors(s[p-1],s[p]),r.length()>Number.EPSILON){r.normalize();let d=Math.acos(s0(s[p-1].dot(s[p]),-1,1));i[p].applyMatrix4(h.makeRotationAxis(r,d))}l[p].crossVectors(s[p],i[p])}if(e===!0){let p=Math.acos(s0(i[0].dot(i[t]),-1,1));p/=t,s[0].dot(r.crossVectors(i[0],i[t]))>0&&(p=-p);for(let d=1;d<=t;d++)i[d].applyMatrix4(h.makeRotationAxis(s[d],p*d)),l[d].crossVectors(s[d],i[d])}return{tangents:s,normals:i,binormals:l}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},H4=class extends m2{constructor(t=0,e=0,c=1,s=1,i=0,l=Math.PI*2,r=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=c,this.yRadius=s,this.aStartAngle=i,this.aEndAngle=l,this.aClockwise=r,this.aRotation=h}getPoint(t,e=new p1){let c=e,s=Math.PI*2,i=this.aEndAngle-this.aStartAngle,l=Math.abs(i)<Number.EPSILON;for(;i<0;)i+=s;for(;i>s;)i-=s;i<Number.EPSILON&&(l?i=0:i=s),this.aClockwise===!0&&!l&&(i===s?i=-s:i=i-s);let r=this.aStartAngle+t*i,h=this.aX+this.xRadius*Math.cos(r),n=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){let o=Math.cos(this.aRotation),u=Math.sin(this.aRotation),m=h-this.aX,p=n-this.aY;h=m*o-p*u+this.aX,n=m*u+p*o+this.aY}return c.set(h,n)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},G6=class extends H4{constructor(t,e,c,s,i,l){super(t,e,c,c,s,i,l),this.isArcCurve=!0,this.type="ArcCurve"}};function R9(){let a=0,t=0,e=0,c=0;function s(i,l,r,h){a=i,t=r,e=-3*i+3*l-2*r-h,c=2*i-2*l+r+h}return{initCatmullRom:function(i,l,r,h,n){s(l,r,n*(r-i),n*(h-l))},initNonuniformCatmullRom:function(i,l,r,h,n,o,u){let m=(l-i)/n-(r-i)/(n+o)+(r-l)/o,p=(r-l)/o-(h-l)/(o+u)+(h-r)/u;m*=o,p*=o,s(l,r,m,p)},calc:function(i){let l=i*i,r=l*i;return a+t*i+e*l+c*r}}}var H6=new j,$8=new R9,Q8=new R9,t9=new R9,U3=class extends m2{constructor(t=[],e=!1,c="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=c,this.tension=s}getPoint(t,e=new j){let c=e,s=this.points,i=s.length,l=(i-(this.closed?0:1))*t,r=Math.floor(l),h=l-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/i)+1)*i:h===0&&r===i-1&&(r=i-2,h=1);let n,o;this.closed||r>0?n=s[(r-1)%i]:(H6.subVectors(s[0],s[1]).add(s[0]),n=H6);let u=s[r%i],m=s[(r+1)%i];if(this.closed||r+2<i?o=s[(r+2)%i]:(H6.subVectors(s[i-1],s[i-2]).add(s[i-1]),o=H6),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(n.distanceToSquared(u),p),f=Math.pow(u.distanceToSquared(m),p),v=Math.pow(m.distanceToSquared(o),p);f<1e-4&&(f=1),d<1e-4&&(d=f),v<1e-4&&(v=f),$8.initNonuniformCatmullRom(n.x,u.x,m.x,o.x,d,f,v),Q8.initNonuniformCatmullRom(n.y,u.y,m.y,o.y,d,f,v),t9.initNonuniformCatmullRom(n.z,u.z,m.z,o.z,d,f,v)}else this.curveType==="catmullrom"&&($8.initCatmullRom(n.x,u.x,m.x,o.x,this.tension),Q8.initCatmullRom(n.y,u.y,m.y,o.y,this.tension),t9.initCatmullRom(n.z,u.z,m.z,o.z,this.tension));return c.set($8.calc(h),Q8.calc(h),t9.calc(h)),c}copy(t){super.copy(t),this.points=[];for(let e=0,c=t.points.length;e<c;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,c=this.points.length;e<c;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,c=t.points.length;e<c;e++){let s=t.points[e];this.points.push(new j().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function he(a,t,e,c,s){let i=(c-t)*.5,l=(s-e)*.5,r=a*a,h=a*r;return(2*e-2*c+i+l)*h+(-3*e+3*c-2*i-l)*r+i*a+e}function ys(a,t){let e=1-a;return e*e*t}function Cs(a,t){return 2*(1-a)*a*t}function As(a,t){return a*a*t}function u5(a,t,e,c){return ys(a,t)+Cs(a,e)+As(a,c)}function Ls(a,t){let e=1-a;return e*e*e*t}function Ss(a,t){let e=1-a;return 3*e*e*a*t}function _s(a,t){return 3*(1-a)*a*a*t}function Hs(a,t){return a*a*a*t}function m5(a,t,e,c,s){return Ls(a,t)+Ss(a,e)+_s(a,c)+Hs(a,s)}var _5=class extends m2{constructor(t=new p1,e=new p1,c=new p1,s=new p1){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=c,this.v3=s}getPoint(t,e=new p1){let c=e,s=this.v0,i=this.v1,l=this.v2,r=this.v3;return c.set(m5(t,s.x,i.x,l.x,r.x),m5(t,s.y,i.y,l.y,r.y)),c}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},q6=class extends m2{constructor(t=new j,e=new j,c=new j,s=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=c,this.v3=s}getPoint(t,e=new j){let c=e,s=this.v0,i=this.v1,l=this.v2,r=this.v3;return c.set(m5(t,s.x,i.x,l.x,r.x),m5(t,s.y,i.y,l.y,r.y),m5(t,s.z,i.z,l.z,r.z)),c}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},H5=class extends m2{constructor(t=new p1,e=new p1){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new p1){let c=e;return t===1?c.copy(this.v2):(c.copy(this.v2).sub(this.v1),c.multiplyScalar(t).add(this.v1)),c}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new p1){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},W6=class extends m2{constructor(t=new j,e=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new j){let c=e;return t===1?c.copy(this.v2):(c.copy(this.v2).sub(this.v1),c.multiplyScalar(t).add(this.v1)),c}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new j){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},V5=class extends m2{constructor(t=new p1,e=new p1,c=new p1){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=c}getPoint(t,e=new p1){let c=e,s=this.v0,i=this.v1,l=this.v2;return c.set(u5(t,s.x,i.x,l.x),u5(t,s.y,i.y,l.y)),c}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},j6=class extends m2{constructor(t=new j,e=new j,c=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=c}getPoint(t,e=new j){let c=e,s=this.v0,i=this.v1,l=this.v2;return c.set(u5(t,s.x,i.x,l.x),u5(t,s.y,i.y,l.y),u5(t,s.z,i.z,l.z)),c}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},E5=class extends m2{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new p1){let c=e,s=this.points,i=(s.length-1)*t,l=Math.floor(i),r=i-l,h=s[l===0?l:l-1],n=s[l],o=s[l>s.length-2?s.length-1:l+1],u=s[l>s.length-3?s.length-1:l+2];return c.set(he(r,h.x,n.x,o.x,u.x),he(r,h.y,n.y,o.y,u.y)),c}copy(t){super.copy(t),this.points=[];for(let e=0,c=t.points.length;e<c;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,c=this.points.length;e<c;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,c=t.points.length;e<c;e++){let s=t.points[e];this.points.push(new p1().fromArray(s))}return this}},r9=Object.freeze({__proto__:null,ArcCurve:G6,CatmullRomCurve3:U3,CubicBezierCurve:_5,CubicBezierCurve3:q6,EllipseCurve:H4,LineCurve:H5,LineCurve3:W6,QuadraticBezierCurve:V5,QuadraticBezierCurve3:j6,SplineCurve:E5}),X6=class extends m2{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let c=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new r9[c](e,t))}return this}getPoint(t,e){let c=t*this.getLength(),s=this.getCurveLengths(),i=0;for(;i<s.length;){if(s[i]>=c){let l=s[i]-c,r=this.curves[i],h=r.getLength(),n=h===0?0:1-l/h;return r.getPointAt(n,e)}i++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let c=0,s=this.curves.length;c<s;c++)e+=this.curves[c].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let c=0;c<=t;c++)e.push(this.getPoint(c/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],c;for(let s=0,i=this.curves;s<i.length;s++){let l=i[s],r=l.isEllipseCurve?t*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?t*l.points.length:t,h=l.getPoints(r);for(let n=0;n<h.length;n++){let o=h[n];c&&c.equals(o)||(e.push(o),c=o)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,c=t.curves.length;e<c;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,c=this.curves.length;e<c;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,c=t.curves.length;e<c;e++){let s=t.curves[e];this.curves.push(new r9[s.type]().fromJSON(s))}return this}},N2=class extends X6{constructor(t){super(),this.type="Path",this.currentPoint=new p1,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,c=t.length;e<c;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let c=new H5(this.currentPoint.clone(),new p1(t,e));return this.curves.push(c),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,c,s){let i=new V5(this.currentPoint.clone(),new p1(t,e),new p1(c,s));return this.curves.push(i),this.currentPoint.set(c,s),this}bezierCurveTo(t,e,c,s,i,l){let r=new _5(this.currentPoint.clone(),new p1(t,e),new p1(c,s),new p1(i,l));return this.curves.push(r),this.currentPoint.set(i,l),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),c=new E5(e);return this.curves.push(c),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,c,s,i,l){let r=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+r,e+h,c,s,i,l),this}absarc(t,e,c,s,i,l){return this.absellipse(t,e,c,c,s,i,l),this}ellipse(t,e,c,s,i,l,r,h){let n=this.currentPoint.x,o=this.currentPoint.y;return this.absellipse(t+n,e+o,c,s,i,l,r,h),this}absellipse(t,e,c,s,i,l,r,h){let n=new H4(t,e,c,s,i,l,r,h);if(this.curves.length>0){let u=n.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(n);let o=n.getPoint(1);return this.currentPoint.copy(o),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},x2=class extends N2{constructor(t){super(t),this.uuid=R4(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let c=0,s=this.holes.length;c<s;c++)e[c]=this.holes[c].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,c=t.holes.length;e<c;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,c=this.holes.length;e<c;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,c=t.holes.length;e<c;e++){let s=t.holes[e];this.holes.push(new N2().fromJSON(s))}return this}};function Vs(a,t,e=2){let c=t&&t.length,s=c?t[0]*e:a.length,i=na(a,0,s,e,!0),l=[];if(!i||i.next===i.prev)return l;let r,h,n;if(c&&(i=Zs(a,t,i,e)),a.length>80*e){r=1/0,h=1/0;let o=-1/0,u=-1/0;for(let m=e;m<s;m+=e){let p=a[m],d=a[m+1];p<r&&(r=p),d<h&&(h=d),p>o&&(o=p),d>u&&(u=d)}n=Math.max(o-r,u-h),n=n!==0?32767/n:0}return k5(i,l,e,r,h,n,0),l}function na(a,t,e,c,s){let i;if(s===Ws(a,t,e,c)>0)for(let l=t;l<e;l+=c)i=oe(l/c|0,a[l],a[l+1],i);else for(let l=e-c;l>=t;l-=c)i=oe(l/c|0,a[l],a[l+1],i);return i&&V4(i,i.next)&&(F5(i),i=i.next),i}function G3(a,t){if(!a)return a;t||(t=a);let e=a,c;do if(c=!1,!e.steiner&&(V4(e,e.next)||C0(e.prev,e,e.next)===0)){if(F5(e),e=t=e.prev,e===e.next)break;c=!0}else e=e.next;while(c||e!==t);return t}function k5(a,t,e,c,s,i,l){if(!a)return;!l&&i&&Is(a,c,s,i);let r=a;for(;a.prev!==a.next;){let h=a.prev,n=a.next;if(i?ks(a,c,s,i):Es(a)){t.push(h.i,a.i,n.i),F5(a),a=n.next,r=n.next;continue}if(a=n,a===r){l?l===1?(a=Ts(G3(a),t),k5(a,t,e,c,s,i,2)):l===2&&Fs(a,t,e,c,s,i):k5(G3(a),t,e,c,s,i,1);break}}}function Es(a){let t=a.prev,e=a,c=a.next;if(C0(t,e,c)>=0)return!1;let s=t.x,i=e.x,l=c.x,r=t.y,h=e.y,n=c.y,o=Math.min(s,i,l),u=Math.min(r,h,n),m=Math.max(s,i,l),p=Math.max(r,h,n),d=c.next;for(;d!==t;){if(d.x>=o&&d.x<=m&&d.y>=u&&d.y<=p&&o5(s,r,i,h,l,n,d.x,d.y)&&C0(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function ks(a,t,e,c){let s=a.prev,i=a,l=a.next;if(C0(s,i,l)>=0)return!1;let r=s.x,h=i.x,n=l.x,o=s.y,u=i.y,m=l.y,p=Math.min(r,h,n),d=Math.min(o,u,m),f=Math.max(r,h,n),v=Math.max(o,u,m),g=n9(p,d,t,e,c),x=n9(f,v,t,e,c),b=a.prevZ,z=a.nextZ;for(;b&&b.z>=g&&z&&z.z<=x;){if(b.x>=p&&b.x<=f&&b.y>=d&&b.y<=v&&b!==s&&b!==l&&o5(r,o,h,u,n,m,b.x,b.y)&&C0(b.prev,b,b.next)>=0||(b=b.prevZ,z.x>=p&&z.x<=f&&z.y>=d&&z.y<=v&&z!==s&&z!==l&&o5(r,o,h,u,n,m,z.x,z.y)&&C0(z.prev,z,z.next)>=0))return!1;z=z.nextZ}for(;b&&b.z>=g;){if(b.x>=p&&b.x<=f&&b.y>=d&&b.y<=v&&b!==s&&b!==l&&o5(r,o,h,u,n,m,b.x,b.y)&&C0(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;z&&z.z<=x;){if(z.x>=p&&z.x<=f&&z.y>=d&&z.y<=v&&z!==s&&z!==l&&o5(r,o,h,u,n,m,z.x,z.y)&&C0(z.prev,z,z.next)>=0)return!1;z=z.nextZ}return!0}function Ts(a,t){let e=a;do{let c=e.prev,s=e.next.next;!V4(c,s)&&oa(c,e,e.next,s)&&T5(c,s)&&T5(s,c)&&(t.push(c.i,e.i,s.i),F5(e),F5(e.next),e=a=s),e=e.next}while(e!==a);return G3(e)}function Fs(a,t,e,c,s,i){let l=a;do{let r=l.next.next;for(;r!==l.prev;){if(l.i!==r.i&&Us(l,r)){let h=ua(l,r);l=G3(l,l.next),h=G3(h,h.next),k5(l,t,e,c,s,i,0),k5(h,t,e,c,s,i,0);return}r=r.next}l=l.next}while(l!==a)}function Zs(a,t,e,c){let s=[];for(let i=0,l=t.length;i<l;i++){let r=t[i]*c,h=i<l-1?t[i+1]*c:a.length,n=na(a,r,h,c,!1);n===n.next&&(n.steiner=!0),s.push(Os(n))}s.sort(Rs);for(let i=0;i<s.length;i++)e=Ps(s[i],e);return e}function Rs(a,t){let e=a.x-t.x;if(e===0&&(e=a.y-t.y,e===0)){let c=(a.next.y-a.y)/(a.next.x-a.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=c-s}return e}function Ps(a,t){let e=Ds(a,t);if(!e)return t;let c=ua(e,a);return G3(c,c.next),G3(e,e.next)}function Ds(a,t){let e=t,c=a.x,s=a.y,i=-1/0,l;if(V4(a,e))return e;do{if(V4(a,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=c&&u>i&&(i=u,l=e.x<e.next.x?e:e.next,u===c))return l}e=e.next}while(e!==t);if(!l)return null;let r=l,h=l.x,n=l.y,o=1/0;e=l;do{if(c>=e.x&&e.x>=h&&c!==e.x&&ha(s<n?c:i,s,h,n,s<n?i:c,s,e.x,e.y)){let u=Math.abs(s-e.y)/(c-e.x);T5(e,a)&&(u<o||u===o&&(e.x>l.x||e.x===l.x&&Bs(l,e)))&&(l=e,o=u)}e=e.next}while(e!==r);return l}function Bs(a,t){return C0(a.prev,a,t.prev)<0&&C0(t.next,a,a.next)<0}function Is(a,t,e,c){let s=a;do s.z===0&&(s.z=n9(s.x,s.y,t,e,c)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==a);s.prevZ.nextZ=null,s.prevZ=null,Ns(s)}function Ns(a){let t,e=1;do{let c=a,s;a=null;let i=null;for(t=0;c;){t++;let l=c,r=0;for(let n=0;n<e&&(r++,l=l.nextZ,!!l);n++);let h=e;for(;r>0||h>0&&l;)r!==0&&(h===0||!l||c.z<=l.z)?(s=c,c=c.nextZ,r--):(s=l,l=l.nextZ,h--),i?i.nextZ=s:a=s,s.prevZ=i,i=s;c=l}i.nextZ=null,e*=2}while(t>1);return a}function n9(a,t,e,c,s){return a=(a-e)*s|0,t=(t-c)*s|0,a=(a|a<<8)&16711935,a=(a|a<<4)&252645135,a=(a|a<<2)&858993459,a=(a|a<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,a|t<<1}function Os(a){let t=a,e=a;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==a);return e}function ha(a,t,e,c,s,i,l,r){return(s-l)*(t-r)>=(a-l)*(i-r)&&(a-l)*(c-r)>=(e-l)*(t-r)&&(e-l)*(i-r)>=(s-l)*(c-r)}function o5(a,t,e,c,s,i,l,r){return!(a===l&&t===r)&&ha(a,t,e,c,s,i,l,r)}function Us(a,t){return a.next.i!==t.i&&a.prev.i!==t.i&&!Gs(a,t)&&(T5(a,t)&&T5(t,a)&&qs(a,t)&&(C0(a.prev,a,t.prev)||C0(a,t.prev,t))||V4(a,t)&&C0(a.prev,a,a.next)>0&&C0(t.prev,t,t.next)>0)}function C0(a,t,e){return(t.y-a.y)*(e.x-t.x)-(t.x-a.x)*(e.y-t.y)}function V4(a,t){return a.x===t.x&&a.y===t.y}function oa(a,t,e,c){let s=E6(C0(a,t,e)),i=E6(C0(a,t,c)),l=E6(C0(e,c,a)),r=E6(C0(e,c,t));return!!(s!==i&&l!==r||s===0&&V6(a,e,t)||i===0&&V6(a,c,t)||l===0&&V6(e,a,c)||r===0&&V6(e,t,c))}function V6(a,t,e){return t.x<=Math.max(a.x,e.x)&&t.x>=Math.min(a.x,e.x)&&t.y<=Math.max(a.y,e.y)&&t.y>=Math.min(a.y,e.y)}function E6(a){return a>0?1:a<0?-1:0}function Gs(a,t){let e=a;do{if(e.i!==a.i&&e.next.i!==a.i&&e.i!==t.i&&e.next.i!==t.i&&oa(e,e.next,a,t))return!0;e=e.next}while(e!==a);return!1}function T5(a,t){return C0(a.prev,a,a.next)<0?C0(a,t,a.next)>=0&&C0(a,a.prev,t)>=0:C0(a,t,a.prev)<0||C0(a,a.next,t)<0}function qs(a,t){let e=a,c=!1,s=(a.x+t.x)/2,i=(a.y+t.y)/2;do e.y>i!=e.next.y>i&&e.next.y!==e.y&&s<(e.next.x-e.x)*(i-e.y)/(e.next.y-e.y)+e.x&&(c=!c),e=e.next;while(e!==a);return c}function ua(a,t){let e=h9(a.i,a.x,a.y),c=h9(t.i,t.x,t.y),s=a.next,i=t.prev;return a.next=t,t.prev=a,e.next=s,s.prev=e,c.next=e,e.prev=c,i.next=c,c.prev=i,c}function oe(a,t,e,c){let s=h9(a,t,e);return c?(s.next=c.next,s.prev=c,c.next.prev=s,c.next=s):(s.prev=s,s.next=s),s}function F5(a){a.next.prev=a.prev,a.prev.next=a.next,a.prevZ&&(a.prevZ.nextZ=a.nextZ),a.nextZ&&(a.nextZ.prevZ=a.prevZ)}function h9(a,t,e){return{i:a,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ws(a,t,e,c){let s=0;for(let i=t,l=e-c;i<e;i+=c)s+=(a[l]-a[i])*(a[i+1]+a[l+1]),l=i;return s}var o9=class{static triangulate(t,e,c=2){return Vs(t,e,c)}},o2=class a{static area(t){let e=t.length,c=0;for(let s=e-1,i=0;i<e;s=i++)c+=t[s].x*t[i].y-t[i].x*t[s].y;return c*.5}static isClockWise(t){return a.area(t)<0}static triangulateShape(t,e){let c=[],s=[],i=[];ue(t),me(c,t);let l=t.length;e.forEach(ue);for(let h=0;h<e.length;h++)s.push(l),l+=e[h].length,me(c,e[h]);let r=o9.triangulate(c,s);for(let h=0;h<r.length;h+=3)i.push(r.slice(h,h+3));return i}};function ue(a){let t=a.length;t>2&&a[t-1].equals(a[0])&&a.pop()}function me(a,t){for(let e=0;e<t.length;e++)a.push(t[e].x),a.push(t[e].y)}var Z5=class a extends F0{constructor(t=new x2([new p1(.5,.5),new p1(-.5,.5),new p1(-.5,-.5),new p1(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let c=this,s=[],i=[];for(let r=0,h=t.length;r<h;r++){let n=t[r];l(n)}this.setAttribute("position",new n0(s,3)),this.setAttribute("uv",new n0(i,2)),this.computeVertexNormals();function l(r){let h=[],n=e.curveSegments!==void 0?e.curveSegments:12,o=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,f=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:js,b,z=!1,L,S,V,F;g&&(b=g.getSpacedPoints(o),z=!0,m=!1,L=g.computeFrenetFrames(o,!1),S=new j,V=new j,F=new j),m||(v=0,p=0,d=0,f=0);let w=r.extractPoints(n),y=w.shape,R=w.holes;if(!o2.isClockWise(y)){y=y.reverse();for(let O=0,G=R.length;O<G;O++){let K=R[O];o2.isClockWise(K)&&(R[O]=K.reverse())}}function U(O){let K=10000000000000001e-36,X=O[0];for(let P=1;P<=O.length;P++){let k=P%O.length,_=O[k],c1=_.x-X.x,o1=_.y-X.y,H=c1*c1+o1*o1,M=Math.max(Math.abs(_.x),Math.abs(_.y),Math.abs(X.x),Math.abs(X.y)),N=K*M*M;if(H<=N){O.splice(k,1),P--;continue}X=_}}U(y),R.forEach(U);let W=R.length,J=y;for(let O=0;O<W;O++){let G=R[O];y=y.concat(G)}function a1(O,G,K){return G||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(G,K)}let l1=y.length;function D(O,G,K){let X,P,k,_=O.x-G.x,c1=O.y-G.y,o1=K.x-O.x,H=K.y-O.y,M=_*_+c1*c1,N=_*H-c1*o1;if(Math.abs(N)>Number.EPSILON){let i1=Math.sqrt(M),u1=Math.sqrt(o1*o1+H*H),t1=G.x-c1/i1,L1=G.y+_/i1,x1=K.x-H/u1,k1=K.y+o1/u1,Z1=((x1-t1)*H-(k1-L1)*o1)/(_*H-c1*o1);X=t1+_*Z1-O.x,P=L1+c1*Z1-O.y;let M1=X*X+P*P;if(M1<=2)return new p1(X,P);k=Math.sqrt(M1/2)}else{let i1=!1;_>Number.EPSILON?o1>Number.EPSILON&&(i1=!0):_<-Number.EPSILON?o1<-Number.EPSILON&&(i1=!0):Math.sign(c1)===Math.sign(H)&&(i1=!0),i1?(X=-c1,P=_,k=Math.sqrt(M)):(X=_,P=c1,k=Math.sqrt(M/2))}return new p1(X/k,P/k)}let z1=[];for(let O=0,G=J.length,K=G-1,X=O+1;O<G;O++,K++,X++)K===G&&(K=0),X===G&&(X=0),z1[O]=D(J[O],J[K],J[X]);let w1=[],S1,F1=z1.concat();for(let O=0,G=W;O<G;O++){let K=R[O];S1=[];for(let X=0,P=K.length,k=P-1,_=X+1;X<P;X++,k++,_++)k===P&&(k=0),_===P&&(_=0),S1[X]=D(K[X],K[k],K[_]);w1.push(S1),F1=F1.concat(S1)}let $1;if(v===0)$1=o2.triangulateShape(J,R);else{let O=[],G=[];for(let K=0;K<v;K++){let X=K/v,P=p*Math.cos(X*Math.PI/2),k=d*Math.sin(X*Math.PI/2)+f;for(let _=0,c1=J.length;_<c1;_++){let o1=a1(J[_],z1[_],k);s1(o1.x,o1.y,-P),X===0&&O.push(o1)}for(let _=0,c1=W;_<c1;_++){let o1=R[_];S1=w1[_];let H=[];for(let M=0,N=o1.length;M<N;M++){let i1=a1(o1[M],S1[M],k);s1(i1.x,i1.y,-P),X===0&&H.push(i1)}X===0&&G.push(H)}}$1=o2.triangulateShape(O,G)}let $=$1.length,I=d+f;for(let O=0;O<l1;O++){let G=m?a1(y[O],F1[O],I):y[O];z?(V.copy(L.normals[0]).multiplyScalar(G.x),S.copy(L.binormals[0]).multiplyScalar(G.y),F.copy(b[0]).add(V).add(S),s1(F.x,F.y,F.z)):s1(G.x,G.y,0)}for(let O=1;O<=o;O++)for(let G=0;G<l1;G++){let K=m?a1(y[G],F1[G],I):y[G];z?(V.copy(L.normals[O]).multiplyScalar(K.x),S.copy(L.binormals[O]).multiplyScalar(K.y),F.copy(b[O]).add(V).add(S),s1(F.x,F.y,F.z)):s1(K.x,K.y,u/o*O)}for(let O=v-1;O>=0;O--){let G=O/v,K=p*Math.cos(G*Math.PI/2),X=d*Math.sin(G*Math.PI/2)+f;for(let P=0,k=J.length;P<k;P++){let _=a1(J[P],z1[P],X);s1(_.x,_.y,u+K)}for(let P=0,k=R.length;P<k;P++){let _=R[P];S1=w1[P];for(let c1=0,o1=_.length;c1<o1;c1++){let H=a1(_[c1],S1[c1],X);z?s1(H.x,H.y+b[o-1].y,b[o-1].x+K):s1(H.x,H.y,u+K)}}}A(),C();function A(){let O=s.length/3;if(m){let G=0,K=l1*G;for(let X=0;X<$;X++){let P=$1[X];q(P[2]+K,P[1]+K,P[0]+K)}G=o+v*2,K=l1*G;for(let X=0;X<$;X++){let P=$1[X];q(P[0]+K,P[1]+K,P[2]+K)}}else{for(let G=0;G<$;G++){let K=$1[G];q(K[2],K[1],K[0])}for(let G=0;G<$;G++){let K=$1[G];q(K[0]+l1*o,K[1]+l1*o,K[2]+l1*o)}}c.addGroup(O,s.length/3-O,0)}function C(){let O=s.length/3,G=0;Q(J,G),G+=J.length;for(let K=0,X=R.length;K<X;K++){let P=R[K];Q(P,G),G+=P.length}c.addGroup(O,s.length/3-O,1)}function Q(O,G){let K=O.length;for(;--K>=0;){let X=K,P=K-1;P<0&&(P=O.length-1);for(let k=0,_=o+v*2;k<_;k++){let c1=l1*k,o1=l1*(k+1),H=G+X+c1,M=G+P+c1,N=G+P+o1,i1=G+X+o1;m1(H,M,N,i1)}}}function s1(O,G,K){h.push(O),h.push(G),h.push(K)}function q(O,G,K){d1(O),d1(G),d1(K);let X=s.length/3,P=x.generateTopUV(c,s,X-3,X-2,X-1);T(P[0]),T(P[1]),T(P[2])}function m1(O,G,K,X){d1(O),d1(G),d1(X),d1(G),d1(K),d1(X);let P=s.length/3,k=x.generateSideWallUV(c,s,P-6,P-3,P-2,P-1);T(k[0]),T(k[1]),T(k[3]),T(k[1]),T(k[2]),T(k[3])}function d1(O){s.push(h[O*3+0]),s.push(h[O*3+1]),s.push(h[O*3+2])}function T(O){i.push(O.x),i.push(O.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,c=this.parameters.options;return Xs(e,c,t)}static fromJSON(t,e){let c=[];for(let i=0,l=t.shapes.length;i<l;i++){let r=e[t.shapes[i]];c.push(r)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new r9[s.type]().fromJSON(s)),new a(c,t.options)}},js={generateTopUV:function(a,t,e,c,s){let i=t[e*3],l=t[e*3+1],r=t[c*3],h=t[c*3+1],n=t[s*3],o=t[s*3+1];return[new p1(i,l),new p1(r,h),new p1(n,o)]},generateSideWallUV:function(a,t,e,c,s,i){let l=t[e*3],r=t[e*3+1],h=t[e*3+2],n=t[c*3],o=t[c*3+1],u=t[c*3+2],m=t[s*3],p=t[s*3+1],d=t[s*3+2],f=t[i*3],v=t[i*3+1],g=t[i*3+2];return Math.abs(r-o)<Math.abs(l-n)?[new p1(l,1-h),new p1(n,1-u),new p1(m,1-d),new p1(f,1-g)]:[new p1(r,1-h),new p1(o,1-u),new p1(p,1-d),new p1(v,1-g)]}};function Xs(a,t,e){if(e.shapes=[],Array.isArray(a))for(let c=0,s=a.length;c<s;c++){let i=a[c];e.shapes.push(i.uuid)}else e.shapes.push(a.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var p2=class a extends F0{constructor(t=1,e=1,c=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:c,heightSegments:s};let i=t/2,l=e/2,r=Math.floor(c),h=Math.floor(s),n=r+1,o=h+1,u=t/r,m=e/h,p=[],d=[],f=[],v=[];for(let g=0;g<o;g++){let x=g*m-l;for(let b=0;b<n;b++){let z=b*u-i;d.push(z,-x,0),f.push(0,0,1),v.push(b/r),v.push(1-g/h)}}for(let g=0;g<h;g++)for(let x=0;x<r;x++){let b=x+n*g,z=x+n*(g+1),L=x+1+n*(g+1),S=x+1+n*g;p.push(b,z,S),p.push(z,L,S)}this.setIndex(p),this.setAttribute("position",new n0(d,3)),this.setAttribute("normal",new n0(f,3)),this.setAttribute("uv",new n0(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.width,t.height,t.widthSegments,t.heightSegments)}},V2=class a extends F0{constructor(t=.5,e=1,c=32,s=1,i=0,l=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:c,phiSegments:s,thetaStart:i,thetaLength:l},c=Math.max(3,c),s=Math.max(1,s);let r=[],h=[],n=[],o=[],u=t,m=(e-t)/s,p=new j,d=new p1;for(let f=0;f<=s;f++){for(let v=0;v<=c;v++){let g=i+v/c*l;p.x=u*Math.cos(g),p.y=u*Math.sin(g),h.push(p.x,p.y,p.z),n.push(0,0,1),d.x=(p.x/e+1)/2,d.y=(p.y/e+1)/2,o.push(d.x,d.y)}u+=m}for(let f=0;f<s;f++){let v=f*(c+1);for(let g=0;g<c;g++){let x=g+v,b=x,z=x+c+1,L=x+c+2,S=x+1;r.push(b,z,S),r.push(z,L,S)}}this.setIndex(r),this.setAttribute("position",new n0(h,3)),this.setAttribute("normal",new n0(n,3)),this.setAttribute("uv",new n0(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},R5=class a extends F0{constructor(t=new x2([new p1(0,.5),new p1(-.5,-.5),new p1(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let c=[],s=[],i=[],l=[],r=0,h=0;if(Array.isArray(t)===!1)n(t);else for(let o=0;o<t.length;o++)n(t[o]),this.addGroup(r,h,o),r+=h,h=0;this.setIndex(c),this.setAttribute("position",new n0(s,3)),this.setAttribute("normal",new n0(i,3)),this.setAttribute("uv",new n0(l,2));function n(o){let u=s.length/3,m=o.extractPoints(e),p=m.shape,d=m.holes;o2.isClockWise(p)===!1&&(p=p.reverse());for(let v=0,g=d.length;v<g;v++){let x=d[v];o2.isClockWise(x)===!0&&(d[v]=x.reverse())}let f=o2.triangulateShape(p,d);for(let v=0,g=d.length;v<g;v++){let x=d[v];p=p.concat(x)}for(let v=0,g=p.length;v<g;v++){let x=p[v];s.push(x.x,x.y,0),i.push(0,0,1),l.push(x.x,x.y)}for(let v=0,g=f.length;v<g;v++){let x=f[v],b=x[0]+u,z=x[1]+u,L=x[2]+u;c.push(b,z,L),h+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Ys(e,t)}static fromJSON(t,e){let c=[];for(let s=0,i=t.shapes.length;s<i;s++){let l=e[t.shapes[s]];c.push(l)}return new a(c,t.curveSegments)}};function Ys(a,t){if(t.shapes=[],Array.isArray(a))for(let e=0,c=a.length;e<c;e++){let s=a[e];t.shapes.push(s.uuid)}else t.shapes.push(a.uuid);return t}var P5=class a extends F0{constructor(t=1,e=32,c=16,s=0,i=Math.PI*2,l=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:c,phiStart:s,phiLength:i,thetaStart:l,thetaLength:r},e=Math.max(3,Math.floor(e)),c=Math.max(2,Math.floor(c));let h=Math.min(l+r,Math.PI),n=0,o=[],u=new j,m=new j,p=[],d=[],f=[],v=[];for(let g=0;g<=c;g++){let x=[],b=g/c,z=0;g===0&&l===0?z=.5/e:g===c&&h===Math.PI&&(z=-.5/e);for(let L=0;L<=e;L++){let S=L/e;u.x=-t*Math.cos(s+S*i)*Math.sin(l+b*r),u.y=t*Math.cos(l+b*r),u.z=t*Math.sin(s+S*i)*Math.sin(l+b*r),d.push(u.x,u.y,u.z),m.copy(u).normalize(),f.push(m.x,m.y,m.z),v.push(S+z,1-b),x.push(n++)}o.push(x)}for(let g=0;g<c;g++)for(let x=0;x<e;x++){let b=o[g][x+1],z=o[g][x],L=o[g+1][x],S=o[g+1][x+1];(g!==0||l>0)&&p.push(b,z,S),(g!==c-1||h<Math.PI)&&p.push(z,L,S)}this.setIndex(p),this.setAttribute("position",new n0(d,3)),this.setAttribute("normal",new n0(f,3)),this.setAttribute("uv",new n0(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var O2=class extends L3{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new J1(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J1(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=E9,this.normalScale=new p1(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _2,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},U2=class extends O2{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new p1(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return s0(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new J1(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new J1(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new J1(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Y6=class extends L3{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xe,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},K6=class extends L3{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function k6(a,t){return!a||a.constructor===t?a:typeof t.BYTES_PER_ELEMENT=="number"?new t(a):Array.prototype.slice.call(a)}function Ks(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}var q3=class{constructor(t,e,c,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(c),this.sampleValues=e,this.valueSize=c,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,c=this._cachedIndex,s=e[c],i=e[c-1];a:{t:{let l;e:{c:if(!(t<s)){for(let r=c+2;;){if(s===void 0){if(t<i)break c;return c=e.length,this._cachedIndex=c,this.copySampleValue_(c-1)}if(c===r)break;if(i=s,s=e[++c],t<s)break t}l=e.length;break e}if(!(t>=i)){let r=e[1];t<r&&(c=2,i=r);for(let h=c-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(c===h)break;if(s=i,i=e[--c-1],t>=i)break t}l=c,c=0;break e}break a}for(;c<l;){let r=c+l>>>1;t<e[r]?l=r:c=r+1}if(s=e[c],i=e[c-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return c=e.length,this._cachedIndex=c,this.copySampleValue_(c-1)}this._cachedIndex=c,this.intervalChanged_(c,i,s)}return this.interpolate_(c,i,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,c=this.sampleValues,s=this.valueSize,i=t*s;for(let l=0;l!==s;++l)e[l]=c[i+l];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},J6=class extends q3{constructor(t,e,c,s){super(t,e,c,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:a9,endingEnd:a9}}intervalChanged_(t,e,c){let s=this.parameterPositions,i=t-2,l=t+1,r=s[i],h=s[l];if(r===void 0)switch(this.getSettings_().endingStart){case c9:i=t,r=2*e-c;break;case s9:i=s.length-2,r=e+s[i]-s[i+1];break;default:i=t,r=c}if(h===void 0)switch(this.getSettings_().endingEnd){case c9:l=t,h=2*c-e;break;case s9:l=1,h=c+s[1]-s[0];break;default:l=t-1,h=e}let n=(c-e)*.5,o=this.valueSize;this._weightPrev=n/(e-r),this._weightNext=n/(h-c),this._offsetPrev=i*o,this._offsetNext=l*o}interpolate_(t,e,c,s){let i=this.resultBuffer,l=this.sampleValues,r=this.valueSize,h=t*r,n=h-r,o=this._offsetPrev,u=this._offsetNext,m=this._weightPrev,p=this._weightNext,d=(c-e)/(s-e),f=d*d,v=f*d,g=-m*v+2*m*f-m*d,x=(1+m)*v+(-1.5-2*m)*f+(-.5+m)*d+1,b=(-1-p)*v+(1.5+p)*f+.5*d,z=p*v-p*f;for(let L=0;L!==r;++L)i[L]=g*l[o+L]+x*l[n+L]+b*l[h+L]+z*l[u+L];return i}},$6=class extends q3{constructor(t,e,c,s){super(t,e,c,s)}interpolate_(t,e,c,s){let i=this.resultBuffer,l=this.sampleValues,r=this.valueSize,h=t*r,n=h-r,o=(c-e)/(s-e),u=1-o;for(let m=0;m!==r;++m)i[m]=l[n+m]*u+l[h+m]*o;return i}},Q6=class extends q3{constructor(t,e,c,s){super(t,e,c,s)}interpolate_(t){return this.copySampleValue_(t-1)}},g2=class{constructor(t,e,c,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=k6(e,this.TimeBufferType),this.values=k6(c,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,c;if(e.toJSON!==this.toJSON)c=e.toJSON(t);else{c={name:t.name,times:k6(t.times,Array),values:k6(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(c.interpolation=s)}return c.type=t.ValueTypeName,c}InterpolantFactoryMethodDiscrete(t){return new Q6(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $6(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new J6(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case p5:e=this.InterpolantFactoryMethodDiscrete;break;case P6:e=this.InterpolantFactoryMethodLinear;break;case T6:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let c="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(c);return console.warn("THREE.KeyframeTrack:",c),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return p5;case this.InterpolantFactoryMethodLinear:return P6;case this.InterpolantFactoryMethodSmooth:return T6}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let c=0,s=e.length;c!==s;++c)e[c]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let c=0,s=e.length;c!==s;++c)e[c]*=t}return this}trim(t,e){let c=this.times,s=c.length,i=0,l=s-1;for(;i!==s&&c[i]<t;)++i;for(;l!==-1&&c[l]>e;)--l;if(++l,i!==0||l!==s){i>=l&&(l=Math.max(l,1),i=l-1);let r=this.getValueSize();this.times=c.slice(i,l),this.values=this.values.slice(i*r,l*r)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let c=this.times,s=this.values,i=c.length;i===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let l=null;for(let r=0;r!==i;r++){let h=c[r];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,r,h),t=!1;break}if(l!==null&&l>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,r,h,l),t=!1;break}l=h}if(s!==void 0&&Ks(s))for(let r=0,h=s.length;r!==h;++r){let n=s[r];if(isNaN(n)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,r,n),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),c=this.getValueSize(),s=this.getInterpolation()===T6,i=t.length-1,l=1;for(let r=1;r<i;++r){let h=!1,n=t[r],o=t[r+1];if(n!==o&&(r!==1||n!==t[0]))if(s)h=!0;else{let u=r*c,m=u-c,p=u+c;for(let d=0;d!==c;++d){let f=e[u+d];if(f!==e[m+d]||f!==e[p+d]){h=!0;break}}}if(h){if(r!==l){t[l]=t[r];let u=r*c,m=l*c;for(let p=0;p!==c;++p)e[m+p]=e[u+p]}++l}}if(i>0){t[l]=t[i];for(let r=i*c,h=l*c,n=0;n!==c;++n)e[h+n]=e[r+n];++l}return l!==t.length?(this.times=t.slice(0,l),this.values=e.slice(0,l*c)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),c=this.constructor,s=new c(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};g2.prototype.ValueTypeName="";g2.prototype.TimeBufferType=Float32Array;g2.prototype.ValueBufferType=Float32Array;g2.prototype.DefaultInterpolation=P6;var _3=class extends g2{constructor(t,e,c){super(t,e,c)}};_3.prototype.ValueTypeName="bool";_3.prototype.ValueBufferType=Array;_3.prototype.DefaultInterpolation=p5;_3.prototype.InterpolantFactoryMethodLinear=void 0;_3.prototype.InterpolantFactoryMethodSmooth=void 0;var t7=class extends g2{constructor(t,e,c,s){super(t,e,c,s)}};t7.prototype.ValueTypeName="color";var e7=class extends g2{constructor(t,e,c,s){super(t,e,c,s)}};e7.prototype.ValueTypeName="number";var a7=class extends q3{constructor(t,e,c,s){super(t,e,c,s)}interpolate_(t,e,c,s){let i=this.resultBuffer,l=this.sampleValues,r=this.valueSize,h=(c-e)/(s-e),n=t*r;for(let o=n+r;n!==o;n+=4)r3.slerpFlat(i,0,l,n-r,l,n,h);return i}},D5=class extends g2{constructor(t,e,c,s){super(t,e,c,s)}InterpolantFactoryMethodLinear(t){return new a7(this.times,this.values,this.getValueSize(),t)}};D5.prototype.ValueTypeName="quaternion";D5.prototype.InterpolantFactoryMethodSmooth=void 0;var H3=class extends g2{constructor(t,e,c){super(t,e,c)}};H3.prototype.ValueTypeName="string";H3.prototype.ValueBufferType=Array;H3.prototype.DefaultInterpolation=p5;H3.prototype.InterpolantFactoryMethodLinear=void 0;H3.prototype.InterpolantFactoryMethodSmooth=void 0;var c7=class extends g2{constructor(t,e,c,s){super(t,e,c,s)}};c7.prototype.ValueTypeName="vector";var u9={enabled:!1,files:{},add:function(a,t){this.enabled!==!1&&(this.files[a]=t)},get:function(a){if(this.enabled!==!1)return this.files[a]},remove:function(a){delete this.files[a]},clear:function(){this.files={}}},s7=class{constructor(t,e,c){let s=this,i=!1,l=0,r=0,h,n=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=c,this.abortController=new AbortController,this.itemStart=function(o){r++,i===!1&&s.onStart!==void 0&&s.onStart(o,l,r),i=!0},this.itemEnd=function(o){l++,s.onProgress!==void 0&&s.onProgress(o,l,r),l===r&&(i=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(o){s.onError!==void 0&&s.onError(o)},this.resolveURL=function(o){return h?h(o):o},this.setURLModifier=function(o){return h=o,this},this.addHandler=function(o,u){return n.push(o,u),this},this.removeHandler=function(o){let u=n.indexOf(o);return u!==-1&&n.splice(u,2),this},this.getHandler=function(o){for(let u=0,m=n.length;u<m;u+=2){let p=n[u],d=n[u+1];if(p.global&&(p.lastIndex=0),p.test(o))return d}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ma=new s7,W3=class{constructor(t){this.manager=t!==void 0?t:ma,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let c=this;return new Promise(function(s,i){c.load(t,s,e,i)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};W3.DEFAULT_MATERIAL_NAME="__DEFAULT";var c3={},m9=class extends Error{constructor(t,e){super(t),this.response=e}},B5=class extends W3{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,c,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let i=u9.get(`file:${t}`);if(i!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(i),this.manager.itemEnd(t)},0),i;if(c3[t]!==void 0){c3[t].push({onLoad:e,onProgress:c,onError:s});return}c3[t]=[],c3[t].push({onLoad:e,onProgress:c,onError:s});let l=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),r=this.mimeType,h=this.responseType;fetch(l).then(n=>{if(n.status===200||n.status===0){if(n.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||n.body===void 0||n.body.getReader===void 0)return n;let o=c3[t],u=n.body.getReader(),m=n.headers.get("X-File-Size")||n.headers.get("Content-Length"),p=m?parseInt(m):0,d=p!==0,f=0,v=new ReadableStream({start(g){x();function x(){u.read().then(({done:b,value:z})=>{if(b)g.close();else{f+=z.byteLength;let L=new ProgressEvent("progress",{lengthComputable:d,loaded:f,total:p});for(let S=0,V=o.length;S<V;S++){let F=o[S];F.onProgress&&F.onProgress(L)}g.enqueue(z),x()}},b=>{g.error(b)})}}});return new Response(v)}else throw new m9(`fetch for "${n.url}" responded with ${n.status}: ${n.statusText}`,n)}).then(n=>{switch(h){case"arraybuffer":return n.arrayBuffer();case"blob":return n.blob();case"document":return n.text().then(o=>new DOMParser().parseFromString(o,r));case"json":return n.json();default:if(r==="")return n.text();{let u=/charset="?([^;"\s]*)"?/i.exec(r),m=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(m);return n.arrayBuffer().then(d=>p.decode(d))}}}).then(n=>{u9.add(`file:${t}`,n);let o=c3[t];delete c3[t];for(let u=0,m=o.length;u<m;u++){let p=o[u];p.onLoad&&p.onLoad(n)}}).catch(n=>{let o=c3[t];if(o===void 0)throw this.manager.itemError(t),n;delete c3[t];for(let u=0,m=o.length;u<m;u++){let p=o[u];p.onError&&p.onError(n)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var i7=class extends j0{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new J1(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var e9=new m0,pe=new j,ge=new j,p9=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new p1(512,512),this.mapType=k2,this.map=null,this.mapPass=null,this.matrix=new m0,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _4,this._frameExtents=new p1(1,1),this._viewportCount=1,this._viewports=[new A0(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,c=this.matrix;pe.setFromMatrixPosition(t.matrixWorld),e.position.copy(pe),ge.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ge),e.updateMatrixWorld(),e9.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(e9,e.coordinateSystem,e.reversedDepth),e.reversedDepth?c.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):c.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),c.multiply(e9)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var I5=class extends x5{constructor(t=-1,e=1,c=1,s=-1,i=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=c,this.bottom=s,this.near=i,this.far=l,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,c,s,i,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=c,this.view.offsetY=s,this.view.width=i,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),c=(this.right+this.left)/2,s=(this.top+this.bottom)/2,i=c-t,l=c+t,r=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let n=(this.right-this.left)/this.view.fullWidth/this.zoom,o=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=n*this.view.offsetX,l=i+n*this.view.width,r-=o*this.view.offsetY,h=r-o*this.view.height}this.projectionMatrix.makeOrthographic(i,l,r,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},g9=class extends p9{constructor(){super(new I5(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},E4=class extends i7{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(j0.DEFAULT_UP),this.updateMatrix(),this.target=new j0,this.shadow=new g9}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var l7=class extends I0{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var P9="\\[\\]\\.:\\/",Js=new RegExp("["+P9+"]","g"),D9="[^"+P9+"]",$s="[^"+P9.replace("\\.","")+"]",Qs=/((?:WC+[\/:])*)/.source.replace("WC",D9),ti=/(WCOD+)?/.source.replace("WCOD",$s),ei=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",D9),ai=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",D9),ci=new RegExp("^"+Qs+ti+ei+ai+"$"),si=["material","materials","bones","map"],v9=class{constructor(t,e,c){let s=c||x0.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let c=this._targetGroup.nCachedObjects_,s=this._bindings[c];s!==void 0&&s.getValue(t,e)}setValue(t,e){let c=this._bindings;for(let s=this._targetGroup.nCachedObjects_,i=c.length;s!==i;++s)c[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,c=t.length;e!==c;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,c=t.length;e!==c;++e)t[e].unbind()}},x0=class a{constructor(t,e,c){this.path=e,this.parsedPath=c||a.parseTrackName(e),this.node=a.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,c){return t&&t.isAnimationObjectGroup?new a.Composite(t,e,c):new a(t,e,c)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Js,"")}static parseTrackName(t){let e=ci.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let c={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=c.nodeName&&c.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let i=c.nodeName.substring(s+1);si.indexOf(i)!==-1&&(c.nodeName=c.nodeName.substring(0,s),c.objectName=i)}if(c.propertyName===null||c.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return c}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let c=t.skeleton.getBoneByName(e);if(c!==void 0)return c}if(t.children){let c=function(i){for(let l=0;l<i.length;l++){let r=i[l];if(r.name===e||r.uuid===e)return r;let h=c(r.children);if(h)return h}return null},s=c(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let c=this.resolvedProperty;for(let s=0,i=c.length;s!==i;++s)t[e++]=c[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let c=this.resolvedProperty;for(let s=0,i=c.length;s!==i;++s)c[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let c=this.resolvedProperty;for(let s=0,i=c.length;s!==i;++s)c[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let c=this.resolvedProperty;for(let s=0,i=c.length;s!==i;++s)c[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,c=e.objectName,s=e.propertyName,i=e.propertyIndex;if(t||(t=a.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(c){let n=e.objectIndex;switch(c){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let o=0;o<t.length;o++)if(t[o].name===n){n=o;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[c]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[c]}if(n!==void 0){if(t[n]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[n]}}let l=t[s];if(l===void 0){let n=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+n+"."+s+" but it wasn't found.",t);return}let r=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?r=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(i!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[i]!==void 0&&(i=t.morphTargetDictionary[i])}h=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=i}else l.fromArray!==void 0&&l.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(h=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};x0.Composite=v9;x0.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};x0.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};x0.prototype.GetterByBindingType=[x0.prototype._getValue_direct,x0.prototype._getValue_array,x0.prototype._getValue_arrayElement,x0.prototype._getValue_toArray];x0.prototype.SetterByBindingTypeAndVersioning=[[x0.prototype._setValue_direct,x0.prototype._setValue_direct_setNeedsUpdate,x0.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[x0.prototype._setValue_array,x0.prototype._setValue_array_setNeedsUpdate,x0.prototype._setValue_array_setMatrixWorldNeedsUpdate],[x0.prototype._setValue_arrayElement,x0.prototype._setValue_arrayElement_setNeedsUpdate,x0.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[x0.prototype._setValue_fromArray,x0.prototype._setValue_fromArray_setNeedsUpdate,x0.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Do=new Float32Array(1);var ve=new m0,N5=class{constructor(t,e,c=0,s=1/0){this.ray=new z5(t,e),this.near=c,this.far=s,this.camera=null,this.layers=new C4,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ve.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ve),this}intersectObject(t,e=!0,c=[]){return d9(t,this,c,e),c.sort(de),c}intersectObjects(t,e=!0,c=[]){for(let s=0,i=t.length;s<i;s++)d9(t[s],this,c,e);return c.sort(de),c}};function de(a,t){return a.distance-t.distance}function d9(a,t,e,c){let s=!0;if(a.layers.test(t.layers)&&a.raycast(t,e)===!1&&(s=!1),s===!0&&c===!0){let i=a.children;for(let l=0,r=i.length;l<r;l++)d9(i[l],t,e,!0)}}var fe=new p1,O5=class{constructor(t=new p1(1/0,1/0),e=new p1(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,c=t.length;e<c;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let c=fe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(c),this.max.copy(t).add(c),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fe).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var E2=class{constructor(){this.type="ShapePath",this.color=new J1,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new N2,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,c,s){return this.currentPath.quadraticCurveTo(t,e,c,s),this}bezierCurveTo(t,e,c,s,i,l){return this.currentPath.bezierCurveTo(t,e,c,s,i,l),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(g){let x=[];for(let b=0,z=g.length;b<z;b++){let L=g[b],S=new x2;S.curves=L.curves,x.push(S)}return x}function c(g,x){let b=x.length,z=!1;for(let L=b-1,S=0;S<b;L=S++){let V=x[L],F=x[S],w=F.x-V.x,y=F.y-V.y;if(Math.abs(y)>Number.EPSILON){if(y<0&&(V=x[S],w=-w,F=x[L],y=-y),g.y<V.y||g.y>F.y)continue;if(g.y===V.y){if(g.x===V.x)return!0}else{let R=y*(g.x-V.x)-w*(g.y-V.y);if(R===0)return!0;if(R<0)continue;z=!z}}else{if(g.y!==V.y)continue;if(F.x<=g.x&&g.x<=V.x||V.x<=g.x&&g.x<=F.x)return!0}}return z}let s=o2.isClockWise,i=this.subPaths;if(i.length===0)return[];let l,r,h,n=[];if(i.length===1)return r=i[0],h=new x2,h.curves=r.curves,n.push(h),n;let o=!s(i[0].getPoints());o=t?!o:o;let u=[],m=[],p=[],d=0,f;m[d]=void 0,p[d]=[];for(let g=0,x=i.length;g<x;g++)r=i[g],f=r.getPoints(),l=s(f),l=t?!l:l,l?(!o&&m[d]&&d++,m[d]={s:new x2,p:f},m[d].s.curves=r.curves,o&&d++,p[d]=[]):p[d].push({h:r,p:f[0]});if(!m[0])return e(i);if(m.length>1){let g=!1,x=0;for(let b=0,z=m.length;b<z;b++)u[b]=[];for(let b=0,z=m.length;b<z;b++){let L=p[b];for(let S=0;S<L.length;S++){let V=L[S],F=!0;for(let w=0;w<m.length;w++)c(V.p,m[w].p)&&(b!==w&&x++,F?(F=!1,u[w].push(V)):g=!0);F&&u[b].push(V)}}x>0&&g===!1&&(p=u)}let v;for(let g=0,x=m.length;g<x;g++){h=m[g].s,n.push(h),v=p[g];for(let b=0,z=v.length;b<z;b++)h.holes.push(v[b].h)}return n}};function B9(a,t,e,c){let s=ii(c);switch(e){case _9:return a*t;case x7:return a*t/s.components*s.byteLength;case w7:return a*t/s.components*s.byteLength;case V9:return a*t*2/s.components*s.byteLength;case y7:return a*t*2/s.components*s.byteLength;case H9:return a*t*3/s.components*s.byteLength;case a2:return a*t*4/s.components*s.byteLength;case C7:return a*t*4/s.components*s.byteLength;case q5:case W5:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case j5:case X5:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case L7:case _7:return Math.max(a,16)*Math.max(t,8)/4;case A7:case S7:return Math.max(a,8)*Math.max(t,8)/2;case H7:case V7:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case E7:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case k7:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case T7:return Math.floor((a+4)/5)*Math.floor((t+3)/4)*16;case F7:return Math.floor((a+4)/5)*Math.floor((t+4)/5)*16;case Z7:return Math.floor((a+5)/6)*Math.floor((t+4)/5)*16;case R7:return Math.floor((a+5)/6)*Math.floor((t+5)/6)*16;case P7:return Math.floor((a+7)/8)*Math.floor((t+4)/5)*16;case D7:return Math.floor((a+7)/8)*Math.floor((t+5)/6)*16;case B7:return Math.floor((a+7)/8)*Math.floor((t+7)/8)*16;case I7:return Math.floor((a+9)/10)*Math.floor((t+4)/5)*16;case N7:return Math.floor((a+9)/10)*Math.floor((t+5)/6)*16;case O7:return Math.floor((a+9)/10)*Math.floor((t+7)/8)*16;case U7:return Math.floor((a+9)/10)*Math.floor((t+9)/10)*16;case G7:return Math.floor((a+11)/12)*Math.floor((t+9)/10)*16;case q7:return Math.floor((a+11)/12)*Math.floor((t+11)/12)*16;case W7:case j7:case X7:return Math.ceil(a/4)*Math.ceil(t/4)*16;case Y7:case K7:return Math.ceil(a/4)*Math.ceil(t/4)*8;case J7:case $7:return Math.ceil(a/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ii(a){switch(a){case k2:case C9:return{byteLength:1,components:1};case k4:case A9:case T4:return{byteLength:2,components:1};case b7:case M7:return{byteLength:2,components:4};case E3:case z7:case T2:return{byteLength:4,components:1};case L9:case S9:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ra(){let a=null,t=!1,e=null,c=null;function s(i,l){e(i,l),c=a.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(c=a.requestAnimationFrame(s),t=!0)},stop:function(){a.cancelAnimationFrame(c),t=!1},setAnimationLoop:function(i){e=i},setContext:function(i){a=i}}}function ri(a){let t=new WeakMap;function e(r,h){let n=r.array,o=r.usage,u=n.byteLength,m=a.createBuffer();a.bindBuffer(h,m),a.bufferData(h,n,o),r.onUploadCallback();let p;if(n instanceof Float32Array)p=a.FLOAT;else if(typeof Float16Array<"u"&&n instanceof Float16Array)p=a.HALF_FLOAT;else if(n instanceof Uint16Array)r.isFloat16BufferAttribute?p=a.HALF_FLOAT:p=a.UNSIGNED_SHORT;else if(n instanceof Int16Array)p=a.SHORT;else if(n instanceof Uint32Array)p=a.UNSIGNED_INT;else if(n instanceof Int32Array)p=a.INT;else if(n instanceof Int8Array)p=a.BYTE;else if(n instanceof Uint8Array)p=a.UNSIGNED_BYTE;else if(n instanceof Uint8ClampedArray)p=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+n);return{buffer:m,type:p,bytesPerElement:n.BYTES_PER_ELEMENT,version:r.version,size:u}}function c(r,h,n){let o=h.array,u=h.updateRanges;if(a.bindBuffer(n,r),u.length===0)a.bufferSubData(n,0,o);else{u.sort((p,d)=>p.start-d.start);let m=0;for(let p=1;p<u.length;p++){let d=u[m],f=u[p];f.start<=d.start+d.count+1?d.count=Math.max(d.count,f.start+f.count-d.start):(++m,u[m]=f)}u.length=m+1;for(let p=0,d=u.length;p<d;p++){let f=u[p];a.bufferSubData(n,f.start*o.BYTES_PER_ELEMENT,o,f.start,f.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function i(r){r.isInterleavedBufferAttribute&&(r=r.data);let h=t.get(r);h&&(a.deleteBuffer(h.buffer),t.delete(r))}function l(r,h){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let o=t.get(r);(!o||o.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let n=t.get(r);if(n===void 0)t.set(r,e(r,h));else if(n.version<r.version){if(n.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");c(n.buffer,r,h),n.version=r.version}}return{get:s,remove:i,update:l}}var ni=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hi=`#ifdef USE_ALPHAHASH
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
#endif`,oi=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ui=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mi=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pi=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gi=`#ifdef USE_AOMAP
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
#endif`,vi=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,di=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,fi=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zi=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bi=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mi=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xi=`#ifdef USE_IRIDESCENCE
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
#endif`,wi=`#ifdef USE_BUMPMAP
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
#endif`,yi=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ci=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ai=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Li=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Si=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_i=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hi=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vi=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ei=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,ki=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ti=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Fi=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zi=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ri=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pi=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Di="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bi=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ii=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ni=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Oi=`#ifdef USE_ENVMAP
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
#endif`,Ui=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gi=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qi=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wi=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ji=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xi=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yi=`#ifdef USE_GRADIENTMAP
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
}`,Ki=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ji=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$i=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qi=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,tl=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,el=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,al=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,il=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,ll=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,rl=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,nl=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,hl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ol=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ul=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ml=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fl=`#if defined( USE_POINTS_UV )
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
#endif`,zl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ml=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xl=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yl=`#ifdef USE_MORPHTARGETS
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
#endif`,Cl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Al=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ll=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Sl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_l=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vl=`#ifdef USE_NORMALMAP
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
#endif`,El=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Pl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Il=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ol=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ul=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Gl=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,ql=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Wl=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,jl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xl=`#ifdef USE_SKINNING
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
#endif`,Yl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kl=`#ifdef USE_SKINNING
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
#endif`,Jl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$l=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ql=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tr=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,er=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ar=`#ifdef USE_TRANSMISSION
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
#endif`,cr=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sr=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ir=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lr=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rr=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nr=`uniform sampler2D t2D;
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
}`,hr=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,or=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ur=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mr=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pr=`#include <common>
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
}`,gr=`#if DEPTH_PACKING == 3200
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
}`,vr=`#define DISTANCE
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
}`,dr=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,fr=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zr=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,br=`uniform float scale;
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
}`,Mr=`uniform vec3 diffuse;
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
}`,xr=`#include <common>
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
}`,wr=`uniform vec3 diffuse;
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
}`,yr=`#define LAMBERT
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
}`,Cr=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ar=`#define MATCAP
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
}`,Lr=`#define MATCAP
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
}`,Sr=`#define NORMAL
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
}`,_r=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Hr=`#define PHONG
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
}`,Vr=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Er=`#define STANDARD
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
}`,kr=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Tr=`#define TOON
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
}`,Fr=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Zr=`uniform float size;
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
}`,Rr=`uniform vec3 diffuse;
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
}`,Pr=`#include <common>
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
}`,Dr=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Br=`uniform float rotation;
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
}`,Ir=`uniform vec3 diffuse;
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
}`,c0={alphahash_fragment:ni,alphahash_pars_fragment:hi,alphamap_fragment:oi,alphamap_pars_fragment:ui,alphatest_fragment:mi,alphatest_pars_fragment:pi,aomap_fragment:gi,aomap_pars_fragment:vi,batching_pars_vertex:di,batching_vertex:fi,begin_vertex:zi,beginnormal_vertex:bi,bsdfs:Mi,iridescence_fragment:xi,bumpmap_pars_fragment:wi,clipping_planes_fragment:yi,clipping_planes_pars_fragment:Ci,clipping_planes_pars_vertex:Ai,clipping_planes_vertex:Li,color_fragment:Si,color_pars_fragment:_i,color_pars_vertex:Hi,color_vertex:Vi,common:Ei,cube_uv_reflection_fragment:ki,defaultnormal_vertex:Ti,displacementmap_pars_vertex:Fi,displacementmap_vertex:Zi,emissivemap_fragment:Ri,emissivemap_pars_fragment:Pi,colorspace_fragment:Di,colorspace_pars_fragment:Bi,envmap_fragment:Ii,envmap_common_pars_fragment:Ni,envmap_pars_fragment:Oi,envmap_pars_vertex:Ui,envmap_physical_pars_fragment:tl,envmap_vertex:Gi,fog_vertex:qi,fog_pars_vertex:Wi,fog_fragment:ji,fog_pars_fragment:Xi,gradientmap_pars_fragment:Yi,lightmap_pars_fragment:Ki,lights_lambert_fragment:Ji,lights_lambert_pars_fragment:$i,lights_pars_begin:Qi,lights_toon_fragment:el,lights_toon_pars_fragment:al,lights_phong_fragment:cl,lights_phong_pars_fragment:sl,lights_physical_fragment:il,lights_physical_pars_fragment:ll,lights_fragment_begin:rl,lights_fragment_maps:nl,lights_fragment_end:hl,logdepthbuf_fragment:ol,logdepthbuf_pars_fragment:ul,logdepthbuf_pars_vertex:ml,logdepthbuf_vertex:pl,map_fragment:gl,map_pars_fragment:vl,map_particle_fragment:dl,map_particle_pars_fragment:fl,metalnessmap_fragment:zl,metalnessmap_pars_fragment:bl,morphinstance_vertex:Ml,morphcolor_vertex:xl,morphnormal_vertex:wl,morphtarget_pars_vertex:yl,morphtarget_vertex:Cl,normal_fragment_begin:Al,normal_fragment_maps:Ll,normal_pars_fragment:Sl,normal_pars_vertex:_l,normal_vertex:Hl,normalmap_pars_fragment:Vl,clearcoat_normal_fragment_begin:El,clearcoat_normal_fragment_maps:kl,clearcoat_pars_fragment:Tl,iridescence_pars_fragment:Fl,opaque_fragment:Zl,packing:Rl,premultiplied_alpha_fragment:Pl,project_vertex:Dl,dithering_fragment:Bl,dithering_pars_fragment:Il,roughnessmap_fragment:Nl,roughnessmap_pars_fragment:Ol,shadowmap_pars_fragment:Ul,shadowmap_pars_vertex:Gl,shadowmap_vertex:ql,shadowmask_pars_fragment:Wl,skinbase_vertex:jl,skinning_pars_vertex:Xl,skinning_vertex:Yl,skinnormal_vertex:Kl,specularmap_fragment:Jl,specularmap_pars_fragment:$l,tonemapping_fragment:Ql,tonemapping_pars_fragment:tr,transmission_fragment:er,transmission_pars_fragment:ar,uv_pars_fragment:cr,uv_pars_vertex:sr,uv_vertex:ir,worldpos_vertex:lr,background_vert:rr,background_frag:nr,backgroundCube_vert:hr,backgroundCube_frag:or,cube_vert:ur,cube_frag:mr,depth_vert:pr,depth_frag:gr,distanceRGBA_vert:vr,distanceRGBA_frag:dr,equirect_vert:fr,equirect_frag:zr,linedashed_vert:br,linedashed_frag:Mr,meshbasic_vert:xr,meshbasic_frag:wr,meshlambert_vert:yr,meshlambert_frag:Cr,meshmatcap_vert:Ar,meshmatcap_frag:Lr,meshnormal_vert:Sr,meshnormal_frag:_r,meshphong_vert:Hr,meshphong_frag:Vr,meshphysical_vert:Er,meshphysical_frag:kr,meshtoon_vert:Tr,meshtoon_frag:Fr,points_vert:Zr,points_frag:Rr,shadow_vert:Pr,shadow_frag:Dr,sprite_vert:Br,sprite_frag:Ir},E1={common:{diffuse:{value:new J1(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new X1},alphaMap:{value:null},alphaMapTransform:{value:new X1},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new X1}},envmap:{envMap:{value:null},envMapRotation:{value:new X1},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new X1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new X1}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new X1},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new X1},normalScale:{value:new p1(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new X1},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new X1}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new X1}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new X1}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J1(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new J1(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new X1},alphaTest:{value:0},uvTransform:{value:new X1}},sprite:{diffuse:{value:new J1(16777215)},opacity:{value:1},center:{value:new p1(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new X1},alphaMap:{value:null},alphaMapTransform:{value:new X1},alphaTest:{value:0}}},q2={basic:{uniforms:O0([E1.common,E1.specularmap,E1.envmap,E1.aomap,E1.lightmap,E1.fog]),vertexShader:c0.meshbasic_vert,fragmentShader:c0.meshbasic_frag},lambert:{uniforms:O0([E1.common,E1.specularmap,E1.envmap,E1.aomap,E1.lightmap,E1.emissivemap,E1.bumpmap,E1.normalmap,E1.displacementmap,E1.fog,E1.lights,{emissive:{value:new J1(0)}}]),vertexShader:c0.meshlambert_vert,fragmentShader:c0.meshlambert_frag},phong:{uniforms:O0([E1.common,E1.specularmap,E1.envmap,E1.aomap,E1.lightmap,E1.emissivemap,E1.bumpmap,E1.normalmap,E1.displacementmap,E1.fog,E1.lights,{emissive:{value:new J1(0)},specular:{value:new J1(1118481)},shininess:{value:30}}]),vertexShader:c0.meshphong_vert,fragmentShader:c0.meshphong_frag},standard:{uniforms:O0([E1.common,E1.envmap,E1.aomap,E1.lightmap,E1.emissivemap,E1.bumpmap,E1.normalmap,E1.displacementmap,E1.roughnessmap,E1.metalnessmap,E1.fog,E1.lights,{emissive:{value:new J1(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:c0.meshphysical_vert,fragmentShader:c0.meshphysical_frag},toon:{uniforms:O0([E1.common,E1.aomap,E1.lightmap,E1.emissivemap,E1.bumpmap,E1.normalmap,E1.displacementmap,E1.gradientmap,E1.fog,E1.lights,{emissive:{value:new J1(0)}}]),vertexShader:c0.meshtoon_vert,fragmentShader:c0.meshtoon_frag},matcap:{uniforms:O0([E1.common,E1.bumpmap,E1.normalmap,E1.displacementmap,E1.fog,{matcap:{value:null}}]),vertexShader:c0.meshmatcap_vert,fragmentShader:c0.meshmatcap_frag},points:{uniforms:O0([E1.points,E1.fog]),vertexShader:c0.points_vert,fragmentShader:c0.points_frag},dashed:{uniforms:O0([E1.common,E1.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:c0.linedashed_vert,fragmentShader:c0.linedashed_frag},depth:{uniforms:O0([E1.common,E1.displacementmap]),vertexShader:c0.depth_vert,fragmentShader:c0.depth_frag},normal:{uniforms:O0([E1.common,E1.bumpmap,E1.normalmap,E1.displacementmap,{opacity:{value:1}}]),vertexShader:c0.meshnormal_vert,fragmentShader:c0.meshnormal_frag},sprite:{uniforms:O0([E1.sprite,E1.fog]),vertexShader:c0.sprite_vert,fragmentShader:c0.sprite_frag},background:{uniforms:{uvTransform:{value:new X1},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:c0.background_vert,fragmentShader:c0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new X1}},vertexShader:c0.backgroundCube_vert,fragmentShader:c0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:c0.cube_vert,fragmentShader:c0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:c0.equirect_vert,fragmentShader:c0.equirect_frag},distanceRGBA:{uniforms:O0([E1.common,E1.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:c0.distanceRGBA_vert,fragmentShader:c0.distanceRGBA_frag},shadow:{uniforms:O0([E1.lights,E1.fog,{color:{value:new J1(0)},opacity:{value:1}}]),vertexShader:c0.shadow_vert,fragmentShader:c0.shadow_frag}};q2.physical={uniforms:O0([q2.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new X1},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new X1},clearcoatNormalScale:{value:new p1(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new X1},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new X1},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new X1},sheen:{value:0},sheenColor:{value:new J1(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new X1},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new X1},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new X1},transmissionSamplerSize:{value:new p1},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new X1},attenuationDistance:{value:0},attenuationColor:{value:new J1(0)},specularColor:{value:new J1(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new X1},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new X1},anisotropyVector:{value:new p1},anisotropyMap:{value:null},anisotropyMapTransform:{value:new X1}}]),vertexShader:c0.meshphysical_vert,fragmentShader:c0.meshphysical_frag};var Q7={r:0,b:0,g:0},K3=new _2,Nr=new m0;function Or(a,t,e,c,s,i,l){let r=new J1(0),h=i===!0?0:1,n,o,u=null,m=0,p=null;function d(b){let z=b.isScene===!0?b.background:null;return z&&z.isTexture&&(z=(b.backgroundBlurriness>0?e:t).get(z)),z}function f(b){let z=!1,L=d(b);L===null?g(r,h):L&&L.isColor&&(g(L,1),z=!0);let S=a.xr.getEnvironmentBlendMode();S==="additive"?c.buffers.color.setClear(0,0,0,1,l):S==="alpha-blend"&&c.buffers.color.setClear(0,0,0,0,l),(a.autoClear||z)&&(c.buffers.depth.setTest(!0),c.buffers.depth.setMask(!0),c.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function v(b,z){let L=d(z);L&&(L.isCubeTexture||L.mapping===U5)?(o===void 0&&(o=new i0(new e2(1,1,1),new H2({name:"BackgroundCubeMaterial",uniforms:Y3(q2.backgroundCube.uniforms),vertexShader:q2.backgroundCube.vertexShader,fragmentShader:q2.backgroundCube.fragmentShader,side:R0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(S,V,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(o)),K3.copy(z.backgroundRotation),K3.x*=-1,K3.y*=-1,K3.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(K3.y*=-1,K3.z*=-1),o.material.uniforms.envMap.value=L,o.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,o.material.uniforms.backgroundBlurriness.value=z.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(Nr.makeRotationFromEuler(K3)),o.material.toneMapped=o0.getTransfer(L.colorSpace)!==v0,(u!==L||m!==L.version||p!==a.toneMapping)&&(o.material.needsUpdate=!0,u=L,m=L.version,p=a.toneMapping),o.layers.enableAll(),b.unshift(o,o.geometry,o.material,0,0,null)):L&&L.isTexture&&(n===void 0&&(n=new i0(new p2(2,2),new H2({name:"BackgroundMaterial",uniforms:Y3(q2.background.uniforms),vertexShader:q2.background.vertexShader,fragmentShader:q2.background.fragmentShader,side:i3,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),n.geometry.deleteAttribute("normal"),Object.defineProperty(n.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(n)),n.material.uniforms.t2D.value=L,n.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,n.material.toneMapped=o0.getTransfer(L.colorSpace)!==v0,L.matrixAutoUpdate===!0&&L.updateMatrix(),n.material.uniforms.uvTransform.value.copy(L.matrix),(u!==L||m!==L.version||p!==a.toneMapping)&&(n.material.needsUpdate=!0,u=L,m=L.version,p=a.toneMapping),n.layers.enableAll(),b.unshift(n,n.geometry,n.material,0,0,null))}function g(b,z){b.getRGB(Q7,Z9(a)),c.buffers.color.setClear(Q7.r,Q7.g,Q7.b,z,l)}function x(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),n!==void 0&&(n.geometry.dispose(),n.material.dispose(),n=void 0)}return{getClearColor:function(){return r},setClearColor:function(b,z=1){r.set(b),h=z,g(r,h)},getClearAlpha:function(){return h},setClearAlpha:function(b){h=b,g(r,h)},render:f,addToRenderList:v,dispose:x}}function Ur(a,t){let e=a.getParameter(a.MAX_VERTEX_ATTRIBS),c={},s=m(null),i=s,l=!1;function r(y,R,Z,U,W){let J=!1,a1=u(U,Z,R);i!==a1&&(i=a1,n(i.object)),J=p(y,U,Z,W),J&&d(y,U,Z,W),W!==null&&t.update(W,a.ELEMENT_ARRAY_BUFFER),(J||l)&&(l=!1,z(y,R,Z,U),W!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function h(){return a.createVertexArray()}function n(y){return a.bindVertexArray(y)}function o(y){return a.deleteVertexArray(y)}function u(y,R,Z){let U=Z.wireframe===!0,W=c[y.id];W===void 0&&(W={},c[y.id]=W);let J=W[R.id];J===void 0&&(J={},W[R.id]=J);let a1=J[U];return a1===void 0&&(a1=m(h()),J[U]=a1),a1}function m(y){let R=[],Z=[],U=[];for(let W=0;W<e;W++)R[W]=0,Z[W]=0,U[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:Z,attributeDivisors:U,object:y,attributes:{},index:null}}function p(y,R,Z,U){let W=i.attributes,J=R.attributes,a1=0,l1=Z.getAttributes();for(let D in l1)if(l1[D].location>=0){let w1=W[D],S1=J[D];if(S1===void 0&&(D==="instanceMatrix"&&y.instanceMatrix&&(S1=y.instanceMatrix),D==="instanceColor"&&y.instanceColor&&(S1=y.instanceColor)),w1===void 0||w1.attribute!==S1||S1&&w1.data!==S1.data)return!0;a1++}return i.attributesNum!==a1||i.index!==U}function d(y,R,Z,U){let W={},J=R.attributes,a1=0,l1=Z.getAttributes();for(let D in l1)if(l1[D].location>=0){let w1=J[D];w1===void 0&&(D==="instanceMatrix"&&y.instanceMatrix&&(w1=y.instanceMatrix),D==="instanceColor"&&y.instanceColor&&(w1=y.instanceColor));let S1={};S1.attribute=w1,w1&&w1.data&&(S1.data=w1.data),W[D]=S1,a1++}i.attributes=W,i.attributesNum=a1,i.index=U}function f(){let y=i.newAttributes;for(let R=0,Z=y.length;R<Z;R++)y[R]=0}function v(y){g(y,0)}function g(y,R){let Z=i.newAttributes,U=i.enabledAttributes,W=i.attributeDivisors;Z[y]=1,U[y]===0&&(a.enableVertexAttribArray(y),U[y]=1),W[y]!==R&&(a.vertexAttribDivisor(y,R),W[y]=R)}function x(){let y=i.newAttributes,R=i.enabledAttributes;for(let Z=0,U=R.length;Z<U;Z++)R[Z]!==y[Z]&&(a.disableVertexAttribArray(Z),R[Z]=0)}function b(y,R,Z,U,W,J,a1){a1===!0?a.vertexAttribIPointer(y,R,Z,W,J):a.vertexAttribPointer(y,R,Z,U,W,J)}function z(y,R,Z,U){f();let W=U.attributes,J=Z.getAttributes(),a1=R.defaultAttributeValues;for(let l1 in J){let D=J[l1];if(D.location>=0){let z1=W[l1];if(z1===void 0&&(l1==="instanceMatrix"&&y.instanceMatrix&&(z1=y.instanceMatrix),l1==="instanceColor"&&y.instanceColor&&(z1=y.instanceColor)),z1!==void 0){let w1=z1.normalized,S1=z1.itemSize,F1=t.get(z1);if(F1===void 0)continue;let $1=F1.buffer,$=F1.type,I=F1.bytesPerElement,A=$===a.INT||$===a.UNSIGNED_INT||z1.gpuType===z7;if(z1.isInterleavedBufferAttribute){let C=z1.data,Q=C.stride,s1=z1.offset;if(C.isInstancedInterleavedBuffer){for(let q=0;q<D.locationSize;q++)g(D.location+q,C.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let q=0;q<D.locationSize;q++)v(D.location+q);a.bindBuffer(a.ARRAY_BUFFER,$1);for(let q=0;q<D.locationSize;q++)b(D.location+q,S1/D.locationSize,$,w1,Q*I,(s1+S1/D.locationSize*q)*I,A)}else{if(z1.isInstancedBufferAttribute){for(let C=0;C<D.locationSize;C++)g(D.location+C,z1.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=z1.meshPerAttribute*z1.count)}else for(let C=0;C<D.locationSize;C++)v(D.location+C);a.bindBuffer(a.ARRAY_BUFFER,$1);for(let C=0;C<D.locationSize;C++)b(D.location+C,S1/D.locationSize,$,w1,S1*I,S1/D.locationSize*C*I,A)}}else if(a1!==void 0){let w1=a1[l1];if(w1!==void 0)switch(w1.length){case 2:a.vertexAttrib2fv(D.location,w1);break;case 3:a.vertexAttrib3fv(D.location,w1);break;case 4:a.vertexAttrib4fv(D.location,w1);break;default:a.vertexAttrib1fv(D.location,w1)}}}}x()}function L(){F();for(let y in c){let R=c[y];for(let Z in R){let U=R[Z];for(let W in U)o(U[W].object),delete U[W];delete R[Z]}delete c[y]}}function S(y){if(c[y.id]===void 0)return;let R=c[y.id];for(let Z in R){let U=R[Z];for(let W in U)o(U[W].object),delete U[W];delete R[Z]}delete c[y.id]}function V(y){for(let R in c){let Z=c[R];if(Z[y.id]===void 0)continue;let U=Z[y.id];for(let W in U)o(U[W].object),delete U[W];delete Z[y.id]}}function F(){w(),l=!0,i!==s&&(i=s,n(i.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:F,resetDefaultState:w,dispose:L,releaseStatesOfGeometry:S,releaseStatesOfProgram:V,initAttributes:f,enableAttribute:v,disableUnusedAttributes:x}}function Gr(a,t,e){let c;function s(n){c=n}function i(n,o){a.drawArrays(c,n,o),e.update(o,c,1)}function l(n,o,u){u!==0&&(a.drawArraysInstanced(c,n,o,u),e.update(o,c,u))}function r(n,o,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(c,n,0,o,0,u);let p=0;for(let d=0;d<u;d++)p+=o[d];e.update(p,c,1)}function h(n,o,u,m){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<n.length;d++)l(n[d],o[d],m[d]);else{p.multiDrawArraysInstancedWEBGL(c,n,0,o,0,m,0,u);let d=0;for(let f=0;f<u;f++)d+=o[f]*m[f];e.update(d,c,1)}}this.setMode=s,this.render=i,this.renderInstances=l,this.renderMultiDraw=r,this.renderMultiDrawInstances=h}function qr(a,t,e,c){let s;function i(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let V=t.get("EXT_texture_filter_anisotropic");s=a.getParameter(V.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function l(V){return!(V!==a2&&c.convert(V)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(V){let F=V===T4&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(V!==k2&&c.convert(V)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&V!==T2&&!F)}function h(V){if(V==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";V="mediump"}return V==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let n=e.precision!==void 0?e.precision:"highp",o=h(n);o!==n&&(console.warn("THREE.WebGLRenderer:",n,"not supported, using",o,"instead."),n=o);let u=e.logarithmicDepthBuffer===!0,m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),d=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=a.getParameter(a.MAX_TEXTURE_SIZE),v=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),g=a.getParameter(a.MAX_VERTEX_ATTRIBS),x=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),b=a.getParameter(a.MAX_VARYING_VECTORS),z=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),L=d>0,S=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:i,getMaxPrecision:h,textureFormatReadable:l,textureTypeReadable:r,precision:n,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:z,vertexTextures:L,maxSamples:S}}function Wr(a){let t=this,e=null,c=0,s=!1,i=!1,l=new D2,r=new X1,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,m){let p=u.length!==0||m||c!==0||s;return s=m,c=u.length,p},this.beginShadows=function(){i=!0,o(null)},this.endShadows=function(){i=!1},this.setGlobalState=function(u,m){e=o(u,m,0)},this.setState=function(u,m,p){let d=u.clippingPlanes,f=u.clipIntersection,v=u.clipShadows,g=a.get(u);if(!s||d===null||d.length===0||i&&!v)i?o(null):n();else{let x=i?0:c,b=x*4,z=g.clippingState||null;h.value=z,z=o(d,m,b,p);for(let L=0;L!==b;++L)z[L]=e[L];g.clippingState=z,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=x}};function n(){h.value!==e&&(h.value=e,h.needsUpdate=c>0),t.numPlanes=c,t.numIntersection=0}function o(u,m,p,d){let f=u!==null?u.length:0,v=null;if(f!==0){if(v=h.value,d!==!0||v===null){let g=p+f*4,x=m.matrixWorldInverse;r.getNormalMatrix(x),(v===null||v.length<g)&&(v=new Float32Array(g));for(let b=0,z=p;b!==f;++b,z+=4)l.copy(u[b]).applyMatrix4(x,r),l.normal.toArray(v,z),v[z+3]=l.constant}h.value=v,h.needsUpdate=!0}return t.numPlanes=f,t.numIntersection=0,v}}function jr(a){let t=new WeakMap;function e(l,r){return r===v7?l.mapping=j3:r===d7&&(l.mapping=X3),l}function c(l){if(l&&l.isTexture){let r=l.mapping;if(r===v7||r===d7)if(t.has(l)){let h=t.get(l).texture;return e(h,l.mapping)}else{let h=l.image;if(h&&h.height>0){let n=new U6(h.height);return n.fromEquirectangularTexture(a,l),t.set(l,n),l.addEventListener("dispose",s),e(n.texture,l.mapping)}else return null}}return l}function s(l){let r=l.target;r.removeEventListener("dispose",s);let h=t.get(r);h!==void 0&&(t.delete(r),h.dispose())}function i(){t=new WeakMap}return{get:c,dispose:i}}var D4=4,pa=[.125,.215,.35,.446,.526,.582],Q3=20,I9=new I5,ga=new J1,N9=null,O9=0,U9=0,G9=!1,$3=(1+Math.sqrt(5))/2,P4=1/$3,va=[new j(-$3,P4,0),new j($3,P4,0),new j(-P4,0,$3),new j(P4,0,$3),new j(0,$3,-P4),new j(0,$3,P4),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],Xr=new j,I4=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,c=.1,s=100,i={}){let{size:l=256,position:r=Xr}=i;N9=this._renderer.getRenderTarget(),O9=this._renderer.getActiveCubeFace(),U9=this._renderer.getActiveMipmapLevel(),G9=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(l);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(t,c,s,h,r),e>0&&this._blur(h,0,0,e),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=za(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fa(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(N9,O9,U9),this._renderer.xr.enabled=G9,t.scissorTest=!1,t8(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===j3||t.mapping===X3?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),N9=this._renderer.getRenderTarget(),O9=this._renderer.getActiveCubeFace(),U9=this._renderer.getActiveMipmapLevel(),G9=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let c=e||this._allocateTargets();return this._textureToCubeUV(t,c),this._applyPMREM(c),this._cleanup(c),c}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,c={magFilter:u2,minFilter:u2,generateMipmaps:!1,type:T4,format:a2,colorSpace:O3,depthBuffer:!1},s=da(t,e,c);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=da(t,e,c);let{_lodMax:i}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yr(i)),this._blurMaterial=Kr(i,t,e)}return s}_compileMaterial(t){let e=new i0(this._lodPlanes[0],t);this._renderer.compile(e,I9)}_sceneToCubeUV(t,e,c,s,i){let h=new I0(90,1,e,c),n=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],u=this._renderer,m=u.autoClear,p=u.toneMapping;u.getClearColor(ga),u.toneMapping=o3,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let f=new t2({name:"PMREM.Background",side:R0,depthWrite:!1,depthTest:!1}),v=new i0(new e2,f),g=!1,x=t.background;x?x.isColor&&(f.color.copy(x),t.background=null,g=!0):(f.color.copy(ga),g=!0);for(let b=0;b<6;b++){let z=b%3;z===0?(h.up.set(0,n[b],0),h.position.set(i.x,i.y,i.z),h.lookAt(i.x+o[b],i.y,i.z)):z===1?(h.up.set(0,0,n[b]),h.position.set(i.x,i.y,i.z),h.lookAt(i.x,i.y+o[b],i.z)):(h.up.set(0,n[b],0),h.position.set(i.x,i.y,i.z),h.lookAt(i.x,i.y,i.z+o[b]));let L=this._cubeSize;t8(s,z*L,b>2?L:0,L,L),u.setRenderTarget(s),g&&u.render(v,h),u.render(t,h)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=p,u.autoClear=m,t.background=x}_textureToCubeUV(t,e){let c=this._renderer,s=t.mapping===j3||t.mapping===X3;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=za()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fa());let i=s?this._cubemapMaterial:this._equirectMaterial,l=new i0(this._lodPlanes[0],i),r=i.uniforms;r.envMap.value=t;let h=this._cubeSize;t8(e,0,0,3*h,2*h),c.setRenderTarget(e),c.render(l,I9)}_applyPMREM(t){let e=this._renderer,c=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let i=1;i<s;i++){let l=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),r=va[(s-i-1)%va.length];this._blur(t,i-1,i,l,r)}e.autoClear=c}_blur(t,e,c,s,i){let l=this._pingPongRenderTarget;this._halfBlur(t,l,e,c,s,"latitudinal",i),this._halfBlur(l,t,c,c,s,"longitudinal",i)}_halfBlur(t,e,c,s,i,l,r){let h=this._renderer,n=this._blurMaterial;l!=="latitudinal"&&l!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let o=3,u=new i0(this._lodPlanes[s],n),m=n.uniforms,p=this._sizeLods[c]-1,d=isFinite(i)?Math.PI/(2*p):2*Math.PI/(2*Q3-1),f=i/d,v=isFinite(i)?1+Math.floor(o*f):Q3;v>Q3&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Q3}`);let g=[],x=0;for(let V=0;V<Q3;++V){let F=V/f,w=Math.exp(-F*F/2);g.push(w),V===0?x+=w:V<v&&(x+=2*w)}for(let V=0;V<g.length;V++)g[V]=g[V]/x;m.envMap.value=t.texture,m.samples.value=v,m.weights.value=g,m.latitudinal.value=l==="latitudinal",r&&(m.poleAxis.value=r);let{_lodMax:b}=this;m.dTheta.value=d,m.mipInt.value=b-c;let z=this._sizeLods[s],L=3*z*(s>b-D4?s-b+D4:0),S=4*(this._cubeSize-z);t8(e,L,S,3*z,2*z),h.setRenderTarget(e),h.render(u,I9)}};function Yr(a){let t=[],e=[],c=[],s=a,i=a-D4+1+pa.length;for(let l=0;l<i;l++){let r=Math.pow(2,s);e.push(r);let h=1/r;l>a-D4?h=pa[l-a+D4-1]:l===0&&(h=0),c.push(h);let n=1/(r-2),o=-n,u=1+n,m=[o,o,u,o,u,u,o,o,u,u,o,u],p=6,d=6,f=3,v=2,g=1,x=new Float32Array(f*d*p),b=new Float32Array(v*d*p),z=new Float32Array(g*d*p);for(let S=0;S<p;S++){let V=S%3*2/3-1,F=S>2?0:-1,w=[V,F,0,V+2/3,F,0,V+2/3,F+1,0,V,F,0,V+2/3,F+1,0,V,F+1,0];x.set(w,f*d*S),b.set(m,v*d*S);let y=[S,S,S,S,S,S];z.set(y,g*d*S)}let L=new F0;L.setAttribute("position",new $0(x,f)),L.setAttribute("uv",new $0(b,v)),L.setAttribute("faceIndex",new $0(z,g)),t.push(L),s>D4&&s--}return{lodPlanes:t,sizeLods:e,sigmas:c}}function da(a,t,e){let c=new B2(a,t,e);return c.texture.mapping=U5,c.texture.name="PMREM.cubeUv",c.scissorTest=!0,c}function t8(a,t,e,c,s){a.viewport.set(t,e,c,s),a.scissor.set(t,e,c,s)}function Kr(a,t,e){let c=new Float32Array(Q3),s=new j(0,1,0);return new H2({name:"SphericalGaussianBlur",defines:{n:Q3,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tt(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:h3,depthTest:!1,depthWrite:!1})}function fa(){return new H2({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tt(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:h3,depthTest:!1,depthWrite:!1})}function za(){return new H2({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tt(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:h3,depthTest:!1,depthWrite:!1})}function tt(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Jr(a){let t=new WeakMap,e=null;function c(r){if(r&&r.isTexture){let h=r.mapping,n=h===v7||h===d7,o=h===j3||h===X3;if(n||o){let u=t.get(r),m=u!==void 0?u.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==m)return e===null&&(e=new I4(a)),u=n?e.fromEquirectangular(r,u):e.fromCubemap(r,u),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),u.texture;if(u!==void 0)return u.texture;{let p=r.image;return n&&p&&p.height>0||o&&p&&s(p)?(e===null&&(e=new I4(a)),u=n?e.fromEquirectangular(r):e.fromCubemap(r),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),r.addEventListener("dispose",i),u.texture):null}}}return r}function s(r){let h=0,n=6;for(let o=0;o<n;o++)r[o]!==void 0&&h++;return h===n}function i(r){let h=r.target;h.removeEventListener("dispose",i);let n=t.get(h);n!==void 0&&(t.delete(h),n.dispose())}function l(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:c,dispose:l}}function $r(a){let t={};function e(c){if(t[c]!==void 0)return t[c];let s;switch(c){case"WEBGL_depth_texture":s=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=a.getExtension(c)}return t[c]=s,s}return{has:function(c){return e(c)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(c){let s=e(c);return s===null&&w4("THREE.WebGLRenderer: "+c+" extension not supported."),s}}}function Qr(a,t,e,c){let s={},i=new WeakMap;function l(u){let m=u.target;m.index!==null&&t.remove(m.index);for(let d in m.attributes)t.remove(m.attributes[d]);m.removeEventListener("dispose",l),delete s[m.id];let p=i.get(m);p&&(t.remove(p),i.delete(m)),c.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function r(u,m){return s[m.id]===!0||(m.addEventListener("dispose",l),s[m.id]=!0,e.memory.geometries++),m}function h(u){let m=u.attributes;for(let p in m)t.update(m[p],a.ARRAY_BUFFER)}function n(u){let m=[],p=u.index,d=u.attributes.position,f=0;if(p!==null){let x=p.array;f=p.version;for(let b=0,z=x.length;b<z;b+=3){let L=x[b+0],S=x[b+1],V=x[b+2];m.push(L,S,S,V,V,L)}}else if(d!==void 0){let x=d.array;f=d.version;for(let b=0,z=x.length/3-1;b<z;b+=3){let L=b+0,S=b+1,V=b+2;m.push(L,S,S,V,V,L)}}else return;let v=new(F9(m)?M5:b5)(m,1);v.version=f;let g=i.get(u);g&&t.remove(g),i.set(u,v)}function o(u){let m=i.get(u);if(m){let p=u.index;p!==null&&m.version<p.version&&n(u)}else n(u);return i.get(u)}return{get:r,update:h,getWireframeAttribute:o}}function tn(a,t,e){let c;function s(m){c=m}let i,l;function r(m){i=m.type,l=m.bytesPerElement}function h(m,p){a.drawElements(c,p,i,m*l),e.update(p,c,1)}function n(m,p,d){d!==0&&(a.drawElementsInstanced(c,p,i,m*l,d),e.update(p,c,d))}function o(m,p,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(c,p,0,i,m,0,d);let v=0;for(let g=0;g<d;g++)v+=p[g];e.update(v,c,1)}function u(m,p,d,f){if(d===0)return;let v=t.get("WEBGL_multi_draw");if(v===null)for(let g=0;g<m.length;g++)n(m[g]/l,p[g],f[g]);else{v.multiDrawElementsInstancedWEBGL(c,p,0,i,m,0,f,0,d);let g=0;for(let x=0;x<d;x++)g+=p[x]*f[x];e.update(g,c,1)}}this.setMode=s,this.setIndex=r,this.render=h,this.renderInstances=n,this.renderMultiDraw=o,this.renderMultiDrawInstances=u}function en(a){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function c(i,l,r){switch(e.calls++,l){case a.TRIANGLES:e.triangles+=r*(i/3);break;case a.LINES:e.lines+=r*(i/2);break;case a.LINE_STRIP:e.lines+=r*(i-1);break;case a.LINE_LOOP:e.lines+=r*i;break;case a.POINTS:e.points+=r*i;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",l);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:c}}function an(a,t,e){let c=new WeakMap,s=new A0;function i(l,r,h){let n=l.morphTargetInfluences,o=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,u=o!==void 0?o.length:0,m=c.get(r);if(m===void 0||m.count!==u){let w=function(){V.dispose(),c.delete(r),r.removeEventListener("dispose",w)};m!==void 0&&m.texture.dispose();let p=r.morphAttributes.position!==void 0,d=r.morphAttributes.normal!==void 0,f=r.morphAttributes.color!==void 0,v=r.morphAttributes.position||[],g=r.morphAttributes.normal||[],x=r.morphAttributes.color||[],b=0;p===!0&&(b=1),d===!0&&(b=2),f===!0&&(b=3);let z=r.attributes.position.count*b,L=1;z>t.maxTextureSize&&(L=Math.ceil(z/t.maxTextureSize),z=t.maxTextureSize);let S=new Float32Array(z*L*4*u),V=new f5(S,z,L,u);V.type=T2,V.needsUpdate=!0;let F=b*4;for(let y=0;y<u;y++){let R=v[y],Z=g[y],U=x[y],W=z*L*4*y;for(let J=0;J<R.count;J++){let a1=J*F;p===!0&&(s.fromBufferAttribute(R,J),S[W+a1+0]=s.x,S[W+a1+1]=s.y,S[W+a1+2]=s.z,S[W+a1+3]=0),d===!0&&(s.fromBufferAttribute(Z,J),S[W+a1+4]=s.x,S[W+a1+5]=s.y,S[W+a1+6]=s.z,S[W+a1+7]=0),f===!0&&(s.fromBufferAttribute(U,J),S[W+a1+8]=s.x,S[W+a1+9]=s.y,S[W+a1+10]=s.z,S[W+a1+11]=U.itemSize===4?s.w:1)}}m={count:u,texture:V,size:new p1(z,L)},c.set(r,m),r.addEventListener("dispose",w)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)h.getUniforms().setValue(a,"morphTexture",l.morphTexture,e);else{let p=0;for(let f=0;f<n.length;f++)p+=n[f];let d=r.morphTargetsRelative?1:1-p;h.getUniforms().setValue(a,"morphTargetBaseInfluence",d),h.getUniforms().setValue(a,"morphTargetInfluences",n)}h.getUniforms().setValue(a,"morphTargetsTexture",m.texture,e),h.getUniforms().setValue(a,"morphTargetsTextureSize",m.size)}return{update:i}}function cn(a,t,e,c){let s=new WeakMap;function i(h){let n=c.render.frame,o=h.geometry,u=t.get(h,o);if(s.get(u)!==n&&(t.update(u),s.set(u,n)),h.isInstancedMesh&&(h.hasEventListener("dispose",r)===!1&&h.addEventListener("dispose",r),s.get(h)!==n&&(e.update(h.instanceMatrix,a.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,a.ARRAY_BUFFER),s.set(h,n))),h.isSkinnedMesh){let m=h.skeleton;s.get(m)!==n&&(m.update(),s.set(m,n))}return u}function l(){s=new WeakMap}function r(h){let n=h.target;n.removeEventListener("dispose",r),e.remove(n.instanceMatrix),n.instanceColor!==null&&e.remove(n.instanceColor)}return{update:i,dispose:l}}var Pa=new W0,ba=new A5(1,1),Da=new f5,Ba=new N6,Ia=new w5,Ma=[],xa=[],wa=new Float32Array(16),ya=new Float32Array(9),Ca=new Float32Array(4);function N4(a,t,e){let c=a[0];if(c<=0||c>0)return a;let s=t*e,i=Ma[s];if(i===void 0&&(i=new Float32Array(s),Ma[s]=i),t!==0){c.toArray(i,0);for(let l=1,r=0;l!==t;++l)r+=e,a[l].toArray(i,r)}return i}function E0(a,t){if(a.length!==t.length)return!1;for(let e=0,c=a.length;e<c;e++)if(a[e]!==t[e])return!1;return!0}function k0(a,t){for(let e=0,c=t.length;e<c;e++)a[e]=t[e]}function c8(a,t){let e=xa[t];e===void 0&&(e=new Int32Array(t),xa[t]=e);for(let c=0;c!==t;++c)e[c]=a.allocateTextureUnit();return e}function sn(a,t){let e=this.cache;e[0]!==t&&(a.uniform1f(this.addr,t),e[0]=t)}function ln(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(E0(e,t))return;a.uniform2fv(this.addr,t),k0(e,t)}}function rn(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(E0(e,t))return;a.uniform3fv(this.addr,t),k0(e,t)}}function nn(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(E0(e,t))return;a.uniform4fv(this.addr,t),k0(e,t)}}function hn(a,t){let e=this.cache,c=t.elements;if(c===void 0){if(E0(e,t))return;a.uniformMatrix2fv(this.addr,!1,t),k0(e,t)}else{if(E0(e,c))return;Ca.set(c),a.uniformMatrix2fv(this.addr,!1,Ca),k0(e,c)}}function on(a,t){let e=this.cache,c=t.elements;if(c===void 0){if(E0(e,t))return;a.uniformMatrix3fv(this.addr,!1,t),k0(e,t)}else{if(E0(e,c))return;ya.set(c),a.uniformMatrix3fv(this.addr,!1,ya),k0(e,c)}}function un(a,t){let e=this.cache,c=t.elements;if(c===void 0){if(E0(e,t))return;a.uniformMatrix4fv(this.addr,!1,t),k0(e,t)}else{if(E0(e,c))return;wa.set(c),a.uniformMatrix4fv(this.addr,!1,wa),k0(e,c)}}function mn(a,t){let e=this.cache;e[0]!==t&&(a.uniform1i(this.addr,t),e[0]=t)}function pn(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(E0(e,t))return;a.uniform2iv(this.addr,t),k0(e,t)}}function gn(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(E0(e,t))return;a.uniform3iv(this.addr,t),k0(e,t)}}function vn(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(E0(e,t))return;a.uniform4iv(this.addr,t),k0(e,t)}}function dn(a,t){let e=this.cache;e[0]!==t&&(a.uniform1ui(this.addr,t),e[0]=t)}function fn(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(E0(e,t))return;a.uniform2uiv(this.addr,t),k0(e,t)}}function zn(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(E0(e,t))return;a.uniform3uiv(this.addr,t),k0(e,t)}}function bn(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(E0(e,t))return;a.uniform4uiv(this.addr,t),k0(e,t)}}function Mn(a,t,e){let c=this.cache,s=e.allocateTextureUnit();c[0]!==s&&(a.uniform1i(this.addr,s),c[0]=s);let i;this.type===a.SAMPLER_2D_SHADOW?(ba.compareFunction=k9,i=ba):i=Pa,e.setTexture2D(t||i,s)}function xn(a,t,e){let c=this.cache,s=e.allocateTextureUnit();c[0]!==s&&(a.uniform1i(this.addr,s),c[0]=s),e.setTexture3D(t||Ba,s)}function wn(a,t,e){let c=this.cache,s=e.allocateTextureUnit();c[0]!==s&&(a.uniform1i(this.addr,s),c[0]=s),e.setTextureCube(t||Ia,s)}function yn(a,t,e){let c=this.cache,s=e.allocateTextureUnit();c[0]!==s&&(a.uniform1i(this.addr,s),c[0]=s),e.setTexture2DArray(t||Da,s)}function Cn(a){switch(a){case 5126:return sn;case 35664:return ln;case 35665:return rn;case 35666:return nn;case 35674:return hn;case 35675:return on;case 35676:return un;case 5124:case 35670:return mn;case 35667:case 35671:return pn;case 35668:case 35672:return gn;case 35669:case 35673:return vn;case 5125:return dn;case 36294:return fn;case 36295:return zn;case 36296:return bn;case 35678:case 36198:case 36298:case 36306:case 35682:return Mn;case 35679:case 36299:case 36307:return xn;case 35680:case 36300:case 36308:case 36293:return wn;case 36289:case 36303:case 36311:case 36292:return yn}}function An(a,t){a.uniform1fv(this.addr,t)}function Ln(a,t){let e=N4(t,this.size,2);a.uniform2fv(this.addr,e)}function Sn(a,t){let e=N4(t,this.size,3);a.uniform3fv(this.addr,e)}function _n(a,t){let e=N4(t,this.size,4);a.uniform4fv(this.addr,e)}function Hn(a,t){let e=N4(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,e)}function Vn(a,t){let e=N4(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,e)}function En(a,t){let e=N4(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,e)}function kn(a,t){a.uniform1iv(this.addr,t)}function Tn(a,t){a.uniform2iv(this.addr,t)}function Fn(a,t){a.uniform3iv(this.addr,t)}function Zn(a,t){a.uniform4iv(this.addr,t)}function Rn(a,t){a.uniform1uiv(this.addr,t)}function Pn(a,t){a.uniform2uiv(this.addr,t)}function Dn(a,t){a.uniform3uiv(this.addr,t)}function Bn(a,t){a.uniform4uiv(this.addr,t)}function In(a,t,e){let c=this.cache,s=t.length,i=c8(e,s);E0(c,i)||(a.uniform1iv(this.addr,i),k0(c,i));for(let l=0;l!==s;++l)e.setTexture2D(t[l]||Pa,i[l])}function Nn(a,t,e){let c=this.cache,s=t.length,i=c8(e,s);E0(c,i)||(a.uniform1iv(this.addr,i),k0(c,i));for(let l=0;l!==s;++l)e.setTexture3D(t[l]||Ba,i[l])}function On(a,t,e){let c=this.cache,s=t.length,i=c8(e,s);E0(c,i)||(a.uniform1iv(this.addr,i),k0(c,i));for(let l=0;l!==s;++l)e.setTextureCube(t[l]||Ia,i[l])}function Un(a,t,e){let c=this.cache,s=t.length,i=c8(e,s);E0(c,i)||(a.uniform1iv(this.addr,i),k0(c,i));for(let l=0;l!==s;++l)e.setTexture2DArray(t[l]||Da,i[l])}function Gn(a){switch(a){case 5126:return An;case 35664:return Ln;case 35665:return Sn;case 35666:return _n;case 35674:return Hn;case 35675:return Vn;case 35676:return En;case 5124:case 35670:return kn;case 35667:case 35671:return Tn;case 35668:case 35672:return Fn;case 35669:case 35673:return Zn;case 5125:return Rn;case 36294:return Pn;case 36295:return Dn;case 36296:return Bn;case 35678:case 36198:case 36298:case 36306:case 35682:return In;case 35679:case 36299:case 36307:return Nn;case 35680:case 36300:case 36308:case 36293:return On;case 36289:case 36303:case 36311:case 36292:return Un}}var W9=class{constructor(t,e,c){this.id=t,this.addr=c,this.cache=[],this.type=e.type,this.setValue=Cn(e.type)}},j9=class{constructor(t,e,c){this.id=t,this.addr=c,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gn(e.type)}},X9=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,c){let s=this.seq;for(let i=0,l=s.length;i!==l;++i){let r=s[i];r.setValue(t,e[r.id],c)}}},q9=/(\w+)(\])?(\[|\.)?/g;function Aa(a,t){a.seq.push(t),a.map[t.id]=t}function qn(a,t,e){let c=a.name,s=c.length;for(q9.lastIndex=0;;){let i=q9.exec(c),l=q9.lastIndex,r=i[1],h=i[2]==="]",n=i[3];if(h&&(r=r|0),n===void 0||n==="["&&l+2===s){Aa(e,n===void 0?new W9(r,a,t):new j9(r,a,t));break}else{let u=e.map[r];u===void 0&&(u=new X9(r),Aa(e,u)),e=u}}}var B4=class{constructor(t,e){this.seq=[],this.map={};let c=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<c;++s){let i=t.getActiveUniform(e,s),l=t.getUniformLocation(e,i.name);qn(i,l,this)}}setValue(t,e,c,s){let i=this.map[e];i!==void 0&&i.setValue(t,c,s)}setOptional(t,e,c){let s=e[c];s!==void 0&&this.setValue(t,c,s)}static upload(t,e,c,s){for(let i=0,l=e.length;i!==l;++i){let r=e[i],h=c[r.id];h.needsUpdate!==!1&&r.setValue(t,h.value,s)}}static seqWithValue(t,e){let c=[];for(let s=0,i=t.length;s!==i;++s){let l=t[s];l.id in e&&c.push(l)}return c}};function La(a,t,e){let c=a.createShader(t);return a.shaderSource(c,e),a.compileShader(c),c}var Wn=37297,jn=0;function Xn(a,t){let e=a.split(`
`),c=[],s=Math.max(t-6,0),i=Math.min(t+6,e.length);for(let l=s;l<i;l++){let r=l+1;c.push(`${r===t?">":" "} ${r}: ${e[l]}`)}return c.join(`
`)}var Sa=new X1;function Yn(a){o0._getMatrix(Sa,o0.workingColorSpace,a);let t=`mat3( ${Sa.elements.map(e=>e.toFixed(4))} )`;switch(o0.getTransfer(a)){case g5:return[t,"LinearTransferOETF"];case v0:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[t,"LinearTransferOETF"]}}function _a(a,t,e){let c=a.getShaderParameter(t,a.COMPILE_STATUS),i=(a.getShaderInfoLog(t)||"").trim();if(c&&i==="")return"";let l=/ERROR: 0:(\d+)/.exec(i);if(l){let r=parseInt(l[1]);return e.toUpperCase()+`

`+i+`

`+Xn(a.getShaderSource(t),r)}else return i}function Kn(a,t){let e=Yn(t);return[`vec4 ${a}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Jn(a,t){let e;switch(t){case Ne:e="Linear";break;case Oe:e="Reinhard";break;case Ue:e="Cineon";break;case Ge:e="ACESFilmic";break;case We:e="AgX";break;case g7:e="Neutral";break;case qe:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+a+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var e8=new j;function $n(){o0.getLuminanceCoefficients(e8);let a=e8.x.toFixed(4),t=e8.y.toFixed(4),e=e8.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qn(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Y5).join(`
`)}function th(a){let t=[];for(let e in a){let c=a[e];c!==!1&&t.push("#define "+e+" "+c)}return t.join(`
`)}function eh(a,t){let e={},c=a.getProgramParameter(t,a.ACTIVE_ATTRIBUTES);for(let s=0;s<c;s++){let i=a.getActiveAttrib(t,s),l=i.name,r=1;i.type===a.FLOAT_MAT2&&(r=2),i.type===a.FLOAT_MAT3&&(r=3),i.type===a.FLOAT_MAT4&&(r=4),e[l]={type:i.type,location:a.getAttribLocation(t,l),locationSize:r}}return e}function Y5(a){return a!==""}function Ha(a,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Va(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ah=/^[ \t]*#include +<([\w\d./]+)>/gm;function Y9(a){return a.replace(ah,sh)}var ch=new Map;function sh(a,t){let e=c0[t];if(e===void 0){let c=ch.get(t);if(c!==void 0)e=c0[c],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,c);else throw new Error("Can not resolve #include <"+t+">")}return Y9(e)}var ih=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ea(a){return a.replace(ih,lh)}function lh(a,t,e,c){let s="";for(let i=parseInt(t);i<parseInt(e);i++)s+=c.replace(/\[\s*i\s*\]/g,"[ "+i+" ]").replace(/UNROLLED_LOOP_INDEX/g,i);return s}function ka(a){let t=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?t+=`
#define HIGH_PRECISION`:a.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function rh(a){let t="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===z9?t="SHADOWMAP_TYPE_PCF":a.shadowMapType===Me?t="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===G2&&(t="SHADOWMAP_TYPE_VSM"),t}function nh(a){let t="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case j3:case X3:t="ENVMAP_TYPE_CUBE";break;case U5:t="ENVMAP_TYPE_CUBE_UV";break}return t}function hh(a){let t="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case X3:t="ENVMAP_MODE_REFRACTION";break}return t}function oh(a){let t="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case w9:t="ENVMAP_BLENDING_MULTIPLY";break;case Be:t="ENVMAP_BLENDING_MIX";break;case Ie:t="ENVMAP_BLENDING_ADD";break}return t}function uh(a){let t=a.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,c=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:c,maxMip:e}}function mh(a,t,e,c){let s=a.getContext(),i=e.defines,l=e.vertexShader,r=e.fragmentShader,h=rh(e),n=nh(e),o=hh(e),u=oh(e),m=uh(e),p=Qn(e),d=th(i),f=s.createProgram(),v,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Y5).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Y5).join(`
`),g.length>0&&(g+=`
`)):(v=[ka(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+o:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Y5).join(`
`),g=[ka(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+n:"",e.envMap?"#define "+o:"",e.envMap?"#define "+u:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==o3?"#define TONE_MAPPING":"",e.toneMapping!==o3?c0.tonemapping_pars_fragment:"",e.toneMapping!==o3?Jn("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",c0.colorspace_pars_fragment,Kn("linearToOutputTexel",e.outputColorSpace),$n(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Y5).join(`
`)),l=Y9(l),l=Ha(l,e),l=Va(l,e),r=Y9(r),r=Ha(r,e),r=Va(r,e),l=Ea(l),r=Ea(r),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===T9?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===T9?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=x+v+l,z=x+g+r,L=La(s,s.VERTEX_SHADER,b),S=La(s,s.FRAGMENT_SHADER,z);s.attachShader(f,L),s.attachShader(f,S),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function V(R){if(a.debug.checkShaderErrors){let Z=s.getProgramInfoLog(f)||"",U=s.getShaderInfoLog(L)||"",W=s.getShaderInfoLog(S)||"",J=Z.trim(),a1=U.trim(),l1=W.trim(),D=!0,z1=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(D=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(s,f,L,S);else{let w1=_a(s,L,"vertex"),S1=_a(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+J+`
`+w1+`
`+S1)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(a1===""||l1==="")&&(z1=!1);z1&&(R.diagnostics={runnable:D,programLog:J,vertexShader:{log:a1,prefix:v},fragmentShader:{log:l1,prefix:g}})}s.deleteShader(L),s.deleteShader(S),F=new B4(s,f),w=eh(s,f)}let F;this.getUniforms=function(){return F===void 0&&V(this),F};let w;this.getAttributes=function(){return w===void 0&&V(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(f,Wn)),y},this.destroy=function(){c.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jn++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=L,this.fragmentShader=S,this}var ph=0,K9=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,c=t.fragmentShader,s=this._getShaderStage(e),i=this._getShaderStage(c),l=this._getShaderCacheForMaterial(t);return l.has(s)===!1&&(l.add(s),s.usedTimes++),l.has(i)===!1&&(l.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let c of e)c.usedTimes--,c.usedTimes===0&&this.shaderCache.delete(c.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,c=e.get(t);return c===void 0&&(c=new Set,e.set(t,c)),c}_getShaderStage(t){let e=this.shaderCache,c=e.get(t);return c===void 0&&(c=new J9(t),e.set(t,c)),c}},J9=class{constructor(t){this.id=ph++,this.code=t,this.usedTimes=0}};function gh(a,t,e,c,s,i,l){let r=new C4,h=new K9,n=new Set,o=[],u=s.logarithmicDepthBuffer,m=s.vertexTextures,p=s.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(w){return n.add(w),w===0?"uv":`uv${w}`}function v(w,y,R,Z,U){let W=Z.fog,J=U.geometry,a1=w.isMeshStandardMaterial?Z.environment:null,l1=(w.isMeshStandardMaterial?e:t).get(w.envMap||a1),D=l1&&l1.mapping===U5?l1.image.height:null,z1=d[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let w1=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,S1=w1!==void 0?w1.length:0,F1=0;J.morphAttributes.position!==void 0&&(F1=1),J.morphAttributes.normal!==void 0&&(F1=2),J.morphAttributes.color!==void 0&&(F1=3);let $1,$,I,A;if(z1){let g0=q2[z1];$1=g0.vertexShader,$=g0.fragmentShader}else $1=w.vertexShader,$=w.fragmentShader,h.update(w),I=h.getVertexShaderID(w),A=h.getFragmentShaderID(w);let C=a.getRenderTarget(),Q=a.state.buffers.depth.getReversed(),s1=U.isInstancedMesh===!0,q=U.isBatchedMesh===!0,m1=!!w.map,d1=!!w.matcap,T=!!l1,O=!!w.aoMap,G=!!w.lightMap,K=!!w.bumpMap,X=!!w.normalMap,P=!!w.displacementMap,k=!!w.emissiveMap,_=!!w.metalnessMap,c1=!!w.roughnessMap,o1=w.anisotropy>0,H=w.clearcoat>0,M=w.dispersion>0,N=w.iridescence>0,i1=w.sheen>0,u1=w.transmission>0,t1=o1&&!!w.anisotropyMap,L1=H&&!!w.clearcoatMap,x1=H&&!!w.clearcoatNormalMap,k1=H&&!!w.clearcoatRoughnessMap,Z1=N&&!!w.iridescenceMap,M1=N&&!!w.iridescenceThicknessMap,_1=i1&&!!w.sheenColorMap,G1=i1&&!!w.sheenRoughnessMap,g1=!!w.specularMap,b1=!!w.specularColorMap,H1=!!w.specularIntensityMap,B=u1&&!!w.transmissionMap,f1=u1&&!!w.thicknessMap,A1=!!w.gradientMap,R1=!!w.alphaMap,y1=w.alphaTest>0,v1=!!w.alphaHash,N1=!!w.extensions,Q1=o3;w.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Q1=a.toneMapping);let z0={shaderID:z1,shaderType:w.type,shaderName:w.name,vertexShader:$1,fragmentShader:$,defines:w.defines,customVertexShaderID:I,customFragmentShaderID:A,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:q,batchingColor:q&&U._colorsTexture!==null,instancing:s1,instancingColor:s1&&U.instanceColor!==null,instancingMorph:s1&&U.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:C===null?a.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:O3,alphaToCoverage:!!w.alphaToCoverage,map:m1,matcap:d1,envMap:T,envMapMode:T&&l1.mapping,envMapCubeUVHeight:D,aoMap:O,lightMap:G,bumpMap:K,normalMap:X,displacementMap:m&&P,emissiveMap:k,normalMapObjectSpace:X&&w.normalMapType===Ke,normalMapTangentSpace:X&&w.normalMapType===E9,metalnessMap:_,roughnessMap:c1,anisotropy:o1,anisotropyMap:t1,clearcoat:H,clearcoatMap:L1,clearcoatNormalMap:x1,clearcoatRoughnessMap:k1,dispersion:M,iridescence:N,iridescenceMap:Z1,iridescenceThicknessMap:M1,sheen:i1,sheenColorMap:_1,sheenRoughnessMap:G1,specularMap:g1,specularColorMap:b1,specularIntensityMap:H1,transmission:u1,transmissionMap:B,thicknessMap:f1,gradientMap:A1,opaque:w.transparent===!1&&w.blending===I3&&w.alphaToCoverage===!1,alphaMap:R1,alphaTest:y1,alphaHash:v1,combine:w.combine,mapUv:m1&&f(w.map.channel),aoMapUv:O&&f(w.aoMap.channel),lightMapUv:G&&f(w.lightMap.channel),bumpMapUv:K&&f(w.bumpMap.channel),normalMapUv:X&&f(w.normalMap.channel),displacementMapUv:P&&f(w.displacementMap.channel),emissiveMapUv:k&&f(w.emissiveMap.channel),metalnessMapUv:_&&f(w.metalnessMap.channel),roughnessMapUv:c1&&f(w.roughnessMap.channel),anisotropyMapUv:t1&&f(w.anisotropyMap.channel),clearcoatMapUv:L1&&f(w.clearcoatMap.channel),clearcoatNormalMapUv:x1&&f(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k1&&f(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Z1&&f(w.iridescenceMap.channel),iridescenceThicknessMapUv:M1&&f(w.iridescenceThicknessMap.channel),sheenColorMapUv:_1&&f(w.sheenColorMap.channel),sheenRoughnessMapUv:G1&&f(w.sheenRoughnessMap.channel),specularMapUv:g1&&f(w.specularMap.channel),specularColorMapUv:b1&&f(w.specularColorMap.channel),specularIntensityMapUv:H1&&f(w.specularIntensityMap.channel),transmissionMapUv:B&&f(w.transmissionMap.channel),thicknessMapUv:f1&&f(w.thicknessMap.channel),alphaMapUv:R1&&f(w.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(X||o1),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!J.attributes.uv&&(m1||R1),fog:!!W,useFog:w.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Q,skinning:U.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:S1,morphTextureStride:F1,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:w.dithering,shadowMapEnabled:a.shadowMap.enabled&&R.length>0,shadowMapType:a.shadowMap.type,toneMapping:Q1,decodeVideoTexture:m1&&w.map.isVideoTexture===!0&&o0.getTransfer(w.map.colorSpace)===v0,decodeVideoTextureEmissive:k&&w.emissiveMap.isVideoTexture===!0&&o0.getTransfer(w.emissiveMap.colorSpace)===v0,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===v2,flipSided:w.side===R0,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:N1&&w.extensions.clipCullDistance===!0&&c.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(N1&&w.extensions.multiDraw===!0||q)&&c.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:c.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return z0.vertexUv1s=n.has(1),z0.vertexUv2s=n.has(2),z0.vertexUv3s=n.has(3),n.clear(),z0}function g(w){let y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(let R in w.defines)y.push(R),y.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(x(y,w),b(y,w),y.push(a.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function x(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function b(w,y){r.disableAll(),y.supportsVertexTextures&&r.enable(0),y.instancing&&r.enable(1),y.instancingColor&&r.enable(2),y.instancingMorph&&r.enable(3),y.matcap&&r.enable(4),y.envMap&&r.enable(5),y.normalMapObjectSpace&&r.enable(6),y.normalMapTangentSpace&&r.enable(7),y.clearcoat&&r.enable(8),y.iridescence&&r.enable(9),y.alphaTest&&r.enable(10),y.vertexColors&&r.enable(11),y.vertexAlphas&&r.enable(12),y.vertexUv1s&&r.enable(13),y.vertexUv2s&&r.enable(14),y.vertexUv3s&&r.enable(15),y.vertexTangents&&r.enable(16),y.anisotropy&&r.enable(17),y.alphaHash&&r.enable(18),y.batching&&r.enable(19),y.dispersion&&r.enable(20),y.batchingColor&&r.enable(21),y.gradientMap&&r.enable(22),w.push(r.mask),r.disableAll(),y.fog&&r.enable(0),y.useFog&&r.enable(1),y.flatShading&&r.enable(2),y.logarithmicDepthBuffer&&r.enable(3),y.reversedDepthBuffer&&r.enable(4),y.skinning&&r.enable(5),y.morphTargets&&r.enable(6),y.morphNormals&&r.enable(7),y.morphColors&&r.enable(8),y.premultipliedAlpha&&r.enable(9),y.shadowMapEnabled&&r.enable(10),y.doubleSided&&r.enable(11),y.flipSided&&r.enable(12),y.useDepthPacking&&r.enable(13),y.dithering&&r.enable(14),y.transmission&&r.enable(15),y.sheen&&r.enable(16),y.opaque&&r.enable(17),y.pointsUvs&&r.enable(18),y.decodeVideoTexture&&r.enable(19),y.decodeVideoTextureEmissive&&r.enable(20),y.alphaToCoverage&&r.enable(21),w.push(r.mask)}function z(w){let y=d[w.type],R;if(y){let Z=q2[y];R=ra.clone(Z.uniforms)}else R=w.uniforms;return R}function L(w,y){let R;for(let Z=0,U=o.length;Z<U;Z++){let W=o[Z];if(W.cacheKey===y){R=W,++R.usedTimes;break}}return R===void 0&&(R=new mh(a,y,w,i),o.push(R)),R}function S(w){if(--w.usedTimes===0){let y=o.indexOf(w);o[y]=o[o.length-1],o.pop(),w.destroy()}}function V(w){h.remove(w)}function F(){h.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:z,acquireProgram:L,releaseProgram:S,releaseShaderCache:V,programs:o,dispose:F}}function vh(){let a=new WeakMap;function t(l){return a.has(l)}function e(l){let r=a.get(l);return r===void 0&&(r={},a.set(l,r)),r}function c(l){a.delete(l)}function s(l,r,h){a.get(l)[r]=h}function i(){a=new WeakMap}return{has:t,get:e,remove:c,update:s,dispose:i}}function dh(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.z!==t.z?a.z-t.z:a.id-t.id}function Ta(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function Fa(){let a=[],t=0,e=[],c=[],s=[];function i(){t=0,e.length=0,c.length=0,s.length=0}function l(u,m,p,d,f,v){let g=a[t];return g===void 0?(g={id:u.id,object:u,geometry:m,material:p,groupOrder:d,renderOrder:u.renderOrder,z:f,group:v},a[t]=g):(g.id=u.id,g.object=u,g.geometry=m,g.material=p,g.groupOrder=d,g.renderOrder=u.renderOrder,g.z=f,g.group=v),t++,g}function r(u,m,p,d,f,v){let g=l(u,m,p,d,f,v);p.transmission>0?c.push(g):p.transparent===!0?s.push(g):e.push(g)}function h(u,m,p,d,f,v){let g=l(u,m,p,d,f,v);p.transmission>0?c.unshift(g):p.transparent===!0?s.unshift(g):e.unshift(g)}function n(u,m){e.length>1&&e.sort(u||dh),c.length>1&&c.sort(m||Ta),s.length>1&&s.sort(m||Ta)}function o(){for(let u=t,m=a.length;u<m;u++){let p=a[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:c,transparent:s,init:i,push:r,unshift:h,finish:o,sort:n}}function fh(){let a=new WeakMap;function t(c,s){let i=a.get(c),l;return i===void 0?(l=new Fa,a.set(c,[l])):s>=i.length?(l=new Fa,i.push(l)):l=i[s],l}function e(){a=new WeakMap}return{get:t,dispose:e}}function zh(){let a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new j,color:new J1};break;case"SpotLight":e={position:new j,direction:new j,color:new J1,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new J1,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new J1,groundColor:new J1};break;case"RectAreaLight":e={color:new J1,position:new j,halfWidth:new j,halfHeight:new j};break}return a[t.id]=e,e}}}function bh(){let a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new p1};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new p1};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new p1,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=e,e}}}var Mh=0;function xh(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function wh(a){let t=new zh,e=bh(),c={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let n=0;n<9;n++)c.probe.push(new j);let s=new j,i=new m0,l=new m0;function r(n){let o=0,u=0,m=0;for(let w=0;w<9;w++)c.probe[w].set(0,0,0);let p=0,d=0,f=0,v=0,g=0,x=0,b=0,z=0,L=0,S=0,V=0;n.sort(xh);for(let w=0,y=n.length;w<y;w++){let R=n[w],Z=R.color,U=R.intensity,W=R.distance,J=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)o+=Z.r*U,u+=Z.g*U,m+=Z.b*U;else if(R.isLightProbe){for(let a1=0;a1<9;a1++)c.probe[a1].addScaledVector(R.sh.coefficients[a1],U);V++}else if(R.isDirectionalLight){let a1=t.get(R);if(a1.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let l1=R.shadow,D=e.get(R);D.shadowIntensity=l1.intensity,D.shadowBias=l1.bias,D.shadowNormalBias=l1.normalBias,D.shadowRadius=l1.radius,D.shadowMapSize=l1.mapSize,c.directionalShadow[p]=D,c.directionalShadowMap[p]=J,c.directionalShadowMatrix[p]=R.shadow.matrix,x++}c.directional[p]=a1,p++}else if(R.isSpotLight){let a1=t.get(R);a1.position.setFromMatrixPosition(R.matrixWorld),a1.color.copy(Z).multiplyScalar(U),a1.distance=W,a1.coneCos=Math.cos(R.angle),a1.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),a1.decay=R.decay,c.spot[f]=a1;let l1=R.shadow;if(R.map&&(c.spotLightMap[L]=R.map,L++,l1.updateMatrices(R),R.castShadow&&S++),c.spotLightMatrix[f]=l1.matrix,R.castShadow){let D=e.get(R);D.shadowIntensity=l1.intensity,D.shadowBias=l1.bias,D.shadowNormalBias=l1.normalBias,D.shadowRadius=l1.radius,D.shadowMapSize=l1.mapSize,c.spotShadow[f]=D,c.spotShadowMap[f]=J,z++}f++}else if(R.isRectAreaLight){let a1=t.get(R);a1.color.copy(Z).multiplyScalar(U),a1.halfWidth.set(R.width*.5,0,0),a1.halfHeight.set(0,R.height*.5,0),c.rectArea[v]=a1,v++}else if(R.isPointLight){let a1=t.get(R);if(a1.color.copy(R.color).multiplyScalar(R.intensity),a1.distance=R.distance,a1.decay=R.decay,R.castShadow){let l1=R.shadow,D=e.get(R);D.shadowIntensity=l1.intensity,D.shadowBias=l1.bias,D.shadowNormalBias=l1.normalBias,D.shadowRadius=l1.radius,D.shadowMapSize=l1.mapSize,D.shadowCameraNear=l1.camera.near,D.shadowCameraFar=l1.camera.far,c.pointShadow[d]=D,c.pointShadowMap[d]=J,c.pointShadowMatrix[d]=R.shadow.matrix,b++}c.point[d]=a1,d++}else if(R.isHemisphereLight){let a1=t.get(R);a1.skyColor.copy(R.color).multiplyScalar(U),a1.groundColor.copy(R.groundColor).multiplyScalar(U),c.hemi[g]=a1,g++}}v>0&&(a.has("OES_texture_float_linear")===!0?(c.rectAreaLTC1=E1.LTC_FLOAT_1,c.rectAreaLTC2=E1.LTC_FLOAT_2):(c.rectAreaLTC1=E1.LTC_HALF_1,c.rectAreaLTC2=E1.LTC_HALF_2)),c.ambient[0]=o,c.ambient[1]=u,c.ambient[2]=m;let F=c.hash;(F.directionalLength!==p||F.pointLength!==d||F.spotLength!==f||F.rectAreaLength!==v||F.hemiLength!==g||F.numDirectionalShadows!==x||F.numPointShadows!==b||F.numSpotShadows!==z||F.numSpotMaps!==L||F.numLightProbes!==V)&&(c.directional.length=p,c.spot.length=f,c.rectArea.length=v,c.point.length=d,c.hemi.length=g,c.directionalShadow.length=x,c.directionalShadowMap.length=x,c.pointShadow.length=b,c.pointShadowMap.length=b,c.spotShadow.length=z,c.spotShadowMap.length=z,c.directionalShadowMatrix.length=x,c.pointShadowMatrix.length=b,c.spotLightMatrix.length=z+L-S,c.spotLightMap.length=L,c.numSpotLightShadowsWithMaps=S,c.numLightProbes=V,F.directionalLength=p,F.pointLength=d,F.spotLength=f,F.rectAreaLength=v,F.hemiLength=g,F.numDirectionalShadows=x,F.numPointShadows=b,F.numSpotShadows=z,F.numSpotMaps=L,F.numLightProbes=V,c.version=Mh++)}function h(n,o){let u=0,m=0,p=0,d=0,f=0,v=o.matrixWorldInverse;for(let g=0,x=n.length;g<x;g++){let b=n[g];if(b.isDirectionalLight){let z=c.directional[u];z.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),z.direction.sub(s),z.direction.transformDirection(v),u++}else if(b.isSpotLight){let z=c.spot[p];z.position.setFromMatrixPosition(b.matrixWorld),z.position.applyMatrix4(v),z.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),z.direction.sub(s),z.direction.transformDirection(v),p++}else if(b.isRectAreaLight){let z=c.rectArea[d];z.position.setFromMatrixPosition(b.matrixWorld),z.position.applyMatrix4(v),l.identity(),i.copy(b.matrixWorld),i.premultiply(v),l.extractRotation(i),z.halfWidth.set(b.width*.5,0,0),z.halfHeight.set(0,b.height*.5,0),z.halfWidth.applyMatrix4(l),z.halfHeight.applyMatrix4(l),d++}else if(b.isPointLight){let z=c.point[m];z.position.setFromMatrixPosition(b.matrixWorld),z.position.applyMatrix4(v),m++}else if(b.isHemisphereLight){let z=c.hemi[f];z.direction.setFromMatrixPosition(b.matrixWorld),z.direction.transformDirection(v),f++}}}return{setup:r,setupView:h,state:c}}function Za(a){let t=new wh(a),e=[],c=[];function s(o){n.camera=o,e.length=0,c.length=0}function i(o){e.push(o)}function l(o){c.push(o)}function r(){t.setup(e)}function h(o){t.setupView(e,o)}let n={lightsArray:e,shadowsArray:c,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:n,setupLights:r,setupLightsView:h,pushLight:i,pushShadow:l}}function yh(a){let t=new WeakMap;function e(s,i=0){let l=t.get(s),r;return l===void 0?(r=new Za(a),t.set(s,[r])):i>=l.length?(r=new Za(a),l.push(r)):r=l[i],r}function c(){t=new WeakMap}return{get:e,dispose:c}}var Ch=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ah=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Lh(a,t,e){let c=new _4,s=new p1,i=new p1,l=new A0,r=new Y6({depthPacking:Ye}),h=new K6,n={},o=e.maxTextureSize,u={[i3]:R0,[R0]:i3,[v2]:v2},m=new H2({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new p1},radius:{value:4}},vertexShader:Ch,fragmentShader:Ah}),p=m.clone();p.defines.HORIZONTAL_PASS=1;let d=new F0;d.setAttribute("position",new $0(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let f=new i0(d,m),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=z9;let g=this.type;this.render=function(S,V,F){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||S.length===0)return;let w=a.getRenderTarget(),y=a.getActiveCubeFace(),R=a.getActiveMipmapLevel(),Z=a.state;Z.setBlending(h3),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let U=g!==G2&&this.type===G2,W=g===G2&&this.type!==G2;for(let J=0,a1=S.length;J<a1;J++){let l1=S[J],D=l1.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",l1,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let z1=D.getFrameExtents();if(s.multiply(z1),i.copy(D.mapSize),(s.x>o||s.y>o)&&(s.x>o&&(i.x=Math.floor(o/z1.x),s.x=i.x*z1.x,D.mapSize.x=i.x),s.y>o&&(i.y=Math.floor(o/z1.y),s.y=i.y*z1.y,D.mapSize.y=i.y)),D.map===null||U===!0||W===!0){let S1=this.type!==G2?{minFilter:Q0,magFilter:Q0}:{};D.map!==null&&D.map.dispose(),D.map=new B2(s.x,s.y,S1),D.map.texture.name=l1.name+".shadowMap",D.camera.updateProjectionMatrix()}a.setRenderTarget(D.map),a.clear();let w1=D.getViewportCount();for(let S1=0;S1<w1;S1++){let F1=D.getViewport(S1);l.set(i.x*F1.x,i.y*F1.y,i.x*F1.z,i.y*F1.w),Z.viewport(l),D.updateMatrices(l1,S1),c=D.getFrustum(),z(V,F,D.camera,l1,this.type)}D.isPointLightShadow!==!0&&this.type===G2&&x(D,F),D.needsUpdate=!1}g=this.type,v.needsUpdate=!1,a.setRenderTarget(w,y,R)};function x(S,V){let F=t.update(f);m.defines.VSM_SAMPLES!==S.blurSamples&&(m.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,m.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new B2(s.x,s.y)),m.uniforms.shadow_pass.value=S.map.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,a.setRenderTarget(S.mapPass),a.clear(),a.renderBufferDirect(V,null,F,m,f,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,a.setRenderTarget(S.map),a.clear(),a.renderBufferDirect(V,null,F,p,f,null)}function b(S,V,F,w){let y=null,R=F.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)y=R;else if(y=F.isPointLight===!0?h:r,a.localClippingEnabled&&V.clipShadows===!0&&Array.isArray(V.clippingPlanes)&&V.clippingPlanes.length!==0||V.displacementMap&&V.displacementScale!==0||V.alphaMap&&V.alphaTest>0||V.map&&V.alphaTest>0||V.alphaToCoverage===!0){let Z=y.uuid,U=V.uuid,W=n[Z];W===void 0&&(W={},n[Z]=W);let J=W[U];J===void 0&&(J=y.clone(),W[U]=J,V.addEventListener("dispose",L)),y=J}if(y.visible=V.visible,y.wireframe=V.wireframe,w===G2?y.side=V.shadowSide!==null?V.shadowSide:V.side:y.side=V.shadowSide!==null?V.shadowSide:u[V.side],y.alphaMap=V.alphaMap,y.alphaTest=V.alphaToCoverage===!0?.5:V.alphaTest,y.map=V.map,y.clipShadows=V.clipShadows,y.clippingPlanes=V.clippingPlanes,y.clipIntersection=V.clipIntersection,y.displacementMap=V.displacementMap,y.displacementScale=V.displacementScale,y.displacementBias=V.displacementBias,y.wireframeLinewidth=V.wireframeLinewidth,y.linewidth=V.linewidth,F.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let Z=a.properties.get(y);Z.light=F}return y}function z(S,V,F,w,y){if(S.visible===!1)return;if(S.layers.test(V.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===G2)&&(!S.frustumCulled||c.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,S.matrixWorld);let U=t.update(S),W=S.material;if(Array.isArray(W)){let J=U.groups;for(let a1=0,l1=J.length;a1<l1;a1++){let D=J[a1],z1=W[D.materialIndex];if(z1&&z1.visible){let w1=b(S,z1,w,y);S.onBeforeShadow(a,S,V,F,U,w1,D),a.renderBufferDirect(F,null,U,w1,S,D),S.onAfterShadow(a,S,V,F,U,w1,D)}}}else if(W.visible){let J=b(S,W,w,y);S.onBeforeShadow(a,S,V,F,U,J,null),a.renderBufferDirect(F,null,U,J,S,null),S.onAfterShadow(a,S,V,F,U,J,null)}}let Z=S.children;for(let U=0,W=Z.length;U<W;U++)z(Z[U],V,F,w,y)}function L(S){S.target.removeEventListener("dispose",L);for(let F in n){let w=n[F],y=S.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}var Sh={[r7]:n7,[h7]:m7,[o7]:p7,[N3]:u7,[n7]:r7,[m7]:h7,[p7]:o7,[u7]:N3};function _h(a,t){function e(){let B=!1,f1=new A0,A1=null,R1=new A0(0,0,0,0);return{setMask:function(y1){A1!==y1&&!B&&(a.colorMask(y1,y1,y1,y1),A1=y1)},setLocked:function(y1){B=y1},setClear:function(y1,v1,N1,Q1,z0){z0===!0&&(y1*=Q1,v1*=Q1,N1*=Q1),f1.set(y1,v1,N1,Q1),R1.equals(f1)===!1&&(a.clearColor(y1,v1,N1,Q1),R1.copy(f1))},reset:function(){B=!1,A1=null,R1.set(-1,0,0,0)}}}function c(){let B=!1,f1=!1,A1=null,R1=null,y1=null;return{setReversed:function(v1){if(f1!==v1){let N1=t.get("EXT_clip_control");v1?N1.clipControlEXT(N1.LOWER_LEFT_EXT,N1.ZERO_TO_ONE_EXT):N1.clipControlEXT(N1.LOWER_LEFT_EXT,N1.NEGATIVE_ONE_TO_ONE_EXT),f1=v1;let Q1=y1;y1=null,this.setClear(Q1)}},getReversed:function(){return f1},setTest:function(v1){v1?C(a.DEPTH_TEST):Q(a.DEPTH_TEST)},setMask:function(v1){A1!==v1&&!B&&(a.depthMask(v1),A1=v1)},setFunc:function(v1){if(f1&&(v1=Sh[v1]),R1!==v1){switch(v1){case r7:a.depthFunc(a.NEVER);break;case n7:a.depthFunc(a.ALWAYS);break;case h7:a.depthFunc(a.LESS);break;case N3:a.depthFunc(a.LEQUAL);break;case o7:a.depthFunc(a.EQUAL);break;case u7:a.depthFunc(a.GEQUAL);break;case m7:a.depthFunc(a.GREATER);break;case p7:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}R1=v1}},setLocked:function(v1){B=v1},setClear:function(v1){y1!==v1&&(f1&&(v1=1-v1),a.clearDepth(v1),y1=v1)},reset:function(){B=!1,A1=null,R1=null,y1=null,f1=!1}}}function s(){let B=!1,f1=null,A1=null,R1=null,y1=null,v1=null,N1=null,Q1=null,z0=null;return{setTest:function(g0){B||(g0?C(a.STENCIL_TEST):Q(a.STENCIL_TEST))},setMask:function(g0){f1!==g0&&!B&&(a.stencilMask(g0),f1=g0)},setFunc:function(g0,J2,P2){(A1!==g0||R1!==J2||y1!==P2)&&(a.stencilFunc(g0,J2,P2),A1=g0,R1=J2,y1=P2)},setOp:function(g0,J2,P2){(v1!==g0||N1!==J2||Q1!==P2)&&(a.stencilOp(g0,J2,P2),v1=g0,N1=J2,Q1=P2)},setLocked:function(g0){B=g0},setClear:function(g0){z0!==g0&&(a.clearStencil(g0),z0=g0)},reset:function(){B=!1,f1=null,A1=null,R1=null,y1=null,v1=null,N1=null,Q1=null,z0=null}}}let i=new e,l=new c,r=new s,h=new WeakMap,n=new WeakMap,o={},u={},m=new WeakMap,p=[],d=null,f=!1,v=null,g=null,x=null,b=null,z=null,L=null,S=null,V=new J1(0,0,0),F=0,w=!1,y=null,R=null,Z=null,U=null,W=null,J=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS),a1=!1,l1=0,D=a.getParameter(a.VERSION);D.indexOf("WebGL")!==-1?(l1=parseFloat(/^WebGL (\d)/.exec(D)[1]),a1=l1>=1):D.indexOf("OpenGL ES")!==-1&&(l1=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),a1=l1>=2);let z1=null,w1={},S1=a.getParameter(a.SCISSOR_BOX),F1=a.getParameter(a.VIEWPORT),$1=new A0().fromArray(S1),$=new A0().fromArray(F1);function I(B,f1,A1,R1){let y1=new Uint8Array(4),v1=a.createTexture();a.bindTexture(B,v1),a.texParameteri(B,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(B,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let N1=0;N1<A1;N1++)B===a.TEXTURE_3D||B===a.TEXTURE_2D_ARRAY?a.texImage3D(f1,0,a.RGBA,1,1,R1,0,a.RGBA,a.UNSIGNED_BYTE,y1):a.texImage2D(f1+N1,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,y1);return v1}let A={};A[a.TEXTURE_2D]=I(a.TEXTURE_2D,a.TEXTURE_2D,1),A[a.TEXTURE_CUBE_MAP]=I(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),A[a.TEXTURE_2D_ARRAY]=I(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),A[a.TEXTURE_3D]=I(a.TEXTURE_3D,a.TEXTURE_3D,1,1),i.setClear(0,0,0,1),l.setClear(1),r.setClear(0),C(a.DEPTH_TEST),l.setFunc(N3),K(!1),X(f9),C(a.CULL_FACE),O(h3);function C(B){o[B]!==!0&&(a.enable(B),o[B]=!0)}function Q(B){o[B]!==!1&&(a.disable(B),o[B]=!1)}function s1(B,f1){return u[B]!==f1?(a.bindFramebuffer(B,f1),u[B]=f1,B===a.DRAW_FRAMEBUFFER&&(u[a.FRAMEBUFFER]=f1),B===a.FRAMEBUFFER&&(u[a.DRAW_FRAMEBUFFER]=f1),!0):!1}function q(B,f1){let A1=p,R1=!1;if(B){A1=m.get(f1),A1===void 0&&(A1=[],m.set(f1,A1));let y1=B.textures;if(A1.length!==y1.length||A1[0]!==a.COLOR_ATTACHMENT0){for(let v1=0,N1=y1.length;v1<N1;v1++)A1[v1]=a.COLOR_ATTACHMENT0+v1;A1.length=y1.length,R1=!0}}else A1[0]!==a.BACK&&(A1[0]=a.BACK,R1=!0);R1&&a.drawBuffers(A1)}function m1(B){return d!==B?(a.useProgram(B),d=B,!0):!1}let d1={[C3]:a.FUNC_ADD,[we]:a.FUNC_SUBTRACT,[ye]:a.FUNC_REVERSE_SUBTRACT};d1[Ce]=a.MIN,d1[Ae]=a.MAX;let T={[Le]:a.ZERO,[Se]:a.ONE,[_e]:a.SRC_COLOR,[F6]:a.SRC_ALPHA,[Fe]:a.SRC_ALPHA_SATURATE,[ke]:a.DST_COLOR,[Ve]:a.DST_ALPHA,[He]:a.ONE_MINUS_SRC_COLOR,[Z6]:a.ONE_MINUS_SRC_ALPHA,[Te]:a.ONE_MINUS_DST_COLOR,[Ee]:a.ONE_MINUS_DST_ALPHA,[Ze]:a.CONSTANT_COLOR,[Re]:a.ONE_MINUS_CONSTANT_COLOR,[Pe]:a.CONSTANT_ALPHA,[De]:a.ONE_MINUS_CONSTANT_ALPHA};function O(B,f1,A1,R1,y1,v1,N1,Q1,z0,g0){if(B===h3){f===!0&&(Q(a.BLEND),f=!1);return}if(f===!1&&(C(a.BLEND),f=!0),B!==xe){if(B!==v||g0!==w){if((g!==C3||z!==C3)&&(a.blendEquation(a.FUNC_ADD),g=C3,z=C3),g0)switch(B){case I3:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case b9:a.blendFunc(a.ONE,a.ONE);break;case M9:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case x9:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case I3:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case b9:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case M9:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case x9:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}x=null,b=null,L=null,S=null,V.set(0,0,0),F=0,v=B,w=g0}return}y1=y1||f1,v1=v1||A1,N1=N1||R1,(f1!==g||y1!==z)&&(a.blendEquationSeparate(d1[f1],d1[y1]),g=f1,z=y1),(A1!==x||R1!==b||v1!==L||N1!==S)&&(a.blendFuncSeparate(T[A1],T[R1],T[v1],T[N1]),x=A1,b=R1,L=v1,S=N1),(Q1.equals(V)===!1||z0!==F)&&(a.blendColor(Q1.r,Q1.g,Q1.b,z0),V.copy(Q1),F=z0),v=B,w=!1}function G(B,f1){B.side===v2?Q(a.CULL_FACE):C(a.CULL_FACE);let A1=B.side===R0;f1&&(A1=!A1),K(A1),B.blending===I3&&B.transparent===!1?O(h3):O(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),l.setFunc(B.depthFunc),l.setTest(B.depthTest),l.setMask(B.depthWrite),i.setMask(B.colorWrite);let R1=B.stencilWrite;r.setTest(R1),R1&&(r.setMask(B.stencilWriteMask),r.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),r.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),k(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?C(a.SAMPLE_ALPHA_TO_COVERAGE):Q(a.SAMPLE_ALPHA_TO_COVERAGE)}function K(B){y!==B&&(B?a.frontFace(a.CW):a.frontFace(a.CCW),y=B)}function X(B){B!==ze?(C(a.CULL_FACE),B!==R&&(B===f9?a.cullFace(a.BACK):B===be?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):Q(a.CULL_FACE),R=B}function P(B){B!==Z&&(a1&&a.lineWidth(B),Z=B)}function k(B,f1,A1){B?(C(a.POLYGON_OFFSET_FILL),(U!==f1||W!==A1)&&(a.polygonOffset(f1,A1),U=f1,W=A1)):Q(a.POLYGON_OFFSET_FILL)}function _(B){B?C(a.SCISSOR_TEST):Q(a.SCISSOR_TEST)}function c1(B){B===void 0&&(B=a.TEXTURE0+J-1),z1!==B&&(a.activeTexture(B),z1=B)}function o1(B,f1,A1){A1===void 0&&(z1===null?A1=a.TEXTURE0+J-1:A1=z1);let R1=w1[A1];R1===void 0&&(R1={type:void 0,texture:void 0},w1[A1]=R1),(R1.type!==B||R1.texture!==f1)&&(z1!==A1&&(a.activeTexture(A1),z1=A1),a.bindTexture(B,f1||A[B]),R1.type=B,R1.texture=f1)}function H(){let B=w1[z1];B!==void 0&&B.type!==void 0&&(a.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function M(){try{a.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function N(){try{a.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function i1(){try{a.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function u1(){try{a.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function t1(){try{a.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function L1(){try{a.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function x1(){try{a.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function k1(){try{a.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Z1(){try{a.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function M1(){try{a.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function _1(B){$1.equals(B)===!1&&(a.scissor(B.x,B.y,B.z,B.w),$1.copy(B))}function G1(B){$.equals(B)===!1&&(a.viewport(B.x,B.y,B.z,B.w),$.copy(B))}function g1(B,f1){let A1=n.get(f1);A1===void 0&&(A1=new WeakMap,n.set(f1,A1));let R1=A1.get(B);R1===void 0&&(R1=a.getUniformBlockIndex(f1,B.name),A1.set(B,R1))}function b1(B,f1){let R1=n.get(f1).get(B);h.get(f1)!==R1&&(a.uniformBlockBinding(f1,R1,B.__bindingPointIndex),h.set(f1,R1))}function H1(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),l.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),o={},z1=null,w1={},u={},m=new WeakMap,p=[],d=null,f=!1,v=null,g=null,x=null,b=null,z=null,L=null,S=null,V=new J1(0,0,0),F=0,w=!1,y=null,R=null,Z=null,U=null,W=null,$1.set(0,0,a.canvas.width,a.canvas.height),$.set(0,0,a.canvas.width,a.canvas.height),i.reset(),l.reset(),r.reset()}return{buffers:{color:i,depth:l,stencil:r},enable:C,disable:Q,bindFramebuffer:s1,drawBuffers:q,useProgram:m1,setBlending:O,setMaterial:G,setFlipSided:K,setCullFace:X,setLineWidth:P,setPolygonOffset:k,setScissorTest:_,activeTexture:c1,bindTexture:o1,unbindTexture:H,compressedTexImage2D:M,compressedTexImage3D:N,texImage2D:Z1,texImage3D:M1,updateUBOMapping:g1,uniformBlockBinding:b1,texStorage2D:x1,texStorage3D:k1,texSubImage2D:i1,texSubImage3D:u1,compressedTexSubImage2D:t1,compressedTexSubImage3D:L1,scissor:_1,viewport:G1,reset:H1}}function Hh(a,t,e,c,s,i,l){let r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),n=new p1,o=new WeakMap,u,m=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(H,M){return p?new OffscreenCanvas(H,M):d5("canvas")}function f(H,M,N){let i1=1,u1=o1(H);if((u1.width>N||u1.height>N)&&(i1=N/Math.max(u1.width,u1.height)),i1<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let t1=Math.floor(i1*u1.width),L1=Math.floor(i1*u1.height);u===void 0&&(u=d(t1,L1));let x1=M?d(t1,L1):u;return x1.width=t1,x1.height=L1,x1.getContext("2d").drawImage(H,0,0,t1,L1),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+u1.width+"x"+u1.height+") to ("+t1+"x"+L1+")."),x1}else return"data"in H&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+u1.width+"x"+u1.height+")."),H;return H}function v(H){return H.generateMipmaps}function g(H){a.generateMipmap(H)}function x(H){return H.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?a.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function b(H,M,N,i1,u1=!1){if(H!==null){if(a[H]!==void 0)return a[H];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let t1=M;if(M===a.RED&&(N===a.FLOAT&&(t1=a.R32F),N===a.HALF_FLOAT&&(t1=a.R16F),N===a.UNSIGNED_BYTE&&(t1=a.R8)),M===a.RED_INTEGER&&(N===a.UNSIGNED_BYTE&&(t1=a.R8UI),N===a.UNSIGNED_SHORT&&(t1=a.R16UI),N===a.UNSIGNED_INT&&(t1=a.R32UI),N===a.BYTE&&(t1=a.R8I),N===a.SHORT&&(t1=a.R16I),N===a.INT&&(t1=a.R32I)),M===a.RG&&(N===a.FLOAT&&(t1=a.RG32F),N===a.HALF_FLOAT&&(t1=a.RG16F),N===a.UNSIGNED_BYTE&&(t1=a.RG8)),M===a.RG_INTEGER&&(N===a.UNSIGNED_BYTE&&(t1=a.RG8UI),N===a.UNSIGNED_SHORT&&(t1=a.RG16UI),N===a.UNSIGNED_INT&&(t1=a.RG32UI),N===a.BYTE&&(t1=a.RG8I),N===a.SHORT&&(t1=a.RG16I),N===a.INT&&(t1=a.RG32I)),M===a.RGB_INTEGER&&(N===a.UNSIGNED_BYTE&&(t1=a.RGB8UI),N===a.UNSIGNED_SHORT&&(t1=a.RGB16UI),N===a.UNSIGNED_INT&&(t1=a.RGB32UI),N===a.BYTE&&(t1=a.RGB8I),N===a.SHORT&&(t1=a.RGB16I),N===a.INT&&(t1=a.RGB32I)),M===a.RGBA_INTEGER&&(N===a.UNSIGNED_BYTE&&(t1=a.RGBA8UI),N===a.UNSIGNED_SHORT&&(t1=a.RGBA16UI),N===a.UNSIGNED_INT&&(t1=a.RGBA32UI),N===a.BYTE&&(t1=a.RGBA8I),N===a.SHORT&&(t1=a.RGBA16I),N===a.INT&&(t1=a.RGBA32I)),M===a.RGB&&(N===a.UNSIGNED_INT_5_9_9_9_REV&&(t1=a.RGB9_E5),N===a.UNSIGNED_INT_10F_11F_11F_REV&&(t1=a.R11F_G11F_B10F)),M===a.RGBA){let L1=u1?g5:o0.getTransfer(i1);N===a.FLOAT&&(t1=a.RGBA32F),N===a.HALF_FLOAT&&(t1=a.RGBA16F),N===a.UNSIGNED_BYTE&&(t1=L1===v0?a.SRGB8_ALPHA8:a.RGBA8),N===a.UNSIGNED_SHORT_4_4_4_4&&(t1=a.RGBA4),N===a.UNSIGNED_SHORT_5_5_5_1&&(t1=a.RGB5_A1)}return(t1===a.R16F||t1===a.R32F||t1===a.RG16F||t1===a.RG32F||t1===a.RGBA16F||t1===a.RGBA32F)&&t.get("EXT_color_buffer_float"),t1}function z(H,M){let N;return H?M===null||M===E3||M===F4?N=a.DEPTH24_STENCIL8:M===T2?N=a.DEPTH32F_STENCIL8:M===k4&&(N=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===E3||M===F4?N=a.DEPTH_COMPONENT24:M===T2?N=a.DEPTH_COMPONENT32F:M===k4&&(N=a.DEPTH_COMPONENT16),N}function L(H,M){return v(H)===!0||H.isFramebufferTexture&&H.minFilter!==Q0&&H.minFilter!==u2?Math.log2(Math.max(M.width,M.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?M.mipmaps.length:1}function S(H){let M=H.target;M.removeEventListener("dispose",S),F(M),M.isVideoTexture&&o.delete(M)}function V(H){let M=H.target;M.removeEventListener("dispose",V),y(M)}function F(H){let M=c.get(H);if(M.__webglInit===void 0)return;let N=H.source,i1=m.get(N);if(i1){let u1=i1[M.__cacheKey];u1.usedTimes--,u1.usedTimes===0&&w(H),Object.keys(i1).length===0&&m.delete(N)}c.remove(H)}function w(H){let M=c.get(H);a.deleteTexture(M.__webglTexture);let N=H.source,i1=m.get(N);delete i1[M.__cacheKey],l.memory.textures--}function y(H){let M=c.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),c.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let i1=0;i1<6;i1++){if(Array.isArray(M.__webglFramebuffer[i1]))for(let u1=0;u1<M.__webglFramebuffer[i1].length;u1++)a.deleteFramebuffer(M.__webglFramebuffer[i1][u1]);else a.deleteFramebuffer(M.__webglFramebuffer[i1]);M.__webglDepthbuffer&&a.deleteRenderbuffer(M.__webglDepthbuffer[i1])}else{if(Array.isArray(M.__webglFramebuffer))for(let i1=0;i1<M.__webglFramebuffer.length;i1++)a.deleteFramebuffer(M.__webglFramebuffer[i1]);else a.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&a.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&a.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let i1=0;i1<M.__webglColorRenderbuffer.length;i1++)M.__webglColorRenderbuffer[i1]&&a.deleteRenderbuffer(M.__webglColorRenderbuffer[i1]);M.__webglDepthRenderbuffer&&a.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let N=H.textures;for(let i1=0,u1=N.length;i1<u1;i1++){let t1=c.get(N[i1]);t1.__webglTexture&&(a.deleteTexture(t1.__webglTexture),l.memory.textures--),c.remove(N[i1])}c.remove(H)}let R=0;function Z(){R=0}function U(){let H=R;return H>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+H+" texture units while this GPU supports only "+s.maxTextures),R+=1,H}function W(H){let M=[];return M.push(H.wrapS),M.push(H.wrapT),M.push(H.wrapR||0),M.push(H.magFilter),M.push(H.minFilter),M.push(H.anisotropy),M.push(H.internalFormat),M.push(H.format),M.push(H.type),M.push(H.generateMipmaps),M.push(H.premultiplyAlpha),M.push(H.flipY),M.push(H.unpackAlignment),M.push(H.colorSpace),M.join()}function J(H,M){let N=c.get(H);if(H.isVideoTexture&&_(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&N.__version!==H.version){let i1=H.image;if(i1===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(i1.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{A(N,H,M);return}}else H.isExternalTexture&&(N.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(a.TEXTURE_2D,N.__webglTexture,a.TEXTURE0+M)}function a1(H,M){let N=c.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&N.__version!==H.version){A(N,H,M);return}e.bindTexture(a.TEXTURE_2D_ARRAY,N.__webglTexture,a.TEXTURE0+M)}function l1(H,M){let N=c.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&N.__version!==H.version){A(N,H,M);return}e.bindTexture(a.TEXTURE_3D,N.__webglTexture,a.TEXTURE0+M)}function D(H,M){let N=c.get(H);if(H.version>0&&N.__version!==H.version){C(N,H,M);return}e.bindTexture(a.TEXTURE_CUBE_MAP,N.__webglTexture,a.TEXTURE0+M)}let z1={[M4]:a.REPEAT,[y3]:a.CLAMP_TO_EDGE,[R6]:a.MIRRORED_REPEAT},w1={[Q0]:a.NEAREST,[je]:a.NEAREST_MIPMAP_NEAREST,[G5]:a.NEAREST_MIPMAP_LINEAR,[u2]:a.LINEAR,[f7]:a.LINEAR_MIPMAP_NEAREST,[V3]:a.LINEAR_MIPMAP_LINEAR},S1={[Je]:a.NEVER,[ca]:a.ALWAYS,[$e]:a.LESS,[k9]:a.LEQUAL,[Qe]:a.EQUAL,[aa]:a.GEQUAL,[ta]:a.GREATER,[ea]:a.NOTEQUAL};function F1(H,M){if(M.type===T2&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===u2||M.magFilter===f7||M.magFilter===G5||M.magFilter===V3||M.minFilter===u2||M.minFilter===f7||M.minFilter===G5||M.minFilter===V3)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(H,a.TEXTURE_WRAP_S,z1[M.wrapS]),a.texParameteri(H,a.TEXTURE_WRAP_T,z1[M.wrapT]),(H===a.TEXTURE_3D||H===a.TEXTURE_2D_ARRAY)&&a.texParameteri(H,a.TEXTURE_WRAP_R,z1[M.wrapR]),a.texParameteri(H,a.TEXTURE_MAG_FILTER,w1[M.magFilter]),a.texParameteri(H,a.TEXTURE_MIN_FILTER,w1[M.minFilter]),M.compareFunction&&(a.texParameteri(H,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(H,a.TEXTURE_COMPARE_FUNC,S1[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Q0||M.minFilter!==G5&&M.minFilter!==V3||M.type===T2&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||c.get(M).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");a.texParameterf(H,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),c.get(M).__currentAnisotropy=M.anisotropy}}}function $1(H,M){let N=!1;H.__webglInit===void 0&&(H.__webglInit=!0,M.addEventListener("dispose",S));let i1=M.source,u1=m.get(i1);u1===void 0&&(u1={},m.set(i1,u1));let t1=W(M);if(t1!==H.__cacheKey){u1[t1]===void 0&&(u1[t1]={texture:a.createTexture(),usedTimes:0},l.memory.textures++,N=!0),u1[t1].usedTimes++;let L1=u1[H.__cacheKey];L1!==void 0&&(u1[H.__cacheKey].usedTimes--,L1.usedTimes===0&&w(M)),H.__cacheKey=t1,H.__webglTexture=u1[t1].texture}return N}function $(H,M,N){return Math.floor(Math.floor(H/N)/M)}function I(H,M,N,i1){let t1=H.updateRanges;if(t1.length===0)e.texSubImage2D(a.TEXTURE_2D,0,0,0,M.width,M.height,N,i1,M.data);else{t1.sort((M1,_1)=>M1.start-_1.start);let L1=0;for(let M1=1;M1<t1.length;M1++){let _1=t1[L1],G1=t1[M1],g1=_1.start+_1.count,b1=$(G1.start,M.width,4),H1=$(_1.start,M.width,4);G1.start<=g1+1&&b1===H1&&$(G1.start+G1.count-1,M.width,4)===b1?_1.count=Math.max(_1.count,G1.start+G1.count-_1.start):(++L1,t1[L1]=G1)}t1.length=L1+1;let x1=a.getParameter(a.UNPACK_ROW_LENGTH),k1=a.getParameter(a.UNPACK_SKIP_PIXELS),Z1=a.getParameter(a.UNPACK_SKIP_ROWS);a.pixelStorei(a.UNPACK_ROW_LENGTH,M.width);for(let M1=0,_1=t1.length;M1<_1;M1++){let G1=t1[M1],g1=Math.floor(G1.start/4),b1=Math.ceil(G1.count/4),H1=g1%M.width,B=Math.floor(g1/M.width),f1=b1,A1=1;a.pixelStorei(a.UNPACK_SKIP_PIXELS,H1),a.pixelStorei(a.UNPACK_SKIP_ROWS,B),e.texSubImage2D(a.TEXTURE_2D,0,H1,B,f1,A1,N,i1,M.data)}H.clearUpdateRanges(),a.pixelStorei(a.UNPACK_ROW_LENGTH,x1),a.pixelStorei(a.UNPACK_SKIP_PIXELS,k1),a.pixelStorei(a.UNPACK_SKIP_ROWS,Z1)}}function A(H,M,N){let i1=a.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(i1=a.TEXTURE_2D_ARRAY),M.isData3DTexture&&(i1=a.TEXTURE_3D);let u1=$1(H,M),t1=M.source;e.bindTexture(i1,H.__webglTexture,a.TEXTURE0+N);let L1=c.get(t1);if(t1.version!==L1.__version||u1===!0){e.activeTexture(a.TEXTURE0+N);let x1=o0.getPrimaries(o0.workingColorSpace),k1=M.colorSpace===u3?null:o0.getPrimaries(M.colorSpace),Z1=M.colorSpace===u3||x1===k1?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,M.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,M.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z1);let M1=f(M.image,!1,s.maxTextureSize);M1=c1(M,M1);let _1=i.convert(M.format,M.colorSpace),G1=i.convert(M.type),g1=b(M.internalFormat,_1,G1,M.colorSpace,M.isVideoTexture);F1(i1,M);let b1,H1=M.mipmaps,B=M.isVideoTexture!==!0,f1=L1.__version===void 0||u1===!0,A1=t1.dataReady,R1=L(M,M1);if(M.isDepthTexture)g1=z(M.format===Z4,M.type),f1&&(B?e.texStorage2D(a.TEXTURE_2D,1,g1,M1.width,M1.height):e.texImage2D(a.TEXTURE_2D,0,g1,M1.width,M1.height,0,_1,G1,null));else if(M.isDataTexture)if(H1.length>0){B&&f1&&e.texStorage2D(a.TEXTURE_2D,R1,g1,H1[0].width,H1[0].height);for(let y1=0,v1=H1.length;y1<v1;y1++)b1=H1[y1],B?A1&&e.texSubImage2D(a.TEXTURE_2D,y1,0,0,b1.width,b1.height,_1,G1,b1.data):e.texImage2D(a.TEXTURE_2D,y1,g1,b1.width,b1.height,0,_1,G1,b1.data);M.generateMipmaps=!1}else B?(f1&&e.texStorage2D(a.TEXTURE_2D,R1,g1,M1.width,M1.height),A1&&I(M,M1,_1,G1)):e.texImage2D(a.TEXTURE_2D,0,g1,M1.width,M1.height,0,_1,G1,M1.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){B&&f1&&e.texStorage3D(a.TEXTURE_2D_ARRAY,R1,g1,H1[0].width,H1[0].height,M1.depth);for(let y1=0,v1=H1.length;y1<v1;y1++)if(b1=H1[y1],M.format!==a2)if(_1!==null)if(B){if(A1)if(M.layerUpdates.size>0){let N1=B9(b1.width,b1.height,M.format,M.type);for(let Q1 of M.layerUpdates){let z0=b1.data.subarray(Q1*N1/b1.data.BYTES_PER_ELEMENT,(Q1+1)*N1/b1.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,y1,0,0,Q1,b1.width,b1.height,1,_1,z0)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,y1,0,0,0,b1.width,b1.height,M1.depth,_1,b1.data)}else e.compressedTexImage3D(a.TEXTURE_2D_ARRAY,y1,g1,b1.width,b1.height,M1.depth,0,b1.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?A1&&e.texSubImage3D(a.TEXTURE_2D_ARRAY,y1,0,0,0,b1.width,b1.height,M1.depth,_1,G1,b1.data):e.texImage3D(a.TEXTURE_2D_ARRAY,y1,g1,b1.width,b1.height,M1.depth,0,_1,G1,b1.data)}else{B&&f1&&e.texStorage2D(a.TEXTURE_2D,R1,g1,H1[0].width,H1[0].height);for(let y1=0,v1=H1.length;y1<v1;y1++)b1=H1[y1],M.format!==a2?_1!==null?B?A1&&e.compressedTexSubImage2D(a.TEXTURE_2D,y1,0,0,b1.width,b1.height,_1,b1.data):e.compressedTexImage2D(a.TEXTURE_2D,y1,g1,b1.width,b1.height,0,b1.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?A1&&e.texSubImage2D(a.TEXTURE_2D,y1,0,0,b1.width,b1.height,_1,G1,b1.data):e.texImage2D(a.TEXTURE_2D,y1,g1,b1.width,b1.height,0,_1,G1,b1.data)}else if(M.isDataArrayTexture)if(B){if(f1&&e.texStorage3D(a.TEXTURE_2D_ARRAY,R1,g1,M1.width,M1.height,M1.depth),A1)if(M.layerUpdates.size>0){let y1=B9(M1.width,M1.height,M.format,M.type);for(let v1 of M.layerUpdates){let N1=M1.data.subarray(v1*y1/M1.data.BYTES_PER_ELEMENT,(v1+1)*y1/M1.data.BYTES_PER_ELEMENT);e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,v1,M1.width,M1.height,1,_1,G1,N1)}M.clearLayerUpdates()}else e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,M1.width,M1.height,M1.depth,_1,G1,M1.data)}else e.texImage3D(a.TEXTURE_2D_ARRAY,0,g1,M1.width,M1.height,M1.depth,0,_1,G1,M1.data);else if(M.isData3DTexture)B?(f1&&e.texStorage3D(a.TEXTURE_3D,R1,g1,M1.width,M1.height,M1.depth),A1&&e.texSubImage3D(a.TEXTURE_3D,0,0,0,0,M1.width,M1.height,M1.depth,_1,G1,M1.data)):e.texImage3D(a.TEXTURE_3D,0,g1,M1.width,M1.height,M1.depth,0,_1,G1,M1.data);else if(M.isFramebufferTexture){if(f1)if(B)e.texStorage2D(a.TEXTURE_2D,R1,g1,M1.width,M1.height);else{let y1=M1.width,v1=M1.height;for(let N1=0;N1<R1;N1++)e.texImage2D(a.TEXTURE_2D,N1,g1,y1,v1,0,_1,G1,null),y1>>=1,v1>>=1}}else if(H1.length>0){if(B&&f1){let y1=o1(H1[0]);e.texStorage2D(a.TEXTURE_2D,R1,g1,y1.width,y1.height)}for(let y1=0,v1=H1.length;y1<v1;y1++)b1=H1[y1],B?A1&&e.texSubImage2D(a.TEXTURE_2D,y1,0,0,_1,G1,b1):e.texImage2D(a.TEXTURE_2D,y1,g1,_1,G1,b1);M.generateMipmaps=!1}else if(B){if(f1){let y1=o1(M1);e.texStorage2D(a.TEXTURE_2D,R1,g1,y1.width,y1.height)}A1&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,_1,G1,M1)}else e.texImage2D(a.TEXTURE_2D,0,g1,_1,G1,M1);v(M)&&g(i1),L1.__version=t1.version,M.onUpdate&&M.onUpdate(M)}H.__version=M.version}function C(H,M,N){if(M.image.length!==6)return;let i1=$1(H,M),u1=M.source;e.bindTexture(a.TEXTURE_CUBE_MAP,H.__webglTexture,a.TEXTURE0+N);let t1=c.get(u1);if(u1.version!==t1.__version||i1===!0){e.activeTexture(a.TEXTURE0+N);let L1=o0.getPrimaries(o0.workingColorSpace),x1=M.colorSpace===u3?null:o0.getPrimaries(M.colorSpace),k1=M.colorSpace===u3||L1===x1?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,M.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,M.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,k1);let Z1=M.isCompressedTexture||M.image[0].isCompressedTexture,M1=M.image[0]&&M.image[0].isDataTexture,_1=[];for(let v1=0;v1<6;v1++)!Z1&&!M1?_1[v1]=f(M.image[v1],!0,s.maxCubemapSize):_1[v1]=M1?M.image[v1].image:M.image[v1],_1[v1]=c1(M,_1[v1]);let G1=_1[0],g1=i.convert(M.format,M.colorSpace),b1=i.convert(M.type),H1=b(M.internalFormat,g1,b1,M.colorSpace),B=M.isVideoTexture!==!0,f1=t1.__version===void 0||i1===!0,A1=u1.dataReady,R1=L(M,G1);F1(a.TEXTURE_CUBE_MAP,M);let y1;if(Z1){B&&f1&&e.texStorage2D(a.TEXTURE_CUBE_MAP,R1,H1,G1.width,G1.height);for(let v1=0;v1<6;v1++){y1=_1[v1].mipmaps;for(let N1=0;N1<y1.length;N1++){let Q1=y1[N1];M.format!==a2?g1!==null?B?A1&&e.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+v1,N1,0,0,Q1.width,Q1.height,g1,Q1.data):e.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+v1,N1,H1,Q1.width,Q1.height,0,Q1.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?A1&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+v1,N1,0,0,Q1.width,Q1.height,g1,b1,Q1.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+v1,N1,H1,Q1.width,Q1.height,0,g1,b1,Q1.data)}}}else{if(y1=M.mipmaps,B&&f1){y1.length>0&&R1++;let v1=o1(_1[0]);e.texStorage2D(a.TEXTURE_CUBE_MAP,R1,H1,v1.width,v1.height)}for(let v1=0;v1<6;v1++)if(M1){B?A1&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+v1,0,0,0,_1[v1].width,_1[v1].height,g1,b1,_1[v1].data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+v1,0,H1,_1[v1].width,_1[v1].height,0,g1,b1,_1[v1].data);for(let N1=0;N1<y1.length;N1++){let z0=y1[N1].image[v1].image;B?A1&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+v1,N1+1,0,0,z0.width,z0.height,g1,b1,z0.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+v1,N1+1,H1,z0.width,z0.height,0,g1,b1,z0.data)}}else{B?A1&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+v1,0,0,0,g1,b1,_1[v1]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+v1,0,H1,g1,b1,_1[v1]);for(let N1=0;N1<y1.length;N1++){let Q1=y1[N1];B?A1&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+v1,N1+1,0,0,g1,b1,Q1.image[v1]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+v1,N1+1,H1,g1,b1,Q1.image[v1])}}}v(M)&&g(a.TEXTURE_CUBE_MAP),t1.__version=u1.version,M.onUpdate&&M.onUpdate(M)}H.__version=M.version}function Q(H,M,N,i1,u1,t1){let L1=i.convert(N.format,N.colorSpace),x1=i.convert(N.type),k1=b(N.internalFormat,L1,x1,N.colorSpace),Z1=c.get(M),M1=c.get(N);if(M1.__renderTarget=M,!Z1.__hasExternalTextures){let _1=Math.max(1,M.width>>t1),G1=Math.max(1,M.height>>t1);u1===a.TEXTURE_3D||u1===a.TEXTURE_2D_ARRAY?e.texImage3D(u1,t1,k1,_1,G1,M.depth,0,L1,x1,null):e.texImage2D(u1,t1,k1,_1,G1,0,L1,x1,null)}e.bindFramebuffer(a.FRAMEBUFFER,H),k(M)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,i1,u1,M1.__webglTexture,0,P(M)):(u1===a.TEXTURE_2D||u1>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&u1<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,i1,u1,M1.__webglTexture,t1),e.bindFramebuffer(a.FRAMEBUFFER,null)}function s1(H,M,N){if(a.bindRenderbuffer(a.RENDERBUFFER,H),M.depthBuffer){let i1=M.depthTexture,u1=i1&&i1.isDepthTexture?i1.type:null,t1=z(M.stencilBuffer,u1),L1=M.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,x1=P(M);k(M)?r.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,x1,t1,M.width,M.height):N?a.renderbufferStorageMultisample(a.RENDERBUFFER,x1,t1,M.width,M.height):a.renderbufferStorage(a.RENDERBUFFER,t1,M.width,M.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,L1,a.RENDERBUFFER,H)}else{let i1=M.textures;for(let u1=0;u1<i1.length;u1++){let t1=i1[u1],L1=i.convert(t1.format,t1.colorSpace),x1=i.convert(t1.type),k1=b(t1.internalFormat,L1,x1,t1.colorSpace),Z1=P(M);N&&k(M)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,Z1,k1,M.width,M.height):k(M)?r.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Z1,k1,M.width,M.height):a.renderbufferStorage(a.RENDERBUFFER,k1,M.width,M.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function q(H,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(a.FRAMEBUFFER,H),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let i1=c.get(M.depthTexture);i1.__renderTarget=M,(!i1.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),J(M.depthTexture,0);let u1=i1.__webglTexture,t1=P(M);if(M.depthTexture.format===x4)k(M)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,u1,0,t1):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,u1,0);else if(M.depthTexture.format===Z4)k(M)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,u1,0,t1):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,u1,0);else throw new Error("Unknown depthTexture format")}function m1(H){let M=c.get(H),N=H.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==H.depthTexture){let i1=H.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),i1){let u1=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,i1.removeEventListener("dispose",u1)};i1.addEventListener("dispose",u1),M.__depthDisposeCallback=u1}M.__boundDepthTexture=i1}if(H.depthTexture&&!M.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");let i1=H.texture.mipmaps;i1&&i1.length>0?q(M.__webglFramebuffer[0],H):q(M.__webglFramebuffer,H)}else if(N){M.__webglDepthbuffer=[];for(let i1=0;i1<6;i1++)if(e.bindFramebuffer(a.FRAMEBUFFER,M.__webglFramebuffer[i1]),M.__webglDepthbuffer[i1]===void 0)M.__webglDepthbuffer[i1]=a.createRenderbuffer(),s1(M.__webglDepthbuffer[i1],H,!1);else{let u1=H.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,t1=M.__webglDepthbuffer[i1];a.bindRenderbuffer(a.RENDERBUFFER,t1),a.framebufferRenderbuffer(a.FRAMEBUFFER,u1,a.RENDERBUFFER,t1)}}else{let i1=H.texture.mipmaps;if(i1&&i1.length>0?e.bindFramebuffer(a.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(a.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=a.createRenderbuffer(),s1(M.__webglDepthbuffer,H,!1);else{let u1=H.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,t1=M.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,t1),a.framebufferRenderbuffer(a.FRAMEBUFFER,u1,a.RENDERBUFFER,t1)}}e.bindFramebuffer(a.FRAMEBUFFER,null)}function d1(H,M,N){let i1=c.get(H);M!==void 0&&Q(i1.__webglFramebuffer,H,H.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),N!==void 0&&m1(H)}function T(H){let M=H.texture,N=c.get(H),i1=c.get(M);H.addEventListener("dispose",V);let u1=H.textures,t1=H.isWebGLCubeRenderTarget===!0,L1=u1.length>1;if(L1||(i1.__webglTexture===void 0&&(i1.__webglTexture=a.createTexture()),i1.__version=M.version,l.memory.textures++),t1){N.__webglFramebuffer=[];for(let x1=0;x1<6;x1++)if(M.mipmaps&&M.mipmaps.length>0){N.__webglFramebuffer[x1]=[];for(let k1=0;k1<M.mipmaps.length;k1++)N.__webglFramebuffer[x1][k1]=a.createFramebuffer()}else N.__webglFramebuffer[x1]=a.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){N.__webglFramebuffer=[];for(let x1=0;x1<M.mipmaps.length;x1++)N.__webglFramebuffer[x1]=a.createFramebuffer()}else N.__webglFramebuffer=a.createFramebuffer();if(L1)for(let x1=0,k1=u1.length;x1<k1;x1++){let Z1=c.get(u1[x1]);Z1.__webglTexture===void 0&&(Z1.__webglTexture=a.createTexture(),l.memory.textures++)}if(H.samples>0&&k(H)===!1){N.__webglMultisampledFramebuffer=a.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(a.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let x1=0;x1<u1.length;x1++){let k1=u1[x1];N.__webglColorRenderbuffer[x1]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,N.__webglColorRenderbuffer[x1]);let Z1=i.convert(k1.format,k1.colorSpace),M1=i.convert(k1.type),_1=b(k1.internalFormat,Z1,M1,k1.colorSpace,H.isXRRenderTarget===!0),G1=P(H);a.renderbufferStorageMultisample(a.RENDERBUFFER,G1,_1,H.width,H.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+x1,a.RENDERBUFFER,N.__webglColorRenderbuffer[x1])}a.bindRenderbuffer(a.RENDERBUFFER,null),H.depthBuffer&&(N.__webglDepthRenderbuffer=a.createRenderbuffer(),s1(N.__webglDepthRenderbuffer,H,!0)),e.bindFramebuffer(a.FRAMEBUFFER,null)}}if(t1){e.bindTexture(a.TEXTURE_CUBE_MAP,i1.__webglTexture),F1(a.TEXTURE_CUBE_MAP,M);for(let x1=0;x1<6;x1++)if(M.mipmaps&&M.mipmaps.length>0)for(let k1=0;k1<M.mipmaps.length;k1++)Q(N.__webglFramebuffer[x1][k1],H,M,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+x1,k1);else Q(N.__webglFramebuffer[x1],H,M,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+x1,0);v(M)&&g(a.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(L1){for(let x1=0,k1=u1.length;x1<k1;x1++){let Z1=u1[x1],M1=c.get(Z1),_1=a.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(_1=H.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(_1,M1.__webglTexture),F1(_1,Z1),Q(N.__webglFramebuffer,H,Z1,a.COLOR_ATTACHMENT0+x1,_1,0),v(Z1)&&g(_1)}e.unbindTexture()}else{let x1=a.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(x1=H.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(x1,i1.__webglTexture),F1(x1,M),M.mipmaps&&M.mipmaps.length>0)for(let k1=0;k1<M.mipmaps.length;k1++)Q(N.__webglFramebuffer[k1],H,M,a.COLOR_ATTACHMENT0,x1,k1);else Q(N.__webglFramebuffer,H,M,a.COLOR_ATTACHMENT0,x1,0);v(M)&&g(x1),e.unbindTexture()}H.depthBuffer&&m1(H)}function O(H){let M=H.textures;for(let N=0,i1=M.length;N<i1;N++){let u1=M[N];if(v(u1)){let t1=x(H),L1=c.get(u1).__webglTexture;e.bindTexture(t1,L1),g(t1),e.unbindTexture()}}}let G=[],K=[];function X(H){if(H.samples>0){if(k(H)===!1){let M=H.textures,N=H.width,i1=H.height,u1=a.COLOR_BUFFER_BIT,t1=H.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,L1=c.get(H),x1=M.length>1;if(x1)for(let Z1=0;Z1<M.length;Z1++)e.bindFramebuffer(a.FRAMEBUFFER,L1.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Z1,a.RENDERBUFFER,null),e.bindFramebuffer(a.FRAMEBUFFER,L1.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Z1,a.TEXTURE_2D,null,0);e.bindFramebuffer(a.READ_FRAMEBUFFER,L1.__webglMultisampledFramebuffer);let k1=H.texture.mipmaps;k1&&k1.length>0?e.bindFramebuffer(a.DRAW_FRAMEBUFFER,L1.__webglFramebuffer[0]):e.bindFramebuffer(a.DRAW_FRAMEBUFFER,L1.__webglFramebuffer);for(let Z1=0;Z1<M.length;Z1++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(u1|=a.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(u1|=a.STENCIL_BUFFER_BIT)),x1){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,L1.__webglColorRenderbuffer[Z1]);let M1=c.get(M[Z1]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,M1,0)}a.blitFramebuffer(0,0,N,i1,0,0,N,i1,u1,a.NEAREST),h===!0&&(G.length=0,K.length=0,G.push(a.COLOR_ATTACHMENT0+Z1),H.depthBuffer&&H.resolveDepthBuffer===!1&&(G.push(t1),K.push(t1),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,K)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,G))}if(e.bindFramebuffer(a.READ_FRAMEBUFFER,null),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),x1)for(let Z1=0;Z1<M.length;Z1++){e.bindFramebuffer(a.FRAMEBUFFER,L1.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Z1,a.RENDERBUFFER,L1.__webglColorRenderbuffer[Z1]);let M1=c.get(M[Z1]).__webglTexture;e.bindFramebuffer(a.FRAMEBUFFER,L1.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Z1,a.TEXTURE_2D,M1,0)}e.bindFramebuffer(a.DRAW_FRAMEBUFFER,L1.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.resolveDepthBuffer===!1&&h){let M=H.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[M])}}}function P(H){return Math.min(s.maxSamples,H.samples)}function k(H){let M=c.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function _(H){let M=l.render.frame;o.get(H)!==M&&(o.set(H,M),H.update())}function c1(H,M){let N=H.colorSpace,i1=H.format,u1=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||N!==O3&&N!==u3&&(o0.getTransfer(N)===v0?(i1!==a2||u1!==k2)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),M}function o1(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(n.width=H.naturalWidth||H.width,n.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(n.width=H.displayWidth,n.height=H.displayHeight):(n.width=H.width,n.height=H.height),n}this.allocateTextureUnit=U,this.resetTextureUnits=Z,this.setTexture2D=J,this.setTexture2DArray=a1,this.setTexture3D=l1,this.setTextureCube=D,this.rebindTextures=d1,this.setupRenderTarget=T,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=X,this.setupDepthRenderbuffer=m1,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=k}function Vh(a,t){function e(c,s=u3){let i,l=o0.getTransfer(s);if(c===k2)return a.UNSIGNED_BYTE;if(c===b7)return a.UNSIGNED_SHORT_4_4_4_4;if(c===M7)return a.UNSIGNED_SHORT_5_5_5_1;if(c===L9)return a.UNSIGNED_INT_5_9_9_9_REV;if(c===S9)return a.UNSIGNED_INT_10F_11F_11F_REV;if(c===C9)return a.BYTE;if(c===A9)return a.SHORT;if(c===k4)return a.UNSIGNED_SHORT;if(c===z7)return a.INT;if(c===E3)return a.UNSIGNED_INT;if(c===T2)return a.FLOAT;if(c===T4)return a.HALF_FLOAT;if(c===_9)return a.ALPHA;if(c===H9)return a.RGB;if(c===a2)return a.RGBA;if(c===x4)return a.DEPTH_COMPONENT;if(c===Z4)return a.DEPTH_STENCIL;if(c===x7)return a.RED;if(c===w7)return a.RED_INTEGER;if(c===V9)return a.RG;if(c===y7)return a.RG_INTEGER;if(c===C7)return a.RGBA_INTEGER;if(c===q5||c===W5||c===j5||c===X5)if(l===v0)if(i=t.get("WEBGL_compressed_texture_s3tc_srgb"),i!==null){if(c===q5)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(c===W5)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(c===j5)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(c===X5)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get("WEBGL_compressed_texture_s3tc"),i!==null){if(c===q5)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(c===W5)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(c===j5)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(c===X5)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(c===A7||c===L7||c===S7||c===_7)if(i=t.get("WEBGL_compressed_texture_pvrtc"),i!==null){if(c===A7)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(c===L7)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(c===S7)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(c===_7)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(c===H7||c===V7||c===E7)if(i=t.get("WEBGL_compressed_texture_etc"),i!==null){if(c===H7||c===V7)return l===v0?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(c===E7)return l===v0?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(c===k7||c===T7||c===F7||c===Z7||c===R7||c===P7||c===D7||c===B7||c===I7||c===N7||c===O7||c===U7||c===G7||c===q7)if(i=t.get("WEBGL_compressed_texture_astc"),i!==null){if(c===k7)return l===v0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(c===T7)return l===v0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(c===F7)return l===v0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(c===Z7)return l===v0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(c===R7)return l===v0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(c===P7)return l===v0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(c===D7)return l===v0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(c===B7)return l===v0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(c===I7)return l===v0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(c===N7)return l===v0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(c===O7)return l===v0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(c===U7)return l===v0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(c===G7)return l===v0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(c===q7)return l===v0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(c===W7||c===j7||c===X7)if(i=t.get("EXT_texture_compression_bptc"),i!==null){if(c===W7)return l===v0?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(c===j7)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(c===X7)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(c===Y7||c===K7||c===J7||c===$7)if(i=t.get("EXT_texture_compression_rgtc"),i!==null){if(c===Y7)return i.COMPRESSED_RED_RGTC1_EXT;if(c===K7)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(c===J7)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(c===$7)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return c===F4?a.UNSIGNED_INT_24_8:a[c]!==void 0?a[c]:null}return{convert:e}}var Eh=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kh=`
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

}`,$9=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let c=new L5(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=c}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,c=new H2({vertexShader:Eh,fragmentShader:kh,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new i0(new p2(20,20),c)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Q9=class extends l3{constructor(t,e){super();let c=this,s=null,i=1,l=null,r="local-floor",h=1,n=null,o=null,u=null,m=null,p=null,d=null,f=typeof XRWebGLBinding<"u",v=new $9,g={},x=e.getContextAttributes(),b=null,z=null,L=[],S=[],V=new p1,F=null,w=new I0;w.viewport=new A0;let y=new I0;y.viewport=new A0;let R=[w,y],Z=new l7,U=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(A){let C=L[A];return C===void 0&&(C=new A4,L[A]=C),C.getTargetRaySpace()},this.getControllerGrip=function(A){let C=L[A];return C===void 0&&(C=new A4,L[A]=C),C.getGripSpace()},this.getHand=function(A){let C=L[A];return C===void 0&&(C=new A4,L[A]=C),C.getHandSpace()};function J(A){let C=S.indexOf(A.inputSource);if(C===-1)return;let Q=L[C];Q!==void 0&&(Q.update(A.inputSource,A.frame,n||l),Q.dispatchEvent({type:A.type,data:A.inputSource}))}function a1(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",a1),s.removeEventListener("inputsourceschange",l1);for(let A=0;A<L.length;A++){let C=S[A];C!==null&&(S[A]=null,L[A].disconnect(C))}U=null,W=null,v.reset();for(let A in g)delete g[A];t.setRenderTarget(b),p=null,m=null,u=null,s=null,z=null,I.stop(),c.isPresenting=!1,t.setPixelRatio(F),t.setSize(V.width,V.height,!1),c.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(A){i=A,c.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(A){r=A,c.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return n||l},this.setReferenceSpace=function(A){n=A},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return u===null&&f&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(A){if(s=A,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",a1),s.addEventListener("inputsourceschange",l1),x.xrCompatible!==!0&&await e.makeXRCompatible(),F=t.getPixelRatio(),t.getSize(V),f&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,s1=null,q=null;x.depth&&(q=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=x.stencil?Z4:x4,s1=x.stencil?F4:E3);let m1={colorFormat:e.RGBA8,depthFormat:q,scaleFactor:i};u=this.getBinding(),m=u.createProjectionLayer(m1),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),z=new B2(m.textureWidth,m.textureHeight,{format:a2,type:k2,depthTexture:new A5(m.textureWidth,m.textureHeight,s1,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let Q={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),z=new B2(p.framebufferWidth,p.framebufferHeight,{format:a2,type:k2,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}z.isXRRenderTarget=!0,this.setFoveation(h),n=null,l=await s.requestReferenceSpace(r),I.setContext(s),I.start(),c.isPresenting=!0,c.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function l1(A){for(let C=0;C<A.removed.length;C++){let Q=A.removed[C],s1=S.indexOf(Q);s1>=0&&(S[s1]=null,L[s1].disconnect(Q))}for(let C=0;C<A.added.length;C++){let Q=A.added[C],s1=S.indexOf(Q);if(s1===-1){for(let m1=0;m1<L.length;m1++)if(m1>=S.length){S.push(Q),s1=m1;break}else if(S[m1]===null){S[m1]=Q,s1=m1;break}if(s1===-1)break}let q=L[s1];q&&q.connect(Q)}}let D=new j,z1=new j;function w1(A,C,Q){D.setFromMatrixPosition(C.matrixWorld),z1.setFromMatrixPosition(Q.matrixWorld);let s1=D.distanceTo(z1),q=C.projectionMatrix.elements,m1=Q.projectionMatrix.elements,d1=q[14]/(q[10]-1),T=q[14]/(q[10]+1),O=(q[9]+1)/q[5],G=(q[9]-1)/q[5],K=(q[8]-1)/q[0],X=(m1[8]+1)/m1[0],P=d1*K,k=d1*X,_=s1/(-K+X),c1=_*-K;if(C.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(c1),A.translateZ(_),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),q[10]===-1)A.projectionMatrix.copy(C.projectionMatrix),A.projectionMatrixInverse.copy(C.projectionMatrixInverse);else{let o1=d1+_,H=T+_,M=P-c1,N=k+(s1-c1),i1=O*T/H*o1,u1=G*T/H*o1;A.projectionMatrix.makePerspective(M,N,i1,u1,o1,H),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}}function S1(A,C){C===null?A.matrixWorld.copy(A.matrix):A.matrixWorld.multiplyMatrices(C.matrixWorld,A.matrix),A.matrixWorldInverse.copy(A.matrixWorld).invert()}this.updateCamera=function(A){if(s===null)return;let C=A.near,Q=A.far;v.texture!==null&&(v.depthNear>0&&(C=v.depthNear),v.depthFar>0&&(Q=v.depthFar)),Z.near=y.near=w.near=C,Z.far=y.far=w.far=Q,(U!==Z.near||W!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),U=Z.near,W=Z.far),Z.layers.mask=A.layers.mask|6,w.layers.mask=Z.layers.mask&3,y.layers.mask=Z.layers.mask&5;let s1=A.parent,q=Z.cameras;S1(Z,s1);for(let m1=0;m1<q.length;m1++)S1(q[m1],s1);q.length===2?w1(Z,w,y):Z.projectionMatrix.copy(w.projectionMatrix),F1(A,Z,s1)};function F1(A,C,Q){Q===null?A.matrix.copy(C.matrixWorld):(A.matrix.copy(Q.matrixWorld),A.matrix.invert(),A.matrix.multiply(C.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(C.projectionMatrix),A.projectionMatrixInverse.copy(C.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=D6*2*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(m===null&&p===null))return h},this.setFoveation=function(A){h=A,m!==null&&(m.fixedFoveation=A),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=A)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(Z)},this.getCameraTexture=function(A){return g[A]};let $1=null;function $(A,C){if(o=C.getViewerPose(n||l),d=C,o!==null){let Q=o.views;p!==null&&(t.setRenderTargetFramebuffer(z,p.framebuffer),t.setRenderTarget(z));let s1=!1;Q.length!==Z.cameras.length&&(Z.cameras.length=0,s1=!0);for(let T=0;T<Q.length;T++){let O=Q[T],G=null;if(p!==null)G=p.getViewport(O);else{let X=u.getViewSubImage(m,O);G=X.viewport,T===0&&(t.setRenderTargetTextures(z,X.colorTexture,X.depthStencilTexture),t.setRenderTarget(z))}let K=R[T];K===void 0&&(K=new I0,K.layers.enable(T),K.viewport=new A0,R[T]=K),K.matrix.fromArray(O.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(O.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(G.x,G.y,G.width,G.height),T===0&&(Z.matrix.copy(K.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),s1===!0&&Z.cameras.push(K)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){u=c.getBinding();let T=u.getDepthInformation(Q[0]);T&&T.isValid&&T.texture&&v.init(T,s.renderState)}if(q&&q.includes("camera-access")&&f){t.state.unbindTexture(),u=c.getBinding();for(let T=0;T<Q.length;T++){let O=Q[T].camera;if(O){let G=g[O];G||(G=new L5,g[O]=G);let K=u.getCameraImage(O);G.sourceTexture=K}}}}for(let Q=0;Q<L.length;Q++){let s1=S[Q],q=L[Q];s1!==null&&q!==void 0&&q.update(s1,C,n||l)}$1&&$1(A,C),C.detectedPlanes&&c.dispatchEvent({type:"planesdetected",data:C}),d=null}let I=new Ra;I.setAnimationLoop($),this.setAnimationLoop=function(A){$1=A},this.dispose=function(){}}},J3=new _2,Th=new m0;function Fh(a,t){function e(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function c(v,g){g.color.getRGB(v.fogColor.value,Z9(a)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function s(v,g,x,b,z){g.isMeshBasicMaterial||g.isMeshLambertMaterial?i(v,g):g.isMeshToonMaterial?(i(v,g),u(v,g)):g.isMeshPhongMaterial?(i(v,g),o(v,g)):g.isMeshStandardMaterial?(i(v,g),m(v,g),g.isMeshPhysicalMaterial&&p(v,g,z)):g.isMeshMatcapMaterial?(i(v,g),d(v,g)):g.isMeshDepthMaterial?i(v,g):g.isMeshDistanceMaterial?(i(v,g),f(v,g)):g.isMeshNormalMaterial?i(v,g):g.isLineBasicMaterial?(l(v,g),g.isLineDashedMaterial&&r(v,g)):g.isPointsMaterial?h(v,g,x,b):g.isSpriteMaterial?n(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function i(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,e(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,e(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,e(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===R0&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,e(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===R0&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,e(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,e(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);let x=t.get(g),b=x.envMap,z=x.envMapRotation;b&&(v.envMap.value=b,J3.copy(z),J3.x*=-1,J3.y*=-1,J3.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(J3.y*=-1,J3.z*=-1),v.envMapRotation.value.setFromMatrix4(Th.makeRotationFromEuler(J3)),v.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,v.aoMapTransform))}function l(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,e(g.map,v.mapTransform))}function r(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function h(v,g,x,b){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*x,v.scale.value=b*.5,g.map&&(v.map.value=g.map,e(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,e(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function n(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,e(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,e(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function o(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function u(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function m(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function p(v,g,x){v.ior.value=g.ior,g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===R0&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=x.texture,v.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,v.specularIntensityMapTransform))}function d(v,g){g.matcap&&(v.matcap.value=g.matcap)}function f(v,g){let x=t.get(g).light;v.referencePosition.value.setFromMatrixPosition(x.matrixWorld),v.nearDistance.value=x.shadow.camera.near,v.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:c,refreshMaterialUniforms:s}}function Zh(a,t,e,c){let s={},i={},l=[],r=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function h(x,b){let z=b.program;c.uniformBlockBinding(x,z)}function n(x,b){let z=s[x.id];z===void 0&&(d(x),z=o(x),s[x.id]=z,x.addEventListener("dispose",v));let L=b.program;c.updateUBOMapping(x,L);let S=t.render.frame;i[x.id]!==S&&(m(x),i[x.id]=S)}function o(x){let b=u();x.__bindingPointIndex=b;let z=a.createBuffer(),L=x.__size,S=x.usage;return a.bindBuffer(a.UNIFORM_BUFFER,z),a.bufferData(a.UNIFORM_BUFFER,L,S),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,b,z),z}function u(){for(let x=0;x<r;x++)if(l.indexOf(x)===-1)return l.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(x){let b=s[x.id],z=x.uniforms,L=x.__cache;a.bindBuffer(a.UNIFORM_BUFFER,b);for(let S=0,V=z.length;S<V;S++){let F=Array.isArray(z[S])?z[S]:[z[S]];for(let w=0,y=F.length;w<y;w++){let R=F[w];if(p(R,S,w,L)===!0){let Z=R.__offset,U=Array.isArray(R.value)?R.value:[R.value],W=0;for(let J=0;J<U.length;J++){let a1=U[J],l1=f(a1);typeof a1=="number"||typeof a1=="boolean"?(R.__data[0]=a1,a.bufferSubData(a.UNIFORM_BUFFER,Z+W,R.__data)):a1.isMatrix3?(R.__data[0]=a1.elements[0],R.__data[1]=a1.elements[1],R.__data[2]=a1.elements[2],R.__data[3]=0,R.__data[4]=a1.elements[3],R.__data[5]=a1.elements[4],R.__data[6]=a1.elements[5],R.__data[7]=0,R.__data[8]=a1.elements[6],R.__data[9]=a1.elements[7],R.__data[10]=a1.elements[8],R.__data[11]=0):(a1.toArray(R.__data,W),W+=l1.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,Z,R.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function p(x,b,z,L){let S=x.value,V=b+"_"+z;if(L[V]===void 0)return typeof S=="number"||typeof S=="boolean"?L[V]=S:L[V]=S.clone(),!0;{let F=L[V];if(typeof S=="number"||typeof S=="boolean"){if(F!==S)return L[V]=S,!0}else if(F.equals(S)===!1)return F.copy(S),!0}return!1}function d(x){let b=x.uniforms,z=0,L=16;for(let V=0,F=b.length;V<F;V++){let w=Array.isArray(b[V])?b[V]:[b[V]];for(let y=0,R=w.length;y<R;y++){let Z=w[y],U=Array.isArray(Z.value)?Z.value:[Z.value];for(let W=0,J=U.length;W<J;W++){let a1=U[W],l1=f(a1),D=z%L,z1=D%l1.boundary,w1=D+z1;z+=z1,w1!==0&&L-w1<l1.storage&&(z+=L-w1),Z.__data=new Float32Array(l1.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=z,z+=l1.storage}}}let S=z%L;return S>0&&(z+=L-S),x.__size=z,x.__cache={},this}function f(x){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),b}function v(x){let b=x.target;b.removeEventListener("dispose",v);let z=l.indexOf(b.__bindingPointIndex);l.splice(z,1),a.deleteBuffer(s[b.id]),delete s[b.id],delete i[b.id]}function g(){for(let x in s)a.deleteBuffer(s[x]);l=[],s={},i={}}return{bind:h,update:n,dispose:g}}var a8=class{constructor(t={}){let{canvas:e=sa(),context:c=null,depth:s=!0,stencil:i=!1,alpha:l=!1,antialias:r=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:n=!1,powerPreference:o="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let p;if(c!==null){if(typeof WebGLRenderingContext<"u"&&c instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=c.getContextAttributes().alpha}else p=l;let d=new Uint32Array(4),f=new Int32Array(4),v=null,g=null,x=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=o3,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let z=this,L=!1;this._outputColorSpace=V0;let S=0,V=0,F=null,w=-1,y=null,R=new A0,Z=new A0,U=null,W=new J1(0),J=0,a1=e.width,l1=e.height,D=1,z1=null,w1=null,S1=new A0(0,0,a1,l1),F1=new A0(0,0,a1,l1),$1=!1,$=new _4,I=!1,A=!1,C=new m0,Q=new j,s1=new A0,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},m1=!1;function d1(){return F===null?D:1}let T=c;function O(E,Y){return e.getContext(E,Y)}try{let E={alpha:!0,depth:s,stencil:i,antialias:r,premultipliedAlpha:h,preserveDrawingBuffer:n,powerPreference:o,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",A1,!1),e.addEventListener("webglcontextrestored",R1,!1),e.addEventListener("webglcontextcreationerror",y1,!1),T===null){let Y="webgl2";if(T=O(Y,E),T===null)throw O(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let G,K,X,P,k,_,c1,o1,H,M,N,i1,u1,t1,L1,x1,k1,Z1,M1,_1,G1,g1,b1,H1;function B(){G=new $r(T),G.init(),g1=new Vh(T,G),K=new qr(T,G,t,g1),X=new _h(T,G),K.reversedDepthBuffer&&m&&X.buffers.depth.setReversed(!0),P=new en(T),k=new vh,_=new Hh(T,G,X,k,K,g1,P),c1=new jr(z),o1=new Jr(z),H=new ri(T),b1=new Ur(T,H),M=new Qr(T,H,P,b1),N=new cn(T,M,H,P),M1=new an(T,K,_),x1=new Wr(k),i1=new gh(z,c1,o1,G,K,b1,x1),u1=new Fh(z,k),t1=new fh,L1=new yh(G),Z1=new Or(z,c1,o1,X,N,p,h),k1=new Lh(z,N,K),H1=new Zh(T,P,K,X),_1=new Gr(T,G,P),G1=new tn(T,G,P),P.programs=i1.programs,z.capabilities=K,z.extensions=G,z.properties=k,z.renderLists=t1,z.shadowMap=k1,z.state=X,z.info=P}B();let f1=new Q9(z,T);this.xr=f1,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let E=G.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=G.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(E){E!==void 0&&(D=E,this.setSize(a1,l1,!1))},this.getSize=function(E){return E.set(a1,l1)},this.setSize=function(E,Y,r1=!0){if(f1.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}a1=E,l1=Y,e.width=Math.floor(E*D),e.height=Math.floor(Y*D),r1===!0&&(e.style.width=E+"px",e.style.height=Y+"px"),this.setViewport(0,0,E,Y)},this.getDrawingBufferSize=function(E){return E.set(a1*D,l1*D).floor()},this.setDrawingBufferSize=function(E,Y,r1){a1=E,l1=Y,D=r1,e.width=Math.floor(E*r1),e.height=Math.floor(Y*r1),this.setViewport(0,0,E,Y)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(S1)},this.setViewport=function(E,Y,r1,n1){E.isVector4?S1.set(E.x,E.y,E.z,E.w):S1.set(E,Y,r1,n1),X.viewport(R.copy(S1).multiplyScalar(D).round())},this.getScissor=function(E){return E.copy(F1)},this.setScissor=function(E,Y,r1,n1){E.isVector4?F1.set(E.x,E.y,E.z,E.w):F1.set(E,Y,r1,n1),X.scissor(Z.copy(F1).multiplyScalar(D).round())},this.getScissorTest=function(){return $1},this.setScissorTest=function(E){X.setScissorTest($1=E)},this.setOpaqueSort=function(E){z1=E},this.setTransparentSort=function(E){w1=E},this.getClearColor=function(E){return E.copy(Z1.getClearColor())},this.setClearColor=function(){Z1.setClearColor(...arguments)},this.getClearAlpha=function(){return Z1.getClearAlpha()},this.setClearAlpha=function(){Z1.setClearAlpha(...arguments)},this.clear=function(E=!0,Y=!0,r1=!0){let n1=0;if(E){let e1=!1;if(F!==null){let C1=F.texture.format;e1=C1===C7||C1===y7||C1===w7}if(e1){let C1=F.texture.type,T1=C1===k2||C1===E3||C1===k4||C1===F4||C1===b7||C1===M7,B1=Z1.getClearColor(),P1=Z1.getClearAlpha(),j1=B1.r,K1=B1.g,q1=B1.b;T1?(d[0]=j1,d[1]=K1,d[2]=q1,d[3]=P1,T.clearBufferuiv(T.COLOR,0,d)):(f[0]=j1,f[1]=K1,f[2]=q1,f[3]=P1,T.clearBufferiv(T.COLOR,0,f))}else n1|=T.COLOR_BUFFER_BIT}Y&&(n1|=T.DEPTH_BUFFER_BIT),r1&&(n1|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(n1)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",A1,!1),e.removeEventListener("webglcontextrestored",R1,!1),e.removeEventListener("webglcontextcreationerror",y1,!1),Z1.dispose(),t1.dispose(),L1.dispose(),k.dispose(),c1.dispose(),o1.dispose(),N.dispose(),b1.dispose(),H1.dispose(),i1.dispose(),f1.dispose(),f1.removeEventListener("sessionstart",P2),f1.removeEventListener("sessionend",Dt),T3.stop()};function A1(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function R1(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let E=P.autoReset,Y=k1.enabled,r1=k1.autoUpdate,n1=k1.needsUpdate,e1=k1.type;B(),P.autoReset=E,k1.enabled=Y,k1.autoUpdate=r1,k1.needsUpdate=n1,k1.type=e1}function y1(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function v1(E){let Y=E.target;Y.removeEventListener("dispose",v1),N1(Y)}function N1(E){Q1(E),k.remove(E)}function Q1(E){let Y=k.get(E).programs;Y!==void 0&&(Y.forEach(function(r1){i1.releaseProgram(r1)}),E.isShaderMaterial&&i1.releaseShaderCache(E))}this.renderBufferDirect=function(E,Y,r1,n1,e1,C1){Y===null&&(Y=q);let T1=e1.isMesh&&e1.matrixWorld.determinant()<0,B1=Xc(E,Y,r1,n1,e1);X.setMaterial(n1,T1);let P1=r1.index,j1=1;if(n1.wireframe===!0){if(P1=M.getWireframeAttribute(r1),P1===void 0)return;j1=2}let K1=r1.drawRange,q1=r1.attributes.position,r0=K1.start*j1,d0=(K1.start+K1.count)*j1;C1!==null&&(r0=Math.max(r0,C1.start*j1),d0=Math.min(d0,(C1.start+C1.count)*j1)),P1!==null?(r0=Math.max(r0,0),d0=Math.min(d0,P1.count)):q1!=null&&(r0=Math.max(r0,0),d0=Math.min(d0,q1.count));let _0=d0-r0;if(_0<0||_0===1/0)return;b1.setup(e1,n1,B1,r1,P1);let M0,f0=_1;if(P1!==null&&(M0=H.get(P1),f0=G1,f0.setIndex(M0)),e1.isMesh)n1.wireframe===!0?(X.setLineWidth(n1.wireframeLinewidth*d1()),f0.setMode(T.LINES)):f0.setMode(T.TRIANGLES);else if(e1.isLine){let W1=n1.linewidth;W1===void 0&&(W1=1),X.setLineWidth(W1*d1()),e1.isLineSegments?f0.setMode(T.LINES):e1.isLineLoop?f0.setMode(T.LINE_LOOP):f0.setMode(T.LINE_STRIP)}else e1.isPoints?f0.setMode(T.POINTS):e1.isSprite&&f0.setMode(T.TRIANGLES);if(e1.isBatchedMesh)if(e1._multiDrawInstances!==null)w4("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),f0.renderMultiDrawInstances(e1._multiDrawStarts,e1._multiDrawCounts,e1._multiDrawCount,e1._multiDrawInstances);else if(G.get("WEBGL_multi_draw"))f0.renderMultiDraw(e1._multiDrawStarts,e1._multiDrawCounts,e1._multiDrawCount);else{let W1=e1._multiDrawStarts,w0=e1._multiDrawCounts,u0=e1._multiDrawCount,l2=P1?H.get(P1).bytesPerElement:1,i4=k.get(n1).currentProgram.getUniforms();for(let r2=0;r2<u0;r2++)i4.setValue(T,"_gl_DrawID",r2),f0.render(W1[r2]/l2,w0[r2])}else if(e1.isInstancedMesh)f0.renderInstances(r0,_0,e1.count);else if(r1.isInstancedBufferGeometry){let W1=r1._maxInstanceCount!==void 0?r1._maxInstanceCount:1/0,w0=Math.min(r1.instanceCount,W1);f0.renderInstances(r0,_0,w0)}else f0.render(r0,_0)};function z0(E,Y,r1){E.transparent===!0&&E.side===v2&&E.forceSinglePass===!1?(E.side=R0,E.needsUpdate=!0,o6(E,Y,r1),E.side=i3,E.needsUpdate=!0,o6(E,Y,r1),E.side=v2):o6(E,Y,r1)}this.compile=function(E,Y,r1=null){r1===null&&(r1=E),g=L1.get(r1),g.init(Y),b.push(g),r1.traverseVisible(function(e1){e1.isLight&&e1.layers.test(Y.layers)&&(g.pushLight(e1),e1.castShadow&&g.pushShadow(e1))}),E!==r1&&E.traverseVisible(function(e1){e1.isLight&&e1.layers.test(Y.layers)&&(g.pushLight(e1),e1.castShadow&&g.pushShadow(e1))}),g.setupLights();let n1=new Set;return E.traverse(function(e1){if(!(e1.isMesh||e1.isPoints||e1.isLine||e1.isSprite))return;let C1=e1.material;if(C1)if(Array.isArray(C1))for(let T1=0;T1<C1.length;T1++){let B1=C1[T1];z0(B1,r1,e1),n1.add(B1)}else z0(C1,r1,e1),n1.add(C1)}),g=b.pop(),n1},this.compileAsync=function(E,Y,r1=null){let n1=this.compile(E,Y,r1);return new Promise(e1=>{function C1(){if(n1.forEach(function(T1){k.get(T1).currentProgram.isReady()&&n1.delete(T1)}),n1.size===0){e1(E);return}setTimeout(C1,10)}G.get("KHR_parallel_shader_compile")!==null?C1():setTimeout(C1,10)})};let g0=null;function J2(E){g0&&g0(E)}function P2(){T3.stop()}function Dt(){T3.start()}let T3=new Ra;T3.setAnimationLoop(J2),typeof self<"u"&&T3.setContext(self),this.setAnimationLoop=function(E){g0=E,f1.setAnimationLoop(E),E===null?T3.stop():T3.start()},f1.addEventListener("sessionstart",P2),f1.addEventListener("sessionend",Dt),this.render=function(E,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),f1.enabled===!0&&f1.isPresenting===!0&&(f1.cameraAutoUpdate===!0&&f1.updateCamera(Y),Y=f1.getCamera()),E.isScene===!0&&E.onBeforeRender(z,E,Y,F),g=L1.get(E,b.length),g.init(Y),b.push(g),C.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),$.setFromProjectionMatrix(C,S2,Y.reversedDepth),A=this.localClippingEnabled,I=x1.init(this.clippingPlanes,A),v=t1.get(E,x.length),v.init(),x.push(v),f1.enabled===!0&&f1.isPresenting===!0){let C1=z.xr.getDepthSensingMesh();C1!==null&&S8(C1,Y,-1/0,z.sortObjects)}S8(E,Y,0,z.sortObjects),v.finish(),z.sortObjects===!0&&v.sort(z1,w1),m1=f1.enabled===!1||f1.isPresenting===!1||f1.hasDepthSensing()===!1,m1&&Z1.addToRenderList(v,E),this.info.render.frame++,I===!0&&x1.beginShadows();let r1=g.state.shadowsArray;k1.render(r1,E,Y),I===!0&&x1.endShadows(),this.info.autoReset===!0&&this.info.reset();let n1=v.opaque,e1=v.transmissive;if(g.setupLights(),Y.isArrayCamera){let C1=Y.cameras;if(e1.length>0)for(let T1=0,B1=C1.length;T1<B1;T1++){let P1=C1[T1];It(n1,e1,E,P1)}m1&&Z1.render(E);for(let T1=0,B1=C1.length;T1<B1;T1++){let P1=C1[T1];Bt(v,E,P1,P1.viewport)}}else e1.length>0&&It(n1,e1,E,Y),m1&&Z1.render(E),Bt(v,E,Y);F!==null&&V===0&&(_.updateMultisampleRenderTarget(F),_.updateRenderTargetMipmap(F)),E.isScene===!0&&E.onAfterRender(z,E,Y),b1.resetDefaultState(),w=-1,y=null,b.pop(),b.length>0?(g=b[b.length-1],I===!0&&x1.setGlobalState(z.clippingPlanes,g.state.camera)):g=null,x.pop(),x.length>0?v=x[x.length-1]:v=null};function S8(E,Y,r1,n1){if(E.visible===!1)return;if(E.layers.test(Y.layers)){if(E.isGroup)r1=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(Y);else if(E.isLight)g.pushLight(E),E.castShadow&&g.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||$.intersectsSprite(E)){n1&&s1.setFromMatrixPosition(E.matrixWorld).applyMatrix4(C);let T1=N.update(E),B1=E.material;B1.visible&&v.push(E,T1,B1,r1,s1.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||$.intersectsObject(E))){let T1=N.update(E),B1=E.material;if(n1&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),s1.copy(E.boundingSphere.center)):(T1.boundingSphere===null&&T1.computeBoundingSphere(),s1.copy(T1.boundingSphere.center)),s1.applyMatrix4(E.matrixWorld).applyMatrix4(C)),Array.isArray(B1)){let P1=T1.groups;for(let j1=0,K1=P1.length;j1<K1;j1++){let q1=P1[j1],r0=B1[q1.materialIndex];r0&&r0.visible&&v.push(E,T1,r0,r1,s1.z,q1)}}else B1.visible&&v.push(E,T1,B1,r1,s1.z,null)}}let C1=E.children;for(let T1=0,B1=C1.length;T1<B1;T1++)S8(C1[T1],Y,r1,n1)}function Bt(E,Y,r1,n1){let e1=E.opaque,C1=E.transmissive,T1=E.transparent;g.setupLightsView(r1),I===!0&&x1.setGlobalState(z.clippingPlanes,r1),n1&&X.viewport(R.copy(n1)),e1.length>0&&h6(e1,Y,r1),C1.length>0&&h6(C1,Y,r1),T1.length>0&&h6(T1,Y,r1),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function It(E,Y,r1,n1){if((r1.isScene===!0?r1.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[n1.id]===void 0&&(g.state.transmissionRenderTarget[n1.id]=new B2(1,1,{generateMipmaps:!0,type:G.has("EXT_color_buffer_half_float")||G.has("EXT_color_buffer_float")?T4:k2,minFilter:V3,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:o0.workingColorSpace}));let C1=g.state.transmissionRenderTarget[n1.id],T1=n1.viewport||R;C1.setSize(T1.z*z.transmissionResolutionScale,T1.w*z.transmissionResolutionScale);let B1=z.getRenderTarget(),P1=z.getActiveCubeFace(),j1=z.getActiveMipmapLevel();z.setRenderTarget(C1),z.getClearColor(W),J=z.getClearAlpha(),J<1&&z.setClearColor(16777215,.5),z.clear(),m1&&Z1.render(r1);let K1=z.toneMapping;z.toneMapping=o3;let q1=n1.viewport;if(n1.viewport!==void 0&&(n1.viewport=void 0),g.setupLightsView(n1),I===!0&&x1.setGlobalState(z.clippingPlanes,n1),h6(E,r1,n1),_.updateMultisampleRenderTarget(C1),_.updateRenderTargetMipmap(C1),G.has("WEBGL_multisampled_render_to_texture")===!1){let r0=!1;for(let d0=0,_0=Y.length;d0<_0;d0++){let M0=Y[d0],f0=M0.object,W1=M0.geometry,w0=M0.material,u0=M0.group;if(w0.side===v2&&f0.layers.test(n1.layers)){let l2=w0.side;w0.side=R0,w0.needsUpdate=!0,Nt(f0,r1,n1,W1,w0,u0),w0.side=l2,w0.needsUpdate=!0,r0=!0}}r0===!0&&(_.updateMultisampleRenderTarget(C1),_.updateRenderTargetMipmap(C1))}z.setRenderTarget(B1,P1,j1),z.setClearColor(W,J),q1!==void 0&&(n1.viewport=q1),z.toneMapping=K1}function h6(E,Y,r1){let n1=Y.isScene===!0?Y.overrideMaterial:null;for(let e1=0,C1=E.length;e1<C1;e1++){let T1=E[e1],B1=T1.object,P1=T1.geometry,j1=T1.group,K1=T1.material;K1.allowOverride===!0&&n1!==null&&(K1=n1),B1.layers.test(r1.layers)&&Nt(B1,Y,r1,P1,K1,j1)}}function Nt(E,Y,r1,n1,e1,C1){E.onBeforeRender(z,Y,r1,n1,e1,C1),E.modelViewMatrix.multiplyMatrices(r1.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),e1.onBeforeRender(z,Y,r1,n1,E,C1),e1.transparent===!0&&e1.side===v2&&e1.forceSinglePass===!1?(e1.side=R0,e1.needsUpdate=!0,z.renderBufferDirect(r1,Y,n1,e1,E,C1),e1.side=i3,e1.needsUpdate=!0,z.renderBufferDirect(r1,Y,n1,e1,E,C1),e1.side=v2):z.renderBufferDirect(r1,Y,n1,e1,E,C1),E.onAfterRender(z,Y,r1,n1,e1,C1)}function o6(E,Y,r1){Y.isScene!==!0&&(Y=q);let n1=k.get(E),e1=g.state.lights,C1=g.state.shadowsArray,T1=e1.state.version,B1=i1.getParameters(E,e1.state,C1,Y,r1),P1=i1.getProgramCacheKey(B1),j1=n1.programs;n1.environment=E.isMeshStandardMaterial?Y.environment:null,n1.fog=Y.fog,n1.envMap=(E.isMeshStandardMaterial?o1:c1).get(E.envMap||n1.environment),n1.envMapRotation=n1.environment!==null&&E.envMap===null?Y.environmentRotation:E.envMapRotation,j1===void 0&&(E.addEventListener("dispose",v1),j1=new Map,n1.programs=j1);let K1=j1.get(P1);if(K1!==void 0){if(n1.currentProgram===K1&&n1.lightsStateVersion===T1)return Ut(E,B1),K1}else B1.uniforms=i1.getUniforms(E),E.onBeforeCompile(B1,z),K1=i1.acquireProgram(B1,P1),j1.set(P1,K1),n1.uniforms=B1.uniforms;let q1=n1.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(q1.clippingPlanes=x1.uniform),Ut(E,B1),n1.needsLights=Kc(E),n1.lightsStateVersion=T1,n1.needsLights&&(q1.ambientLightColor.value=e1.state.ambient,q1.lightProbe.value=e1.state.probe,q1.directionalLights.value=e1.state.directional,q1.directionalLightShadows.value=e1.state.directionalShadow,q1.spotLights.value=e1.state.spot,q1.spotLightShadows.value=e1.state.spotShadow,q1.rectAreaLights.value=e1.state.rectArea,q1.ltc_1.value=e1.state.rectAreaLTC1,q1.ltc_2.value=e1.state.rectAreaLTC2,q1.pointLights.value=e1.state.point,q1.pointLightShadows.value=e1.state.pointShadow,q1.hemisphereLights.value=e1.state.hemi,q1.directionalShadowMap.value=e1.state.directionalShadowMap,q1.directionalShadowMatrix.value=e1.state.directionalShadowMatrix,q1.spotShadowMap.value=e1.state.spotShadowMap,q1.spotLightMatrix.value=e1.state.spotLightMatrix,q1.spotLightMap.value=e1.state.spotLightMap,q1.pointShadowMap.value=e1.state.pointShadowMap,q1.pointShadowMatrix.value=e1.state.pointShadowMatrix),n1.currentProgram=K1,n1.uniformsList=null,K1}function Ot(E){if(E.uniformsList===null){let Y=E.currentProgram.getUniforms();E.uniformsList=B4.seqWithValue(Y.seq,E.uniforms)}return E.uniformsList}function Ut(E,Y){let r1=k.get(E);r1.outputColorSpace=Y.outputColorSpace,r1.batching=Y.batching,r1.batchingColor=Y.batchingColor,r1.instancing=Y.instancing,r1.instancingColor=Y.instancingColor,r1.instancingMorph=Y.instancingMorph,r1.skinning=Y.skinning,r1.morphTargets=Y.morphTargets,r1.morphNormals=Y.morphNormals,r1.morphColors=Y.morphColors,r1.morphTargetsCount=Y.morphTargetsCount,r1.numClippingPlanes=Y.numClippingPlanes,r1.numIntersection=Y.numClipIntersection,r1.vertexAlphas=Y.vertexAlphas,r1.vertexTangents=Y.vertexTangents,r1.toneMapping=Y.toneMapping}function Xc(E,Y,r1,n1,e1){Y.isScene!==!0&&(Y=q),_.resetTextureUnits();let C1=Y.fog,T1=n1.isMeshStandardMaterial?Y.environment:null,B1=F===null?z.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:O3,P1=(n1.isMeshStandardMaterial?o1:c1).get(n1.envMap||T1),j1=n1.vertexColors===!0&&!!r1.attributes.color&&r1.attributes.color.itemSize===4,K1=!!r1.attributes.tangent&&(!!n1.normalMap||n1.anisotropy>0),q1=!!r1.morphAttributes.position,r0=!!r1.morphAttributes.normal,d0=!!r1.morphAttributes.color,_0=o3;n1.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(_0=z.toneMapping);let M0=r1.morphAttributes.position||r1.morphAttributes.normal||r1.morphAttributes.color,f0=M0!==void 0?M0.length:0,W1=k.get(n1),w0=g.state.lights;if(I===!0&&(A===!0||E!==y)){let q0=E===y&&n1.id===w;x1.setState(n1,E,q0)}let u0=!1;n1.version===W1.__version?(W1.needsLights&&W1.lightsStateVersion!==w0.state.version||W1.outputColorSpace!==B1||e1.isBatchedMesh&&W1.batching===!1||!e1.isBatchedMesh&&W1.batching===!0||e1.isBatchedMesh&&W1.batchingColor===!0&&e1.colorTexture===null||e1.isBatchedMesh&&W1.batchingColor===!1&&e1.colorTexture!==null||e1.isInstancedMesh&&W1.instancing===!1||!e1.isInstancedMesh&&W1.instancing===!0||e1.isSkinnedMesh&&W1.skinning===!1||!e1.isSkinnedMesh&&W1.skinning===!0||e1.isInstancedMesh&&W1.instancingColor===!0&&e1.instanceColor===null||e1.isInstancedMesh&&W1.instancingColor===!1&&e1.instanceColor!==null||e1.isInstancedMesh&&W1.instancingMorph===!0&&e1.morphTexture===null||e1.isInstancedMesh&&W1.instancingMorph===!1&&e1.morphTexture!==null||W1.envMap!==P1||n1.fog===!0&&W1.fog!==C1||W1.numClippingPlanes!==void 0&&(W1.numClippingPlanes!==x1.numPlanes||W1.numIntersection!==x1.numIntersection)||W1.vertexAlphas!==j1||W1.vertexTangents!==K1||W1.morphTargets!==q1||W1.morphNormals!==r0||W1.morphColors!==d0||W1.toneMapping!==_0||W1.morphTargetsCount!==f0)&&(u0=!0):(u0=!0,W1.__version=n1.version);let l2=W1.currentProgram;u0===!0&&(l2=o6(n1,Y,e1));let i4=!1,r2=!1,a5=!1,y0=l2.getUniforms(),z2=W1.uniforms;if(X.useProgram(l2.program)&&(i4=!0,r2=!0,a5=!0),n1.id!==w&&(w=n1.id,r2=!0),i4||y!==E){X.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),y0.setValue(T,"projectionMatrix",E.projectionMatrix),y0.setValue(T,"viewMatrix",E.matrixWorldInverse);let K0=y0.map.cameraPosition;K0!==void 0&&K0.setValue(T,Q.setFromMatrixPosition(E.matrixWorld)),K.logarithmicDepthBuffer&&y0.setValue(T,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(n1.isMeshPhongMaterial||n1.isMeshToonMaterial||n1.isMeshLambertMaterial||n1.isMeshBasicMaterial||n1.isMeshStandardMaterial||n1.isShaderMaterial)&&y0.setValue(T,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,r2=!0,a5=!0)}if(e1.isSkinnedMesh){y0.setOptional(T,e1,"bindMatrix"),y0.setOptional(T,e1,"bindMatrixInverse");let q0=e1.skeleton;q0&&(q0.boneTexture===null&&q0.computeBoneTexture(),y0.setValue(T,"boneTexture",q0.boneTexture,_))}e1.isBatchedMesh&&(y0.setOptional(T,e1,"batchingTexture"),y0.setValue(T,"batchingTexture",e1._matricesTexture,_),y0.setOptional(T,e1,"batchingIdTexture"),y0.setValue(T,"batchingIdTexture",e1._indirectTexture,_),y0.setOptional(T,e1,"batchingColorTexture"),e1._colorsTexture!==null&&y0.setValue(T,"batchingColorTexture",e1._colorsTexture,_));let b2=r1.morphAttributes;if((b2.position!==void 0||b2.normal!==void 0||b2.color!==void 0)&&M1.update(e1,r1,l2),(r2||W1.receiveShadow!==e1.receiveShadow)&&(W1.receiveShadow=e1.receiveShadow,y0.setValue(T,"receiveShadow",e1.receiveShadow)),n1.isMeshGouraudMaterial&&n1.envMap!==null&&(z2.envMap.value=P1,z2.flipEnvMap.value=P1.isCubeTexture&&P1.isRenderTargetTexture===!1?-1:1),n1.isMeshStandardMaterial&&n1.envMap===null&&Y.environment!==null&&(z2.envMapIntensity.value=Y.environmentIntensity),r2&&(y0.setValue(T,"toneMappingExposure",z.toneMappingExposure),W1.needsLights&&Yc(z2,a5),C1&&n1.fog===!0&&u1.refreshFogUniforms(z2,C1),u1.refreshMaterialUniforms(z2,n1,D,l1,g.state.transmissionRenderTarget[E.id]),B4.upload(T,Ot(W1),z2,_)),n1.isShaderMaterial&&n1.uniformsNeedUpdate===!0&&(B4.upload(T,Ot(W1),z2,_),n1.uniformsNeedUpdate=!1),n1.isSpriteMaterial&&y0.setValue(T,"center",e1.center),y0.setValue(T,"modelViewMatrix",e1.modelViewMatrix),y0.setValue(T,"normalMatrix",e1.normalMatrix),y0.setValue(T,"modelMatrix",e1.matrixWorld),n1.isShaderMaterial||n1.isRawShaderMaterial){let q0=n1.uniformsGroups;for(let K0=0,_8=q0.length;K0<_8;K0++){let F3=q0[K0];H1.update(F3,l2),H1.bind(F3,l2)}}return l2}function Yc(E,Y){E.ambientLightColor.needsUpdate=Y,E.lightProbe.needsUpdate=Y,E.directionalLights.needsUpdate=Y,E.directionalLightShadows.needsUpdate=Y,E.pointLights.needsUpdate=Y,E.pointLightShadows.needsUpdate=Y,E.spotLights.needsUpdate=Y,E.spotLightShadows.needsUpdate=Y,E.rectAreaLights.needsUpdate=Y,E.hemisphereLights.needsUpdate=Y}function Kc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(E,Y,r1){let n1=k.get(E);n1.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,n1.__autoAllocateDepthBuffer===!1&&(n1.__useRenderToTexture=!1),k.get(E.texture).__webglTexture=Y,k.get(E.depthTexture).__webglTexture=n1.__autoAllocateDepthBuffer?void 0:r1,n1.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,Y){let r1=k.get(E);r1.__webglFramebuffer=Y,r1.__useDefaultFramebuffer=Y===void 0};let Jc=T.createFramebuffer();this.setRenderTarget=function(E,Y=0,r1=0){F=E,S=Y,V=r1;let n1=!0,e1=null,C1=!1,T1=!1;if(E){let P1=k.get(E);if(P1.__useDefaultFramebuffer!==void 0)X.bindFramebuffer(T.FRAMEBUFFER,null),n1=!1;else if(P1.__webglFramebuffer===void 0)_.setupRenderTarget(E);else if(P1.__hasExternalTextures)_.rebindTextures(E,k.get(E.texture).__webglTexture,k.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let q1=E.depthTexture;if(P1.__boundDepthTexture!==q1){if(q1!==null&&k.has(q1)&&(E.width!==q1.image.width||E.height!==q1.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_.setupDepthRenderbuffer(E)}}let j1=E.texture;(j1.isData3DTexture||j1.isDataArrayTexture||j1.isCompressedArrayTexture)&&(T1=!0);let K1=k.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(K1[Y])?e1=K1[Y][r1]:e1=K1[Y],C1=!0):E.samples>0&&_.useMultisampledRTT(E)===!1?e1=k.get(E).__webglMultisampledFramebuffer:Array.isArray(K1)?e1=K1[r1]:e1=K1,R.copy(E.viewport),Z.copy(E.scissor),U=E.scissorTest}else R.copy(S1).multiplyScalar(D).floor(),Z.copy(F1).multiplyScalar(D).floor(),U=$1;if(r1!==0&&(e1=Jc),X.bindFramebuffer(T.FRAMEBUFFER,e1)&&n1&&X.drawBuffers(E,e1),X.viewport(R),X.scissor(Z),X.setScissorTest(U),C1){let P1=k.get(E.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+Y,P1.__webglTexture,r1)}else if(T1){let P1=Y;for(let j1=0;j1<E.textures.length;j1++){let K1=k.get(E.textures[j1]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+j1,K1.__webglTexture,r1,P1)}}else if(E!==null&&r1!==0){let P1=k.get(E.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,P1.__webglTexture,r1)}w=-1},this.readRenderTargetPixels=function(E,Y,r1,n1,e1,C1,T1,B1=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let P1=k.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&T1!==void 0&&(P1=P1[T1]),P1){X.bindFramebuffer(T.FRAMEBUFFER,P1);try{let j1=E.textures[B1],K1=j1.format,q1=j1.type;if(!K.textureFormatReadable(K1)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(q1)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=E.width-n1&&r1>=0&&r1<=E.height-e1&&(E.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+B1),T.readPixels(Y,r1,n1,e1,g1.convert(K1),g1.convert(q1),C1))}finally{let j1=F!==null?k.get(F).__webglFramebuffer:null;X.bindFramebuffer(T.FRAMEBUFFER,j1)}}},this.readRenderTargetPixelsAsync=async function(E,Y,r1,n1,e1,C1,T1,B1=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let P1=k.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&T1!==void 0&&(P1=P1[T1]),P1)if(Y>=0&&Y<=E.width-n1&&r1>=0&&r1<=E.height-e1){X.bindFramebuffer(T.FRAMEBUFFER,P1);let j1=E.textures[B1],K1=j1.format,q1=j1.type;if(!K.textureFormatReadable(K1))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(q1))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let r0=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,r0),T.bufferData(T.PIXEL_PACK_BUFFER,C1.byteLength,T.STREAM_READ),E.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+B1),T.readPixels(Y,r1,n1,e1,g1.convert(K1),g1.convert(q1),0);let d0=F!==null?k.get(F).__webglFramebuffer:null;X.bindFramebuffer(T.FRAMEBUFFER,d0);let _0=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await ia(T,_0,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,r0),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,C1),T.deleteBuffer(r0),T.deleteSync(_0),C1}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,Y=null,r1=0){let n1=Math.pow(2,-r1),e1=Math.floor(E.image.width*n1),C1=Math.floor(E.image.height*n1),T1=Y!==null?Y.x:0,B1=Y!==null?Y.y:0;_.setTexture2D(E,0),T.copyTexSubImage2D(T.TEXTURE_2D,r1,0,0,T1,B1,e1,C1),X.unbindTexture()};let $c=T.createFramebuffer(),Qc=T.createFramebuffer();this.copyTextureToTexture=function(E,Y,r1=null,n1=null,e1=0,C1=null){C1===null&&(e1!==0?(w4("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),C1=e1,e1=0):C1=0);let T1,B1,P1,j1,K1,q1,r0,d0,_0,M0=E.isCompressedTexture?E.mipmaps[C1]:E.image;if(r1!==null)T1=r1.max.x-r1.min.x,B1=r1.max.y-r1.min.y,P1=r1.isBox3?r1.max.z-r1.min.z:1,j1=r1.min.x,K1=r1.min.y,q1=r1.isBox3?r1.min.z:0;else{let b2=Math.pow(2,-e1);T1=Math.floor(M0.width*b2),B1=Math.floor(M0.height*b2),E.isDataArrayTexture?P1=M0.depth:E.isData3DTexture?P1=Math.floor(M0.depth*b2):P1=1,j1=0,K1=0,q1=0}n1!==null?(r0=n1.x,d0=n1.y,_0=n1.z):(r0=0,d0=0,_0=0);let f0=g1.convert(Y.format),W1=g1.convert(Y.type),w0;Y.isData3DTexture?(_.setTexture3D(Y,0),w0=T.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(_.setTexture2DArray(Y,0),w0=T.TEXTURE_2D_ARRAY):(_.setTexture2D(Y,0),w0=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,Y.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,Y.unpackAlignment);let u0=T.getParameter(T.UNPACK_ROW_LENGTH),l2=T.getParameter(T.UNPACK_IMAGE_HEIGHT),i4=T.getParameter(T.UNPACK_SKIP_PIXELS),r2=T.getParameter(T.UNPACK_SKIP_ROWS),a5=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,M0.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,M0.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,j1),T.pixelStorei(T.UNPACK_SKIP_ROWS,K1),T.pixelStorei(T.UNPACK_SKIP_IMAGES,q1);let y0=E.isDataArrayTexture||E.isData3DTexture,z2=Y.isDataArrayTexture||Y.isData3DTexture;if(E.isDepthTexture){let b2=k.get(E),q0=k.get(Y),K0=k.get(b2.__renderTarget),_8=k.get(q0.__renderTarget);X.bindFramebuffer(T.READ_FRAMEBUFFER,K0.__webglFramebuffer),X.bindFramebuffer(T.DRAW_FRAMEBUFFER,_8.__webglFramebuffer);for(let F3=0;F3<P1;F3++)y0&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,k.get(E).__webglTexture,e1,q1+F3),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,k.get(Y).__webglTexture,C1,_0+F3)),T.blitFramebuffer(j1,K1,T1,B1,r0,d0,T1,B1,T.DEPTH_BUFFER_BIT,T.NEAREST);X.bindFramebuffer(T.READ_FRAMEBUFFER,null),X.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(e1!==0||E.isRenderTargetTexture||k.has(E)){let b2=k.get(E),q0=k.get(Y);X.bindFramebuffer(T.READ_FRAMEBUFFER,$c),X.bindFramebuffer(T.DRAW_FRAMEBUFFER,Qc);for(let K0=0;K0<P1;K0++)y0?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,b2.__webglTexture,e1,q1+K0):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,b2.__webglTexture,e1),z2?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,q0.__webglTexture,C1,_0+K0):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,q0.__webglTexture,C1),e1!==0?T.blitFramebuffer(j1,K1,T1,B1,r0,d0,T1,B1,T.COLOR_BUFFER_BIT,T.NEAREST):z2?T.copyTexSubImage3D(w0,C1,r0,d0,_0+K0,j1,K1,T1,B1):T.copyTexSubImage2D(w0,C1,r0,d0,j1,K1,T1,B1);X.bindFramebuffer(T.READ_FRAMEBUFFER,null),X.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else z2?E.isDataTexture||E.isData3DTexture?T.texSubImage3D(w0,C1,r0,d0,_0,T1,B1,P1,f0,W1,M0.data):Y.isCompressedArrayTexture?T.compressedTexSubImage3D(w0,C1,r0,d0,_0,T1,B1,P1,f0,M0.data):T.texSubImage3D(w0,C1,r0,d0,_0,T1,B1,P1,f0,W1,M0):E.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,C1,r0,d0,T1,B1,f0,W1,M0.data):E.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,C1,r0,d0,M0.width,M0.height,f0,M0.data):T.texSubImage2D(T.TEXTURE_2D,C1,r0,d0,T1,B1,f0,W1,M0);T.pixelStorei(T.UNPACK_ROW_LENGTH,u0),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,l2),T.pixelStorei(T.UNPACK_SKIP_PIXELS,i4),T.pixelStorei(T.UNPACK_SKIP_ROWS,r2),T.pixelStorei(T.UNPACK_SKIP_IMAGES,a5),C1===0&&Y.generateMipmaps&&T.generateMipmap(w0),X.unbindTexture()},this.initRenderTarget=function(E){k.get(E).__webglFramebuffer===void 0&&_.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?_.setTextureCube(E,0):E.isData3DTexture?_.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?_.setTexture2DArray(E,0):_.setTexture2D(E,0),X.unbindTexture()},this.resetState=function(){S=0,V=0,F=null,X.reset(),b1.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return S2}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=o0._getDrawingBufferColorSpace(t),e.unpackColorSpace=o0._getUnpackColorSpace()}};var Rh=V0,K5=class a extends W3{constructor(t){super(t),this.defaultDPI=90,this.defaultUnit="px"}load(t,e,c,s){let i=this,l=new B5(i.manager);l.setPath(i.path),l.setRequestHeader(i.requestHeader),l.setWithCredentials(i.withCredentials),l.load(t,function(r){try{e(i.parse(r))}catch(h){s?s(h):console.error(h),i.manager.itemError(t)}},c,s)}parse(t){let e=this;function c($,I){if($.nodeType!==1)return;let A=z($),C=!1,Q=null;switch($.nodeName){case"svg":I=d($,I);break;case"style":i($);break;case"g":I=d($,I);break;case"path":I=d($,I),$.hasAttribute("d")&&(Q=s($));break;case"rect":I=d($,I),Q=h($);break;case"polygon":I=d($,I),Q=n($);break;case"polyline":I=d($,I),Q=o($);break;case"circle":I=d($,I),Q=u($);break;case"ellipse":I=d($,I),Q=m($);break;case"line":I=d($,I),Q=p($);break;case"defs":C=!0;break;case"use":I=d($,I);let m1=($.getAttributeNS("http://www.w3.org/1999/xlink","href")||"").substring(1),d1=$.viewportElement.getElementById(m1);d1?c(d1,I):console.warn("SVGLoader: 'use node' references non-existent node id: "+m1);break;default:}Q&&(I.fill!==void 0&&I.fill!=="none"&&Q.color.setStyle(I.fill,Rh),S(Q,S1),Z.push(Q),Q.userData={node:$,style:I});let s1=$.childNodes;for(let q=0;q<s1.length;q++){let m1=s1[q];C&&m1.nodeName!=="style"&&m1.nodeName!=="defs"||c(m1,I)}A&&(W.pop(),W.length>0?S1.copy(W[W.length-1]):S1.identity())}function s($){let I=new E2,A=new p1,C=new p1,Q=new p1,s1=!0,q=!1,m1=$.getAttribute("d");if(m1===""||m1==="none")return null;let d1=m1.match(/[a-df-z][^a-df-z]*/ig);for(let T=0,O=d1.length;T<O;T++){let G=d1[T],K=G.charAt(0),X=G.slice(1).trim();s1===!0&&(q=!0,s1=!1);let P;switch(K){case"M":P=v(X);for(let k=0,_=P.length;k<_;k+=2)A.x=P[k+0],A.y=P[k+1],C.x=A.x,C.y=A.y,k===0?I.moveTo(A.x,A.y):I.lineTo(A.x,A.y),k===0&&Q.copy(A);break;case"H":P=v(X);for(let k=0,_=P.length;k<_;k++)A.x=P[k],C.x=A.x,C.y=A.y,I.lineTo(A.x,A.y),k===0&&q===!0&&Q.copy(A);break;case"V":P=v(X);for(let k=0,_=P.length;k<_;k++)A.y=P[k],C.x=A.x,C.y=A.y,I.lineTo(A.x,A.y),k===0&&q===!0&&Q.copy(A);break;case"L":P=v(X);for(let k=0,_=P.length;k<_;k+=2)A.x=P[k+0],A.y=P[k+1],C.x=A.x,C.y=A.y,I.lineTo(A.x,A.y),k===0&&q===!0&&Q.copy(A);break;case"C":P=v(X);for(let k=0,_=P.length;k<_;k+=6)I.bezierCurveTo(P[k+0],P[k+1],P[k+2],P[k+3],P[k+4],P[k+5]),C.x=P[k+2],C.y=P[k+3],A.x=P[k+4],A.y=P[k+5],k===0&&q===!0&&Q.copy(A);break;case"S":P=v(X);for(let k=0,_=P.length;k<_;k+=4)I.bezierCurveTo(f(A.x,C.x),f(A.y,C.y),P[k+0],P[k+1],P[k+2],P[k+3]),C.x=P[k+0],C.y=P[k+1],A.x=P[k+2],A.y=P[k+3],k===0&&q===!0&&Q.copy(A);break;case"Q":P=v(X);for(let k=0,_=P.length;k<_;k+=4)I.quadraticCurveTo(P[k+0],P[k+1],P[k+2],P[k+3]),C.x=P[k+0],C.y=P[k+1],A.x=P[k+2],A.y=P[k+3],k===0&&q===!0&&Q.copy(A);break;case"T":P=v(X);for(let k=0,_=P.length;k<_;k+=2){let c1=f(A.x,C.x),o1=f(A.y,C.y);I.quadraticCurveTo(c1,o1,P[k+0],P[k+1]),C.x=c1,C.y=o1,A.x=P[k+0],A.y=P[k+1],k===0&&q===!0&&Q.copy(A)}break;case"A":P=v(X,[3,4],7);for(let k=0,_=P.length;k<_;k+=7){if(P[k+5]==A.x&&P[k+6]==A.y)continue;let c1=A.clone();A.x=P[k+5],A.y=P[k+6],C.x=A.x,C.y=A.y,l(I,P[k],P[k+1],P[k+2],P[k+3],P[k+4],c1,A),k===0&&q===!0&&Q.copy(A)}break;case"m":P=v(X);for(let k=0,_=P.length;k<_;k+=2)A.x+=P[k+0],A.y+=P[k+1],C.x=A.x,C.y=A.y,k===0?I.moveTo(A.x,A.y):I.lineTo(A.x,A.y),k===0&&Q.copy(A);break;case"h":P=v(X);for(let k=0,_=P.length;k<_;k++)A.x+=P[k],C.x=A.x,C.y=A.y,I.lineTo(A.x,A.y),k===0&&q===!0&&Q.copy(A);break;case"v":P=v(X);for(let k=0,_=P.length;k<_;k++)A.y+=P[k],C.x=A.x,C.y=A.y,I.lineTo(A.x,A.y),k===0&&q===!0&&Q.copy(A);break;case"l":P=v(X);for(let k=0,_=P.length;k<_;k+=2)A.x+=P[k+0],A.y+=P[k+1],C.x=A.x,C.y=A.y,I.lineTo(A.x,A.y),k===0&&q===!0&&Q.copy(A);break;case"c":P=v(X);for(let k=0,_=P.length;k<_;k+=6)I.bezierCurveTo(A.x+P[k+0],A.y+P[k+1],A.x+P[k+2],A.y+P[k+3],A.x+P[k+4],A.y+P[k+5]),C.x=A.x+P[k+2],C.y=A.y+P[k+3],A.x+=P[k+4],A.y+=P[k+5],k===0&&q===!0&&Q.copy(A);break;case"s":P=v(X);for(let k=0,_=P.length;k<_;k+=4)I.bezierCurveTo(f(A.x,C.x),f(A.y,C.y),A.x+P[k+0],A.y+P[k+1],A.x+P[k+2],A.y+P[k+3]),C.x=A.x+P[k+0],C.y=A.y+P[k+1],A.x+=P[k+2],A.y+=P[k+3],k===0&&q===!0&&Q.copy(A);break;case"q":P=v(X);for(let k=0,_=P.length;k<_;k+=4)I.quadraticCurveTo(A.x+P[k+0],A.y+P[k+1],A.x+P[k+2],A.y+P[k+3]),C.x=A.x+P[k+0],C.y=A.y+P[k+1],A.x+=P[k+2],A.y+=P[k+3],k===0&&q===!0&&Q.copy(A);break;case"t":P=v(X);for(let k=0,_=P.length;k<_;k+=2){let c1=f(A.x,C.x),o1=f(A.y,C.y);I.quadraticCurveTo(c1,o1,A.x+P[k+0],A.y+P[k+1]),C.x=c1,C.y=o1,A.x=A.x+P[k+0],A.y=A.y+P[k+1],k===0&&q===!0&&Q.copy(A)}break;case"a":P=v(X,[3,4],7);for(let k=0,_=P.length;k<_;k+=7){if(P[k+5]==0&&P[k+6]==0)continue;let c1=A.clone();A.x+=P[k+5],A.y+=P[k+6],C.x=A.x,C.y=A.y,l(I,P[k],P[k+1],P[k+2],P[k+3],P[k+4],c1,A),k===0&&q===!0&&Q.copy(A)}break;case"Z":case"z":I.currentPath.autoClose=!0,I.currentPath.curves.length>0&&(A.copy(Q),I.currentPath.currentPoint.copy(A),s1=!0);break;default:console.warn(G)}q=!1}return I}function i($){if(!(!$.sheet||!$.sheet.cssRules||!$.sheet.cssRules.length))for(let I=0;I<$.sheet.cssRules.length;I++){let A=$.sheet.cssRules[I];if(A.type!==1)continue;let C=A.selectorText.split(/,/gm).filter(Boolean).map(Q=>Q.trim());for(let Q=0;Q<C.length;Q++){let s1=Object.fromEntries(Object.entries(A.style).filter(([,q])=>q!==""));U[C[Q]]=Object.assign(U[C[Q]]||{},s1)}}}function l($,I,A,C,Q,s1,q,m1){if(I==0||A==0){$.lineTo(m1.x,m1.y);return}C=C*Math.PI/180,I=Math.abs(I),A=Math.abs(A);let d1=(q.x-m1.x)/2,T=(q.y-m1.y)/2,O=Math.cos(C)*d1+Math.sin(C)*T,G=-Math.sin(C)*d1+Math.cos(C)*T,K=I*I,X=A*A,P=O*O,k=G*G,_=P/K+k/X;if(_>1){let x1=Math.sqrt(_);I=x1*I,A=x1*A,K=I*I,X=A*A}let c1=K*k+X*P,o1=(K*X-c1)/c1,H=Math.sqrt(Math.max(0,o1));Q===s1&&(H=-H);let M=H*I*G/A,N=-H*A*O/I,i1=Math.cos(C)*M-Math.sin(C)*N+(q.x+m1.x)/2,u1=Math.sin(C)*M+Math.cos(C)*N+(q.y+m1.y)/2,t1=r(1,0,(O-M)/I,(G-N)/A),L1=r((O-M)/I,(G-N)/A,(-O-M)/I,(-G-N)/A)%(Math.PI*2);$.currentPath.absellipse(i1,u1,I,A,t1,t1+L1,s1===0,C)}function r($,I,A,C){let Q=$*A+I*C,s1=Math.sqrt($*$+I*I)*Math.sqrt(A*A+C*C),q=Math.acos(Math.max(-1,Math.min(1,Q/s1)));return $*C-I*A<0&&(q=-q),q}function h($){let I=b($.getAttribute("x")||0),A=b($.getAttribute("y")||0),C=b($.getAttribute("rx")||$.getAttribute("ry")||0),Q=b($.getAttribute("ry")||$.getAttribute("rx")||0),s1=b($.getAttribute("width")),q=b($.getAttribute("height")),m1=1-.551915024494,d1=new E2;return d1.moveTo(I+C,A),d1.lineTo(I+s1-C,A),(C!==0||Q!==0)&&d1.bezierCurveTo(I+s1-C*m1,A,I+s1,A+Q*m1,I+s1,A+Q),d1.lineTo(I+s1,A+q-Q),(C!==0||Q!==0)&&d1.bezierCurveTo(I+s1,A+q-Q*m1,I+s1-C*m1,A+q,I+s1-C,A+q),d1.lineTo(I+C,A+q),(C!==0||Q!==0)&&d1.bezierCurveTo(I+C*m1,A+q,I,A+q-Q*m1,I,A+q-Q),d1.lineTo(I,A+Q),(C!==0||Q!==0)&&d1.bezierCurveTo(I,A+Q*m1,I+C*m1,A,I+C,A),d1}function n($){function I(s1,q,m1){let d1=b(q),T=b(m1);Q===0?C.moveTo(d1,T):C.lineTo(d1,T),Q++}let A=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,C=new E2,Q=0;return $.getAttribute("points").replace(A,I),C.currentPath.autoClose=!0,C}function o($){function I(s1,q,m1){let d1=b(q),T=b(m1);Q===0?C.moveTo(d1,T):C.lineTo(d1,T),Q++}let A=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,C=new E2,Q=0;return $.getAttribute("points").replace(A,I),C.currentPath.autoClose=!1,C}function u($){let I=b($.getAttribute("cx")||0),A=b($.getAttribute("cy")||0),C=b($.getAttribute("r")||0),Q=new N2;Q.absarc(I,A,C,0,Math.PI*2);let s1=new E2;return s1.subPaths.push(Q),s1}function m($){let I=b($.getAttribute("cx")||0),A=b($.getAttribute("cy")||0),C=b($.getAttribute("rx")||0),Q=b($.getAttribute("ry")||0),s1=new N2;s1.absellipse(I,A,C,Q,0,Math.PI*2);let q=new E2;return q.subPaths.push(s1),q}function p($){let I=b($.getAttribute("x1")||0),A=b($.getAttribute("y1")||0),C=b($.getAttribute("x2")||0),Q=b($.getAttribute("y2")||0),s1=new E2;return s1.moveTo(I,A),s1.lineTo(C,Q),s1.currentPath.autoClose=!1,s1}function d($,I){I=Object.assign({},I);let A={};if($.hasAttribute("class")){let q=$.getAttribute("class").split(/\s/).filter(Boolean).map(m1=>m1.trim());for(let m1=0;m1<q.length;m1++)A=Object.assign(A,U["."+q[m1]])}$.hasAttribute("id")&&(A=Object.assign(A,U["#"+$.getAttribute("id")]));function C(q,m1,d1){d1===void 0&&(d1=function(O){return O.startsWith("url")&&console.warn("SVGLoader: url access in attributes is not implemented."),O}),$.hasAttribute(q)&&(I[m1]=d1($.getAttribute(q))),A[q]&&(I[m1]=d1(A[q])),$.style&&$.style[q]!==""&&(I[m1]=d1($.style[q]))}function Q(q){return Math.max(0,Math.min(1,b(q)))}function s1(q){return Math.max(0,b(q))}return C("fill","fill"),C("fill-opacity","fillOpacity",Q),C("fill-rule","fillRule"),C("opacity","opacity",Q),C("stroke","stroke"),C("stroke-opacity","strokeOpacity",Q),C("stroke-width","strokeWidth",s1),C("stroke-linejoin","strokeLineJoin"),C("stroke-linecap","strokeLineCap"),C("stroke-miterlimit","strokeMiterLimit",s1),C("visibility","visibility"),I}function f($,I){return $-(I-$)}function v($,I,A){if(typeof $!="string")throw new TypeError("Invalid input: "+typeof $);let C={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},Q=0,s1=1,q=2,m1=3,d1=Q,T=!0,O="",G="",K=[];function X(c1,o1,H){let M=new SyntaxError('Unexpected character "'+c1+'" at index '+o1+".");throw M.partial=H,M}function P(){O!==""&&(G===""?K.push(Number(O)):K.push(Number(O)*Math.pow(10,Number(G)))),O="",G=""}let k,_=$.length;for(let c1=0;c1<_;c1++){if(k=$[c1],Array.isArray(I)&&I.includes(K.length%A)&&C.FLAGS.test(k)){d1=s1,O=k,P();continue}if(d1===Q){if(C.WHITESPACE.test(k))continue;if(C.DIGIT.test(k)||C.SIGN.test(k)){d1=s1,O=k;continue}if(C.POINT.test(k)){d1=q,O=k;continue}C.COMMA.test(k)&&(T&&X(k,c1,K),T=!0)}if(d1===s1){if(C.DIGIT.test(k)){O+=k;continue}if(C.POINT.test(k)){O+=k,d1=q;continue}if(C.EXP.test(k)){d1=m1;continue}C.SIGN.test(k)&&O.length===1&&C.SIGN.test(O[0])&&X(k,c1,K)}if(d1===q){if(C.DIGIT.test(k)){O+=k;continue}if(C.EXP.test(k)){d1=m1;continue}C.POINT.test(k)&&O[O.length-1]==="."&&X(k,c1,K)}if(d1===m1){if(C.DIGIT.test(k)){G+=k;continue}if(C.SIGN.test(k)){if(G===""){G+=k;continue}G.length===1&&C.SIGN.test(G)&&X(k,c1,K)}}C.WHITESPACE.test(k)?(P(),d1=Q,T=!1):C.COMMA.test(k)?(P(),d1=Q,T=!0):C.SIGN.test(k)?(P(),d1=s1,O=k):C.POINT.test(k)?(P(),d1=q,O=k):X(k,c1,K)}return P(),K}let g=["mm","cm","in","pt","pc","px"],x={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function b($){let I="px";if(typeof $=="string"||$ instanceof String)for(let C=0,Q=g.length;C<Q;C++){let s1=g[C];if($.endsWith(s1)){I=s1,$=$.substring(0,$.length-s1.length);break}}let A;return I==="px"&&e.defaultUnit!=="px"?A=x.in[e.defaultUnit]/e.defaultDPI:(A=x[I][e.defaultUnit],A<0&&(A=x[I].in*e.defaultDPI)),A*parseFloat($)}function z($){if(!($.hasAttribute("transform")||$.nodeName==="use"&&($.hasAttribute("x")||$.hasAttribute("y"))))return null;let I=L($);return W.length>0&&I.premultiply(W[W.length-1]),S1.copy(I),W.push(I),I}function L($){let I=new X1,A=J;if($.nodeName==="use"&&($.hasAttribute("x")||$.hasAttribute("y"))){let C=b($.getAttribute("x")),Q=b($.getAttribute("y"));I.translate(C,Q)}if($.hasAttribute("transform")){let C=$.getAttribute("transform").split(")");for(let Q=C.length-1;Q>=0;Q--){let s1=C[Q].trim();if(s1==="")continue;let q=s1.indexOf("("),m1=s1.length;if(q>0&&q<m1){let d1=s1.slice(0,q),T=v(s1.slice(q+1));switch(A.identity(),d1){case"translate":if(T.length>=1){let O=T[0],G=0;T.length>=2&&(G=T[1]),A.translate(O,G)}break;case"rotate":if(T.length>=1){let O=0,G=0,K=0;O=T[0]*Math.PI/180,T.length>=3&&(G=T[1],K=T[2]),a1.makeTranslation(-G,-K),l1.makeRotation(O),D.multiplyMatrices(l1,a1),a1.makeTranslation(G,K),A.multiplyMatrices(a1,D)}break;case"scale":if(T.length>=1){let O=T[0],G=O;T.length>=2&&(G=T[1]),A.scale(O,G)}break;case"skewX":T.length===1&&A.set(1,Math.tan(T[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":T.length===1&&A.set(1,0,0,Math.tan(T[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":T.length===6&&A.set(T[0],T[2],T[4],T[1],T[3],T[5],0,0,1);break}}I.premultiply(A)}}return I}function S($,I){function A(q){w1.set(q.x,q.y,1).applyMatrix3(I),q.set(w1.x,w1.y)}function C(q){let m1=q.xRadius,d1=q.yRadius,T=Math.cos(q.aRotation),O=Math.sin(q.aRotation),G=new j(m1*T,m1*O,0),K=new j(-d1*O,d1*T,0),X=G.applyMatrix3(I),P=K.applyMatrix3(I),k=J.set(X.x,P.x,0,X.y,P.y,0,0,0,1),_=a1.copy(k).invert(),H=l1.copy(_).transpose().multiply(_).elements,M=R(H[0],H[1],H[4]),N=Math.sqrt(M.rt1),i1=Math.sqrt(M.rt2);if(q.xRadius=1/N,q.yRadius=1/i1,q.aRotation=Math.atan2(M.sn,M.cs),!((q.aEndAngle-q.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let t1=a1.set(N,0,0,0,i1,0,0,0,1),L1=l1.set(M.cs,M.sn,0,-M.sn,M.cs,0,0,0,1),x1=t1.multiply(L1).multiply(k),k1=Z1=>{let{x:M1,y:_1}=new j(Math.cos(Z1),Math.sin(Z1),0).applyMatrix3(x1);return Math.atan2(_1,M1)};q.aStartAngle=k1(q.aStartAngle),q.aEndAngle=k1(q.aEndAngle),V(I)&&(q.aClockwise=!q.aClockwise)}}function Q(q){let m1=w(I),d1=y(I);q.xRadius*=m1,q.yRadius*=d1;let T=m1>Number.EPSILON?Math.atan2(I.elements[1],I.elements[0]):Math.atan2(-I.elements[3],I.elements[4]);q.aRotation+=T,V(I)&&(q.aStartAngle*=-1,q.aEndAngle*=-1,q.aClockwise=!q.aClockwise)}let s1=$.subPaths;for(let q=0,m1=s1.length;q<m1;q++){let T=s1[q].curves;for(let O=0;O<T.length;O++){let G=T[O];G.isLineCurve?(A(G.v1),A(G.v2)):G.isCubicBezierCurve?(A(G.v0),A(G.v1),A(G.v2),A(G.v3)):G.isQuadraticBezierCurve?(A(G.v0),A(G.v1),A(G.v2)):G.isEllipseCurve&&(z1.set(G.aX,G.aY),A(z1),G.aX=z1.x,G.aY=z1.y,F(I)?C(G):Q(G))}}}function V($){let I=$.elements;return I[0]*I[4]-I[1]*I[3]<0}function F($){let I=$.elements,A=I[0]*I[3]+I[1]*I[4];if(A===0)return!1;let C=w($),Q=y($);return Math.abs(A/(C*Q))>Number.EPSILON}function w($){let I=$.elements;return Math.sqrt(I[0]*I[0]+I[1]*I[1])}function y($){let I=$.elements;return Math.sqrt(I[3]*I[3]+I[4]*I[4])}function R($,I,A){let C,Q,s1,q,m1,d1=$+A,T=$-A,O=Math.sqrt(T*T+4*I*I);return d1>0?(C=.5*(d1+O),m1=1/C,Q=$*m1*A-I*m1*I):d1<0?Q=.5*(d1-O):(C=.5*O,Q=-.5*O),T>0?s1=T+O:s1=T-O,Math.abs(s1)>2*Math.abs(I)?(m1=-2*I/s1,q=1/Math.sqrt(1+m1*m1),s1=m1*q):Math.abs(I)===0?(s1=1,q=0):(m1=-.5*s1/I,s1=1/Math.sqrt(1+m1*m1),q=m1*s1),T>0&&(m1=s1,s1=-q,q=m1),{rt1:C,rt2:Q,cs:s1,sn:q}}let Z=[],U={},W=[],J=new X1,a1=new X1,l1=new X1,D=new X1,z1=new p1,w1=new j,S1=new X1,F1=new DOMParser().parseFromString(t,"image/svg+xml");return c(F1.documentElement,{fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:Z,xml:F1.documentElement}}static createShapes(t){let c={ORIGIN:0,DESTINATION:1,BETWEEN:2,LEFT:3,RIGHT:4,BEHIND:5,BEYOND:6},s={loc:c.ORIGIN,t:0};function i(f,v,g,x){let b=f.x,z=v.x,L=g.x,S=x.x,V=f.y,F=v.y,w=g.y,y=x.y,R=(S-L)*(V-w)-(y-w)*(b-L),Z=(z-b)*(V-w)-(F-V)*(b-L),U=(y-w)*(z-b)-(S-L)*(F-V),W=R/U,J=Z/U;if(U===0&&R!==0||W<=0||W>=1||J<0||J>1)return null;if(R===0&&U===0){for(let a1=0;a1<2;a1++)if(l(a1===0?g:x,f,v),s.loc==c.ORIGIN){let l1=a1===0?g:x;return{x:l1.x,y:l1.y,t:s.t}}else if(s.loc==c.BETWEEN){let l1=+(b+s.t*(z-b)).toPrecision(10),D=+(V+s.t*(F-V)).toPrecision(10);return{x:l1,y:D,t:s.t}}return null}else{for(let D=0;D<2;D++)if(l(D===0?g:x,f,v),s.loc==c.ORIGIN){let z1=D===0?g:x;return{x:z1.x,y:z1.y,t:s.t}}let a1=+(b+W*(z-b)).toPrecision(10),l1=+(V+W*(F-V)).toPrecision(10);return{x:a1,y:l1,t:W}}}function l(f,v,g){let x=g.x-v.x,b=g.y-v.y,z=f.x-v.x,L=f.y-v.y,S=x*L-z*b;if(f.x===v.x&&f.y===v.y){s.loc=c.ORIGIN,s.t=0;return}if(f.x===g.x&&f.y===g.y){s.loc=c.DESTINATION,s.t=1;return}if(S<-Number.EPSILON){s.loc=c.LEFT;return}if(S>Number.EPSILON){s.loc=c.RIGHT;return}if(x*z<0||b*L<0){s.loc=c.BEHIND;return}if(Math.sqrt(x*x+b*b)<Math.sqrt(z*z+L*L)){s.loc=c.BEYOND;return}let V;x!==0?V=z/x:V=L/b,s.loc=c.BETWEEN,s.t=V}function r(f,v){let g=[],x=[];for(let b=1;b<f.length;b++){let z=f[b-1],L=f[b];for(let S=1;S<v.length;S++){let V=v[S-1],F=v[S],w=i(z,L,V,F);w!==null&&g.find(y=>y.t<=w.t+Number.EPSILON&&y.t>=w.t-Number.EPSILON)===void 0&&(g.push(w),x.push(new p1(w.x,w.y)))}}return x}function h(f,v,g){let x=new p1;v.getCenter(x);let b=[];return g.forEach(z=>{z.boundingBox.containsPoint(x)&&r(f,z.points).forEach(S=>{b.push({identifier:z.identifier,isCW:z.isCW,point:S})})}),b.sort((z,L)=>z.point.x-L.point.x),b}function n(f,v,g,x,b){(b==null||b==="")&&(b="nonzero");let z=new p1;f.boundingBox.getCenter(z);let L=[new p1(g,z.y),new p1(x,z.y)],S=h(L,f.boundingBox,v);S.sort((Z,U)=>Z.point.x-U.point.x);let V=[],F=[];S.forEach(Z=>{Z.identifier===f.identifier?V.push(Z):F.push(Z)});let w=V[0].point.x,y=[],R=0;for(;R<F.length&&F[R].point.x<w;)y.length>0&&y[y.length-1]===F[R].identifier?y.pop():y.push(F[R].identifier),R++;if(y.push(f.identifier),b==="evenodd"){let Z=y.length%2===0,U=y[y.length-2];return{identifier:f.identifier,isHole:Z,for:U}}else if(b==="nonzero"){let Z=!0,U=null,W=null;for(let J=0;J<y.length;J++){let a1=y[J];Z?(W=v[a1].isCW,Z=!1,U=a1):W!==v[a1].isCW&&(W=v[a1].isCW,Z=!0)}return{identifier:f.identifier,isHole:Z,for:U}}else console.warn('fill-rule: "'+b+'" is currently not implemented.')}let o=999999999,u=-999999999,m=t.subPaths.map(f=>{let v=f.getPoints(),g=-999999999,x=999999999,b=-999999999,z=999999999;for(let L=0;L<v.length;L++){let S=v[L];S.y>g&&(g=S.y),S.y<x&&(x=S.y),S.x>b&&(b=S.x),S.x<z&&(z=S.x)}return u<=b&&(u=b+1),o>=z&&(o=z-1),{curves:f.curves,points:v,isCW:o2.isClockWise(v),identifier:-1,boundingBox:new O5(new p1(z,x),new p1(b,g))}});m=m.filter(f=>f.points.length>1);for(let f=0;f<m.length;f++)m[f].identifier=f;let p=m.map(f=>n(f,m,o,u,t.userData?t.userData.style.fillRule:void 0)),d=[];return m.forEach(f=>{if(!p[f.identifier].isHole){let g=new x2;g.curves=f.curves,p.filter(b=>b.isHole&&b.for===f.identifier).forEach(b=>{let z=m[b.identifier],L=new N2;L.curves=z.curves,g.holes.push(L)}),d.push(g)}}),d}static getStrokeStyle(t,e,c,s,i){return t=t!==void 0?t:1,e=e!==void 0?e:"#000",c=c!==void 0?c:"miter",s=s!==void 0?s:"butt",i=i!==void 0?i:4,{strokeColor:e,strokeWidth:t,strokeLineJoin:c,strokeLineCap:s,strokeMiterLimit:i}}static pointsToStroke(t,e,c,s){let i=[],l=[],r=[];if(a.pointsToStrokeWithBuffers(t,e,c,s,i,l,r)===0)return null;let h=new F0;return h.setAttribute("position",new n0(i,3)),h.setAttribute("normal",new n0(l,3)),h.setAttribute("uv",new n0(r,2)),h}static pointsToStrokeWithBuffers(t,e,c,s,i,l,r,h){let n=new p1,o=new p1,u=new p1,m=new p1,p=new p1,d=new p1,f=new p1,v=new p1,g=new p1,x=new p1,b=new p1,z=new p1,L=new p1,S=new p1,V=new p1,F=new p1,w=new p1;c=c!==void 0?c:12,s=s!==void 0?s:.001,h=h!==void 0?h:0,t=T(t);let y=t.length;if(y<2)return 0;let R=t[0].equals(t[y-1]),Z,U=t[0],W,J=e.strokeWidth/2,a1=1/(y-1),l1=0,D,z1,w1,S1,F1=!1,$1=0,$=h*3,I=h*2;A(t[0],t[1],n).multiplyScalar(J),v.copy(t[0]).sub(n),g.copy(t[0]).add(n),x.copy(v),b.copy(g);for(let O=1;O<y;O++){Z=t[O],O===y-1?R?W=t[1]:W=void 0:W=t[O+1];let G=n;if(A(U,Z,G),u.copy(G).multiplyScalar(J),z.copy(Z).sub(u),L.copy(Z).add(u),D=l1+a1,z1=!1,W!==void 0){A(Z,W,o),u.copy(o).multiplyScalar(J),S.copy(Z).sub(u),V.copy(Z).add(u),w1=!0,u.subVectors(W,U),G.dot(u)<0&&(w1=!1),O===1&&(F1=w1),u.subVectors(W,Z),u.normalize();let K=Math.abs(G.dot(u));if(K>Number.EPSILON){let X=J/K;u.multiplyScalar(-X),m.subVectors(Z,U),p.copy(m).setLength(X).add(u),F.copy(p).negate();let P=p.length(),k=m.length();m.divideScalar(k),d.subVectors(W,Z);let _=d.length();switch(d.divideScalar(_),m.dot(F)<k&&d.dot(F)<_&&(z1=!0),w.copy(p).add(Z),F.add(Z),S1=!1,z1?w1?(V.copy(F),L.copy(F)):(S.copy(F),z.copy(F)):s1(),e.strokeLineJoin){case"bevel":q(w1,z1,D);break;case"round":m1(w1,z1),w1?Q(Z,z,S,D,0):Q(Z,V,L,D,1);break;case"miter":case"miter-clip":default:let c1=J*e.strokeMiterLimit/P;if(c1<1)if(e.strokeLineJoin!=="miter-clip"){q(w1,z1,D);break}else m1(w1,z1),w1?(d.subVectors(w,z).multiplyScalar(c1).add(z),f.subVectors(w,S).multiplyScalar(c1).add(S),C(z,D,0),C(d,D,0),C(Z,D,.5),C(Z,D,.5),C(d,D,0),C(f,D,0),C(Z,D,.5),C(f,D,0),C(S,D,0)):(d.subVectors(w,L).multiplyScalar(c1).add(L),f.subVectors(w,V).multiplyScalar(c1).add(V),C(L,D,1),C(d,D,1),C(Z,D,.5),C(Z,D,.5),C(d,D,1),C(f,D,1),C(Z,D,.5),C(f,D,1),C(V,D,1));else z1?(w1?(C(g,l1,1),C(v,l1,0),C(w,D,0),C(g,l1,1),C(w,D,0),C(F,D,1)):(C(g,l1,1),C(v,l1,0),C(w,D,1),C(v,l1,0),C(F,D,0),C(w,D,1)),w1?S.copy(w):V.copy(w)):w1?(C(z,D,0),C(w,D,0),C(Z,D,.5),C(Z,D,.5),C(w,D,0),C(S,D,0)):(C(L,D,1),C(w,D,1),C(Z,D,.5),C(Z,D,.5),C(w,D,1),C(V,D,1)),S1=!0;break}}else s1()}else s1();!R&&O===y-1&&d1(t[0],x,b,w1,!0,l1),l1=D,U=Z,v.copy(S),g.copy(V)}if(!R)d1(Z,z,L,w1,!1,D);else if(z1&&i){let O=w,G=F;F1!==w1&&(O=F,G=w),w1?(S1||F1)&&(G.toArray(i,0),G.toArray(i,9),S1&&O.toArray(i,3)):(S1||!F1)&&(G.toArray(i,3),G.toArray(i,9),S1&&O.toArray(i,0))}return $1;function A(O,G,K){return K.subVectors(G,O),K.set(-K.y,K.x).normalize()}function C(O,G,K){i&&(i[$]=O.x,i[$+1]=O.y,i[$+2]=0,l&&(l[$]=0,l[$+1]=0,l[$+2]=1),$+=3,r&&(r[I]=G,r[I+1]=K,I+=2)),$1+=3}function Q(O,G,K,X,P){n.copy(G).sub(O).normalize(),o.copy(K).sub(O).normalize();let k=Math.PI,_=n.dot(o);Math.abs(_)<1&&(k=Math.abs(Math.acos(_))),k/=c,u.copy(G);for(let c1=0,o1=c-1;c1<o1;c1++)m.copy(u).rotateAround(O,k),C(u,X,P),C(m,X,P),C(O,X,.5),u.copy(m);C(m,X,P),C(K,X,P),C(O,X,.5)}function s1(){C(g,l1,1),C(v,l1,0),C(z,D,0),C(g,l1,1),C(z,D,0),C(L,D,1)}function q(O,G,K){G?O?(C(g,l1,1),C(v,l1,0),C(z,D,0),C(g,l1,1),C(z,D,0),C(F,D,1),C(z,K,0),C(S,K,0),C(F,K,.5)):(C(g,l1,1),C(v,l1,0),C(L,D,1),C(v,l1,0),C(F,D,0),C(L,D,1),C(L,K,1),C(F,K,0),C(V,K,1)):O?(C(z,K,0),C(S,K,0),C(Z,K,.5)):(C(L,K,1),C(V,K,0),C(Z,K,.5))}function m1(O,G){G&&(O?(C(g,l1,1),C(v,l1,0),C(z,D,0),C(g,l1,1),C(z,D,0),C(F,D,1),C(z,l1,0),C(Z,D,.5),C(F,D,1),C(Z,D,.5),C(S,l1,0),C(F,D,1)):(C(g,l1,1),C(v,l1,0),C(L,D,1),C(v,l1,0),C(F,D,0),C(L,D,1),C(L,l1,1),C(F,D,0),C(Z,D,.5),C(Z,D,.5),C(F,D,0),C(V,l1,1)))}function d1(O,G,K,X,P,k){switch(e.strokeLineCap){case"round":P?Q(O,K,G,k,.5):Q(O,G,K,k,.5);break;case"square":if(P)n.subVectors(G,O),o.set(n.y,-n.x),u.addVectors(n,o).add(O),m.subVectors(o,n).add(O),X?(u.toArray(i,3),m.toArray(i,0),m.toArray(i,9)):(u.toArray(i,3),r[7]===1?m.toArray(i,9):u.toArray(i,9),m.toArray(i,0));else{n.subVectors(K,O),o.set(n.y,-n.x),u.addVectors(n,o).add(O),m.subVectors(o,n).add(O);let _=i.length;X?(u.toArray(i,_-3),m.toArray(i,_-6),m.toArray(i,_-12)):(m.toArray(i,_-6),u.toArray(i,_-3),m.toArray(i,_-12))}break;case"butt":default:break}}function T(O){let G=!1;for(let X=1,P=O.length-1;X<P;X++)if(O[X].distanceTo(O[X+1])<s){G=!0;break}if(!G)return O;let K=[];K.push(O[0]);for(let X=1,P=O.length-1;X<P;X++)O[X].distanceTo(O[X+1])>=s&&K.push(O[X]);return K.push(O[O.length-1]),K}}};var O4='<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>',U4='</title><path d="',G4='"/></svg>';var Na={title:"Apple",slug:"apple",get svg(){return O4+"Apple"+U4+this.path+G4},path:"M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701",source:"https://www.apple.com",hex:"000000"};var Oa={title:"Fairphone",slug:"fairphone",get svg(){return O4+"Fairphone"+U4+this.path+G4},path:"M3.25 12.358c.124-.306.25-.612.38-.918.058.306.12.613.185.918H3.25zm.129-1.943a46.426 46.426 0 0 0-1.396 3.151h.649a.234.234 0 0 0 .216-.154c.05-.137.102-.273.155-.41h.957l.103.411a.2.2 0 0 0 .195.155h.667a38.402 38.402 0 0 1-.752-3.152l-.794-.001zm1.935 3.152h.784c.062-1.044.17-2.089.321-3.134h-.783a36.666 36.666 0 0 0-.322 3.134m3.23-2.018c-.029.25-.201.407-.467.407h-.388c.028-.273.06-.546.094-.819h.384c.262 0 .41.134.378.402v.009m.793-.04c0-.008.002-.016.003-.023.037-.318-.026-.56-.172-.734-.17-.206-.461-.318-.871-.318H6.882c-.035.234-.067.468-.096.703h.218c-.103.81-.178 1.62-.226 2.43h.78c.02-.323.043-.646.07-.97h.278c.128.285.26.57.394.856a.2.2 0 0 0 .183.115h.756a53.18 53.18 0 0 1-.542-1.137 1.11 1.11 0 0 0 .64-.922m2.093.062c-.031.264-.212.43-.487.43h-.274c.03-.293.062-.572.099-.865h.27c.283 0 .427.134.393.42l-.001.014m-.257-1.137H9.866c-.033.23-.066.473-.096.703h.217a36.478 36.478 0 0 0-.224 2.432h.78c.018-.303.04-.606.065-.909h.3c.669-.009 1.225-.367 1.31-1.12l.002-.017c.083-.703-.326-1.088-1.046-1.088m3.032 1.19h-.866c.044-.396.096-.793.154-1.19h-.784a36.105 36.105 0 0 0-.32 3.134h.784c.023-.403.053-.806.09-1.209h.867c-.037.403-.067.806-.09 1.21h.788a36.75 36.75 0 0 1 .321-3.135h-.789c-.058.397-.11.794-.154 1.19m6.068.386a52.412 52.412 0 0 1-.847-1.631l-.718.12a36.018 36.018 0 0 0-.312 3.07h.773c.031-.547.076-1.095.133-1.642.278.516.566 1.032.865 1.548a.188.188 0 0 0 .163.094h.59a36.75 36.75 0 0 1 .32-3.134h-.772c-.076.526-.142 1.051-.196 1.576M.941 11.713c.02-.185.042-.37.066-.556h1.427c.031-.24.064-.482.1-.724H.104c-.036.242-.069.483-.1.725h.218A35.93 35.93 0 0 0 0 13.568h.784c.023-.386.052-.773.087-1.16h.845a.247.247 0 0 0 .236-.221c.016-.158.032-.315.05-.473H.94zm21.461 1.147c.015-.18.03-.359.047-.538h.859a.247.247 0 0 0 .237-.221c.014-.149.03-.297.047-.446h-1.075c.02-.172.04-.343.062-.515h1.324c.03-.235.063-.471.097-.707h-2.317c-.035.236-.067.471-.097.707h.218a35.363 35.363 0 0 0-.225 2.427h2.119c.013-.236.03-.471.048-.707h-1.344zm-5.079-.795-.005.049c-.054.542-.293.782-.66.782-.36 0-.59-.332-.535-.874 0-.016.003-.033.005-.049.056-.542.349-.869.71-.869a.46.46 0 0 1 .408.225l-.11.106c.093.15.217.357.188.63m.414-1.202.108-.105c-.212-.243-.52-.383-.903-.383-.818 0-1.52.658-1.616 1.593l-.007.068c-.095.94.463 1.59 1.286 1.59.822 0 1.419-.572 1.513-1.508l.007-.067a1.545 1.545 0 0 0-.388-1.188",source:"https://www.fairphone.com",hex:"4495D1"};var Ua={title:"Google",slug:"google",get svg(){return O4+"Google"+U4+this.path+G4},path:"M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z",source:"https://partnermarketinghub.withgoogle.com",hex:"4285F4",guidelines:"https://about.google/brand-resource-center/brand-elements/"};var Ga={title:"OnePlus",slug:"oneplus",get svg(){return O4+"OnePlus"+U4+this.path+G4},path:"M0 3.74V24h20.26V12.428h-2.256v9.317H2.254V5.995h9.318V3.742zM18.004 0v3.74h-3.758v2.256h3.758v3.758h2.255V5.996H24V3.74h-3.758V0zm-6.45 18.756V8.862H9.562c0 .682-.228 1.189-.577 1.504-.367.297-.91.437-1.556.437h-.245v1.625h2.133v6.31h2.237z",source:"https://www.oneplus.com/ca_en/brand/asset",hex:"F5010C"};var qa={title:"Samsung",slug:"samsung",get svg(){return O4+"Samsung"+U4+this.path+G4},path:"M19.8166 10.2808l.0459 2.6934h-.023l-.7793-2.6934h-1.2837v3.3925h.8481l-.0458-2.785h.023l.8366 2.785h1.2264v-3.3925zm-16.149 0l-.6418 3.427h.9284l.4699-3.1175h.0229l.4585 3.1174h.9169l-.6304-3.4269zm5.1805 0l-.424 2.6132h-.023l-.424-2.6132H6.5788l-.0688 3.427h.8596l.023-3.0832h.0114l.573 3.0831h.8711l.5731-3.083h.023l.0228 3.083h.8596l-.0802-3.4269zm-7.2664 2.4527c.0343.0802.0229.1949.0114.2522-.0229.1146-.1031.2292-.3324.2292-.2177 0-.3438-.126-.3438-.3095v-.3323H0v.2636c0 .7679.6074.9971 1.2493.9971.6189 0 1.1346-.2178 1.2149-.7794.0458-.298.0114-.4928 0-.5616-.1605-.722-1.467-.9283-1.5588-1.3295-.0114-.0688-.0114-.1375 0-.1834.023-.1146.1032-.2292.3095-.2292.2063 0 .321.126.321.3095v.2063h.8595v-.2407c0-.745-.6762-.8596-1.1576-.8596-.6074 0-1.1117.2063-1.2034.7564-.023.149-.0344.2866.0114.4585.1376.7106 1.364.9169 1.5358 1.3524m11.152 0c.0343.0803.0228.1834.0114.2522-.023.1146-.1032.2292-.3324.2292-.2178 0-.3438-.126-.3438-.3095v-.3323h-.917v.2636c0 .7564.596.9857 1.2379.9857.6189 0 1.1232-.2063 1.2034-.7794.0459-.298.0115-.4814 0-.5616-.1375-.7106-1.4327-.9284-1.5243-1.318-.0115-.0688-.0115-.1376 0-.1835.0229-.1146.1031-.2292.3094-.2292.1948 0 .321.126.321.3095v.2063h.848v-.2407c0-.745-.6647-.8596-1.146-.8596-.6075 0-1.1004.1948-1.192.7564-.023.149-.023.2866.0114.4585.1376.7106 1.341.9054 1.513 1.3524m2.8882.4585c.2407 0 .3094-.1605.3323-.2522.0115-.0343.0115-.0917.0115-.126v-2.533h.871v2.4642c0 .0688 0 .1948-.0114.2292-.0573.6419-.5616.8482-1.192.8482-.6303 0-1.1346-.2063-1.192-.8482 0-.0344-.0114-.1604-.0114-.2292v-2.4642h.871v2.533c0 .0458 0 .0916.0115.126 0 .0917.0688.2522.3095.2522m7.1518-.0344c.2522 0 .3324-.1605.3553-.2522.0115-.0343.0115-.0917.0115-.126v-.4929h-.3553v-.5043H24v.917c0 .0687 0 .1145-.0115.2292-.0573.6303-.596.8481-1.2034.8481-.6075 0-1.1461-.2178-1.2034-.8481-.0115-.1147-.0115-.1605-.0115-.2293v-1.444c0-.0574.0115-.172.0115-.2293.0802-.6419.596-.8482 1.2034-.8482s1.1347.2063 1.2034.8482c.0115.1031.0115.2292.0115.2292v.1146h-.8596v-.1948s0-.0803-.0115-.1261c-.0114-.0802-.0802-.2521-.3438-.2521-.2521 0-.321.1604-.3438.2521-.0115.0458-.0115.1032-.0115.1605v1.5702c0 .0458 0 .0916.0115.126 0 .0917.0917.2522.3323.2522",source:"https://www.samsung.com/us/about-us/brand-identity/logo/",hex:"1428A0",guidelines:"https://www.samsung.com/us/about-us/brand-identity/logo/"};var Wa={title:"Xiaomi",slug:"xiaomi",get svg(){return O4+"Xiaomi"+U4+this.path+G4},path:"M12 0C8.016 0 4.756.255 2.493 2.516.23 4.776 0 8.033 0 12.012c0 3.98.23 7.235 2.494 9.497C4.757 23.77 8.017 24 12 24c3.983 0 7.243-.23 9.506-2.491C23.77 19.247 24 15.99 24 12.012c0-3.984-.233-7.243-2.502-9.504C19.234.252 15.978 0 12 0zM4.906 7.405h5.624c1.47 0 3.007.068 3.764.827.746.746.827 2.233.83 3.676v4.54a.15.15 0 0 1-.152.147h-1.947a.15.15 0 0 1-.152-.148V11.83c-.002-.806-.048-1.634-.464-2.051-.358-.36-1.026-.441-1.72-.458H7.158a.15.15 0 0 0-.151.147v6.98a.15.15 0 0 1-.152.148H4.906a.15.15 0 0 1-.15-.148V7.554a.15.15 0 0 1 .15-.149zm12.131 0h1.949a.15.15 0 0 1 .15.15v8.892a.15.15 0 0 1-.15.148h-1.949a.15.15 0 0 1-.151-.148V7.554a.15.15 0 0 1 .151-.149zM8.92 10.948h2.046c.083 0 .15.066.15.147v5.352a.15.15 0 0 1-.15.148H8.92a.15.15 0 0 1-.152-.148v-5.352a.15.15 0 0 1 .152-.147Z",source:"https://www.mi.com/global",hex:"FF6900"};function m3(a,t,e,c=2,s=18){let i=Math.min(e*(1+(c-2)*.32),a/2,t/2),l=[],r=[[a/2-i,t/2-i,0],[-a/2+i,t/2-i,1],[-a/2+i,-t/2+i,2],[a/2-i,-t/2+i,3]],h=(n,o)=>Math.sign(n)*Math.abs(n)**o;for(let[n,o,u]of r)for(let m=0;m<=s;m++){let p=m/s*(Math.PI/2),d=Math.cos(p),f=Math.sin(p),v=h(d,2-2/c),g=h(f,2-2/c);d=h(d,2/c),f=h(f,2/c);for(let b=0;b<u;b++)[d,f]=[-f,d],[v,g]=[-g,v];let x=Math.hypot(v,g)||1;l.push({x:n+i*d,y:o+i*f,nx:v/x,ny:g/x})}return l}function W2(a,t,e,c,s=6){let i=[];for(let l=0;l<=s;l++){let r=l/s*(Math.PI/2);i.push([a+(e-a)*(1-Math.cos(r)),t+(c-t)*Math.sin(r)])}return i}function P0(a,t,{cap:e,floor:c,w:s=1,h:i=1,from:l=0,to:r=1}={}){let h=[],n=[],o=[],u=[],m=a.length,p=l!==0||r!==1,d=Math.floor(l*m),f=Math.floor(r*m),v=p?Array.from({length:f-d+1},(z,L)=>a[(d+L)%m]):[...a,a[0]],g=(z,L,S,V,F)=>{let w=z.x-z.nx*L,y=z.y-z.ny*L;h.push(w,y,S),n.push(z.nx*V,z.ny*V,F),o.push(w/s+.5,y/i+.5)};for(let z of t){let L=h.length/3;z.forEach(([V,F],w)=>{let y=z[Math.max(0,w-1)],R=z[Math.min(z.length-1,w+1)],Z=R[0]-y[0],U=R[1]-y[1],W=Math.hypot(Z,U)||1;for(let J of v)g(J,V,F,U/W,Z/W)});let S=v.length;for(let V=0;V<z.length-1;V++)for(let F=0;F<S-1;F++){let w=L+V*S+F;u.push(w,w+1,w+S,w+1,w+S+1,w+S)}}let x=(z,L,S)=>{let V=h.length/3;h.push(0,0,L),n.push(0,0,S),o.push(.5,.5);for(let F of v)g(F,z,L,0,S);for(let F=1;F<v.length;F++)S>0?u.push(V,V+F,V+F+1):u.push(V,V+F+1,V+F)};e&&x(e[0],e[1],1),c&&x(c[0],c[1],-1);let b=new F0;return b.setAttribute("position",new n0(h,3)),b.setAttribute("normal",new n0(n,3)),b.setAttribute("uv",new n0(o,2)),b.setIndex(u),b}function L0(a,t,e,c,{n:s=2,soft:i=.3,seg:l=8}={}){let r=Math.min(i,c),h=m3(a,t,Math.max(e,.01),s,l);return P0(h,[[[0,0],[0,c-r]],W2(0,c-r,r,c,5)],{cap:[r,c],w:a,h:t})}function J5(a,t,e,c=.25){let s=m3(a*2,a*2,a,2,16),i=a-t,l=Math.min(c,i/2);return P0(s,[[[0,0],[0,e-l]],W2(0,e-l,l,e,5),[[l,e],[i-l*.5,e]],[[i-l*.5,e],[i,e-l*.5],[i,0]]])}function et(a,t=0){let e=new V2(0,a,48,8),c=e.attributes.position,s=e.attributes.normal,i=new j;for(let l=0;l<c.count;l++)i.set(c.getX(l)/a*.5,c.getY(l)/a*.5,1).normalize(),s.setXYZ(l,i.x,i.y,i.z);return e.translate(0,0,t)}var c2=(a,t=0)=>new S5(a,48).translate(0,0,t);function S0(a,t,e,{srgb:c=!0}={}){let s=document.createElement("canvas");s.width=a,s.height=t,e(s.getContext("2d"),a,t);let i=new C5(s);return c&&(i.colorSpace=V0),i.anisotropy=8,i}var s2,i8=a=>{s2=a};function V1(a,t,e){let c=s2[e],s=a.map(l=>[...c(l[0],l[1]),l[2]??t]),i=[];return s.forEach(([l,r,h],n)=>{let o=s[(n+s.length-1)%s.length],u=s[(n+1)%s.length],m=Math.hypot(o[0]-l,o[1]-r),p=Math.hypot(u[0]-l,u[1]-r),d=Math.min(h,m*.48,p*.48);if(d<.05){i.push([l,r]);return}let f=[l+(o[0]-l)/m*d,r+(o[1]-r)/m*d],v=[l+(u[0]-l)/p*d,r+(u[1]-r)/p*d];for(let g=0;g<=5;g++){let x=g/5,b=1-x;i.push([b*b*f[0]+2*b*x*l+x*x*v[0],b*b*f[1]+2*b*x*r+x*x*v[1]])}}),i}var p0=(a,t,e,c)=>[[a,t],[e,t],[e,c],[a,c]],t4=(a,t,e,c,s)=>[[a+s,t],[e-s,t],[e,t+s],[e,c-s],[e-s,c],[a+s,c],[a,c-s],[a,t+s]];function at(a,t){let e=i=>new U3(i.map(([l,r])=>new j(...s2.any(l,r),0)),!1,"centripetal").getPoints(i.length*7).map(l=>[l.x,l.y]),c=e(a),s=e(t);return Object.assign([...c,...[...s].reverse()],{L:c,R:s})}function $5(a,t){let e=new U3(a.map(([l,r])=>new j(...s2.any(l,r),0)),!1,"centripetal"),c=a.length*7,s=[],i=[];for(let l=0;l<=c;l++){let r=e.getPoint(l/c),h=e.getTangent(l/c);s.push([r.x-h.y*t/2,r.y+h.x*t/2]),i.push([r.x+h.y*t/2,r.y-h.x*t/2])}return[...s,...i.reverse()]}var F2=(a,t,e,c,s,i=.4)=>V1(p0(a,t,e,c),i,s),p3=a=>()=>(a=a*16807%2147483647)/2147483647,Ph='"Geist Variable", sans-serif';function Dh(a,t){let e=s=>{a.beginPath(),s.forEach(([i,l],r)=>r?a.lineTo(i,l):a.moveTo(i,l)),a.closePath()},c={g:a,path:e,fill(s,i){e(s),a.fillStyle=i,a.fill()},line(s,i,l){e(s),a.strokeStyle=i,a.lineWidth=l,a.stroke()},clip(s,i){a.save(),e(s),a.clip(),i(),a.restore()},box(s,i,l,r,h,n,o=0){c.fill(F2(s,i,l,r,h,o),n)},dot(s,i,l,r,h){let[n,o]=s2[r](s,i);a.beginPath(),a.arc(n,o,l,0,7),a.fillStyle=h,a.fill()},ring(s,i,l,r,h,n){let[o,u]=s2[r](s,i);a.beginPath(),a.arc(o,u,l,0,7),a.strokeStyle=h,a.lineWidth=n,a.stroke()},text(s,i,l,r,h,n,{rot:o=0,weight:u=500,align:m="center",max:p}={}){let[d,f]=s2[h](i,l);a.save(),a.translate(d,f),a.rotate(o),a.scale(1/t,1/t),a.font=`${u} ${r*t}px ${Ph}`,a.textAlign=m,a.textBaseline="middle",a.fillStyle=n,a.fillText(s,0,0,p?p*t:void 0),a.restore()},grad(s,i,l,r,h){let n=a.createLinearGradient(s,i,l,r);return h.forEach(([o,u])=>n.addColorStop(o,u)),n},brush(s,i,l,r,h=5){let n=p3(h);c.clip(s,()=>{for(let o=i;o<l;o+=.09)a.fillStyle=n()>.5?`rgba(255,255,255,${n()*r})`:`rgba(60,45,25,${n()*r})`,a.fillRect(o,0,.09,150)})},matrix(s,i,l,r,h,n,o){let u=p3(o),[m,p]=s2[r](s,i),d=l/h;a.fillStyle=n;for(let f=0;f<h;f++)for(let v=0;v<h;v++)(f===0||v===h-1||(f===h-1||v===0)&&(f+v)%2||f&&v&&f<h-1&&v<h-1&&u()>.5)&&a.fillRect(m+f*d,p+v*d,d*1.03,d*1.03)}};return c}function l8(a,t){let{g:e}=a;for(let[c,s,i,l,r]of t){let[h,n]=s2[r](c,s),[o,u]=s2[r](i,l),m=o-h,p=u-n,d=p>m;e.fillStyle="#e3dccd",e.fillRect(h,n,m,p),e.fillStyle="#b98a37",e.fillRect(h+.12,n+.12,m-.24,p-.24),e.fillStyle="#17181b",d?e.fillRect(h+m*.34,n+.9,m*.32,p-1.8):e.fillRect(h+.9,n+p*.34,m-1.8,p*.32),e.fillStyle="#f0d391";let f=Math.floor((d?p:m)/.36);for(let v=2;v<f-1;v++){let g=v*.36;d?(e.fillRect(h+.2,n+g,m*.24,.17),e.fillRect(h+m-.2-m*.24,n+g,m*.24,.17)):(e.fillRect(h+g,n+.2,.17,p*.24),e.fillRect(h+g,n+p-.2-p*.24,.17,p*.24))}}}var j2={};function r8(a,t,e,c,s){var h,n,o,u;let i=((n=(h=document.fonts)==null?void 0:h.check)==null?void 0:n.call(h,'500 20px "Geist Variable"'))??!0;if(j2.key===a&&j2.ready===i)return j2;let l=15,r=m=>{let p=S0(Math.round(t*l),Math.round(e*l),d=>{d.scale(l,l),m(Dh(d,l),l)});return p.userData.keep=!0,p};return(o=j2.base)==null||o.dispose(),(u=j2.top)==null||u.dispose(),Object.assign(j2,{key:a,ready:i,base:r(c),top:r(s)}),j2.lens??(j2.lens=Object.assign(S0(256,256,(m,p)=>{let d=p/2,f=(g,x)=>{m.beginPath(),m.arc(d,d,g*d,0,7),m.fillStyle=x,m.fill()};f(1,"#1a1b1e");for(let g=.98;g>.62;g-=.06)f(g,"#0a0b0d"),f(g-.02,"#222429");let v=m.createRadialGradient(d*.92,d*.9,4,d,d,d*.62);v.addColorStop(0,"#4a6fb8"),v.addColorStop(.3,"#25356f"),v.addColorStop(.65,"#1a1730"),v.addColorStop(1,"#050507"),f(.6,v),f(.2,"#040408"),m.fillStyle="rgba(210,235,255,.85)",m.beginPath(),m.ellipse(d*.86,d*.72,10,6,-.5,0,7),m.fill(),m.fillStyle="rgba(120,200,255,.5)",m.beginPath(),m.ellipse(d*1.14,d*1.24,13,6,-.5,0,7),m.fill()}),{userData:{keep:!0}})),j2}function n8({W:a,H:t,group:e,inside:c,base:s,top:i,lens:l,level:r}){let h=g=>g-a/2,n=g=>t/2-g,o=g=>{let x=g.attributes.position,b=g.attributes.uv;for(let z=0;z<x.count;z++)b.setXY(z,x.getX(z)/a+.5,x.getY(z)/t+.5);return g},u=(g,x,b,z,L=.12)=>{let S=new x2(g.map(([y,R])=>new p1(h(y),n(R))).reverse()),V=Math.min(L,(b-x)/2),F=new Z5(S,{depth:Math.max(.01,b-x-V),bevelEnabled:V>0,bevelThickness:V,bevelSize:V,bevelOffset:-V,bevelSegments:2,curveSegments:1});F.translate(0,0,x);let w=new i0(o(F),z);return e.add(w),w},m={tray:c({map:s,metalness:.25,roughness:.6}),print:c({map:s,metalness:.15,roughness:.42}),metal:c({map:s,metalness:.62,roughness:.38}),cell:c({map:s,metalness:.08,roughness:.36}),cap:c({map:i,metalness:.05,roughness:.58}),steel:c({map:i,metalness:.62,roughness:.36}),flex:c({map:i,metalness:.1,roughness:.4}),white:c({map:i,metalness:0,roughness:.4}),barrel:c({color:"#0d0e10",metalness:.4,roughness:.35}),lens:new U2({map:l,roughness:.18,clearcoat:1,clearcoatRoughness:.02}),smd:c({color:"#ffffff",metalness:.1,roughness:.5}),tin:c({color:"#d7d9da",metalness:.75,roughness:.35}),screw:c({color:"#c3c5c8",metalness:.95,roughness:.28}),slot:c({color:"#3a3c40",metalness:.6,roughness:.5})};return{M:m,piece:u,tube:(g,x,b,z,L,S,V=m.barrel)=>{let F=new n3(b*.93,b,L,48).rotateX(Math.PI/2),w=new i0(F,V);w.position.set(h(g),n(x),z+L/2),e.add(w);let y=new i0(c2(S),m.lens);y.position.set(h(g),n(x),z+L+.02),e.add(y)},chips:g=>{for(let[x,b,z,L,S,V,F]of g){let[w,y]=s2[S](x,b),[R,Z]=s2[S](z,L),U=/c9c4bb|d9b14f/.test(V),W=new e2(R-w,Z-y,F),J=new i0(W,c({color:V,metalness:U?.8:.1,roughness:U?.35:.45}));J.position.set(h((w+R)/2),n((y+Z)/2),r(S)+F/2),e.add(J)}},parts:(g,x=[])=>{let b=[],z=p3(77);for(let[w,y,R,Z,U,W,J,a1,l1]of g)for(let D=0;D<U;D++)for(let z1=0;z1<W;z1++){let[w1,S1]=s2[J](U>1?w+(R-w)*D/(U-1):(w+R)/2,W>1?y+(Z-y)*z1/(W-1):(y+Z)/2);b.push([w1,S1,a1,U>W?1:0,l1[Math.floor(z()*l1.length)],r(J)])}b.push(...x);let L=new S3(new e2(1,1,1),m.smd,b.length),S=new S3(new e2(1,1,1),m.tin,b.length*2),V=new m0,F=new J1;b.forEach(([w,y,R,Z,U,W],J)=>{let a1=R*.56,l1=R*.5;L.setMatrixAt(J,V.makeScale(Z?a1:R*.62,Z?R*.62:a1,l1).setPosition(h(w),n(y),W+l1/2)),L.setColorAt(J,F.set(U));for(let D of[-1,1])S.setMatrixAt(J*2+(D>0?1:0),V.makeScale(Z?a1:R*.2,Z?R*.2:a1,l1*1.02).setPosition(h(w)+(Z?0:D*R*.4),n(y)+(Z?D*R*.4:0),W+l1/2))}),e.add(L,S)},screws:g=>{let x=new e2(1.05,.2,.04),b=new e2(.2,1.05,.04);for(let[z,L,S,V,F]of g){let[w,y]=s2[S](z,L),R=(Z,U,W)=>{let J=new i0(Z,U);J.position.set(h(w),n(y),V+W),J.rotation.z=z,e.add(J)};F?(R(new n3(1.02,1.1,.24,28).rotateX(Math.PI/2),m.screw,.1),R(x.clone(),m.slot,.22),R(b.clone(),m.slot,.22)):(R(new V2(.48,.95,28),m.screw,.02),R(c2(.5),m.slot,.01))}},X:h,Y:n}}var ct=a=>a-3.4-(a-14)*.012,st=a=>2.5+(a-6.2)*1.0742,Xa={s25:{top:(a,t)=>[ct(a),t+.7],mid:(a,t)=>[ct(a),51.7+(t-51)*.869],bot:(a,t)=>[ct(a)+.35,t-10],code:"S931",cell:"EB-BS931ABY",typical:"4000 mAh, 15.52 Wh",rated:"3885 mAh, 15.07 Wh"},s25plus:{top:(a,t)=>[st(a),13.1+(t-12)*1.046],mid:(a,t)=>[st(a),53.9+(t-51)*.982],bot:(a,t)=>[st(a)+.7,t+1.5],code:"S936",cell:"EB-BS936ABY",typical:"4900 mAh, 19.02 Wh",rated:"4755 mAh, 18.45 Wh"}},h0,D1,e4=(a,t)=>t<51?h0.top(a,t):t>132.5?h0.bot(a,t):h0.mid(a,t),it={};function Bh(a){h0=Xa[a],h0.any=e4,i8(h0),D1=it[a]??(it[a]=Ih())}function lt(a,t){h0=Xa[a];let e=(n,o,u,m,p)=>{let[d,f]=h0[n](o,u);return{x:d,y:f,w:m,h:p}},c=t[1],s=c.r*2,[,i]=h0.mid(0,57),[,l]=h0.mid(0,131),[r]=h0.mid(7.6,0),[h]=h0.mid(71.2,0);return{camera:{x:c.x,y:c.y,w:s,h:t[2].y-t[0].y+s},soc:e("top",48.3,32.8,17,17),memory:e("top",36.7,39.7,6.2,8.4),modem:e("top",64.1,37,7,12),battery:{x:(r+h)/2,y:(i+l)/2,w:h-r,h:l-i},port:e("bot",38.2,152.3,9.4,6.4),speaker:e("bot",17.5,148,23.6,12.4),boards:[],subboard:e("bot",51,143.4,42,20.6)}}var Ih=()=>({plastic:V1([[17,3.6],[34.6,3.5],[35.2,3],[43.6,3],[64.6,3.2],[65.2,4],[68,5],[69.4,7.6],[71,9],[71,15.4],[69.6,15.8],[70,16.9],[72,17.1],[72.2,29.4],[68.1,29.4],[67.8,24.1],[63.6,24],[63.2,22.7],[60.5,23.4],[58.6,22.8],[58,20.9],[50.7,20.8],[49,20.3],[37.2,20.3],[36.9,19.4],[35.3,19.6],[34.6,22.6],[32.9,23.9],[30.9,24.3],[30.3,27.1],[25.3,27.1],[24.9,19],[24.7,16],[23.9,9.4],[23.2,7.9],[19,7.6],[17.6,5.6]],.7,"top"),plate:V1([[46.2,7.4],[47.3,6.8],[48.6,5.6],[52.2,5.6],[53.5,6.6],[59,6.9],[63.6,6.8],[63.9,9.6],[65.4,11],[65.4,14.6],[65.1,17.7],[57,17.1],[47,17.1],[47,10.5],[46.2,10.2]],.45,"top"),sensor:V1(p0(27.1,8.8,33.4,15.3),1.6,"top"),flash:V1([[29.2,17.5],[33,17.5],[33.2,18.6],[31.7,22.3],[30.9,22.7],[28.9,22.7],[27.6,21.7],[27.6,19.2]],.25,"top"),ultra:V1([[10.5,7.3],[13,6.6],[17.2,6.6],[18.8,7.7],[21.9,8.2],[22.1,8.7],[23.6,8.8],[23.5,14.5],[21.9,14.8],[20.4,16.2],[18,17.5,1.5],[15,17.4,1.5],[12.4,16,1.2],[10.4,15]],.45,"top"),bridge:V1([[9,15.5],[11.6,15.4],[14,17],[17,17.8],[20.6,15.6],[22.8,15.9],[23,18.8],[24,19.3],[24.4,34.6],[23,35.6],[8.6,36],[8.4,22.4],[8.9,20.4]],.5,"top"),main:V1(p0(9.3,21,23.3,35.1),.9,"top"),tele:V1([[7.8,36.7],[21.4,36.4],[21.7,39],[22,40.5],[22.8,41.8],[22.9,45],[25.3,46],[25.4,48.8],[21.5,49.6],[20.6,50.8],[10,51],[9.3,46],[9.3,40.2],[7.7,40],[7.1,37.8]],.45,"top"),teleBox:V1(p0(10,39.2,20.7,49.7),.8,"top"),board:V1([[24.6,8],[34,8],[36,20],[68.4,20.5],[68.6,29.4],[71.3,29.6],[71.3,34],[68,35],[67.8,42.6],[71.7,43.2],[71.7,48.2],[70.5,49.8],[48.6,49.9],[47.7,47.7],[46.1,46.8],[44.5,47.7],[43.7,49.9],[26.2,49.8],[25,45],[24.8,30]],.5,"top"),can:V1([[37.3,21.7],[50,21.7],[50.4,25],[51.2,25.9],[58.2,25.9],[59,27],[59.2,29.6],[60.3,30.4],[60.4,38],[59.3,40.3],[59,43.3],[58,44.3],[51.2,44.3],[50.6,44.7],[35,44.6],[34,43.8],[33.8,38],[32.9,36],[32.8,32],[33.6,31],[35,30.4],[35.6,26],[37,23.8]],.55,"top"),clip:V1([[67.9,35.2],[71.6,35],[71.6,39.2],[70.2,39.2],[70,37.4],[67.8,37.2]],.3,"top"),fold:V1([[44.2,45.5],[48.6,45.5],[49,49.8],[48,49.8],[47.4,47.6],[46.1,47],[44.9,47.6],[44.2,49.8],[43.2,49.8]],.5,"top"),battery:V1(p0(6.9,51.6,71.9,131.9),1.6,"mid"),subboard:V1([[35.3,133.2],[60.5,133.2],[62.8,134],[63,136],[64.5,137.5],[66.5,137.3],[67,136.6],[71.2,136.5],[71.9,139],[71.9,145.3],[68,145.3],[67.4,147],[67.8,149.5],[66.5,150.7],[61,151.5],[60,153.9],[48.8,153.9],[47.7,152.6],[43.2,152],[33.4,152],[32,152.6],[30,151],[29.6,145],[30.5,143.5],[34,143],[35.6,142.8]],.7,"bot"),panelBoard:V1([[10.2,134],[25.4,134],[25.4,146],[8.2,146],[8.2,141.5],[10,139.6]],.7,"bot"),film:V1([[25.6,137],[29.9,137],[29.8,140],[27.4,142.6],[26.6,146],[25.6,146]],.6,"bot"),bracket:V1([[63,133.1],[68.4,133],[71.2,135.2],[71.1,136.4],[66.9,136.5],[66.2,137.2],[64.5,137.4],[63.2,136]],.4,"bot"),usb:V1(p0(33.7,149,42.6,155.8),.9,"bot"),box:V1([[5.6,143],[7,141.6],[28,141.6],[29.4,143],[29.3,153],[27.8,154.3],[9.4,154.3],[5.6,150.4]],.9,"bot"),boxPlate:V1([[8.6,142.4],[22.6,142.4],[23.2,144.2],[27,144.2],[27,147.4],[24.4,148],[23.6,151],[21,153.4],[10.6,153.4],[8.6,151.4]],.7,"bot"),flexA:at([[31,45],[31,48],[31,53],[29,56.5],[25,60],[23,64.5],[22.6,71],[22.5,87],[20.5,98],[16,110],[13.6,118],[13,126],[13,141]],[[42.5,45],[42.5,48],[42.5,55.5],[41.4,61],[38,64.5],[34.8,67.4],[33.9,72],[33.8,85],[32,95],[28,106],[25.2,116],[24.6,126],[24.8,141]]),flexB:at([[50.5,46.4],[50.5,54.5],[48.6,58],[48,63],[47.7,84],[46,92],[41.6,103],[39,112],[38.7,120],[39.5,124.5],[40.6,128],[40.5,138.2]],[[64,46.4],[64,58],[63.8,72],[63.6,85],[62.4,92],[58.8,101],[55.6,109],[54.8,118],[54.6,128],[54.6,138.2]]),flexC:$5([[66.3,44.4],[66.4,50],[67.6,58],[68,72],[67.8,86],[66,97],[62.2,108],[59.4,118],[58.2,128],[58,139]],2.9),orange:$5([[28.4,35],[27.6,38],[27,41.4],[26.8,45],[25.4,48.6],[22.6,50.9],[18.6,52.4],[14,53.4],[9.4,54]],2.9),tape:V1([[25.4,35.5],[29.2,33.2],[29.8,33.5],[29.7,36],[28.8,37.6],[25.5,38.4]],.3,"top"),orangeR1:V1([[60,24.7],[62.8,24.5],[63.9,25.6],[67.6,25.7],[67.6,28.2],[63.9,28.2],[62.8,28.7],[59.8,28.5]],.4,"top"),orangeR2:V1([[63.6,30.1],[69.7,30.3],[69.6,33.7],[66.8,33.7],[66.5,34.2],[63.4,34.2]],.3,"top")}),ja=[[27.7,29,30,33.8,"top"],[28.2,37.8,32.6,40,"top"],[65.3,43.8,67.2,48,"top"],[31.2,45.9,42.6,48.2,"top"],[50.7,46.1,61.9,48.3,"top"],[41.6,135.6,53.8,137.9,"bot"],[56.8,135,59.2,139.6,"bot"],[11.5,137.8,23.7,140.5,"bot"]],Nh=[[31.6,25.4,34.7,28.7,"top","#24262a",.7],[59.6,39.7,62.4,41.9,"top","#a7a5a4",.7],[51.3,21.9,53,24.1,"top","#c3a58c",.7],[54,22.5,55,23.9,"top","#8fb4e0",.6],[60.8,36.2,62,38.1,"top","#e4e2dc",.7],[30,42.1,31.6,43.1,"top","#2a2c30",.6],[56.9,24.4,58.3,25.4,"top","#c8b49c",.5],[60.9,30.4,62,31.8,"top","#26282c",.5],[60.9,32.4,62,34,"top","#26282c",.5],[53,143.3,55.8,146.3,"bot","#1f2125",.8],[44.5,147.7,47.1,151.4,"bot","#d9b14f",.9],[30.9,147.7,32.2,149.4,"bot","#25272b",.6],[50,149.4,51.2,151,"bot","#25272b",.6],[56,148.4,57.6,150.2,"bot","#25272b",.6],[61.6,147,62.9,148.8,"bot","#25272b",.6],[66.2,140,67.8,141.2,"bot","#25272b",.6],[48.9,152.2,52,153.8,"bot","#c9c4bb",1.4],[52.8,152.2,56,153.8,"bot","#c9c4bb",1.4],[56.3,152.2,59.3,153.8,"bot","#c9c4bb",1.4],[63.4,149.8,66.4,151.2,"bot","#c9c4bb",1.4]],Q5=["#cdb9a0","#a98d6c"],h8=["#c4b097","#2a2c30","#d9d6cf","#8a6a4c"],k3=["#dcdad4","#c9c6bf"],X0=["#9dbde6","#dcdad4"],Oh=[[32.4,24.7,34.6,24.8,5,1,"top",.6,k3],[35.1,24,35.3,29.2,1,9,"top",.6,h8],[31,29.4,34.4,29.9,4,2,"top",.7,h8],[55.4,22.3,58,24.4,5,4,"top",.62,X0],[51.8,25,55.4,25,5,1,"top",.6,k3],[25.4,28,26.8,34,3,9,"top",.6,Q5],[30.8,33.4,32.2,36.8,2,5,"top",.6,X0],[28.4,41,29.4,47,2,9,"top",.6,k3],[32.4,43.4,33.3,44.4,2,1,"top",1,Q5],[62.8,30.2,63,34,1,5,"top",.6,X0],[62.4,34.7,64.8,37.2,4,5,"top",.6,X0],[63.7,38,65,42.6,3,9,"top",.55,k3],[59.8,42.8,62.5,45.5,6,6,"top",.42,k3],[65.9,36.6,66.6,37.4,1,1,"top",1.3,Q5],[33,45.2,39.6,45.2,11,1,"top",.6,h8],[41,45.1,42.6,45.5,3,2,"top",.5,k3],[50.2,45.3,57.6,45.3,12,1,"top",.55,k3],[31.2,48.8,38.4,49.3,11,2,"top",.55,h8],[54,48.9,60.6,48.9,9,1,"top",.6,k3],[63,46.4,63.2,48,1,4,"top",.5,X0],[37.9,138,37.9,138.8,1,1,"bot",1,["#6d4a34"]],[40,140.2,43.4,140.4,3,1,"bot",.9,["#6d4a34"]],[38,141.2,41.8,142.6,3,1,"bot",1.9,["#e8d9c0"]],[34.4,144.6,40,144.8,2,1,"bot",1.8,["#e8d9c0"]],[49.4,139.2,50.9,142.2,4,5,"bot",.5,Q5],[53.4,141.6,55.8,142.7,5,2,"bot",.7,Q5],[51.2,145,51.3,146.4,1,1,"bot",1.7,["#d8c6b4"]],[49.2,143.8,49.4,147.2,1,5,"bot",.6,X0],[56.6,144,56.9,146,1,4,"bot",.6,X0],[51.6,143,52,144.4,1,3,"bot",.6,X0],[65.4,138.8,65.6,139.8,1,1,"bot",1.7,["#d8b29c"]],[63.4,138.6,64.4,139.8,2,3,"bot",.5,X0],[67.4,138.4,68.6,141.6,2,5,"bot",.55,X0],[52,149.4,52.5,151,1,4,"bot",.55,X0],[58.3,148.4,58.4,150,1,3,"bot",.55,X0],[60.7,146.8,60.9,148.8,1,4,"bot",.55,X0],[63.5,146.6,63.7,148.8,1,4,"bot",.55,X0],[32.9,147.8,33,149.2,1,3,"bot",.6,X0]],Uh=[[20.3,6,"top",2.75,1],[46.1,4.8,"top",2.75,1],[66.7,6.3,"top",2.75,1],[35.7,14.1,"top",2.75,1],[44.3,14.1,"top",2.75,1],[60.4,20.7,"top",2.75,0],[26.8,24.2,"top",2.75,0],[10.1,17,"top",2.35,1],[8.8,38.3,"top",1.75,1],[23.8,38.1,"top",1.4,0],[23.6,47.4,"top",1.75,0],[46.1,48.8,"top",.9,0],[68.7,36,"top",1.6,1],[69.3,41.3,"top",.5,0],[31.4,145.4,"bot",.75,1],[44.8,145.4,"bot",.75,1],[6,135.7,"bot",.4,0],[32.9,135.2,"bot",.4,0],[64.1,134.1,"bot",1.1,1],[66.4,134.1,"bot",1.1,1],[69.7,147.6,"bot",.5,0],[30,153.1,"bot",.5,0],[7.4,143.7,"bot",2.7,1],[27.6,152.5,"bot",2.7,1]],Gh="#b7ab9c";function qh(a,t){let{g:e}=a,c=p3(23);e.fillStyle="#3f4349",e.fillRect(0,0,80,150),a.fill(V1([[6.6,14],[9,5],[16,3],[35,2.9],[65,2.9],[71.4,7],[72.4,15],[72.4,51],[6.6,51]],1.2,"top"),"#1a1c1f");{let[l,r]=h0.mid(6.5,51),[h]=h0.mid(72.4,51);e.fillStyle="#16181b",e.fillRect(l,r-1,h-l,72)}a.fill(V1([[5,133],[72,133],[72.2,149],[67,151.4],[61,153.6],[43,153.4],[30,154.4],[27,149],[10,149.6],[5,146]],1.2,"bot"),"#15171a");for(let[l,r]of[[25.2,26.6],[27.2,33.8],[34.1,35.7],[40,44.9]])a.box(6.5,l,7.7,r,"top","#8f8f8d",.2);a.box(6.6,46.2,7.7,48.8,"top","#d8792a",.3),a.fill(D1.board,"#17598e");let s=(l,r,h,n,o,u,m,p,d)=>a.clip(l,()=>{e.lineWidth=.09,e.lineCap="round";for(let f=0;f<d;f++){let[v,g]=h0[u](r+Math.round(c()*(n-r)*2)/2,h+Math.round(c()*(o-h)*2)/2),x=1+Math.floor(c()*3),b=Math.floor(c()*4)*(Math.PI/2);for(let z=0;z<x;z++){e.strokeStyle=c()>.4?m:p,e.beginPath(),e.moveTo(v+z*.22,g+z*.22);let L=1+c()*3,S=1+c()*4,V=[v+Math.cos(b)*L+z*.22,g+Math.sin(b)*L+z*.22];e.lineTo(...V),e.lineTo(V[0]+Math.cos(b+Math.PI/4)*S,V[1]+Math.sin(b+Math.PI/4)*S),e.stroke()}c()>.55&&(e.fillStyle=c()>.5?"rgba(206,170,96,.85)":m,e.beginPath(),e.arc(v,g,.13,0,7),e.fill())}});s(D1.board,24,20,72,50,"top","rgba(74,146,196,.55)","rgba(8,40,72,.6)",240),a.clip(D1.board,()=>a.box(68.6,43,72,50,"top","#0e5558",.4));for(let[l,r]of[[41,49.2],[41.8,49.2],[42.5,49.2],[50.6,45.3],[51.3,45.3],[59.6,49.2]])a.dot(l,r,.27,"top","#c9a04b");a.box(26.6,28.2,28,28.6,"top","#c9a04b"),a.box(30.8,31,31.1,32.8,"top","#c9a04b"),a.box(66,39.3,67.3,42.4,"top","#b98f3c",.3),a.box(25,28.4,25.9,29.6,"top","#d1ab69",.1),a.text("BE",66.4,29,.6,"top","#c9a04b"),a.text("B2",66.4,29.7,.6,"top","#c9a04b"),a.fill(D1.fold,"#c0933a"),a.line(D1.fold,"rgba(255,228,160,.8)",.12),a.fill(D1.can,"#b5ab9a"),a.brush(D1.can,25,60,.13),a.line(D1.can,"rgba(255,252,240,.85)",.5),a.line(D1.can,"rgba(88,74,54,.55)",.16),a.box(33.7,35.6,39.7,43.7,"top","#d5b106",.15),a.box(50.7,26.3,52.8,28.4,"top","#cfae0c",.1),a.dot(51.8,27.3,.37,"top","#15130d");for(let[l,r]of[[46.7,22.7],[46.9,24.6],[48.9,30.2]])a.dot(l,r,.37,"top","#15130d");for(let[l,r,h]of[[47.7,23.7,0],[48.3,28.6,0],[42.5,31.9,1.5],[37.9,33.2,1.5],[35.5,34,0]]){let[n,o]=h0.top(l,r);e.beginPath(),e.arc(n,o,.36,h,h+Math.PI),e.fillStyle="#15130d",e.fill()}a.fill(D1.ultra,Gh),a.line(D1.ultra,"rgba(255,250,240,.6)",.22),a.brush(D1.ultra,5,21,.06),a.fill(D1.bridge,"#ada294"),a.line(D1.bridge,"rgba(255,250,240,.55)",.22),a.brush(D1.bridge,5,22,.06);for(let[l,r]of[[12.3,17.4],[20,17.4]])a.dot(l,r,.55,"top","#4d463d");for(let l of[13.4,14.6,17.6,18.8]){let[r,h]=h0.top(l,18.2);e.fillStyle="rgba(70,60,48,.35)",e.fillRect(r,h,.13,2.4)}let i=(l,r)=>{a.fill(l,a.grad(0,0,24,50,[[0,"#c6c6c4"],[1,"#a8a8a7"]])),a.line(l,"rgba(255,255,255,.8)",.3),a.fill(r,"#0b0c0e"),a.line(r,"rgba(60,60,60,.9)",.3)};i(D1.main,V1(t4(10.5,22.3,21.5,33.5,2.1),.5,"top"));for(let[l,r]of[[10.6,21.9],[21.7,21.9],[10.6,34.2],[21.7,34.2]])a.dot(l,r,.3,"top","#8d8d8b"),a.ring(l,r,.36,"top","rgba(255,255,255,.7)",.08);a.fill(D1.tele,"#a59e95"),a.line(D1.tele,"rgba(255,250,240,.55)",.2),a.brush(D1.tele,3,23,.05);for(let[l,r]of[[11.8,37.8],[20.4,37.7]])a.dot(l,r,.5,"top","#5a534a"),a.dot(l,r,.24,"top","#8c847a");i(D1.teleBox,V1(t4(11.6,40.7,19.4,48.3,1.5),.4,"top"));for(let[l,r]of[[11,40.4],[11,48.2]])a.dot(l,r,.28,"top","#8d8d8b");a.box(22.4,37,25.2,39.3,"top","#d6d6d6",.3),a.fill(D1.battery,"#e3e6ec"),a.clip(D1.battery,()=>{let[l,r]=h0.mid(6.9,51.6),[h,n]=h0.mid(71.9,131.9);e.fillStyle=a.grad(l,0,h,0,[[0,"rgba(120,130,150,.5)"],[.025,"rgba(255,255,255,.65)"],[.07,"rgba(255,255,255,0)"],[.94,"rgba(255,255,255,0)"],[.98,"rgba(255,255,255,.6)"],[1,"rgba(110,120,140,.5)"]]),e.fillRect(l,r,h-l,n-r);let o="rgba(118,126,140,.17)";a.fill(V1([[14,51],[22,51],[23,68],[33,71],[60,71],[63,67],[63,51],[59,51],[59,66],[27,66],[26,51]],2,"mid"),o),a.fill(V1([[20,71],[62,71],[62,116],[20,116]],2,"mid"),o),a.fill(V1([[12,132],[12,118],[17,114],[62,114],[67,118],[67,132],[63,132],[63,121],[16,121],[16,132]],2,"mid"),o),e.fillStyle=a.grad(0,r,0,r+5.2,[[0,"#0f1114"],[.55,"rgba(24,26,30,.95)"],[.93,"rgba(60,64,72,.55)"],[1,"rgba(60,64,72,0)"]]),e.fillRect(l,r,h-l,5.2),e.fillStyle=a.grad(0,n-1.5,0,n,[[0,"rgba(20,22,26,0)"],[.6,"rgba(20,22,26,.8)"],[1,"#0d0f12"]]),e.fillRect(l,n-1.5,h-l,1.5);let u="#1b1d21",m=(x,b,z,L,S)=>a.text(x,b,z,L,"mid",u,S);a.box(40.4,64,49.6,66.8,"mid","#191b1f"),a.box(34.3,117.4,44,120,"mid","#191b1f"),m("EPR 0931 4000 25",49.3,68.1,1.7,{weight:400,max:30}),a.matrix(38.3,69.7,6,"mid",18,u,91),m("2025.01",54,71,1.5,{weight:400}),m("AA1JS",52.4,73,1.4,{weight:400}),m("SAMSUNG",19.3,81,3.7,{weight:800,align:"left",max:19});let p={align:"left",weight:500};m("Samsung SDI Vietnam Co., Ltd.",18,84,1.3,p),m("ASSEMBLED IN VIETNAM / ASSEMBLÉ AU VIETNAM",18,86,1.2,p);for(let x of[87.3,87.9])a.box(18,x,50,x+.22,"mid",u);m(`Nom. Voltage: 3.88 V   Typical Capacity: ${h0.typical}`,18,89.2,1.15,p),m(`Rated Capacity: ${h0.rated}`,18,91,1.15,p);let[d,f]=h0.mid(31,99.3);e.strokeStyle=u,e.lineWidth=.34,e.beginPath(),e.moveTo(d-3.3,f-4.4),e.lineTo(d+3.3,f-4.4),e.moveTo(d-3,f-4.2),e.lineTo(d-2.2,f+4.4),e.lineTo(d+1.7,f+4.4),e.lineTo(d+3,f-4.2),e.moveTo(d-6.2,f-5.6),e.lineTo(d+6.2,f+5.8),e.moveTo(d+6.2,f-5.6),e.lineTo(d-6.2,f+5.8),e.stroke(),e.beginPath(),e.arc(d+2.2,f+4,1,0,7),e.stroke(),m("IEC 62133-2",47.5,93.6,1.4),m("Li-ion",55.6,96.9,2),m(h0.cell,44.8,107.6,1.5),m("Model:",37.5,107.6,1.3);let[v,g]=h0.mid(43,111.6);e.lineWidth=.5,e.beginPath(),e.arc(v,g,2.1,.9,5.4),e.stroke(),e.beginPath(),e.arc(v+5,g,2.1,.9,5.4),e.moveTo(v+3,g),e.lineTo(v+5.6,g),e.stroke();for(let[x,b,z]of[[52.6,111.5,"CCC"],[58.3,105,"5"],[52.8,99.6,"PSE"]])a.ring(x,b,2.1,"mid",u,.24),m(z,x,b,z.length>1?1.2:2.4,{weight:600});m("Do not disassemble, crush, puncture, heat, burn or reuse.",17.5,114,1.15,p),m("Authorized Service Provider Only.",17.5,115.8,1.15,p);for(let[x,b,z]of[[20.7,63.4,-2.3],[28.2,64,-.8],[61.3,64,-2.3],[19.6,74,2.4],[59.7,74.8,.8],[18.8,110.9,-2.4],[60.4,111.4,-.8],[17,120.4,.8],[60.8,120,2.4]]){a.dot(x,b,1.15,"mid",u);let[L,S]=h0.mid(x,b);e.save(),e.translate(L,S),e.rotate(z),e.strokeStyle="#fff",e.lineWidth=.24,e.beginPath(),e.moveTo(-.6,0),e.lineTo(.55,0),e.moveTo(.1,-.45),e.lineTo(.6,0),e.lineTo(.1,.45),e.stroke(),e.restore()}}),a.fill(D1.panelBoard,"#17120e"),a.line(D1.panelBoard,"#8f5f22",.18),a.text("AMB616FM01",18.6,135.2,.85,"bot","#e8e4dc"),a.text("REV0.0",17.2,136.2,.85,"bot","#e8e4dc"),a.text("2",13,137,.8,"bot","#e8e4dc"),a.text("60",21.8,137,.8,"bot","#e8e4dc"),a.fill(D1.film,a.grad(0,126,0,136,[[0,"#6b7fd0"],[1,"#22307f"]])),a.fill(D1.subboard,"#167a8c"),s(D1.subboard,30,133,72,153,"bot","rgba(70,170,184,.5)","rgba(6,66,82,.55)",170),a.dot(46.6,141.4,1.9,"bot","#101316"),a.ring(46.6,141.4,1.9,"bot","#8fa6a8",.14),a.box(45.4,138.5,48.8,139,"bot","#c9a04b"),a.box(36.2,133.6,36.4,137.2,"bot","#c9a04b"),a.box(36.2,137,37.6,137.2,"bot","#c9a04b"),a.box(40,135,40.4,137.2,"bot","#c9a04b"),a.box(57.6,140.3,59.8,140.7,"bot","#c9a04b"),["B","U","O","N/R"].forEach((l,r)=>{a.box(60.4,133.5+r*.86,60.9,133.8+r*.86,"bot",r===1?"#e9f1f0":"#c9a04b"),a.text(l,61.8,133.7+r*.86,.72,"bot","#c9a04b")}),a.text(`${h0.code}_07D`,38.4,147.9,1.25,"bot","#c8a35b",{weight:400}),a.text("Q",37.3,143.3,1.2,"bot","#c8a35b",{weight:400});for(let[l,r,h,n]of[[33.1,147.6,1,1.5],[32.6,150.7,.9,1.8],[43.2,147.5,.9,1.6],[43.6,150.6,.8,1.8],[34.5,147.6,.7,1],[41.8,146.8,.7,1],[48.2,149.4,.8,1.6],[59.5,149.4,.7,1.6]])a.box(l-h/2,r-n/2,l+h/2,r+n/2,"bot","#d6dcdc",h/2);a.fill(D1.bracket,"#a7abaf"),a.line(D1.bracket,"rgba(255,255,255,.55)",.18),a.fill(D1.usb,a.grad(30,0,40,0,[[0,"#8f8a82"],[.2,"#d8d2c7"],[.8,"#cbc5ba"],[1,"#8f8a82"]])),a.line(D1.usb,"rgba(255,255,255,.7)",.2),a.text("USB",38.2,151.2,1.5,"bot","#4a4640",{weight:700})}function Wh(a){let{g:t}=a;a.fill(D1.plastic,"#212327"),a.line(D1.plastic,"rgba(255,255,255,.12)",.22);let e=(l,r=.14)=>{t.beginPath(),l.forEach(([h,n],o)=>t[o?"lineTo":"moveTo"](...h0.top(h,n))),t.lineWidth=r,t.strokeStyle="rgba(0,0,0,.6)",t.stroke(),t.translate(.1,.12),t.strokeStyle="rgba(255,255,255,.1)",t.stroke(),t.translate(-.1,-.12)};e([[23,3.8],[25.4,7.4],[26.4,7.8],[33.8,7.8],[34.2,9],[34.2,15.6],[33.4,16.6],[25.6,16.6]]),e([[38.8,20],[38.8,16.4],[39.6,15.6],[41.6,15.6]]),e([[65.6,8.4],[69.6,11.6],[69.8,15.4]]),e([[24.9,18],[27,17.2],[34.4,17.2],[34.8,19]]),e([[49,18.8],[58,18.8],[62.4,18.8],[63.6,20.2],[67.8,20.2]]),e([[68.4,17.4],[68.4,29]]),a.text(">PC-GF30<",36.2,6.4,1,"top","rgba(255,255,255,.14)"),a.text(h0.code,36.6,7.8,.9,"top","rgba(255,255,255,.14)"),a.matrix(37.9,9.5,3.8,"top",16,"#b9b3a8",37),a.text("A5A07 AV1",39.8,14.1,1.05,"top","#cfcac1",{max:3.9}),a.box(28.3,4.2,31.4,5.4,"top","#b7aa98",.15),a.dot(30.7,4.8,.14,"top","#1a1a1a"),a.box(47.5,18.3,49.1,19.7,"top","#cfcfcc",.25);for(let[l,r]of[[25.4,17],[67,16],[66.7,13.4],[24.8,13.4]])a.ring(l,r,.6,"top","rgba(0,0,0,.55)",.2);a.fill(D1.plate,a.grad(42,6,62,18,[[0,"#b2b2b3"],[.5,"#a5a5a7"],[1,"#b7b7b8"]])),a.line(D1.plate,"rgba(255,255,255,.55)",.2);{let[l,r]=h0.top(47,10.55),[h]=h0.top(58.2,10.55);t.fillStyle="#45474a",t.fillRect(l,r,h-l,.16)}a.box(54.3,9.5,55.4,12.5,"top","#0d0e10",.5),a.box(53.8,10.2,55.9,10.9,"top","#0d0e10",.2),a.ring(60.6,10.4,2.25,"top","rgba(255,255,255,.75)",.3),a.ring(60.6,10.4,1.95,"top","#6e7073",.25),a.dot(60.6,10.4,1.75,"top","#0c0d0f"),a.dot(60.6,10.4,1.2,"top","#27b6d2"),a.ring(60.6,10.4,.7,"top","rgba(200,250,255,.35)",.2),a.fill(D1.sensor,"#a2a4a9"),a.line(D1.sensor,"rgba(255,255,255,.6)",.2),a.box(28.5,10.4,32.2,13.9,"top","#111215",1),a.dot(30.3,12.2,.42,"top","#000"),a.fill(D1.flash,"#f3f2ec");{let[l,r]=h0.top(30,20),h=t.createRadialGradient(l,r,.1,l,r,1.9);h.addColorStop(0,"#f4c85a"),h.addColorStop(.45,"#f8e6b4"),h.addColorStop(1,"#f6f4ee"),t.fillStyle=h,t.beginPath(),t.arc(l,r,1.9,0,7),t.fill(),a.ring(30,20,1.95,"top","rgba(150,140,110,.4)",.1)}for(let[l,r,h]of[[D1.flexA,9,42],[D1.flexB,34,62]])a.fill(l,"#212225"),a.clip(l,()=>{t.fillStyle=a.grad(r,0,h,0,[[0,"rgba(255,255,255,.05)"],[.5,"rgba(255,255,255,0)"],[1,"rgba(255,255,255,.06)"]]),t.fillRect(0,0,80,150)}),a.line(l,"rgba(255,255,255,.13)",.12);for(let{L:l,R:r}of[D1.flexA,D1.flexB]){t.lineWidth=.05,t.strokeStyle="rgba(255,255,255,.085)";for(let h=1;h<24;h++){t.beginPath();for(let n=0;n<=60;n++){let o=l[Math.round(n/60*(l.length-1))],u=r[Math.round(n/60*(r.length-1))],m=h/24;t[n?"lineTo":"moveTo"](o[0]+(u[0]-o[0])*m,o[1]+(u[1]-o[1])*m)}t.stroke()}}let c="#eceae4",s=(l,r,h,n,o,u)=>{let[m,p]=e4(l,r);t.fillStyle=c,t.beginPath(),t.moveTo(m,p),t.lineTo(m+h/2,p+n),t.lineTo(m+o/2,p+n),t.lineTo(m+o/2,p+u),t.lineTo(m-o/2,p+u),t.lineTo(m-o/2,p+n),t.lineTo(m-h/2,p+n),t.fill()};s(35,54.4,5,3.6,2,6.8),s(55.7,63,7.7,6,3,13);let i=(l,r,h,n,o)=>a.text(l,r,h,n,"any",c,o);i("MAIN",28.6,67,1.8,{weight:600}),i("MAIN",57,60.6,2.4,{weight:600}),i("SUB",46.4,128.2,2.5,{weight:600}),i("UB",18.9,119.8,1.8,{weight:600});for(let[l,r,h]of[["1",24.3,66.4],["2",24.3,67.4],["59",32.6,66.3],["60",32.6,67.4],["60",52.9,58.5],["59",52.9,62.3],["2",60.9,58.5],["1",60.9,62.3],["2",15.2,119.4],["1",15.2,120.4],["60",42.6,126.3],["59",42.8,130.2]])i(l,r,h,.95,{weight:500});a.box(61,70.4,63,72.6,"any",c),a.box(61,73.6,63,75.6,"any",c);for(let[l,r]of[[33.3,50.3],[57.4,51.2],[50.9,128.5]]){let[h,n]=e4(l,r);t.fillStyle=c,t.fillRect(h-.75,n-.22,1.5,.44),t.fillRect(h-.22,n-.75,.44,1.5)}i(`SM-${h0.code}B`,21,105.5,2.1,{weight:600,rot:-Math.PI/2+.16}),i("UB CTC REV0.5",25,101.5,1.9,{weight:600,rot:-Math.PI/2+.2}),i(`SM-${h0.code}B IF CTC PBA`,54.6,101,2,{weight:600,rot:Math.PI/2+.36}),i("HF DS IF 503",51,94,1.5,{weight:500,rot:Math.PI/2+.3}),a.fill(D1.flexC,"#1d78bd"),a.line(D1.flexC,"rgba(180,225,255,.4)",.14),a.clip(D1.flexC,()=>{for(let[l,r]of[[43,48.4],[135.4,140]]){let[h,n]=e4(60,l),[,o]=e4(60,r);t.fillStyle="#157a83",t.fillRect(h-9,n,20,o-n)}for(let[l,r]of[[48.4,53.4],[130.4,135.4]]){let[h,n]=e4(60,l),[,o]=e4(60,r);t.fillStyle="#a1742c",t.fillRect(h-9,n,20,o-n)}}),a.text("MAIN",66.3,46.2,1,"any","#d9f0ee",{rot:Math.PI/2}),a.text("SUB",58.1,137.6,1.1,"any","#d9f0ee",{rot:Math.PI/2}),a.text("DR 548IN",68,76,1.05,"any","#cfe7fa",{rot:Math.PI/2});for(let l of["orange","orangeR1","orangeR2"])a.fill(D1[l],"#e4812c"),a.line(D1[l],"rgba(120,56,8,.7)",.16);a.clip(D1.orange,()=>{t.strokeStyle="rgba(255,214,160,.65)",t.lineWidth=.1;let l=D1.orange.length/2;t.beginPath();for(let r=0;r<l;r++){let h=D1.orange[r],n=D1.orange[D1.orange.length-1-r];t[r?"lineTo":"moveTo"]((h[0]+n[0])/2,(h[1]+n[1])/2)}t.stroke()}),a.text("8T   PA2",14,53,.85,"any","#fff2e2",{rot:-.18}),a.text("013  V7.2",14,54.4,.8,"any","#fff2e2",{rot:-.18});{let[l,r]=h0.top(60.4,25.2);t.strokeStyle="rgba(96,44,6,.75)",t.lineWidth=.12;for(let h=0;h<3;h++)t.beginPath(),t.moveTo(l+.2+h*.4,r+1+h*.4),t.lineTo(l+1.2+h*.3,r+2.4),t.lineTo(l+6.6,r+2.4-h*.45),t.stroke();a.dot(60.5,25.1,.34,"top","#23140a")}a.box(63.6,30.3,66.5,34,"top","#efb184",.2),a.text("PCB",68.1,32,1,"top","#fff",{rot:-Math.PI/2,weight:700}),a.text("PA3 mmW",64.3,32.1,.62,"top","#8a4a18",{rot:-Math.PI/2}),a.text("V2 R0.5",65.5,32.1,.62,"top","#8a4a18",{rot:-Math.PI/2}),a.fill(D1.tape,"#9b9da0"),a.line(D1.tape,"rgba(255,255,255,.4)",.14),a.fill(D1.clip,"#aaa59d"),a.line(D1.clip,"rgba(255,255,255,.5)",.16),a.fill(D1.box,"#1f2125"),a.line(D1.box,"rgba(255,255,255,.13)",.22),a.fill(D1.boxPlate,a.grad(5,132,22,144,[[0,"#8d8f93"],[.5,"#a3a5a9"],[1,"#85878b"]])),a.line(D1.boxPlate,"rgba(255,255,255,.55)",.18),a.line(F2(13.6,145.6,21.4,149.8,"bot",1),"rgba(255,255,255,.8)",.3),a.line(F2(14,146,21,149.4,"bot",.8),"rgba(40,42,46,.7)",.2),a.box(9.8,143,21.4,143.5,"bot","#6f7175",.2),a.dot(25.6,145.8,.55,"bot","#33353a"),a.ring(25.6,145.8,.75,"bot","rgba(255,255,255,.6)",.14);for(let[l,r,h,n,o]of Ya)a.box(l,r,h,n,o,"#6c675f",.3),a.line(F2(l,r,h,n,o,.3),"rgba(255,255,255,.45)",.18)}var Ya=[[30.8,44.8,42.7,48.2,"top"],[50.3,46,64.2,49,"top"],[12.4,137.6,24.9,141.2,"bot"],[40.4,135,54.7,138.4,"bot"]];function rt({kind:a,lenses:t,W:e,H:c,T:s,group:i,inside:l,tray:r}){Bh(a);let h=r8(a,e,c,(x,b)=>{qh(x,b),l8(x,ja)},Wh),n=-s/2+1.5,o=D1,u=.35,{M:m,piece:p,tube:d,chips:f,parts:v,screws:g}=n8({W:e,H:c,group:i,inside:l,...h,level:x=>x==="top"?u:.1});r(m.tray,n),p(o.board,n,u,m.print),p(o.can,u,u+1.15,m.metal,.32),p(o.fold,u,u+.2,m.metal,.05),p(o.battery,n,1.95,m.cell,.55),p(o.subboard,n,.1,m.print),p(o.panelBoard,n,-.2,m.print),p(o.film,n,-.35,m.cell,.03),p(o.bracket,n,.95,m.metal),p(o.usb,n,1.5,m.metal,.5);for(let[x,b,z,L,S]of ja)p(F2(x,b,z,L,S,.12),S==="top"?u:b>137.5&&x<20?-.2:.1,S==="top"?u+.55:b>137.5&&x<20?.35:.65,m.print,.06);p(o.ultra,n,1.9,m.metal),p(o.bridge,n,1.5,m.metal),p(o.tele,n,.9,m.metal),p(o.main,n,2.7,m.metal,.35),p(o.teleBox,n,2.3,m.metal,.3),[[4,1.8,1.7,3.5],[4.9,2.6,1.2,4.3],[3.3,2.2,1.1,2.9]].forEach((x,b)=>d(t[b].x,t[b].y,...x)),p(o.plastic,n,2.55,m.cap),p(o.plate,2.5,2.8,m.steel,.08),p(o.sensor,2.5,2.95,m.steel,.1),p(o.flash,1,2.95,m.white,.12),p(o.box,n,2.5,m.cap,.3),p(o.boxPlate,2.45,2.75,m.steel,.08),p(o.flexA,2.02,2.16,m.flex,.03),p(o.flexB,2.02,2.18,m.flex,.03),p(o.flexC,2,2.12,m.flex,.03),p(o.orange,2.04,2.22,m.flex,.04),p(o.tape,1.2,2.3,m.steel,.05),p(o.orangeR1,u,1.1,m.flex,.05),p(o.orangeR2,u,1.1,m.flex,.05),p(o.clip,u,1.45,m.steel,.08);for(let[x,b,z,L,S]of Ya)p(F2(x,b,z,L,S,.3),1.4,2.34,m.steel,.12);f(Nh),v(Oh,Array.from({length:9},(x,b)=>[...h0.bot(10.9+b*1.62,141.1),.9,1,"#c9b79c",-.2])),g(Uh)}var nt=(a,t)=>[a,t],jh={any:nt,top:nt,bot:nt},$a=(a,t)=>({camera:{x:t[1].x,y:t[1].y,w:t[1].r*2,h:t[2].y-t[0].y+t[1].r*2},soc:{x:50.5,y:32.6,w:15.5,h:12.5},memory:{x:32,y:35.2,w:12,h:5},modem:{x:65.3,y:18.8,w:9,h:17},battery:{x:38.4,y:94,w:65,h:80},port:{x:38.2,y:154.7,w:9.6,h:4},speaker:{x:20.6,y:155.8,w:13.8,h:4},boards:[],subboard:{x:52,y:147,w:42,h:20}}),Xh=()=>({bay:V1([[3.7,22],[3.8,13],[4.8,8.4],[7,5.4],[10.4,3.8],[15.5,3.3],[33.2,3.3],[34,2.6],[43,2.6],[44,3.8],[46.6,3.1],[66,3.2],[70.4,5.4],[72.3,8.6],[72.7,12],[72.6,34],[73.4,36.5],[73.4,46.2],[72.4,47.4],[72.4,136.2],[73.5,137.2],[73.5,142.2],[72.9,144],[72.8,150.4],[71.6,153],[69.6,155.7],[65.4,156.2],[60.8,157.9],[44,158.1],[28,156.4],[27.6,158],[13.4,158],[11.6,156.9],[9.6,156.2],[8.4,154.5],[4.6,153.8],[3.4,152.4],[3.1,138],[4.4,137],[4.6,47.6],[3.7,46]],1,"any"),well:V1(p0(4.6,47,72.3,136.2),.8,"any"),board:V1([[16.2,4.6],[17,3.9],[23.9,3.9],[24.3,4.5],[28.5,4.5],[28.9,3.8],[32.4,3.8],[32.5,12.4],[33.2,13.2],[40.2,13.2],[41,12.1],[43,12.1],[43.9,13.2],[43.9,14.7],[43,15.5],[41.6,16],[41.4,17.2],[41.4,22.6],[42.4,23.7],[55.5,23.7],[56.9,22.6],[57.3,21],[57.2,3.8],[65.6,3.9],[67.2,6],[67.5,8.4],[68.3,9],[71,9],[72.1,10],[72.2,30.4],[71.8,32],[71.8,36],[72.6,37.4],[72.7,42.2],[70.2,42.9],[69.4,43.7],[69.4,46.2],[68.6,46.5],[66,46.2],[30,46],[29.2,46.5],[10.5,46.7],[5.4,46.2],[5,43.5],[7.1,43.2],[7.2,39.5],[12.5,39.2],[13.4,37.8],[23.5,37.8],[24.2,36.8],[24.3,21.4],[23.4,20.2],[20,20],[20.1,9.4],[19.4,8.6],[17.4,8.5],[16.2,7.4]],.45,"any"),can:V1([[25.1,31.4],[26.5,30.8],[27.1,29.6],[27.1,26.2],[27.9,25.8],[33,25.8],[34.5,24.6],[39,24.6],[40.5,25.7],[57,25.7],[61,28.4],[64.9,28.4],[65.5,29],[65.5,36.2],[61.9,40],[49,40],[47.3,37.9],[25.8,37.9],[25.1,37.3]],.7,"any"),can2:V1([[62.5,10.1],[67.6,10.1],[69.8,10.9],[69.8,27.4],[61.6,27.4],[60.8,26.6],[60.8,24.6],[61.2,23.4],[60.7,21.2],[61.4,19.7],[61.5,13],[61.9,12.3],[61.9,10.7]],.7,"any"),main:V1(t4(7.3,21.1,22.8,37.1,.9),.35,"any"),flexM:V1(p0(17.6,41.4,22.2,45),.2,"any"),plugM:V1(p0(22,40.3,24.9,46.2),.4,"any"),front:V1(p0(34.2,2.7,42.6,10.1),.5,"any"),flexF:V1(p0(34.6,10,39.5,15),.25,"any"),plugF:V1(p0(34.5,14.9,41,16.4),.45,"any"),charge:V1([[28.3,40.2],[33.9,40.2],[33.9,43.2],[33.3,44.2],[33.4,49.2,1.6],[31.6,51.5,1.4],[6.6,51.5],[6.5,48.1],[28.8,47.9,1],[29.5,46.8],[29.5,44.4],[28.4,43.5]],.5,"any"),battery:V1(p0(5.5,53.2,71.3,134.9),1.5,"any"),subboard:V1([[32.7,137],[45.7,136.8],[46.3,137.7],[46.5,139.2],[47.3,139.9],[49.4,139.8],[50.1,138.9],[50.2,136.8],[68,136.8],[69,137.7],[69,141.7],[71.8,141.9],[71.9,146.4],[72.6,147],[72.6,150.1],[71.6,150.6],[69.4,150.2],[67.5,151.4],[67.2,152.9],[68.3,154.2],[68.4,155.4],[63.6,155.6],[61.2,157],[60.4,157.7],[48,157.7],[47.3,156.6],[46,156.6],[44.6,157.5],[43.6,157],[43,155.6],[43,153],[33.5,153],[33.4,155],[28.6,154.8],[28.2,152.9],[29.8,151.4],[30,147.2],[40.4,146.9],[41.5,144.5],[43.2,144.2],[43.2,139.7],[35.8,139.6],[35.6,142.9],[33.6,142.9],[33.4,139.5],[32.7,139.1]],.5,"any"),motor:V1(p0(36.2,140.4,40.1,146.1),.5,"any"),plugV:V1(p0(43.2,139.9,46.2,144.5),.35,"any"),flexV:V1(p0(39.8,141,43.6,143.4),.2,"any"),usb:V1(p0(33.4,153,43,156.4),.5,"any"),film:V1([[10.9,137.3],[22.8,137.1],[24,137.8],[24.6,139.2],[26,139.9],[29.1,140.2],[29.3,146],[28.3,147.4],[11.9,147.4],[10.8,146.2]],.7,"any"),panel:V1([[12.9,138.5],[14.7,138.5],[14.9,140],[22.4,140],[22.4,142.9],[19.4,143.2],[19.3,146.4],[15.2,146.4],[15.1,143.3],[12.7,143.4],[12.6,144.7],[11.3,144.7],[11.2,143.5],[11.9,142.9],[11.9,140]],.4,"any"),glass:V1([[19.3,143.2],[22.4,142.9],[22.4,140.1],[29,140.3],[29,145.9],[28.4,146.7],[19.3,146.6]],.3,"any"),foilA:V1([[4.3,150.2],[12.3,150],[12.2,151.7],[9.5,151.8],[8.7,150.9],[7.6,151.1],[7.2,153],[6,153.6],[4.4,153.2]],.3,"any"),foilB:V1([[30,142.4],[32.4,142.9],[33.9,144.5],[34,146.9],[30,147.2],[28.7,148.2],[27.3,147.8],[28.6,147],[29.5,145.8],[29.5,142.2]],.5,"any"),gasket:V1(p0(13.7,153.9,27.4,157.7),1.1,"any"),clip:V1(p0(28.9,154.9,31.6,158.4),.3,"any"),spring:$5([[4,40],[4.8,41.4],[5.6,40.4],[6.6,41.2]],1.3)}),o8=null,Ka=[[34.2,17.5,41,19.5,"top"],[47.3,41.9,62,44.1,"top"],[65.4,40.6,67.4,44.7,"top"],[52.1,138.9,62.9,141.6,"bot"],[65.6,138.7,67.5,142.9,"bot"],[12.5,140.4,22.2,142.6,"bot"]],X2="#e4e2dc",U0="#26282c",t6="#c9c4bb",Yh=[[17.7,5,19.9,7.9,"top","#d8d2c6",1.1],[25.1,8.9,28.9,12.9,"top",U0,.7],[22.4,8.9,24.3,10.1,"top","#b9ab9d",.7],[23.5,17,24.6,18.1,"top","#d9b98a",.5],[22.4,6.6,23.5,7.8,"top",U0,.5],[21.6,12.4,22.8,13.7,"top",U0,.5],[29.7,21,31.7,22.9,"top","#f7f6f0",.7],[27.4,16.5,28.6,17.2,"top",X2,.6],[27.4,17.4,28.6,18,"top",X2,.6],[27.4,18.2,28.6,18.8,"top",X2,.6],[58.7,12.8,61,15.3,"top","#c6c7c9",.7],[58.4,16.4,60,17.3,"top","#c6c7c9",.6],[59.3,17.8,60.4,19,"top",U0,.5],[58.4,19.3,59.2,20.4,"top",U0,.5],[65.6,7,66.8,8.2,"top",U0,.6],[66.4,28.3,69.4,30.9,"top",U0,.6],[66.6,31.6,69,34,"top",U0,.6],[66.3,36.7,68.3,37.9,"top","#c6c7c9",.6],[69,36,69.9,37.6,"top","#b9ab9d",.6],[32.1,38.7,34.1,40,"top",U0,.7],[34.3,38.9,34.9,39.9,"top","#a79e92",.5],[35.1,38.9,35.8,39.9,"top","#a79e92",.5],[25.7,44.9,26.9,45.6,"top",U0,.5],[25.7,43.5,26.4,44.4,"top","#8c8378",.5],[42.5,39.5,43.2,41.4,"top",X2,.6],[44.6,39,45.4,40,"top",X2,.6],[46.5,39,47.4,39.8,"top",X2,.6],[38.7,40.8,39.4,41.8,"top",X2,.6],[39.7,40.8,40.5,41.8,"top",X2,.6],[39.6,42.9,40.6,43.5,"top",X2,.6],[39.6,43.7,40.6,44.2,"top",X2,.6],[45.2,152.5,47.4,155.5,"bot","#d9b14f",.9],[50.9,153.5,52.2,155.2,"bot",U0,.6],[56.6,152.9,57.7,154.5,"bot",U0,.6],[60.2,152.3,61.5,153.6,"bot",U0,.6],[63.8,151.5,64.8,152.8,"bot",U0,.6],[68,146.2,69.1,147.7,"bot",U0,.6],[30.8,152.2,32,153.8,"bot",U0,.6],[49.7,156,53.6,157.6,"bot",t6,1.3],[56.5,156,60.3,157.6,"bot",t6,1.3],[64,154,67.9,155.6,"bot",t6,1.3]],Kh=["#cdb9a0","#a98d6c"],w2=["#c4b097","#2a2c30","#d9d6cf","#8a6a4c"],t0=["#dcdad4","#c9c6bf"],Jh=[[24.9,24.8,24.9,26.4,1,1,"top",2.2,["#5a4a3c"]],[24.9,28.6,24.9,28.6,1,1,"top",2.2,["#5a4a3c"]],[36.1,22.1,39.4,22.1,2,1,"top",2,["#5a4a3c"]],[21.6,6.2,22,7.4,2,3,"top",.5,t0],[23.9,6.5,24.4,7.2,2,2,"top",.5,t0],[26,6.4,29,6.2,5,1,"top",.6,t0],[25.6,8.4,28.6,8.4,6,1,"top",.55,t0],[29.4,8,29.6,12.4,2,7,"top",.55,t0],[21.1,10.8,22.4,11.8,3,2,"top",.55,t0],[23.1,12.2,23.7,15,2,5,"top",.5,t0],[24.7,10.4,24.7,12.2,1,3,"top",.7,Kh],[24.7,13.6,26.8,15.2,4,3,"top",.72,w2],[25.7,15.8,26.4,18.2,2,4,"top",.72,w2],[28,13.7,29.4,14.7,3,2,"top",.62,w2],[34.4,21.3,34.9,22.6,2,3,"top",.55,t0],[33.8,23.7,38.6,23.7,8,1,"top",.55,w2],[37,21.3,37.5,21.4,2,1,"top",.55,t0],[25.6,23.8,27,24.9,3,2,"top",.55,t0],[58.9,6.4,59.7,6.8,2,2,"top",.5,t0],[60.8,6.3,61.2,7,2,2,"top",.5,t0],[58.6,15.8,60.2,16,5,1,"top",.5,t0],[58.5,18.2,58.9,19,2,2,"top",.5,t0],[60.6,17,60.8,18.6,1,4,"top",.5,t0],[65,6.4,65,8.4,1,3,"top",.5,t0],[65.9,28.6,65.9,34,1,11,"top",.45,t0],[66.6,31.2,68.6,31.2,5,1,"top",.45,t0],[69.5,32,69.9,34,2,5,"top",.5,t0],[67.4,34.8,69.9,36,5,3,"top",.5,t0],[64.4,38.4,65.2,39,3,2,"top",.5,t0],[66,38.4,69.7,39,7,2,"top",.5,t0],[28,39.1,31.6,39.5,8,2,"top",.6,w2],[26,38.9,26.6,38.9,2,1,"top",.6,t0],[26,41.7,26.7,42.2,2,2,"top",.6,w2],[27.4,44.9,28.8,45.3,5,2,"top",.5,t0],[41.9,39.2,41.9,41.8,1,6,"top",.5,t0],[43.8,39.2,43.8,41.8,1,6,"top",.5,t0],[44.7,40.8,44.8,41.5,1,2,"top",.7,t0],[49.1,41,54,41,13,1,"top",.5,t0],[55.4,41,58.4,41,8,1,"top",.5,t0],[48.8,44.6,50.2,44.6,4,1,"top",.5,t0],[55.6,44.6,56.6,44.6,3,1,"top",.5,t0],[57.9,44.6,60.4,44.6,6,1,"top",.5,w2],[9.8,44.3,10,45.4,1,3,"top",.55,t0],[33.7,138.4,39.4,138.4,4,1,"bot",1.9,["#dedad2"]],[42.8,138.1,44.7,138.1,2,1,"bot",1.4,["#2a2422"]],[47.4,141.4,50,141.4,6,1,"bot",.45,["#e8cf8a"]],[46.9,142.7,48.3,143.4,4,2,"bot",.45,["#e8cf8a"]],[49.3,142,49.9,142.6,2,2,"bot",.5,w2],[35.1,148.6,35.1,148.6,1,1,"bot",1.7,["#d8c6b4"]],[36.8,149.3,39.8,149.4,8,1,"bot",.5,t0],[30.6,151.7,32,151.8,4,1,"bot",.5,t0],[30.6,154.2,32.2,154.2,4,1,"bot",.5,t0],[50.4,150.2,51.2,150.6,3,2,"bot",.45,w2],[50.2,153.6,50.3,155.4,1,4,"bot",.5,t0],[52.6,153.4,52.7,155.2,1,4,"bot",.5,t0],[55.6,155,57.4,155,5,1,"bot",.5,t0],[58.1,152.4,58.2,154.4,1,4,"bot",.5,t0],[60.3,154.2,62.4,154.2,5,1,"bot",.5,w2],[65.1,150.6,65.3,153,1,5,"bot",.55,w2],[63.1,152,63.2,153.4,1,3,"bot",.5,t0],[67.8,144.6,69.2,145.4,4,3,"bot",.5,w2],[68.4,148.2,69.6,148.2,3,1,"bot",.5,t0],[69.5,146.2,69.6,147.6,1,3,"bot",.5,t0]],$h=[...[[25.7,21.2],[42.2,14],[59.1,9.9],[58.6,23.3],[44,44.2],[7.2,44.7]].map(([a,t])=>[a,t,"top",.3,0]),...[[13.2,7.1],[6,18.8],[42.8,20.8],[69.3,7.6],[71.3,44.3],[6.7,138.8],[31.5,141.4],[48.2,138.2],[71.6,139.3],[69.6,152],[10.7,155]].map(([a,t])=>[a,t,"top",.35,0]),[63.6,146.7,"bot",.2,0],[30.2,156.4,"bot",1.7,0],[31.5,149.8,"bot",.35,1],[45,149.8,"bot",.35,1]],Qa=[[2.8,22.4,3.7,26],[3.9,23.8,4.9,26.7],[2.7,27.5,3.8,31.2],[2.7,31.8,3.7,38.8],[2.8,42.4,3.6,46],[2.8,50.3,3.6,53.8],[2.8,57,3.6,66],[2.8,67,3.6,71.6]],Qh=[[21.9,4.4],[30.5,4.4],[59,4.3],[63.9,4.3]],Z0="#dcc489",Y1="#24262a";function Ja(a,t,e,c,s,i,l,r,h,n){let{g:o}=a,u=p3(n);a.clip(t,()=>{o.lineWidth=.085,o.lineCap="round";for(let m=0;m<h;m++){let p=e+Math.round(u()*(s-e)*2)/2,d=c+Math.round(u()*(i-c)*2)/2,f=1+Math.floor(u()*5),v=Math.floor(u()*4)*(Math.PI/2),g=1.5+u()*5,x=1+u()*3;for(let b=0;b<f;b++){let z=b*.24,L=[p+Math.cos(v)*g+z,d+Math.sin(v)*g+z];o.strokeStyle=u()>.35?l:r,o.beginPath(),o.moveTo(p+z,d+z),o.lineTo(...L),o.lineTo(L[0]+Math.cos(v+Math.PI/4)*x,L[1]+Math.sin(v+Math.PI/4)*x),o.stroke()}u()>.6&&(o.fillStyle=l,o.beginPath(),o.arc(p,d,.12,0,7),o.fill())}})}function to(a){let{g:t}=a,e=o8,c=(l,r,h,n,o,u)=>a.text(l,r,h,n,"any",o,u),s=(l,r,h,n,o,u)=>a.box(l,r,h,n,"any",o,u);t.fillStyle="#696a71",t.fillRect(0,0,80,165),a.line(V1(p0(1.6,1.8,75.2,159.7),9,"any"),"#9c9ba6",1.1),a.line(V1(p0(2.5,2.7,74.3,158.8),8.4,"any"),"rgba(40,40,46,.35)",.18);for(let[l,r]of[[49.9,1.6],[12.8,159.9],[63.7,159.9]])s(l-.55,r-1.5,l+.55,r+1.5,"#4a4b50");for(let[l,r]of[[1.3,12.9],[75.5,12.9],[75.5,148.4]])s(l-1.2,r-.5,l+1.2,r+.5,"#4a4b50");a.fill(e.bay,"#48494e"),a.line(e.bay,"rgba(20,20,24,.75)",.45),a.line(e.bay,"rgba(170,172,182,.28)",.14);for(let l of[7.5,69])a.dot(l,158.2,1.05,"any","#0a0a0d");for(let l of[[[8.8,7.6],[12,7.4],[12.2,9],[9.4,9.4]],[[7.6,10],[9.3,10],[9.5,12.4],[7.6,12.6]],[[7.4,13.3],[9.2,13.2],[9.2,19.4],[6.4,19],[6.2,16.2]],[[13.4,8.4],[15.4,8.4],[15.2,9.6],[13.6,9.6]],[[5.3,20.4],[6.3,20.4],[6.3,23.6],[5.3,23.6]],[[6.1,24.6],[7.6,24.6],[7.6,29],[6.1,29]],[[6.1,32],[7.6,32],[7.6,36.8],[6.1,36.8]]]){let r=V1(l,.5,"any");a.fill(r,"#3a3b40"),a.line(r,"rgba(12,12,15,.7)",.18)}a.fill(V1(p0(6.6,20.5,24.3,38),.8,"any"),"#1c1c26");{let l=V1([[44.6,5],[46.3,3.9],[56.4,3.9],[57,4.8],[57,21.4],[56,22.6],[46.4,22.6],[45.2,21.4]],1.2,"any");a.fill(l,"#6b6e75"),a.line(l,"rgba(25,26,30,.8)",.35)}for(let[l,r]of[[0,"#5a5d64"],[.5,"#71747b"],[1,"#4b4c50"]])a.fill(V1(p0(46.2+l,7+l,55-l,21-l),1.9-l*.5,"any"),r);s(47.1,8,54.2,11.2,"#fff6e2",.9),s(48,12.9,52,14.8,"#fff3dc",.9),s(41.8,16.4,45.2,23.3,"#4a4a4c",.8),a.fill(e.well,"#131416"),s(5,49.6,34,53,"#1c1d20",.3),t.fillStyle=a.grad(0,47,0,54,[[0,"#0b0b0d"],[.35,"#3d4045"],[.7,"#54575d"],[1,"#33353a"]]),t.fillRect(35,47,28,7),t.fillStyle=a.grad(63,0,72,0,[[0,"#3a3a3a"],[1,"#2a2a2b"]]),t.fillRect(63,47.6,9,5.8),s(3.7,20.8,4.15,73.6,"#1a1a1d",.2);for(let[l,r,h,n]of Qa)s(l,r,h,n,"#d2d1cf",.15);a.fill(e.board,"#133f59"),Ja(a,e.board,16,4,72,47,"rgba(58,118,146,.42)","rgba(5,26,42,.6)",210,23),a.clip(e.board,()=>{s(15,3,33,6.6,"rgba(12,50,60,.8)"),s(57,3,68,7.6,"rgba(12,50,60,.72)"),a.fill(V1([[70.2,9],[73,9],[73,43],[70,43],[70.1,36],[70.8,27],[71.2,21],[70,19]],.5,"any"),"rgba(12,48,58,.85)")}),a.line(e.board,"rgba(120,170,190,.35)",.12);for(let[l,r]of[[25.7,21.2],[42.2,14],[59.1,9.9],[58.6,23.3],[44,44.2],[7.2,44.7]])a.dot(l,r,1.18,"any",Z0),a.dot(l,r,.95,"any","#8b867c");a.dot(30.9,17.3,.95,"any","#2f3438"),a.dot(30.9,17.3,.45,"any","#0d0e10"),a.matrix(31.4,13.4,2.6,"any",14,"#1c1712",37),t.fillStyle=Z0;for(let[l,r]of["W","BO","U1S","BEA","B2","BE"].entries())c(r,l?30.7:28.9,7.6+l*1.32-0,1,Z0,{weight:600});c("A576B/B2/BE/U1",17.7,38.8,.95,Z0,{weight:600}),c("O/S/W",20.1,39.7,.85,Z0,{weight:600}),c("BEA",19.7,40.6,.85,Z0,{weight:600}),c("O5A",19.7,46,.95,Z0,{weight:600});for(let[l,r,h,n]of[[46.1,40.4,48.4,40.9],[46.1,40.4,46.6,42.5],[62.4,41.5,62.9,43.6],[34.7,41.1,35.2,43.3],[10.8,39.5,12.2,40],[10.8,39.5,11.2,41.9],[10.8,46.2,12.1,46.7],[10.8,44.4,11.2,46.7],[23.8,39.6,24.7,39.9],[37,20.3,38.7,20.9],[25.3,41.4,25.5,43.2]])s(l,r,h,n,Z0);for(let[l,r]of[[63.4,43],[63.4,44.5]])a.dot(l,r,.28,"any",Z0);for(let l of[[[23,38.8],[23.8,38.8],[23.4,39.8]],[[40.2,15.3],[40.8,15.3],[40.5,16.4]],[[69,42.1],[70.1,41.8],[70.1,42.4]],[[62.4,41.2],[63.4,40.9],[63.4,41.5]]])a.fill(l,Z0);for(let[l,r,h]of[[e.can,25,66],[e.can2,60,70]])a.fill(l,a.grad(r,10,h,40,[[0,"#c9c9c4"],[.4,"#bcbcb7"],[.7,"#c6c6c1"],[1,"#b4b4b0"]])),a.brush(l,r,h,.1,r),a.line(l,"rgba(255,255,248,.9)",.5),a.line(l,"rgba(80,78,70,.6)",.14);s(25.3,32.7,38.2,37.7,"#bd9d00",.1),t.fillStyle="rgba(255,235,120,.25)",t.fillRect(25.3,32.7,12.9,.2);let i=(l,r,h,n,o=0)=>{for(let[u,m]of[[.05,"rgba(255,255,255,.8)"],[0,"rgba(110,110,104,.55)"]])t.save(),t.translate(r+u,h+u),t.rotate(o),t.scale(-1,1),t.translate(-r,-h),c(l,r,h,n,m,{weight:500}),t.restore()};i("S1",63.2,11.7,1.7),i("2",68.7,11.5,1.2),i("948",67,25.9,1.8),i("976",28.4,28.6,1.7,1.57),i("S5",63.9,30,1.5);for(let[l,r]of[[45.2,31.5],[65.2,18.2]])t.fillStyle="rgba(255,255,255,.8)",t.fillRect(l-.5,r-.05,1,.1),t.fillRect(l-.05,r-.5,.1,1);{let l=p3(5);t.strokeStyle="rgba(120,118,110,.4)",t.lineWidth=.05;for(let r=0;r<16;r++){let h=55.4+l()*4,n=26.2+l()*1.8;t.beginPath(),t.moveTo(h,n),t.lineTo(h+1.2+l(),n-.6-l()*.5),t.stroke()}}a.fill(e.main,a.grad(7,21,23,37,[[0,"#adb0b3"],[.5,"#9a9da1"],[1,"#a9acaf"]])),a.brush(e.main,7,23,.07),a.line(e.main,"rgba(255,255,255,.95)",.34);{let l=V1(t4(8.6,23.3,20.5,34.9,2.7),.6,"any");a.fill(l,"#0b0b11"),a.line(l,"rgba(240,242,245,.75)",.16),a.line(V1(t4(9.1,23.8,20,34.4,2.6),.6,"any"),"rgba(110,112,120,.6)",.4)}for(let[l,r]of[[9.5,22.3],[21,22.2]])a.dot(l,r,.38,"any","#c9ccce"),a.ring(l,r,.42,"any","rgba(255,255,255,.7)",.08);c("Y1",9.2,35.6,1.3,"rgba(255,255,255,.75)"),a.fill(e.battery,"#fdfdfc"),a.clip(e.battery,()=>{t.fillStyle=a.grad(5.5,0,71.3,0,[[0,"rgba(120,130,150,.45)"],[.02,"rgba(255,255,255,.7)"],[.05,"rgba(255,255,255,0)"],[.95,"rgba(255,255,255,0)"],[.985,"rgba(255,255,255,.7)"],[1,"rgba(110,120,140,.5)"]]),t.fillRect(5,53,67,82);let l=(n,o,u,m,p,d)=>{let f=(u-n)/p,v=(m-o)/d;for(let g=0;g<p;g++)for(let x=0;x<d;x++)s(n+g*f+.25,o+x*v+.2,n+(g+1)*f-.25,o+(x+1)*v-.2,"rgba(120,124,112,.09)",.3)};l(6.6,55.8,13.4,133,1,27),l(14,55,18.8,113,1,7),l(60.4,55,64.6,113,1,7),l(65.2,55.8,70,133,1,27),l(19.4,55,60,65,13,1),l(12.8,118,62.6,126,14,1),l(12.8,126.4,62.6,134,14,1),t.strokeStyle="rgba(255,255,255,.95)",t.lineWidth=2.2,a.path(V1([[13,140],[13,119],[16.4,116.4],[57,116.4],[60,118.4],[61,122.6],[63.6,125.6],[64,140]],2,"any")),t.stroke(),t.fillStyle=a.grad(0,53,0,57,[[0,"rgba(60,62,66,.45)"],[.3,"rgba(120,122,126,.15)"],[1,"rgba(255,255,255,0)"]]),t.fillRect(5,53,67,4),t.fillStyle=a.grad(0,132,0,135,[[0,"rgba(70,72,78,0)"],[1,"rgba(60,62,68,.6)"]]),t.fillRect(5,132,67,3);let r={align:"left",weight:500},h={weight:600};c("SB",40.1,59.6,5.4,"#303136",{weight:400,max:5.2}),s(35,66.1,44.8,69,"#393a3e"),s(32,118.5,41.9,121.4,"#393a3e"),a.matrix(24,69.9,6.3,"any",20,Y1,91),c("2026.01.12  S",36.3,70.6,1.75,Y1,{align:"left",weight:400,max:16.4}),c("AA1JS",36.3,73.2,1.75,Y1,r),c("/-2   C",36.3,75.8,1.75,Y1,r),c("SAMSUNG",16.4,83.7,3.9,Y1,{weight:800,align:"left",max:19.8}),c("Manufacturer: Samsung SDI VIETNAM Co., Ltd.   GB 31241-2022",15.5,86.4,1.35,Y1,{...r,max:30.8}),c("ASSEMBLED IN VIETNAM  ASSEMBLÉ AU VIETNAM",15.5,88.4,1.35,Y1,{...r,max:27.6}),s(15.5,89.6,48.7,90,Y1),s(15.5,90.4,48.7,90.7,Y1),["Secondary Li-ion Battery     A/S 1588-3366","Nom. Voltage: 3.90 V    Charging limit: 4.50 V","Rated Capacity: 4905 mAh             1ICP5/68/87","Nom. Energy: 19.13 Wh, EPR 4522883029597651","Typical Capacity: 5000 mAh, 19.50 Wh,"].forEach((n,o)=>c(n,15.5,[91.5,93.5,95.5,97.8,99.8][o],1.35,Y1,{...r,max:[33,33.6,33,25.4,14.6][o]})),c("Warning: Do not disassemble, crush, puncture,",15.5,102.1,1.3,Y1,{...r,max:17.6}),c("heat, burn or reuse. Authorized Service Provider Only.",15.5,104.1,1.3,Y1,{...r,max:20}),c("Model: EB-BA566ASY",15.5,108.4,1.65,Y1,{...r,weight:600,max:18.2}),s(17.2,88.5,19.9,98.1,"rgba(57,58,62,.95)"),s(55.7,88.9,58.7,98.7,"rgba(57,58,62,.95)"),t.strokeStyle=Y1,t.lineWidth=.4,t.beginPath(),t.moveTo(50.2,88.1),t.lineTo(58.2,88.1),t.moveTo(50.4,88.4),t.lineTo(51.4,99.4),t.lineTo(56,99.4),t.moveTo(57.4,88.4),t.lineTo(56.6,96.4),t.moveTo(46.7,86.6),t.lineTo(60.5,100.2),t.moveTo(60.5,86.6),t.lineTo(46.7,100.2),t.moveTo(52,87.4),t.quadraticCurveTo(54,86.2,56,87.4),t.stroke(),t.lineWidth=.55,t.beginPath(),t.arc(56.3,98.8,1.3,0,7),t.stroke(),c("R",61.6,93.5,3.6,Y1,{weight:400}),a.ring(50.1,84.1,1.65,"any",Y1,.2),c("PS",50.1,83.7,1.4,Y1,h),c("E",50.1,85,1.2,Y1,h),c("IS 16046 (Part 2)/",52.4,102.2,1.7,Y1,{...h,max:11.8}),c("IEC 62133-2",52.1,104.3,1.7,Y1,{...h,max:8.4}),c("UR",42.3,103,3,Y1,{weight:800}),c("c",39.2,103.8,1.9,Y1,h),c("us",45.6,103.8,1.7,Y1,h),c("MH29634",42.3,105.1,.85,Y1,h),s(41.8,97.1,45,100,Y1,.3),s(42.1,97.4,44.7,99.7,"#f6f6f4",.2),c("✕",43.4,98.6,2,Y1,{weight:700}),a.ring(45.4,108.6,2.5,"any",Y1,.22),c("CCC",45.4,108.6,1.9,Y1,{weight:700,max:3.6}),a.line(V1(p0(49.6,105.7,54.4,110.4),.8,"any"),Y1,.24),c("S",52,108.1,3.6,Y1,{weight:700}),a.ring(57.8,108.3,1.95,"any",Y1,.8),c("5",57.8,108.3,2.2,Y1,{weight:700}),t.lineWidth=.62,t.beginPath(),t.arc(29.6,112.2,2.3,.95,5.33),t.stroke(),t.beginPath(),t.arc(33.9,112.2,2.3,.95,5.33),t.moveTo(31.8,112.2),t.lineTo(33.7,112.2),t.stroke(),c("Li-ion",38.2,114.1,1.9,Y1,{weight:400,max:4.8}),t.lineWidth=.34;for(let n=0;n<3;n++){let o=n*2.094-1.571;t.beginPath(),t.moveTo(39.8+Math.cos(o+.35)*1.6,111.6+Math.sin(o+.35)*1.6),t.lineTo(39.8+Math.cos(o+1.75)*1.6,111.6+Math.sin(o+1.75)*1.6),t.stroke()}c("KC",36,107.7,2.7,Y1,{weight:800,max:2.8}),c("YU101617",39.6,107,.95,Y1,{...h,max:3.4}),c("-25002",39.6,108.2,.95,Y1,{...h,max:2.6}),c("00",42.4,114.1,2.1,Y1,{weight:800}),c("R-41152579",52.1,112.2,1.8,Y1,{...h,max:9.6}),c("www.bis.gov.in",52,114.2,1.7,Y1,{...h,max:12}),a.line(V1(p0(21.6,109.7,26.8,114.6),.1,"any"),Y1,.12),a.ring(24.9,111.5,1.4,"any",Y1,.5),c("ICT",24.8,114,.9,Y1,h);for(let[n,o,u]of[[21.3,66,-.8],[58.5,66.4,-2.35],[17.2,73.7,2.35],[58.6,74.3,.8],[17.4,112.7,-2.35],[58.7,113.2,-.8],[18.8,121.4,.8],[55.1,121,2.35]])a.dot(n,o,1.2,"any","#393a3e"),t.save(),t.translate(n,o),t.rotate(u),t.strokeStyle="#fff",t.lineWidth=.3,t.beginPath(),t.moveTo(-.65,0),t.lineTo(.6,0),t.moveTo(.08,-.5),t.lineTo(.62,0),t.lineTo(.08,.5),t.stroke(),t.restore()});{let l=V1([[3.5,140],[10,139.9],[30,139.6],[30,151],[27.4,153.4],[13,153.6],[4.4,152.9],[3.6,151.6]],.8,"any");a.fill(l,"#434449"),a.line(l,"rgba(18,18,22,.5)",.2),a.line(V1(p0(5,144.6,28.6,150.6),.5,"any"),"rgba(20,20,24,.35)",.14)}c(">PC+ABS<",21,150.9,1,"rgba(20,20,22,.5)"),s(16.1,148.8,18.2,149.9,"#55565b",.1),s(23.8,148.8,25.7,149.9,"#55565b",.1),s(17.5,151.9,21.4,153,"#0c0c0e",.5),a.fill(e.film,"#1f2022"),a.line(e.film,"rgba(120,122,130,.35)",.14),c("40",21.5,138.9,1.1,"#d6d7da"),a.fill(e.panel,"#d08a22"),a.line(e.panel,"rgba(255,214,140,.7)",.12);for(let[l,r]of[[13.8,139.4],[15.9,144.5]])a.dot(l,r,.5,"any","#f4dca0"),a.dot(l,r,.22,"any","#6b4310");for(let l=0;l<3;l++)s(17.2+l*.9,143.9,17.8+l*.9,145.9,l%2?"#e8d2ae":"#4a3018");a.fill(e.glass,"#1b615c"),a.clip(e.glass,()=>{s(24.2,141.6,27,143.7,"#0c1720",.1);let l=p3(9);t.strokeStyle="rgba(225,240,238,.75)",t.lineWidth=.14;for(let r=0;r<9;r++){let h=19+l()*9,n=140.4+l()*6;t.beginPath(),t.moveTo(h,n);for(let o=0;o<3;o++)t.quadraticCurveTo(h+=l()*2,n+=(l()-.5)*2.4,h+=l()*1.8,n+=(l()-.5)*1.4);t.stroke()}s(27.8,140.4,29,146.4,"rgba(40,130,80,.6)")});for(let l of[e.foilA,e.foilB])a.fill(l,a.grad(4,140,34,154,[[0,"#ffffff"],[.3,"#cfd0d2"],[.5,"#f7f7f8"],[.8,"#dadbdd"],[1,"#ffffff"]])),a.line(l,"rgba(255,255,255,.8)",.12);a.fill(V1(p0(12.9,153.2,28,158.2),1.4,"any"),"#2c2d31"),a.fill(e.gasket,"#8a9298"),a.line(e.gasket,"rgba(230,238,242,.45)",.2),a.fill(V1(p0(14.8,154.8,26.3,156.9),.7,"any"),"#6d757b"),s(15.3,155.1,20,156.6,"#101114",.3),s(21.1,155.1,25.8,156.6,"#101114",.3),a.fill(V1(p0(35.6,139.7,43,147),.7,"any"),"#2a2b2e"),a.fill(e.subboard,"#1b4454"),Ja(a,e.subboard,30,137,72,157,"rgba(70,132,146,.5)","rgba(6,34,46,.6)",130,41),a.line(e.subboard,"rgba(120,170,180,.3)",.12),a.clip(e.subboard,()=>{t.fillStyle=a.grad(62,150,73,146,[[0,"rgba(130,160,160,0)"],[1,"rgba(130,160,160,.5)"]]),t.fillRect(60,141,13,17),t.strokeStyle="rgba(120,165,175,.5)",t.lineWidth=.2,t.beginPath(),t.moveTo(42,146.8),t.lineTo(44,146.8),t.lineTo(58.6,146.8),t.lineTo(64.3,141.4),t.lineTo(64.3,138.2),t.lineTo(50.6,138.2),t.stroke()}),a.dot(63.6,146.7,2.15,"any","#232427"),a.ring(63.6,146.7,2.15,"any","rgba(150,170,176,.6)",.14);for(let l of[31.5,45])a.dot(l,149.8,1.45,"any","#e6e8e8"),a.dot(l,149.8,1.2,"any","#17181a");c("94V-0 MDK MB-60 V",52.9,148.6,1.15,Z0,{weight:600,max:11.2}),c("B  R/N  O",55.8,149.7,.85,Z0,{weight:600}),c("A57_05D",38.1,152.1,1.15,Z0,{weight:600,max:4.9}),c("UL",60.6,149.6,1.2,Z0,{weight:800}),a.fill([[58.2,150],[59.4,150],[58.8,149]],Z0);for(let[l,r,h,n]of[[51.1,138.3,51.6,139.5],[51.1,140.4,51.6,142.2],[67.8,138.6,68.4,139.8],[65.9,143.3,66.8,143.6],[46.6,141.2,47.2,141.5]])s(l,r,h,n,Z0);a.fill([[50.6,143.2],[51.8,142.3],[51.9,143]],Z0),a.fill([[67.1,137.5],[68.2,137.9],[67.1,138.2]],Z0),t.strokeStyle="#e2cd92",t.lineWidth=.4,t.beginPath(),t.moveTo(42.7,140.2),t.quadraticCurveTo(42.8,139.4,43.8,139.4),t.lineTo(44.8,139.3),t.stroke();for(let[l,r,h,n]of[[32.9,152,1,1.4],[34.1,150.9,.8,1],[34.1,152.1,.8,1],[32.8,155.1,1,1.1],[42.4,150.9,.8,1],[42.4,152.1,.8,1],[43.7,152.1,1,1.4],[43.7,155.2,.9,1.4],[49,153.1,.9,1.5],[59,153.1,.8,1.5]])s(l-h/2,r-n/2,l+h/2,r+n/2,"#d6dcdc",h/2);for(let[l,r]of[[33.1,148],[33.4,150.5],[47.9,149.7],[60.6,148.2]])a.dot(l,r,.28,"any","#f0e6c4");a.fill(e.usb,a.grad(0,153,0,156.4,[[0,"#8b8985"],[.25,"#f1efe9"],[.7,"#dcdad4"],[1,"#a29f99"]])),a.line(e.usb,"rgba(255,255,255,.8)",.18),s(33.6,153.1,42.8,153.4,"#3a3a3a"),c("B",38.6,154.7,1.2,"rgba(90,88,84,.7)");for(let l of[36.3,37,39.9,40.6])for(let r of[154.2,154.9,155.6])a.dot(l,r,.2,"any","#7a5a3a");s(37.8,155.7,39,156.5,"#2b2b2d")}function eo(a){let{g:t}=a,e=o8,c=(i,l,r,h,n,o)=>a.text(i,l,r,h,"any",n,o),s=(i,l,r,h,n,o)=>a.box(i,l,r,h,"any",n,o);a.fill(e.front,"#1b1d20"),a.line(e.front,"rgba(255,255,255,.2)",.2),s(42,2.8,42.5,9.6,"#c9cbcd"),s(39.4,9.6,42.5,10,"#c9cbcd");for(let[i,l]of[[41.8,4.7],[35.1,8.5]])a.dot(i,l,.32,"any","#e9e6d8");a.fill(e.flexF,a.grad(0,10,0,15,[[0,"#2a1604"],[.15,"#a56214"],[.6,"#c57a1c"],[1,"#6b3b08"]])),a.clip(e.flexF,()=>{t.fillStyle="rgba(80,40,6,.45)";for(let i=34.7;i<39.5;i+=.32)t.fillRect(i,10,.1,5);s(34.6,11,39.5,11.25,"#e8e6e0")}),a.fill(e.plugF,"#b9bcbf"),a.line(e.plugF,"rgba(255,255,255,.7)",.14),c("H",36,15.7,.8,Y1),a.matrix(37,15.15,1,"any",6,Y1,3),a.matrix(38.1,15.15,1,"any",6,Y1,13),a.matrix(39.2,15.15,1,"any",6,Y1,31),a.fill(e.flexM,"#c87a1f"),a.clip(e.flexM,()=>{s(18.3,41.4,20.3,45,"#e9e2da"),t.fillStyle=Y1,c("M05CFR0",19.3,43.2,.95,Y1,{rot:-Math.PI/2,weight:600}),t.strokeStyle="rgba(80,40,8,.8)",t.lineWidth=.1;for(let i=0;i<5;i++)t.beginPath(),t.moveTo(20.5,41.9+i*.62),t.lineTo(21.8,42.4+i*.62),t.moveTo(21.8,41.9+i*.62),t.lineTo(20.5,42.4+i*.62),t.stroke()}),a.fill(e.plugM,a.grad(22,40,25,46,[[0,"#dfe6ec"],[1,"#bcc4cb"]])),a.line(e.plugM,"rgba(255,255,255,.9)",.2),a.fill(e.charge,a.grad(0,40,0,52,[[0,"#a4653b"],[.33,"#a86a3a"],[.4,"#c9791c"],[1,"#d28420"]])),a.line(e.charge,"rgba(255,216,150,.6)",.14),t.strokeStyle="rgba(70,34,6,.7)",t.lineWidth=.13,t.beginPath(),t.moveTo(30.6,40.4),t.lineTo(31.2,43.4),t.lineTo(31.3,48,0),t.quadraticCurveTo(31.2,49.6,29.6,49.7),t.lineTo(6.8,49.8),t.moveTo(31.7,40.4),t.lineTo(31.2,43.4),t.stroke(),c("P+(8,11,7)",26,48.8,.95,"#f6ead8"),c("P-(10,12,9)",25.8,50.8,.95,"#f6ead8"),c("R5104-X03A",14.4,50.9,.95,"rgba(246,234,216,.75)"),a.line([[31.5,48.8],[32.5,49.4],[31.5,49.9]],"#f6ead8",.12);for(let i of[49,50.8])s(7.6,i-.5,7.9,i+.5,"#f6ead8");a.clip(e.charge,()=>{t.fillStyle=a.grad(8,48,16,52,[[0,"rgba(255,255,255,0)"],[.4,"rgba(255,250,240,.55)"],[.55,"rgba(255,250,240,.05)"],[1,"rgba(255,255,255,0)"]]),t.fillRect(8,48,9,4)}),a.fill(e.spring,"#b5793a"),a.line(e.spring,"#e9bd84",.16),a.fill(e.motor,a.grad(36,140,40,146,[[0,"#efe9de"],[1,"#dcd4c7"]])),a.line(e.motor,"rgba(255,255,255,.9)",.24),a.matrix(37.1,142.3,2,"any",14,Y1,71),a.fill(e.flexV,"#9c6a50"),a.clip(e.flexV,()=>{t.fillStyle="rgba(240,215,195,.55)",c("A57901",41.7,141.8,.75,"rgba(250,232,215,.8)"),c("2351F",41.7,142.7,.75,"rgba(250,232,215,.8)")}),a.fill(e.plugV,a.grad(43,140,46,144,[[0,"#dcd7d0"],[1,"#bdb8b1"]])),a.line(e.plugV,"rgba(255,255,255,.7)",.18),c("A57",44.7,142.2,1.1,"rgba(110,106,100,.5)",{rot:Math.PI/2}),a.fill(e.clip,"#eef0f1"),a.line(e.clip,"rgba(150,154,158,.8)",.16)}function tc({kind:a,lenses:t,W:e,H:c,T:s,group:i,inside:l,tray:r}){i8(jh),o8??(o8=Xh());let h=o8,n=-s/2+1.45,o=.2,u=.1,m=r8(a,e,c,V=>{to(V),l8(V,Ka)},eo),{M:p,piece:d,tube:f,chips:v,parts:g,screws:x}=n8({W:e,H:c,group:i,inside:l,...m,level:V=>V==="top"?o:u});r(p.tray,n),d(h.board,n,o,p.print),d(h.can,o,o+1.2,p.metal,.35),d(h.can2,o,o+1.1,p.metal,.35),d(h.battery,n,1.75,p.cell,.55),d(h.subboard,n,u,p.print),d(h.panel,n,n+.16,p.print,.03),d(h.glass,n,n+.1,p.cell,.03),d(h.usb,n,1.5,p.metal,.5),d(h.gasket,n,.9,p.print,.35),d(h.clip,n,1.6,p.white,.15);for(let[V,F,w,y,R]of Ka){let Z=V<20?n+.16:R==="top"?o:u;d(F2(V,F,w,y,R,.12),Z,Z+.55,p.print,.06)}for(let[V,F,w,y]of Qa)d(F2(V,F,w,y,"any",.12),n,.6,p.metal,.1);let[b,z,L]=t,S=l({color:"#4b4e57",metalness:.35,roughness:.42});f(14.6,14.6,4.95,n,2.2-n,.1,S),f(b.x-.1,b.y-.25,4,1.8,.9,3.1),d(h.main,n,2.3,p.metal,.3),f(z.x-.2,z.y,5.2,1.6,1.05,4.5),d(F2(11.2,39.6,17.8,46.4,"any",.5),n,1.2,p.barrel,.2),f(L.x-.2,L.y-.35,3.3,1,1.1,2.4,S),d(h.flexM,.7,.85,p.flex,.03),d(h.plugM,o,1.2,p.white,.12),d(h.front,n,1.9,p.cap,.2),d(h.flexF,.9,1.05,p.flex,.03),d(h.plugF,o,1.1,p.steel,.15),d(h.charge,1.1,1.28,p.flex,.04),d(h.spring,n,.8,p.steel,.1),d(h.motor,n,1.4,p.white,.3),d(h.flexV,.9,1.05,p.flex,.03),d(h.plugV,u,1,p.white,.1),v(Yh),v(Qh.flatMap(([V,F])=>[[V-1.3,F-.1,V+1.3,F+.8,"top",t6,.5],[V-.6,F-.6,V+.6,F+.5,"top",t6,1.1]])),v([[62.3,7.2,64.1,9,"top","#e4e2dc",.6],[62.8,7.7,63.6,8.5,"top","#141518",.65],[30.2,21.4,31.2,22.5,"top","#f3dc3a",.74]]),g(Jh),x($h)}var ec={s25:[rt,lt],s25plus:[rt,lt],a57:[tc,$a]},ao={apple:Na,google:Ua,samsung:qa,oneplus:Ga,xiaomi:Wa,fairphone:Oa},Z2=a=>new J1(a),co=a=>{let t=Z2(a);return .3*t.r+.59*t.g+.11*t.b};function so(a){let[t,e]=a.size;if(a.inside)return{...ec[a.inside][1](a.inside,a.lenses),display:{x:t/2,y:e*.5,w:t-5,h:e-6}};let c=a.lenses,s={x0:Math.min(...c.map(n=>n.x-n.r)),x1:Math.max(...c.map(n=>n.x+n.r)),y0:Math.min(...c.map(n=>n.y-n.r)),y1:Math.max(...c.map(n=>n.y+n.r))},i=(n,o,u,m)=>({x:(n+u)/2,y:(o+m)/2,w:u-n,h:m-o}),l=4.2,r={camera:i(s.x0,s.y0,s.x1,s.y1)},h=e-25;if(r.speaker=i(t*.6,e-20.5,t-l-2,e-7),r.port=i(t/2-5.6,e-11.6,t/2+5.6,e-3.2),r.motor=i(l+2,e-20.5,t*.36,e-8),a.layout==="side"){let n=t*.585,o=Math.max(s.y1+4,e*.3);r.boards=[i(n,l+1,t-l,e*.6),i(s.x1+1,l+1,n+2,Math.min(s.y1,26))],s.x1>n-2&&(r.boards=[i(n,s.y1+1.5,t-l,e*.62),i(s.x1+1.5,l+1,t-l,s.y1+3)]);let u=Math.max(e*.34,s.y1+10),m=(n+t-l)/2;r.soc={x:m,y:u,w:14,h:14},r.memory={x:m,y:u+17.5,w:13,h:12},r.modem={x:m,y:Math.min(u+32,e*.6-6),w:10,h:9},r.battery=i(l+.5,o,n-1.6,h-1),r.battery2=i(n-4,e*.645,t-l-.5,h-1)}else if(a.layout==="bar"){let n=s.y1+2.5,o=n+24;r.boards=[i(l,n,t-l,o),i(t*.3,l,t-l,Math.max(s.y0-2,l+5))],r.soc={x:t*.62,y:n+12,w:15,h:15},r.memory={x:t*.37,y:n+11.4,w:13,h:13},r.modem={x:t*.86,y:n+11,w:10,h:11},r.battery=i(l+2,o+2,t-l-2,h-1)}else{let n=s.x1+1.6,o=t-l-n,u=Math.max(e*.335,s.y1+1.5);if(r.boards=[i(n,l+1,t-l,u)],o>34)r.soc={x:n+o*.58,y:u-10.4,w:15,h:15},r.memory={x:n+o*.58,y:u-26.8,w:14,h:12},r.modem={x:t-l-7.4,y:l+7.6,w:11,h:9};else{let m=n+o/2;r.boards.push(i(l,u-.5,t-l,u+13)),r.modem={x:m,y:l+8,w:Math.min(11,o-4),h:8},r.memory={x:m,y:l+21,w:Math.min(13,o-3),h:12},r.soc={x:m,y:l+37,w:Math.min(15,o-2),h:15}}r.battery=i(l+2,(o>34?u:u+13)+2,t-l-2,h-1)}return r.subboard=i(l,h+.5,t-l,e-l),r.display={x:t/2,y:e*.5,w:t-5,h:e-6},r}function ht(a,t,e=1){return a.onBeforeCompile=c=>{if(Object.assign(c.uniforms,t),c.uniforms.uAmount={value:e},c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uToPhone; uniform vec2 uSize; varying vec2 vHeat;`).replace("#include <project_vertex>",`#include <project_vertex>
        vec4 hp = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          hp = instanceMatrix * hp;
        #endif
        vHeat = (uToPhone * modelMatrix * hp).xy / uSize + 0.5;`),a.isMeshBasicMaterial){c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uHeat; uniform float uOutside; varying vec2 vHeat;`).replace("#include <map_fragment>",`#include <map_fragment>
          vec3 heat = texture2D(uHeat, clamp(vHeat, 0.01, 0.99)).rgb;
          diffuseColor.rgb = mix(diffuseColor.rgb, heat * (0.62 + 0.4 * dot(diffuseColor.rgb, vec3(0.33))), uOutside * 0.86);`);return}c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uHeat; uniform float uInside; uniform float uOutside; uniform float uAmount; varying vec2 vHeat;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        float hk = ${a.userData.outside?"uOutside":"uInside"} * uAmount;
        vec4 heatAt = texture2D(uHeat, clamp(vHeat, 0.01, 0.99));
        vec3 heat = heatAt.rgb;
        float shade = dot(diffuseColor.rgb, vec3(0.33));
        ${a.userData.outside?`
        diffuseColor.rgb = mix(diffuseColor.rgb, heat * (0.62 + 0.5 * shade), hk * 0.9);
        metalnessFactor *= 1.0 - hk * 0.9;
        roughnessFactor = mix(roughnessFactor, max(roughnessFactor, 0.4), hk);
        totalEmissiveRadiance = mix(totalEmissiveRadiance, heat * 0.34, hk);`:`
        // Binnenin zie je de echte kleuren. Alleen wat warm wordt, gaat gloeien (alpha = niveau)
        float lit = smoothstep(0.0, 0.5, shade), glow = hk * smoothstep(0.62, 1.0, heatAt.a);
        diffuseColor.rgb = mix(diffuseColor.rgb, heat * (0.25 + lit), glow * (0.3 + 0.35 * lit));
        totalEmissiveRadiance += heat * (0.12 + 0.3 * lit) * glow;`}`)},a.customProgramCacheKey=()=>`heat-${a.type}-${a.userData.outside?"o":"i"}`,a}var e6;function io(){if(e6)return e6;let a=S0(256,256,(o,u)=>{let m=u/2,p=(v,g)=>{o.beginPath(),o.arc(m,m,v*m,0,7),o.fillStyle=g,o.fill()};p(1,"#050608"),p(.86,"#0d0f13"),p(.82,"#060709");for(let v=.8;v>.56;v-=.035)o.beginPath(),o.arc(m,m,v*m,0,7),o.lineWidth=.8,o.strokeStyle="rgba(120,130,145,.22)",o.stroke();p(.55,"#101318");let d=o.createRadialGradient(m*.86,m*.8,2,m,m,m*.52);d.addColorStop(0,"#31558f"),d.addColorStop(.35,"#1b2b5c"),d.addColorStop(.7,"#251741"),d.addColorStop(1,"#07070c"),p(.5,d),p(.2,"#020203");let f=(v,g,x,b)=>{let z=o.createRadialGradient(v,g,0,v,g,x);z.addColorStop(0,b),z.addColorStop(1,"transparent"),o.fillStyle=z,o.fillRect(0,0,u,u)};f(m*.78,m*.72,17,"rgba(190,225,255,.95)"),f(m*1.26,m*1.3,24,"rgba(90,220,190,.42)"),f(m*1.1,m*.72,30,"rgba(180,90,255,.32)")}),t=S0(512,512,(o,u)=>{o.fillStyle="#123a37",o.fillRect(0,0,u,u);let m=7,p=()=>(m=m*16807%2147483647)/2147483647;o.lineWidth=2,o.lineCap="round";for(let d=0;d<150;d++){let f=Math.round(p()*32)*16,v=Math.round(p()*32)*16;o.strokeStyle=p()>.5?"rgba(66,140,124,.55)":"rgba(8,30,28,.6)",o.beginPath(),o.moveTo(f,v);for(let g=0;g<4;g++){let x=16+p()*60,b=Math.floor(p()*8)*Math.PI/4;f+=Math.cos(b)*x,v+=Math.sin(b)*x,o.lineTo(f,v)}o.stroke(),o.fillStyle="rgba(214,176,98,.85)",o.beginPath(),o.arc(f,v,2.6,0,7),o.fill()}});t.wrapS=t.wrapT=M4;let e=S0(64,128,(o,u,m)=>{let p=o.createLinearGradient(0,0,u,m);p.addColorStop(0,"#ffffff"),p.addColorStop(.42,"#f1f1f1"),p.addColorStop(.62,"#dcdcdc"),p.addColorStop(1,"#c4c4c4"),o.fillStyle=p,o.fillRect(0,0,u,m)}),c=S0(64,128,(o,u,m)=>{let p=o.createLinearGradient(u*.15,0,u*.75,m);p.addColorStop(0,"#ffffff"),p.addColorStop(.3,"#dadada"),p.addColorStop(.62,"#a6a6a8"),p.addColorStop(1,"#7c7c82"),o.fillStyle=p,o.fillRect(0,0,u,m)}),s=(o,u)=>S0(256,256,(m,p)=>{m.fillStyle="#17191d",m.fillRect(0,0,p,p),m.strokeStyle="rgba(255,255,255,.12)",m.lineWidth=3,m.strokeRect(14,14,p-28,p-28),m.fillStyle="rgba(255,255,255,.72)",m.textAlign="center",m.font='600 50px "Geist Variable", sans-serif',m.fillText(o,p/2,p/2+8),m.font='500 24px "Geist Variable", sans-serif',m.fillStyle="rgba(255,255,255,.42)",m.fillText(u,p/2,p/2+46),m.beginPath(),m.arc(38,38,8,0,7),m.fill()}),i=S0(128,64,(o,u,m)=>{o.fillStyle="#24262a",o.fillRect(0,0,u,m),o.fillStyle="#08090a";for(let p=6;p<m;p+=9)for(let d=6+(p/9%2|0)*4;d<u;d+=9)o.beginPath(),o.arc(d,p,2.6,0,7),o.fill()}),l=S0(128,128,(o,u)=>{let m=o.createRadialGradient(u/2,u/2,u*.27,u/2,u/2,u/2);m.addColorStop(0,"rgba(0,4,16,.34)"),m.addColorStop(.3,"rgba(0,4,16,.13)"),m.addColorStop(.65,"rgba(0,4,16,.035)"),m.addColorStop(1,"rgba(0,4,16,0)"),o.fillStyle=m,o.fillRect(0,0,u,u)}),r=S0(64,64,(o,u)=>{let m=o.createRadialGradient(u/2,u/2,2,u/2,u/2,u/2);m.addColorStop(0,"#fbeec6"),m.addColorStop(.5,"#f1e4c8"),m.addColorStop(.8,"#efe9dd"),m.addColorStop(1,"#d6d1c6"),o.fillStyle=m,o.fillRect(0,0,u,u),o.strokeStyle="rgba(160,140,90,.35)";for(let p=6;p<32;p+=5)o.beginPath(),o.arc(u/2,u/2,p,0,7),o.stroke()}),h=(o,u,m)=>S0(512,512,(p,d)=>{let f=d/2,v=(L,S,V=0,F=0)=>{p.beginPath(),p.arc(f+V*f,f+F*f,L*f,0,7),p.fillStyle=S,p.fill()},g=(L,S,V)=>{p.beginPath(),p.arc(f,f,L*f,0,7),p.strokeStyle=S,p.lineWidth=V,p.stroke()};v(1,"#070708"),g(.985,"rgba(255,255,255,.1)",3);let x=p.createLinearGradient(f*(1-o),f*(1-o),f*(1+o),f*(1+o));x.addColorStop(0,"#060607"),x.addColorStop(.6,"#17181b"),x.addColorStop(1,"#34363b"),v(o,x),v(o*.9,"#0c0d0f",-.012,-.012),g(o,"rgba(255,255,255,.1)",2);for(let L=o*.86;L>u*1.1;L-=.028)g(L,"rgba(150,156,170,.1)",1.5);v(u*1.12,"#030304");let b=p.createRadialGradient(f*(1-.1),f*(1-.12),2,f,f,f*u);b.addColorStop(0,"#5d79e8"),b.addColorStop(.32,"#2b2f86"),b.addColorStop(.66,"#20143c"),b.addColorStop(1,"#08070d"),v(u,b),v(u*.42,"rgba(3,3,8,.85)"),g(u*.72,"rgba(150,160,255,.22)",3);let z=(L,S,V,F,w,y)=>{p.save(),p.translate(f+L*f,f+S*f),p.rotate(w),p.beginPath(),p.ellipse(0,0,V*f,F*f,0,0,7),p.fillStyle=y,p.fill(),p.restore()};z(-u*.42,-u*.48,u*.26,u*.16,m,"rgba(226,240,255,.95)"),z(u*.36,u*.44,u*.3,u*.13,m+.2,"rgba(96,214,232,.7)"),z(u*.1,u*.66,u*.16,u*.07,.1,"rgba(214,150,255,.55)")}),n=S0(256,256,(o,u)=>{let m=o.createConicGradient(-2.2,u/2,u/2);[[0,"#fff"],[.05,"#a9a9ab"],[.2,"#55565a"],[.4,"#46474b"],[.5,"#dedee0"],[.545,"#8b8b8e"],[.7,"#5a5b5f"],[.93,"#66676b"],[1,"#fff"]].forEach(([p,d])=>m.addColorStop(p,d)),o.fillStyle=m,o.fillRect(0,0,u,u)});return e6={eyes:{wide:h(.62,.3,-.6),main:h(.68,.33,-.4),tele:h(.5,.27,-.8)},lathe:n,lensTex:a,pcb:t,sheen:e,sheenDeep:c,soc:s("SoC","processor"),ram:s("RAM","opslag"),rf:s("5G","modem"),holes:i,lamp:r,soft:l}}function lo(a,t){return S0(Math.round(a*9),Math.round(t*9),(c,s,i)=>{c.fillStyle="#1d1f23",c.fillRect(0,0,s,i),c.fillStyle="#26292e",c.fillRect(0,0,s,45),c.strokeStyle="rgba(255,255,255,.13)",c.lineWidth=2,c.strokeRect(12,55,s-24,i-45-22),c.save(),c.translate(s/2,i/2),s<i*.62&&c.rotate(-Math.PI/2),c.textAlign="center",c.textBaseline="middle",c.fillStyle="rgba(255,255,255,.8)",c.font=`600 ${Math.min(s,i)*.155}px "Geist Variable", sans-serif`,c.fillText("Li-ion",0,0),c.restore()})}function ro(a,t,e,c){a.scale(12*(t-3)/67.5,12*(e-3)/143.9);let s=70.5,i=146.9;a.translate(-1.5,-1.5);let l=(f,v,g,x,b)=>{let z=a.createLinearGradient(f,v,g,x);return b.forEach(([L,S])=>z.addColorStop(L,S)),z},r=(f,v,g,x)=>{let b=a.createRadialGradient(f,v,0,f,v,g);b.addColorStop(0,x),b.addColorStop(1,x.replace(/[\d.]+\)$/,"0)")),a.fillStyle=b,a.fillRect(0,0,s,i)};a.fillStyle=l(0,0,0,i,[[0,"#dcd6e4"],[.1,"#cdd0ee"],[.24,"#a9bcf6"],[.42,"#8ba8f7"],[.62,"#7f9ff7"],[.76,"#a3b3f6"],[.85,"#dcdcf3"],[.93,"#fbeee4"],[1,"#eadfe2"]]),a.fillRect(0,0,s,i),r(0,74,34,"rgba(112,152,246,1)"),r(3,86,24,"rgba(110,151,245,1)"),r(3,86,20,"rgba(110,151,245,1)"),r(6,62,24,"rgba(118,157,247,.9)"),r(s*.55,4,34,"rgba(238,222,218,.95)"),r(s*.5,134,40,"rgba(255,241,226,.85)"),r(s*.86,62,42,"rgba(156,166,239,.95)"),r(s,102,34,"rgba(178,170,242,.6)"),a.save(),a.beginPath(),a.rect(0,0,s,i),a.moveTo(106.45,73.6),a.arc(35.25,73.6,71.2,0,Math.PI*2,!0),a.clip("evenodd"),a.fillStyle="rgba(255,255,255,.26)",a.fillRect(0,0,s,i),a.restore();let[h,n,o]=[35,46.3,20.3],[u,m,p]=[35.4,95.5,25.6],d=f=>{f?a.moveTo(h+o*Math.cos(Math.PI*.78),n+o*Math.sin(Math.PI*.78)):a.lineTo(h+o*Math.cos(Math.PI*.78),n+o*Math.sin(Math.PI*.78)),a.bezierCurveTo(24.4,64.4,30.2,66.8,35.2,68.4),a.bezierCurveTo(39.4,69.6,43.6,70.4,u+p*Math.cos(-Math.PI*.27),m+p*Math.sin(-Math.PI*.27))};a.beginPath(),a.arc(h,n,o,0,7),a.fillStyle=l(0,26,0,67,[[0,"#5b86e6"],[.3,"#7c98ec"],[.62,"#98a6ee"],[.88,"rgba(152,166,238,0)"],[1,"rgba(152,166,238,0)"]]),a.fill(),a.beginPath(),d(!0),a.arc(u,m,p,-Math.PI*.27,Math.PI*1.1),a.bezierCurveTo(8,84.6,4,81,0,77.6),a.lineTo(0,52),a.bezierCurveTo(6,54,12,56,h+o*Math.cos(Math.PI*.78),n+o*Math.sin(Math.PI*.78)),a.fillStyle=l(0,50,0,121,[[0,"rgba(116,155,247,0)"],[.06,"rgba(116,155,247,.12)"],[.26,"#739af6"],[.62,"#6c93f4"],[1,"#5a82ea"]]),a.fill(),r(u,m+15,15,"rgba(150,170,214,.55)"),a.lineWidth=.22,a.strokeStyle="rgba(255,255,255,.55)",a.strokeStyle=l(h+6,0,h+20,0,[[0,"rgba(255,255,255,.55)"],[1,"rgba(255,255,255,.12)"]]),a.beginPath(),a.arc(h,n,o,Math.PI*.78,Math.PI*1.95),a.stroke(),a.strokeStyle="rgba(255,255,255,.5)",a.beginPath(),d(!0),a.arc(u,m,p,-Math.PI*.27,Math.PI*.86),a.stroke(),a.strokeStyle="rgba(255,255,255,.2)",a.beginPath(),a.moveTo(s,57.4),a.bezierCurveTo(64,53.4,58,51,55,49.8),a.moveTo(0,77.6),a.bezierCurveTo(4,81,8,84.6,20,88.6),a.stroke(),a.beginPath(),a.arc(35.25,73.6,71.2,0,7),a.stroke(),a.fillStyle="rgba(22,34,78,.86)",a.translate(1.5,1.5),c(a,s-3,12.6,20.6,8.2)}function no(a,t,e,c){a.scale(12,12),a.translate(-1.5,-1.5);let s=(n,o,u)=>{let m=a.createLinearGradient(0,n,0,o);return u.forEach(([p,d])=>m.addColorStop(p,d)),m},i=(n,o,u,m,p=1)=>{a.save(),a.translate(n,o),a.scale(p,1);let d=a.createRadialGradient(0,0,0,0,0,u);d.addColorStop(0,m),d.addColorStop(1,m.replace(/[\d.]+\)$/,"0)")),a.fillStyle=d,a.fillRect(-t*2,-e,t*4,e*2),a.restore()};a.fillStyle=s(0,e,[[0,"#c79cf6"],[.1,"#b79ff8"],[.22,"#9ba9fb"],[.36,"#8fb2fc"],[.5,"#a3cbfd"],[.66,"#a9d2fd"],[.82,"#97bdfd"],[1,"#86aefb"]]),a.fillRect(0,0,t,e),i(0,66,34,"rgba(178,216,255,.9)",.8),i(t,66,34,"rgba(178,216,255,.9)",.8),i(t/2,100,52,"rgba(196,232,255,.85)"),i(t/2,148,34,"rgba(134,170,250,.8)",1.5);let[l,r,h]=[t/2,100.5,33.2];a.save(),a.beginPath(),a.arc(l,r,h,0,7),a.clip(),a.fillStyle=s(r-h,r+h,[[0,"#eef5fe"],[.1,"#c4defc"],[.26,"#7fb8fd"],[.44,"#5ea6fe"],[.58,"#6ea2fb"],[.7,"#9a93f7"],[.82,"#bd86f8"],[.93,"#b58cf6"],[1,"#c39cf6"]]),a.fillRect(0,0,t,e);for(let n of[-1,1])i(l+n*h,r-3,19,"rgba(184,220,255,.95)",.7);i(l,r+17,17,"rgba(206,132,250,.75)",1.6),a.restore(),a.lineWidth=.3,a.strokeStyle=s(r-h,r+h,[[0,"rgba(255,255,255,.95)"],[.3,"rgba(255,255,255,0)"],[.86,"rgba(255,220,250,0)"],[1,"rgba(255,214,246,.9)"]]),a.beginPath(),a.arc(l,r,h,0,7),a.stroke(),a.fillStyle="rgba(255,255,255,.96)",a.translate(1.5,1.5),c(a,t-3,17,34,15)}function ho(a,t){let[e,c]=a.size,s=9,i=(l,r,h,n,o)=>{let u=new Date;l.textAlign="center",l.font=`500 ${r*.05}px "Geist Variable", sans-serif`,l.fillText(u.toLocaleDateString("nl-NL",{weekday:"long",day:"numeric",month:"long"}),r/2,h),l.font=`600 ${o}px "Geist Variable", sans-serif`,l.fillText(u.toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"}),r/2,n)};return a.wall==="s25"?S0(Math.round((e-3)*12),Math.round((c-3)*12),l=>ro(l,e,c,i)):a.wall==="a57"?S0(Math.round((e-3)*12),Math.round((c-3)*12),l=>no(l,e,c,i)):S0(Math.round((e-3)*s),Math.round((c-3)*s),(l,r,h)=>{let n=new J1(t.back),o={};n.getHSL(o);let u=o.s<.06?.55:o.h,m=o.s<.06?.3:Math.max(.35,Math.min(.7,o.s+.15)),p=(f,v,g)=>`hsl(${(u+f+1)%1*360} ${v*100}% ${g*100}%)`,d=l.createLinearGradient(0,0,r*.4,h);d.addColorStop(0,p(.03,m,.2)),d.addColorStop(1,p(-.05,m,.42)),l.fillStyle=d,l.fillRect(0,0,r,h),[[.62,.52],[.74,.62],[.86,.73],[1,.84]].forEach(([f,v],g)=>{let x=l.createLinearGradient(0,h*(f-.2),r,h*f);x.addColorStop(0,p(g*.022,m,v)),x.addColorStop(1,p(-.05+g*.02,m,v-.16)),l.fillStyle=x,l.beginPath(),l.moveTo(0,h*(f-.05)),l.bezierCurveTo(r*.3,h*(f-.24),r*.62,h*(f+.05),r,h*(f-.15)),l.lineTo(r,h),l.lineTo(0,h),l.fill()}),l.fillStyle="rgba(255,255,255,.95)",i(l,r,h*.135,h*.235,r*.25),l.fillStyle="rgba(255,255,255,.85)",l.beginPath(),l.roundRect(r*.32,h-24,r*.36,9,5),l.fill()})}var ot={};function oo(a,t){if(a.text){let c=S0(512,96,(i,l,r)=>{i.fillStyle="#fff",i.font='600 74px "Geist Variable", sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText(a.text,l/2,r/2,l-10)}),s=t.clone();return s.alphaMap=null,s.map=c,s.transparent=!0,s.userData={...t.userData,seeThrough:!0},s.onBeforeCompile=t.onBeforeCompile,s.customProgramCacheKey=t.customProgramCacheKey,new i0(new p2(a.w,a.w*96/512),s)}if(!ot[a.icon]){let{path:c}=ao[a.icon],s=new K5().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${c}"/></svg>`),i=new R5(s.paths.flatMap(n=>K5.createShapes(n)),16);i.computeBoundingBox();let l=i.boundingBox;i.translate(-(l.min.x+l.max.x)/2,-(l.min.y+l.max.y)/2,0);let r=1/(l.max.x-l.min.x);i.scale(r,-r,1);let h=i.index.array;for(let n=0;n<h.length;n+=3)[h[n],h[n+1]]=[h[n+1],h[n]];i.computeVertexNormals(),ot[a.icon]=i}let e=new i0(ot[a.icon],t);return e.scale.set(a.w,a.w,1),e.userData.keepGeo=!0,e}function ac(a,t,e){var X,P,k;let[c,s,i]=a.size,l=i/2,r=l,h=io(),n=new N0,o=new N0,u=new N0,m=new N0;n.add(o,u,m);let p=_=>_-c/2,d=_=>s/2-_,f=(_,c1=1,o1=!1)=>{let H=new(o1?U2:O2)(_);return H.userData.outside=!0,ht(H,e,c1)},v=(_,c1=1)=>ht(new O2(_),e,c1),g=(_,c1,o1,H=0,M=0,N=0)=>{let i1=new i0(c1,o1);return i1.position.set(H,M,N),_.add(i1),i1},x=co(t.back)<.12,b=a.finish==="gloss",z={frame:f({color:t.frame,metalness:.92,roughness:a.polish?.13:.34}),back:f({color:t.top??t.back,map:t.top?h.sheenDeep:h.sheen,metalness:a.unibody?.75:.05,roughness:b?.24:a.unibody?.42:.46,clearcoat:b?1:.25,clearcoatRoughness:b?.04:.45},1,!0),island:f({color:t.back,metalness:a.unibody?.75:.05,roughness:b?.24:.42,clearcoat:b?1:.25,clearcoatRoughness:.3},1,!0),islandGloss:f({color:t.back,metalness:.05,roughness:.2,clearcoat:1,clearcoatRoughness:.03},1,!0),glass:f({color:"#07080a",metalness:.1,roughness:.12,clearcoat:1,clearcoatRoughness:.02},.85,!0),antenna:f({color:Z2(t.frame).multiplyScalar(a.antennas?x?1.15:.82:x?1.7:.72),metalness:a.antennas?.45:.1,roughness:.55}),seam:f({color:Z2(t.back).multiplyScalar(.22),metalness:.2,roughness:.6},.5),lensSide:f({color:t.frame,metalness:1,roughness:.16},.8),lensTop:f({color:"#b4b5ba",map:h.lathe,metalness:.72,roughness:.3},.5),lensGap:f({color:"#08090b",metalness:.2,roughness:.6},.5),logo:(X=a.logo)!=null&&X.tint?f({color:Z2(t.back).multiplyScalar(x?1.7:a.logo.tint),metalness:.1,roughness:.3},.8):(P=a.logo)!=null&&P.mirror?f({color:Z2(t.back).multiplyScalar(x?.9:.66),metalness:1,roughness:.14},.8):f({color:x?Z2(t.back).lerp(Z2("#ffffff"),.42):Z2(t.back).multiplyScalar(.42),metalness:.65,roughness:.25},.8),black:f({color:"#0b0c0e",metalness:.2,roughness:.45},.7),optic:_=>new U2({map:_,roughness:.3,specularIntensity:.3,clearcoat:.32,clearcoatRoughness:.02}),lensRing:new O2({color:t.frame,metalness:1,roughness:.2}),lensBlack:new O2({color:"#4a4c52",metalness:1,roughness:.22}),lens:new U2({map:h.lensTex,roughness:.22,metalness:0,specularIntensity:.3,clearcoat:.32,clearcoatRoughness:.01}),lamp:new O2({map:h.lamp,roughness:.4,emissive:"#fff1c8",emissiveIntensity:.12})},L=m3(c,s,a.r,a.n,22),S=Math.min(a.edge,l-.6),V=Math.min(a.edgeB??a.edge,l-.6),F=.35,w=(_=0)=>[W2(S,-l,0,-l+S,7).map((c1,o1,H)=>{let M=o1/(H.length-1)*(Math.PI/2);return[S*(1-Math.sin(M))-_,-l+S*(1-Math.cos(M))]}),[[-_,-l+S],[-_,l-V]],W2(-_,l-V,V-_,l+_,7)];o.add(new i0(P0(L,[...w(),[[V,l],[V+.5,l-F]],[[V+.5,l-F],[1.9,l-F]],[[1.9,l-F],[1.9,-l+1.6]]]),z.frame)),a.seam&&u.add(new i0(P0(L,[[[V-.04,l+.012],[V+a.seam+.3,l+.012]]]),z.seam));let y=a.antennas??{left:[a.r+9,s-a.r-9],right:[a.r+9,s-a.r-9],top:[a.r+5,c-a.r-5],bottom:[a.r+5,c-a.r-5]},R=a.antennas?.42:.55,Z=(_,c1,o1,H)=>o.add(new i0(P0([{x:_[0],y:_[1],nx:o1,ny:H},{x:c1[0],y:c1[1],nx:o1,ny:H}],w(.012),{from:0,to:.5}),z.antenna));for(let _ of y.left)Z([-c/2,d(_-R)],[-c/2,d(_+R)],-1,0);for(let _ of y.right)Z([c/2,d(_+R)],[c/2,d(_-R)],1,0);for(let _ of y.top)Z([p(_+R),s/2],[p(_-R),s/2],0,1);for(let _ of y.bottom)Z([p(_-R),-s/2],[p(_+R),-s/2],0,-1);for(let _ of a.buttons){let c1=_.side==="right"?-1:1,o1=(_.flush?.12:.55)+(((k=a.keyIsland)==null?void 0:k.up)??0),H=_.w??Math.min(2.7,i-2.6),M=_.z??0,N=L0(H+.26,_.len+.26,H/2+.13,.02,{soft:.01,seg:8});N.rotateY(c1*Math.PI/2),g(o,N,z.seam,c1*(c/2-.005),d(_.y*s),M);let i1=L0(H,_.len,H/2,o1+.3,{soft:.3,seg:8});if(i1.rotateY(c1*Math.PI/2),g(o,i1,z.frame,c1*(c/2-.3),d(_.y*s),M),a.keyIsland&&_===a.buttons[0]){let{y:u1=s*.31,len:t1=42,w:L1=i-2.2,up:x1=.4}=a.keyIsland,k1=L0(L1,t1,2.6,x1+.35,{soft:.7,seg:8});k1.rotateY(c1*Math.PI/2),g(o,k1,z.frame,c1*(c/2-.35),d(u1),0)}}let U=(_,c1,o1)=>{_.rotateX(Math.PI/2),g(o,_,c1,o1,-s/2-.02,0)},W=(_=0)=>{U(J5(4.6,4.3,.05).scale(1,.36,1),z.frame,_),U(L0(9,3,1.5,.06),z.black,_),U(L0(6.6,.8,.4,.1),z.frame,_)};if(a.ports){for(let[_,c1,o1=c1]of a.ports.bottom){let H=p((c1+o1)/2),M=o1-c1;if(_==="usb"&&W(H),_==="slot"&&(U(L0(M+.3,1.6,.8,.03),z.antenna,H),U(L0(M,1.3,.65,.06),z.black,H)),_==="hole"&&U(c2(.5,.04),z.black,H),_==="sim"){let N=P0(m3(M,3,1.5,2,10),[[[0,.03],[.1,.03]]]);U(N,z.seam,H),U(c2(.48,.05),z.black,p(o1-1.5))}}for(let _ of a.ports.top){let c1=c2(.45,.04);c1.rotateX(-Math.PI/2),g(o,c1,z.black,p(_),s/2,0)}}else{W();for(let _=0;_<6;_++)U(L0(1.3,1.3,.65,.05),z.black,-c*.17-_*2.4);for(let _=0;_<(a.brand==="Apple"?4:1);_++)U(L0(1.3,1.3,.65,.05),z.black,c*.17+_*2.4)}let J=new N0;J.rotation.y=Math.PI,o.add(J);let a1=S+.02,l1=m3(c,s,a.r,a.n,22);J.add(new i0(P0(l1,[W2(a1,l-.25,a1+.55,l+.12,5)],{cap:[a1+.55,l+.12]}),z.glass));let D=Math.max(a.bezel,a1+.6),z1=ho(a,t),w1=ht(new t2({map:z1,toneMapped:!1}),e),S1=new i0(P0(l1,[],{cap:[D,l+.15],w:c-3,h:s-3}),w1);J.add(S1);let F1=a.hole,$1=l+.17,$=new U2({color:"#020203",roughness:.15,clearcoat:1});if(F1.kind==="island")g(J,L0(F1.w,F1.h,F1.h/2,.03,{soft:.02,seg:14}),$,0,d(D+F1.y-1.4),$1);else if(F1.kind==="notch"){let _=a1+.6,c1=D+F1.h;g(J,L0(F1.w,c1-_,2.4,.03,{soft:.02}),$,0,d((_+c1)/2),$1)}else F1.kind==="drop"?(g(J,c2(F1.r+.7),$,0,d(D+1.9),$1),g(J,L0(6.4,2,.4,.02),$,0,d(D+.2),$1)):g(J,c2(F1.r),$,0,d(F1.y),$1);g(J,c2(F1.kind==="island"?1.5:1.05),z.lens,F1.kind==="island"?6.2:0,F1.kind==="island"?d(D+F1.y-1.4):d(F1.kind==="notch"?D+2:F1.kind==="drop"?D+1.9:F1.y),$1+.05),g(J,L0(11,.5,.25,.03),z.black,0,s/2-a1-.75,l+.12);let I=V+(a.seam??.04),A=a.unibody?P0(L,[W2(I-.05,r-.3,I+.2,r,5)],{cap:[I+.2,r],w:c,h:s}):P0(L,[W2(I,r-.3,I+.6,r+.12,6)],{cap:[I+.6,r+.12],w:c,h:s});if(u.add(new i0(A,z.back)),t.window&&a.window){let _=a.window,c1=f({color:t.window,metalness:.05,roughness:.42,clearcoat:.35,clearcoatRoughness:.4},1,!0);g(u,L0(_.w,_.h,_.r,.16,{n:2.6,soft:.14,seg:16}),c1,0,d(_.y*s),r-.02)}let C=r+(a.unibody?.16:.12);for(let _ of a.islands){if(_.mat==="tint"){let o1=Z2(t.rim),H=(t1,L1)=>{t1.beginPath(),t1.roundRect(L1,L1,_.w-2*L1,_.h-2*L1,_.r-L1)},M=S0(Math.round(_.w*16),Math.round(_.h*16),t1=>{t1.scale(16,16),t1.fillStyle=`#${o1.getHexString()}`,t1.fillRect(0,0,_.w,_.h),t1.lineWidth=.5,t1.strokeStyle="rgba(255,255,255,.45)",H(t1,.55),t1.stroke();for(let L1=0;L1<14;L1++)t1.fillStyle="rgba(8,14,22,.1)",H(t1,1+L1*.13),t1.fill();t1.fillStyle="#07080a",H(t1,_.inner),t1.fill(),t1.lineWidth=.14,t1.strokeStyle="rgba(255,255,255,.12)",H(t1,_.inner),t1.stroke()}),N=L0(_.w,_.h,_.r,_.up,{n:2,soft:.4,seg:28}),i1=N.attributes.position,u1=N.attributes.uv;for(let t1=0;t1<i1.count;t1++)u1.setXY(t1,i1.getX(t1)/_.w+.5,i1.getY(t1)/_.h+.5);g(u,N,f({map:M,metalness:.05,roughness:.14,clearcoat:1,clearcoatRoughness:.03},.9,!0),p(_.x),d(_.y),r+.06);continue}let c1=_.mat==="glass"?z.glass:_.mat==="frame"?z.frame:_.gloss?z.islandGloss:z.island;g(u,L0(_.w,_.h,_.r,_.up,{n:_.r*2>=Math.min(_.w,_.h)-.1?2:a.n,soft:_.soft??Math.min(.55,_.up*.6),seg:22}),c1,_.center?0:p(_.x),d(_.y),r+.06)}if(a.glyph){let _=f({color:"#ffffff",emissive:"#ffffff",emissiveIntensity:.35,roughness:.5});for(let[o1,H]of[[.35,1.15],[2.45,.9],[4.35,.55]])g(u,new V2(a.glyph.r-.75,a.glyph.r+.75,40,1,o1,H),_,p(a.glyph.x),d(a.glyph.y),C+.03);let c1=f({color:Z2(t.back).multiplyScalar(x?1.35:.93),roughness:.4,metalness:.2});g(u,L0(c*.4,s*.26,3,.05,{seg:6}),c1,-c*.22,-s*.17,C),g(u,L0(c*.34,s*.4,3,.05,{seg:6}),c1,c*.24,-s*.16,C),g(u,L0(c*.8,9,3,.05,{seg:6}),c1,0,-s*.42,C);for(let[o1,H]of[[-.4,.12],[.4,.12],[-.4,-.36],[.4,-.36]])g(u,c2(1.1),z.frame,o1*c,H*s,C+.06)}if(a.screws)for(let _ of[-1,1])g(u,c2(1.3),z.logo,_*(c/2-6),-s/2+6,C+.02);if(a.logo){let _=oo(a.logo,z.logo);_.position.set((a.logo.x?a.logo.x-.5:0)*c,d(a.logo.y*s),C+(a.glyph?.12:.03)),u.add(_)}if(a.marks){let _=S0(640,280,o1=>{let H=(i1,u1)=>{o1.lineWidth=u1,o1.globalCompositeOperation="source-over",o1.stroke(i1),o1.lineWidth=u1-7,o1.globalCompositeOperation="destination-out",o1.stroke(i1),o1.globalCompositeOperation="source-over"};o1.strokeStyle="#000";let M=new Path2D;M.arc(125,128,88,.95,5.33),H(M,32);let N=new Path2D;N.arc(318,128,88,.95,5.33),N.moveTo(234,128),N.lineTo(318,128),H(N,32),o1.lineWidth=4,o1.beginPath(),o1.moveTo(462,48),o1.lineTo(478,196),o1.lineTo(560,196),o1.lineTo(580,48),o1.closePath(),o1.moveTo(448,48),o1.lineTo(594,48),o1.moveTo(430,14),o1.lineTo(612,208),o1.moveTo(612,14),o1.lineTo(430,208),o1.rect(440,226,168,34),o1.moveTo(572,196),o1.arc(556,196,16,0,7),o1.stroke()}),c1=f({color:Z2(t.back).multiplyScalar(x?.35:.5),alphaMap:null,map:_,transparent:!0,roughness:.5});c1.userData.seeThrough=!0,c1.map=_,g(u,new p2(14.6,6.4),c1,.6,d(a.logo.y*s+13.7),C+.02)}let Q=new N0;(a.inside?u:o).add(Q);for(let _ of a.lenses.filter(c1=>c1.ring==="float")){let c1=p(_.x),o1=d(_.y),H=r+.12,M=.5,N=1.5,i1=m3(_.r*2,_.r*2,_.r,2,24),u1=_.r*.242,t1=(x1,k1)=>g(u,x1,k1,c1,o1,H);t1(new n3(_.r-.62,_.r-.62,M+.1,64,1,!0).rotateX(Math.PI/2).translate(0,0,M/2),z.lensGap),t1(P0(i1,[[[1.4,M],[.1,M]],[[.1,M],[0,M+.1]],[[0,M+.1],[0,M+N-.16]],W2(0,M+N-.16,.16,M+N,4)]),z.lensSide),t1(P0(i1,[[[.16,M+N],[.3,M+N-.02]],[[.3,M+N-.02],[u1-.12,M+N+.1]],W2(u1-.12,M+N+.1,u1,M+N-.02,3).map(([x1],k1)=>[x1,M+N+.1-.04*k1]),[[u1,M+N-.02],[u1,M+N-.4]]],{w:_.r*2,h:_.r*2}),z.lensTop),t1(et(_.r-u1+.02,M+N-.12),z.optic(h.eyes[_.eye]??h.eyes.main));let L1=new i0(new p2(_.r*3.1,_.r*3.1),new t2({map:h.soft,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8}));L1.material.userData.seeThrough=!0,L1.position.set(c1+.6,o1-.8,H+.02),L1.renderOrder=1,u.add(L1)}for(let _ of a.lenses.filter(c1=>c1.ring!=="float")){let c1=!a.islands.length&&_.up>0,o1=p(_.x),H=d(_.y),M=c1?r+.05:r+_.up+.05,N=c1?_.up+.4:_.up>1.4?.9:1.35;g(Q,J5(_.r,_.r-(_.ring==="black"?.55:.8),N,.3),_.ring==="black"?z.lensBlack:z.lensRing,o1,H,M),g(Q,et(_.r-.5),_.eye?z.optic(h.eyes[_.eye]):z.lens,o1,H,M+N-.3),!a.inside&&(g(m,L0(_.r*2.05,_.r*2.05,1.6,1,{soft:.3}),v({color:"#2b2e34",metalness:.7,roughness:.4}),o1,H,-l+2.4).scale.z=i-2.6,g(m,new n3(_.r*.96,_.r*.96,_.up+.6,40).rotateX(Math.PI/2),z.lensBlack,o1,H,r-.3+_.up/2))}for(let _ of a.dots){let c1=r+(_.up||0)+.2,o1=_.kind==="flash"?z.lamp:_.kind==="lidar"?z.lens:z.black;g(u,c2(_.r),o1,p(_.x),d(_.y),c1),_.up&&!a.islands.length?g(u,J5(_.r+.12,_.r-.4,_.up+.35,.2),a.lenses.some(H=>H.ring==="black")?z.lensBlack:z.lensRing,p(_.x),d(_.y),r+.05):_.r>1&&g(u,J5(_.r+.22,_.r-.05,.12,.05),z.frame,p(_.x),d(_.y),c1-.05)}let s1=so(a),q=-l+1.9,m1=r-.5-q,d1={tray:v({color:"#3b3f46",metalness:.75,roughness:.46}),pcb:v({map:h.pcb,metalness:.15,roughness:.55}),can:v({color:"#b9bdc4",metalness:.9,roughness:.32}),plastic:v({color:"#202226",roughness:.6}),copper:v({color:"#d98d55",metalness:.95,roughness:.3},.55),gold:v({color:"#e2b765",metalness:1,roughness:.3},.5),flex:v({color:"#c4722f",roughness:.45,metalness:.2},.8),smd:v({color:"#8a8175",metalness:.4,roughness:.5})};a.inside?ec[a.inside][0]({kind:a.inside,lenses:a.lenses,W:c,H:s,T:i,group:m,inside:v,tray:(_,c1)=>m.add(new i0(P0(L,[],{cap:[1.8,c1],w:c,h:s}),_))}):T();function T(){m.add(new i0(P0(L,[],{cap:[1.8,q]}),d1.tray));let _=(g1,b1,H1,{z:B=q,rad:f1=1,soft:A1=.25,n:R1=2}={})=>g(m,L0(g1.w,g1.h,f1,b1,{soft:A1,n:R1}),H1,p(g1.x),d(g1.y),B),c1=m1*.42,o1=q+c1;s1.boards.forEach(g1=>{if(g1.w<3||g1.h<3)return;let H1=_(g1,c1,d1.pcb,{rad:1.6}).geometry.attributes.uv;for(let B=0;B<H1.count;B++)H1.setXY(B,H1.getX(B)*g1.w/34,H1.getY(B)*g1.h/34)});let H=[s1.soc,s1.memory,s1.modem],M=(g1,b1,H1)=>H.some(B=>Math.abs(g1-B.x)<B.w/2+H1&&Math.abs(b1-B.y)<B.h/2+H1),N=[],i1=11,u1=()=>(i1=i1*16807%2147483647)/2147483647;for(let g1 of s1.boards){let b1=Math.min(160,Math.round(g1.w*g1.h/5));for(let H1=0;H1<b1;H1++){let B=g1.x-g1.w/2+1.6+Math.round(u1()*(g1.w-3.2)/1.5)*1.5,f1=g1.y-g1.h/2+1.6+Math.round(u1()*(g1.h-3.2)/1.5)*1.5;M(B,f1,1.5)||N.push([B,f1,.5+u1()*.7,u1()>.5])}}let t1=new S3(new e2(1,1,1),d1.smd,N.length),L1=new m0,x1=new J1;N.forEach(([g1,b1,H1,B],f1)=>{L1.makeScale(B?H1:H1*1.8,B?H1*1.8:H1,.5+H1*.4).setPosition(p(g1),d(b1),o1+.25),t1.setMatrixAt(f1,L1),t1.setColorAt(f1,x1.set(["#b0a390","#3a3c40","#d8d2c6","#6d5a45"][f1%4]))}),m.add(t1);let k1=Math.min(1.5,m1-c1-.3),Z1=(g1,b1)=>{_({...g1,w:g1.w+2.2,h:g1.h+2.2},k1*.45,d1.can,{z:o1,rad:.8}),_(g1,k1,v({map:b1,roughness:.38,metalness:.25}),{z:o1,rad:.7,soft:.15})};Z1(s1.soc,h.soc),Z1(s1.memory,h.ram),Z1(s1.modem,h.rf);let M1=m1*.84;for(let g1 of[s1.battery,s1.battery2]){if(!g1)continue;let b1=g1===s1.battery;_(g1,M1,v({map:b1?lo(g1.w,g1.h):null,color:b1?"#ffffff":"#1d1f23",roughness:.5,metalness:.15}),{rad:1.8,soft:.5}),b1&&_({x:g1.x,y:g1.y-g1.h/2+2.6,w:g1.w-3,h:3.6},.12,d1.gold,{z:q+M1,rad:.5,soft:.05})}if(a.wireless&&a.layout!=="side"){let g1=d(s1.battery.y),b1=q+M1+.16,H1=Math.min(21.5,s1.battery.w/2-6,s1.battery.h/2-7);for(let B=H1-7.6;B<=H1;B+=.95)g(m,new V2(B,B+.68,72),d1.copper,0,g1,b1);if(a.magsafe){let B=d1.can,f1=H1+4.2;for(let A1=0;A1<18;A1++)g(m,new V2(f1-1.5,f1+1.3,6,1,A1/18*Math.PI*2,.31),B,0,g1,b1)}}{let b1=_(s1.subboard,c1,d1.pcb,{rad:a.r-3}).geometry.attributes.uv;for(let H1=0;H1<b1.count;H1++)b1.setXY(H1,b1.getX(H1)*2,b1.getY(H1)*.6+.3)}_(s1.port,m1*.72,d1.can,{rad:1.4,soft:.6}),_({...s1.port,y:s1.port.y-5.6,w:9,h:1.8},m1*.6,d1.gold,{rad:.3}),_(s1.speaker,m1*.8,d1.plastic,{rad:1.6,soft:.5}),g(m,L0(s1.speaker.w-5,s1.speaker.h-6,1,.12),v({map:h.holes,roughness:.6}),p(s1.speaker.x),d(s1.speaker.y),q+m1*.8),_(s1.motor,m1*.78,d1.can,{rad:1.6,soft:.5});let _1=(g1,b1,H1,B,f1,A1)=>{_({x:g1,y:(b1+H1)/2,w:B,h:H1-b1},.14,A1,{z:f1,rad:.4,soft:.05});for(let R1 of[b1+1,H1-1])_({x:g1,y:R1,w:B+2.4,h:2.8},.5,d1.plastic,{z:f1-.05,rad:.4,soft:.1})},G1=s1.battery;a.layout==="side"?_1(c*.61,s*.585,s-21,2.6,q+M1+.05,d1.flex):(_1(c*.14,G1.y-G1.h/2-4,s-21,3,q+M1+.05,d1.flex),_1(c*.86,G1.y-G1.h/2-4,s-21,1.8,q+M1+.05,d1.plastic));for(let g1 of[...s1.boards,s1.subboard])for(let[b1,H1]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let B=g1.x+b1*(g1.w/2-2),f1=g1.y+H1*(g1.h/2-2);M(B,f1,1.2)||g(m,c2(.95),d1.can,p(B),d(f1),o1+.75)}}let O={},G=[],K=new t2({visible:!1});for(let _ of["battery","soc","memory","modem","camera","port","speaker"]){let c1=s1[_];O[_]={x:p(c1.x),y:d(c1.y),z:r-.3,w:c1.w,h:c1.h};let o1=g(m,new p2(Math.max(c1.w,11),Math.max(c1.h,11)),K,p(c1.x),d(c1.y),_==="battery"?r:r+.6);o1.userData.part=_,G.push(o1)}{let _=[...a.lenses].sort((c1,o1)=>c1.x-o1.x||o1.y-c1.y)[0];O.camera.tip={x:p(_.x),y:d(_.y),w:_.r*2}}return O.display={x:0,y:s*.18,z:-l-.2,w:c-4,h:s-4},S1.userData.part="display",G.push(S1),{root:n,shell:o,exterior:u,internals:m,lay:s1,anchors:O,targets:G,screen:S1,size:{W:c,H:s,T:i},dispose(){let _=new Set([...Object.values(e6),...Object.values(e6.eyes)]);n.traverse(c1=>{c1.isMesh&&(c1.userData.keepGeo||c1.geometry.dispose(),c1.material.map&&!_.has(c1.material.map)&&!c1.material.map.userData.keep&&c1.material.map.dispose(),c1.material.dispose(),c1.isInstancedMesh&&c1.dispose())})}}}var a4=[{id:"battery",name:"Batterij",cool:18,warm:38,hot:44,what:"Slijt het snelst van warmte. Onder de 38° blijft hij het langst goed."},{id:"soc",name:"Processor",cool:22,warm:58,hot:75,what:"Rekent alles uit en maakt de meeste warmte. Bij te veel hitte gaat hij vanzelf langzamer werken."},{id:"memory",name:"Geheugen",cool:22,warm:52,hot:68,what:"Zit tegen de processor aan en warmt daardoor mee op."},{id:"modem",name:"Modem",cool:22,warm:50,hot:65,what:"Regelt 4G, 5G en wifi. Wordt warm bij slecht bereik of als je een hotspot deelt."},{id:"camera",name:"Camera’s",cool:20,warm:44,hot:55,what:"Worden warm bij lang filmen, vooral in 4K."},{id:"display",name:"Scherm",cool:20,warm:40,hot:47,what:"Geeft warmte af als de helderheid hoog staat. Dit is de kant die je voelt."},{id:"port",name:"Laadpoort",cool:20,warm:42,hot:52,what:"Warmt op tijdens snelladen. Haal de kabel los als hij echt heet wordt."},{id:"speaker",name:"Luidspreker",cool:20,warm:42,hot:52,what:"Blijft meestal koel en volgt de temperatuur van de behuizing."}],cc=a=>a4.find(t=>t.id===a),u8=[{id:"cool",name:"Koel"},{id:"fine",name:"Prettig"},{id:"warm",name:"Warm"},{id:"hot",name:"Te heet"}],a6=(a,t,e)=>a+(t-a)*e,i2=(a,t=0,e=1)=>Math.min(e,Math.max(t,a));function uo(a,t){let{cool:e,warm:c,hot:s}=a;return t<=e?i2(a6(.2,0,(e-t)/15)):t<=c?a6(.2,.6,(t-e)/(c-e)):t<=s?a6(.6,.85,(t-c)/(s-c)):i2(a6(.85,1,(t-s)/12))}function mo(a){return a<.2?u8[0]:a<.6?u8[1]:a<.85?u8[2]:u8[3]}var m8=[[0,43,86,245],[.2,31,155,242],[.38,24,196,192],[.5,111,214,156],[.6,255,194,61],[.72,255,134,34],[.85,247,56,36],[1,201,15,58]];function ut(a){let t=i2(a),e=1;for(;e<m8.length-1&&t>m8[e][0];)e++;let c=m8[e-1],s=m8[e],i=i2((t-c[0])/(s[0]-c[0]));return[1,2,3].map(l=>Math.round(a6(c[l],s[l],i)))}var q4=a=>`rgb(${ut(a).join(" ")})`;function sc(a){let t=Number(a);return Number.isFinite(t)?(Math.abs(t)>=1e3?t/=1e3:Math.abs(t)>=200&&(t/=10),t>5&&t<130?t:null):null}var po={0:"soc",1:"soc",2:"battery",4:"port",5:"modem",9:"soc",10:"soc",11:"display",12:"modem",13:"soc",14:"modem",15:"camera",17:"speaker"};function go(a){let t={};if(!a)return t;let e=a.indexOf("Current temperatures from HAL"),c=s=>{let i={};for(let l of s.matchAll(/\bTemperature\{mValue=(-?[\d.]+),\s*mType=(\d+)/g)){let r=po[l[2]],h=sc(l[1]);r&&h!==null&&(i[r]=Math.max(i[r]??-1/0,h))}return i};return Object.assign(t,c(e>=0?a.slice(0,e):a)),e>=0&&Object.assign(t,c(a.slice(e))),t}var vo=[[/batt|^bms/i,"battery"],[/usb|conn[-_]?therm|charg|chg/i,"port"],[/cam[-_]|camera|flash/i,"camera"],[/modem|mdm|[-_]?pa[-_]?therm|rf[-_]?pa|wifi|wlan|^mtktspa|^mtktswmt/i,"modem"],[/cpu|gpu|soc|^tsens|^big|^little|^mid$|^g3d|apc|npu|tpu/i,"soc"],[/disp|lcd|panel/i,"display"],[/ddr|dram|ufs|nand/i,"memory"],[/spk|speaker/i,"speaker"]];function fo(a){var e;let t={};for(let{type:c,temp:s}of a||[]){let i=(e=vo.find(([r])=>r.test(c)))==null?void 0:e[1],l=sc(s);i&&l!==null&&(t[i]=Math.max(t[i]??-1/0,l))}return t}function mt(a){let t=(a||[]).filter(e=>e.max>e.min&&e.cur>0);return t.length?t.reduce((e,c)=>e+i2((c.cur-c.min)/(c.max-c.min)),0)/t.length:null}function ic(a){let t=(a==null?void 0:a.battery)||{},e={...fo(a==null?void 0:a.zones),...go(a==null?void 0:a.thermal)};if(Number.isFinite(t.temp)&&t.temp>-40&&t.temp<110&&(e.battery=t.temp),e.battery===void 0)return null;let c=e.battery,s=a.load??mt(a.cores)??.25,i=Number.isFinite(a.headroom)?i2((a.headroom-.6)/.4,0,1.5):0,l=t.charging?i2(Math.abs(t.current||1500)/1e3,.3,6):0,r=i2(a.brightness??.4),h=e.soc??c+3+14*s+9*i,n=Math.max(0,h-c),o={battery:c,soc:h,memory:c+n*.68,modem:c+1.2+n*.34,camera:c-.6+n*.2,display:c-2.2+r*3.6+n*.08,port:c-1.4+(t.wireless?.6:l*1.5),speaker:c-1.8};return a4.map(u=>{let m=e[u.id]!==void 0,p=m?e[u.id]:o[u.id],d=uo(u,p);return{...u,temp:p,measured:m,level:d,state:mo(d)}})}var lc=a=>a.reduce((t,e)=>e.level>t.level?e:t),zo=new Intl.NumberFormat("nl-NL",{minimumFractionDigits:1,maximumFractionDigits:1}),c6=(a,t=!0)=>t?zo.format(a):String(Math.round(a));var W4={yaw:-.22,pitch:.08},s6=48,p8=96,g8=class{constructor(t,{onFrame:e,onPick:c,onSlow:s,reducedMotion:i=!1,ground:l=!1}={}){this.canvas=t,this.onFrame=e,this.onPick=c,this.onSlow=s,this.slow=0,this.settled=1/0,this.calm=i,this.renderer=new a8({canvas:t,antialias:!0,alpha:!0,powerPreference:"low-power"}),this.renderer.toneMapping=g7,this.renderer.toneMappingExposure=1.02,this.scene=new L4,this.camera=new I0(20,1,50,2e3),this.scene.environment=this.studio(l);let r=new E4("#fffaf2",1.5);r.position.set(-120,160,260);let h=new E4("#e4efff",.7);h.position.set(180,40,120),this.scene.add(r,h),this.pivot=new N0,this.scene.add(this.pivot),l&&this.shade();let n=new Uint8Array(s6*p8*4).fill(255);this.heatTex=new S4(n,s6,p8,a2),this.heatTex.colorSpace=V0,this.heatTex.magFilter=this.heatTex.minFilter=u2,this.shared={uHeat:{value:this.heatTex},uInside:{value:1},uOutside:{value:0},uToPhone:{value:new m0},uSize:{value:new p1(72,150)}},this.now={yaw:W4.yaw,pitch:W4.pitch,open:0,heat:0,zoom:1},this.to={...this.now},this.levels={},this.shown={},this.selected=null,this.marker=null,this.controls(),new ResizeObserver(()=>this.resize()).observe(t.parentElement),this.resize()}studio(t){let e=new L4,c=(l,r,h,n,o,u,m="#ffffff")=>{let p=new i0(new p2(l,r),new t2({color:new J1(m).multiplyScalar(u),side:v2}));p.position.set(h,n,o),p.lookAt(0,0,0),e.add(p)};e.add(new i0(new P5(50,32,16),new t2({color:new J1("#8b9298").multiplyScalar(.62),side:R0}))),c(12,34,-26,6,12,5.5),c(5,36,27,0,8,6.5),c(34,12,0,30,8,4.5),c(12,26,26,6,-20,4),c(12,26,-24,0,-24,4),c(40,10,0,-30,4,.9,"#cfd6dc"),c(3,26,-9,8,34,2.4),t&&c(90,90,0,0,-36,.95,"#2297d7");let s=new I4(this.renderer),i=s.fromScene(e,.012).texture;return s.dispose(),i}shade(){let t=c=>S0(256,512,(s,i,l)=>{s.shadowColor="#000",s.shadowBlur=c*2,s.shadowOffsetX=2*i,s.beginPath(),s.roundRect(64-2*i,128,i-128,l-256,18),s.fill()}),e=(c,s)=>{let i=new i0(new p2(2,2),new t2({map:t(c),color:"#03254a",transparent:!0,opacity:s,depthWrite:!1,toneMapped:!1}));return i.matrixAutoUpdate=!1,i.renderOrder=-2,this.scene.add(i),i};this.shades=[e(40,.42),e(13,.5)]}castShade(){let{W:t,H:e,T:c}=this.phone.size,s=this.pivot.updateMatrix()??this.pivot.matrix.elements,i=(Math.abs(s[2])*t+Math.abs(s[6])*e+Math.abs(s[10])*c)/2+.4;for(let[l,[r,h]]of[[.2,-.28],[.55,-.7]].entries()){let n=[s[0]+r*s[2],s[1]+h*s[2]],o=[s[4]+r*s[6],s[5]+h*s[6]],u=Math.hypot(...n),m=Math.max(1,c*.8/(u*t));this.shades[l].matrix.set(n[0]*t*m,o[0]*e,0,r*i,n[1]*t*m,o[1]*e,0,h*i,0,0,1,-i,0,0,0,1)}}setPhone(t,e,{keepPose:c=!0}={}){this.phone&&(this.pivot.remove(this.phone.root),this.phone.dispose(),this.marker=null),this.phone=ac(t,e,this.shared),this.slow=0,this.settled=performance.now()+3500,this.pivot.add(this.phone.root);let{W:s,H:i}=this.phone.size;this.shared.uSize.value.set(s,i),c||(Object.assign(this.now,W4),Object.assign(this.to,W4)),this.fade=[];let l=new Set;this.phone.exterior.traverse(n=>{n.isMesh&&!l.has(n.material)&&(l.add(n.material),this.fade.push(n))});let r=new Set;this.phone.shell.traverse(n=>n.isMesh&&r.add(n.material));let h=new Map;this.phone.exterior.traverse(n=>{if(!(!n.isMesh||!r.has(n.material))){if(!h.has(n.material)){let o=n.material,u=o.clone();u.onBeforeCompile=o.onBeforeCompile,u.customProgramCacheKey=o.customProgramCacheKey,h.set(o,u)}n.material=h.get(n.material)}}),this.fadeMats=new Set,this.phone.exterior.traverse(n=>n.isMesh&&this.fadeMats.add(n.material)),this.resize(),this.paintHeat(),this.mark()}setView(t,e=!1){this.view=t,this.to.open=t==="inside"?1:0,this.to.heat=t==="heat"?1:0,t==="inside"&&!this.facingBack()&&this.face("back"),(e||this.calm)&&Object.assign(this.now,{open:this.to.open,heat:this.to.heat}),this.kick()}facingBack(){return Math.cos(this.to.yaw)>0}face(t){let e=Math.round(this.to.yaw/(Math.PI*2))*Math.PI*2;this.to.yaw=e+(t==="front"?Math.PI+.34:W4.yaw),this.to.pitch=W4.pitch,this.calm&&Object.assign(this.now,{yaw:this.to.yaw,pitch:this.to.pitch}),this.kick()}flip(){return this.face(this.facingBack()?"front":"back"),this.facingBack()}setHeat(t){for(let e of t)this.levels[e.id]=e.level;(this.calm||!Object.keys(this.shown).length)&&(Object.assign(this.shown,this.levels),this.paintHeat()),this.kick()}paintHeat(){if(!this.phone||!Object.keys(this.shown).length)return;let{W:t,H:e}=this.phone.size,c=this.phone.lay,s=this.heatTex.image.data,i=[],l=(n,o,u,m=1)=>n&&o!==void 0&&i.push([n.x,n.y,n.w/2,n.h/2,o,2*u*u,m]),r=this.shown;l(c.battery,r.battery,9),l(c.battery2,r.battery,6),l(c.soc,r.soc,7.5,1.7),l(c.memory,r.memory,6,1.2),l(c.modem,r.modem,6,1.1),l(c.camera,r.camera,6),l(c.port,r.port,3.4,1.1),l(c.speaker,r.speaker,5),l(c.motor,r.speaker,5);let h=Math.max(0,(r.battery??.3)-.09);for(let n=0;n<p8;n++)for(let o=0;o<s6;o++){let u=(o+.5)/s6*t,m=(1-(n+.5)/p8)*e,p=h*.09,d=.09;for(let[g,x,b,z,L,S,V]of i){let F=Math.max(0,Math.abs(u-g)-b),w=Math.max(0,Math.abs(m-x)-z),y=Math.exp(-(F*F+w*w)/S)*V;p+=L*y,d+=y}let f=ut(p/d),v=(n*s6+o)*4;s[v]=f[0],s[v+1]=f[1],s[v+2]=f[2],s[v+3]=i2(p/d)*255}this.heatTex.needsUpdate=!0}select(t){this.selected=t,this.mark(),this.kick()}mark(){if(!this.phone)return;this.marker&&(this.marker.removeFromParent(),this.marker.geometry.dispose(),this.marker.material.dispose(),this.marker=null);let t=this.phone.anchors[this.selected];if(!t||this.selected==="display")return;let e=m3(t.w+3.4,t.h+3.4,2.6,2,8),c=P0(e,[[[0,0],[.75,0]]]);this.marker=new i0(c,new t2({color:"#ffffff",side:v2,transparent:!0,depthTest:!1,toneMapped:!1})),this.marker.position.set(t.x,t.y,t.z+1.2),this.marker.renderOrder=10,this.phone.root.add(this.marker)}controls(){let t=this.canvas,e=t.parentElement,c=null,s=0,i=null;e.addEventListener("pointerdown",r=>{c||(c=[r.clientX,r.clientY],s=0,i=r.pointerId)}),e.addEventListener("pointermove",r=>{if(!c||r.pointerId!==i)return;s>=7&&!e.hasPointerCapture(i)&&e.setPointerCapture(i);let h=r.clientX-c[0],n=r.clientY-c[1];c=[r.clientX,r.clientY],s+=Math.abs(h)+Math.abs(n),this.to.yaw+=h*.0095,this.to.pitch=i2(this.to.pitch+n*.005,-.6,.6),this.kick()});let l=r=>{r.pointerId===i&&(c&&s<7&&r.type==="pointerup"&&r.target===t&&this.pick(r),c=null)};e.addEventListener("pointerup",l),e.addEventListener("pointercancel",l),e.addEventListener("pointerleave",l),t.addEventListener("keydown",r=>{let h={ArrowLeft:[-.25,0],ArrowRight:[.25,0],ArrowUp:[0,-.12],ArrowDown:[0,.12]}[r.key];h&&(r.preventDefault(),this.to.yaw+=h[0],this.to.pitch=i2(this.to.pitch+h[1],-.6,.6),this.kick())})}pick(t){var l;if(!this.phone||this.view==="outside")return;let e=this.canvas.getBoundingClientRect(),c=new N5;c.setFromCamera(new p1((t.clientX-e.left)/e.width*2-1,1-(t.clientY-e.top)/e.height*2),this.camera);let s=Math.cos(this.now.yaw)>0,i=c.intersectObjects(this.phone.targets.filter(r=>r.userData.part==="display"!==s),!1)[0];(l=this.onPick)==null||l.call(this,i?i.object.userData.part:null)}resize(){var o;let t=this.canvas.parentElement,e=t.clientWidth,c=t.clientHeight;if(!e||!c)return;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2.5)),this.renderer.setSize(e,c,!1),this.camera.aspect=e/c;let{W:s,H:i}=((o=this.phone)==null?void 0:o.size)||{W:74,H:158},l=Math.tan(this.camera.fov*Math.PI/360),r=this.margin??{top:0,bottom:0,left:0,right:0},h=Math.max(.2,(c-r.top-r.bottom)/c),n=Math.max(.2,(e-r.left-r.right)/e);this.dist=Math.max(i*(this.shades?1.06:1.045)/2/l/h,s*(this.shades?1.34:1.16)/2/l/this.camera.aspect/n)+8,this.camera.position.set(0,0,this.dist),this.camera.setViewOffset(e,c,(r.right-r.left)/2,(r.bottom-r.top)/2,e,c),this.camera.updateProjectionMatrix(),this.kick(!0)}scale(){var e;let t=this.canvas.parentElement.clientHeight;return(((e=this.phone)==null?void 0:e.size.H)??150)/(2*Math.tan(this.camera.fov*Math.PI/360)*this.dist)*t}kick(t=!1){if(t&&this.draw(),this.raf)return;let e=performance.now(),c=s=>{let i=s-e,l=Math.min(.05,i/1e3);e=s,s>this.settled&&(this.slow=i>40&&i<400?this.slow+i:Math.max(0,this.slow-20)),this.slow>900&&this.onSlow&&(this.onSlow(),this.onSlow=null);let r=this.tick(l);this.draw(),this.raf=r?requestAnimationFrame(c):0};this.raf=requestAnimationFrame(c)}tick(t){let e=!1,c=(i,l)=>{let r=this.to[i]-this.now[i];if(Math.abs(r)<6e-4){this.now[i]=this.to[i];return}this.now[i]+=r*(1-Math.exp(-t*l)),e=!0};c("yaw",9),c("pitch",9),c("open",4.2),c("heat",5);let s=!1;for(let i in this.levels){let l=this.levels[i]-(this.shown[i]??0);Math.abs(l)<.003||(this.shown[i]+=l*(1-Math.exp(-t*3)),s=e=!0)}return s&&this.paintHeat(),e}draw(){var r;let t=this.phone;if(!t)return;let{yaw:e,pitch:c,open:s,heat:i}=this.now;this.pivot.rotation.set(c,e,0),t.exterior.position.z=s*s*46;let l=i2(1-s*1.25);t.exterior.visible=l>.01;for(let h of this.fadeMats){let n=l<.995||!!h.userData.seeThrough;h.transparent!==n&&(h.transparent=n,h.needsUpdate=!0),h.opacity=l,h.depthWrite=!h.polygonOffset&&(!n||l>.5)}t.internals.visible=s>.002,this.shared.uInside.value=i2(s*1.6-.6),this.shared.uOutside.value=Math.max(i,0),this.marker&&(this.marker.visible=Math.max(s,i)>.6&&Math.cos(e)>.15),this.shades&&this.castShade(),this.scene.updateMatrixWorld(!0),this.shared.uToPhone.value.copy(t.root.matrixWorld).invert(),this.renderer.render(this.scene,this.camera),(r=this.onFrame)==null||r.call(this)}where(t){var h;let e=(h=this.phone)==null?void 0:h.anchors[t];if(!e)return null;let c=new j(e.x,e.y,e.z),{W:s,H:i,T:l}=this.phone.size;t==="display"&&c.set(Math.cos(this.now.yaw)>0?s/2:0,Math.cos(this.now.yaw)>0?-i*.06:0,-l/2),c.applyMatrix4(this.phone.root.matrixWorld).project(this.camera);let r=this.canvas.parentElement;return{x:(c.x*.5+.5)*r.clientWidth,y:(.5-c.y*.5)*r.clientHeight}}get backness(){return Math.cos(this.now.yaw)}snapshot(t="image/webp",e=.9){return this.draw(),this.canvas.toDataURL(t,e)}};var I1=(a,t,e,c=0,s="metal")=>({x:a,y:t,r:e,up:c,ring:s}),a0=(a,t,e,c="flash",s=0)=>({x:a,y:t,r:e,kind:c,up:s}),h1=(a,t,e,c={})=>({name:a,back:t,frame:e,...c}),d2={n:2.3,edge:.7,bezel:1.6,finish:"matte",layout:"left",wireless:!0,hole:{kind:"punch",r:1.8,y:4.6},islands:[],lenses:[],dots:[],buttons:[{side:"right",y:.255,len:20},{side:"right",y:.375,len:11}]},dc={icon:"samsung",w:19,y:.86},ft={...d2,brand:"Samsung",size:[70.5,146.9,7.2],r:9,n:2,edge:.6,edgeB:.95,seam:.17,bezel:2.2,logo:{icon:"samsung",w:24,y:.7895,mirror:!0},marks:!0,wall:"s25",inside:"s25",lenses:[["wide",12.45],["main",28.55],["tele",44.6]].map(([a,t])=>({...I1(12.55,t,7.28,0,"float"),eye:a})),dots:[a0(26.7,20.6,2.25)],hole:{kind:"punch",r:1.75,y:5.7},buttons:[{side:"right",y:.25,len:20.3,w:2.54,z:-.25},{side:"right",y:.4203,len:11.3,w:2.54,z:-.25}],antennas:{left:[12.6,134.3],right:[12.6,134.3],top:[44.4],bottom:[10,60.6]},ports:{bottom:[["slot",13.4,24],["usb",35.25],["hole",42],["sim",44.7,59.2]],top:[20,23.1]}},i6={...ft,size:[75.8,158.4,7.3],inside:"s25plus",logo:{icon:"samsung",w:23.7,y:.804,mirror:!0},lenses:[["wide",13.1],["main",30],["tele",47]].map(([a,t])=>({...I1(13.05,t,7.65,0,"float"),eye:a})),dots:[a0(27.8,21.4,2.25)],buttons:[{side:"right",y:.2424,len:20.2,w:2.54,z:-.25},{side:"right",y:.3997,len:11.2,w:2.54,z:-.25}],antennas:{left:[12.9,145.3],right:[12.9,145.3],top:[47],bottom:[12.7,63.1]},ports:{bottom:[["slot",16,26.6],["usb",37.9],["hole",44.7],["sim",47.4,61.9]],top:[21.6,24.7]}},rc={...d2,brand:"Samsung",logo:dc,size:[71.7,149.6,7.2],r:10.4,islands:[{x:12.9,y:29.4,w:18,h:50.4,r:9,up:1.1,mat:"body"}],lenses:[I1(12.9,13.4,6.4,1.1),I1(12.9,29.4,6.4,1.1),I1(12.9,45.4,6.4,1.1)],dots:[a0(27,21.3,2.3)]},f8=(a,t,e,c,...s)=>s.map((i,l)=>({...I1(a,i,t,e,c),eye:["wide","main","tele"][l]})),z8=(a,t,e,c)=>[{side:"right",y:a,len:t,w:2.5,z:-.2},{side:"right",y:e,len:c,w:2.5,z:-.2}],pt={...ft,size:[70.6,147,7.6],wall:null,inside:null,marks:!1,seam:0,lenses:f8(12.5,6.83,1.5,"metal",12.7,28.6,44.8),dots:[a0(26.2,20.7,2.2)],hole:{kind:"punch",r:1.7,y:5.8},buttons:z8(.249,19.2,.42,10.6),antennas:{left:[12.7,134.3],right:[12.7,134.3],top:[44.4],bottom:[12.5,60.9]}},vt={...d2,brand:"Samsung",size:[77.6,162.8,8.2],r:7.2,n:2,bezel:2,edge:.6,edgeB:.95,logo:{icon:"samsung",w:23.6,y:.8097,mirror:!0},hole:{kind:"punch",r:1.7,y:6},lenses:[...f8(14.2,8.2,0,"float",14.3,32.6,50.8),{...I1(30.9,32.4,4.9,1.1,"black"),eye:"tele"}],dots:[a0(30.9,14.3,4.9,"sensor",1.1),a0(30.9,23.4,1.65)],buttons:z8(.256,20.6,.4145,11.3),antennas:{left:[14.2,148.5],right:[14.2,148.5],top:[48],bottom:[12.3,64]}},nc={...vt,size:[79,162.3,8.6],r:2.2,edge:1.3,edgeB:1.3,bezel:3.2,logo:{icon:"samsung",w:23.8,y:.809,mirror:!0},hole:{kind:"punch",r:1.7,y:6.2},lenses:[...f8(14.9,7.8,1.5,"metal",13.9,32.1,50.4),{...I1(31.7,32.1,4.75,1.1),eye:"tele"}],dots:[a0(31.7,13.9,4.75,"sensor",1.1),a0(31.7,23.1,2)],buttons:z8(.255,20.3,.413,10.8),antennas:{left:[13.9,148.5],right:[13.9,148.5],top:[48],bottom:[13.8,62]}},d8={...d2,brand:"Samsung",logo:dc,wireless:!1,bezel:2.2,r:10,finish:"gloss",keyIsland:!0},bo={...d8,size:[76.8,161.5,6.9],r:10,n:2,edge:.55,edgeB:.8,seam:.2,bezel:2.6,inside:"a57",wall:"a57",marks:!0,logo:{icon:"samsung",w:23.7,y:.808,tint:.84},islands:[{x:14.83,y:29.05,w:20.75,h:49.3,r:10.37,up:1.6,mat:"tint",inner:2.9}],lenses:[["wide",14.9],["main",29.1],["tele",43.3]].map(([a,t])=>({...I1(14.75,t,6.58,1.6,"black"),eye:a})),dots:[a0(30.76,21.96,2.1)],hole:{kind:"punch",r:1.85,y:6.1},keyIsland:{y:47.05,len:52.3,w:5.4,up:.5},buttons:[{side:"right",y:.2211,len:20.6,w:2.75},{side:"right",y:.3833,len:13.8,w:2.75}],antennas:{left:[12.9],right:[12.9,148.4],top:[50],bottom:[12.8,63.7]},ports:{bottom:[["slot",13.8,25],["usb",38.4],["hole",46.4],["sim",48.1,62.8]],top:[17.6,21.4]}},zt={icon:"google",w:10.5,y:.5},bt=[{side:"right",y:.3,len:10},{side:"right",y:.425,len:20}],r6=(a,t,e)=>({layout:"bar",islands:[{x:0,y:27,w:a,h:25,r:12.5,up:2.2,mat:"frame",center:!0},{x:0,y:27,w:a-3.4,h:21.6,r:10.8,up:2.6,mat:"glass",center:!0}],lenses:t.map(([c,s])=>I1(c,27,s,2.6,"black")),dots:e.map(([c,s,i,l])=>a0(c,s,i,l,2.6))}),l6={...d2,brand:"Google",size:[72,152.8,8.6],r:11.6,logo:zt,buttons:bt,polish:!0,bezel:1.4,...r6(63,[[15.6,6.6],[30.6,6.6],[44,5]],[[55,23,2.2,"flash"],[55,31,2,"sensor"]])},fc={...l6,polish:!1,finish:"gloss",bezel:1.7,...r6(63,[[15.6,6.6],[30.6,6.2],[43.6,4.6]],[[54.6,27,2.3,"flash"]])},Mo={...fc,size:[72,152.8,8.5],...r6(63,[[17,6.6],[36,6.6]],[[53,27,2.3,"flash"]])},hc={...d2,brand:"Google",size:[70.8,150.5,8.9],r:12.6,edge:1.9,logo:zt,buttons:bt,finish:"gloss",layout:"bar",bezel:2,islands:[{x:0,y:27,w:70.4,h:24,r:2.4,up:1.8,mat:"frame",center:!0},{x:24.5,y:27,w:36,h:17.6,r:8.8,up:2.1,mat:"glass"}],lenses:[I1(15.6,27,6,2.1,"black"),I1(33.4,27,6,2.1,"black")],dots:[a0(52,27,2.6,"flash",1.8)]},xo={...d2,brand:"Google",size:[73.3,154.7,8.9],r:11.8,logo:zt,buttons:bt,bezel:2.4,layout:"bar",islands:[{x:22.5,y:18.6,w:34,h:15.4,r:7.7,up:.5,mat:"glass"}],lenses:[I1(14.2,18.6,5.6,.5,"black"),I1(30.6,18.6,5.2,.5,"black")],dots:[a0(46,18.6,2.3)]},zc={icon:"apple",w:12.6,y:.5},Mt=[{side:"left",y:.31,len:9},{side:"left",y:.4,len:9},{side:"left",y:.225,len:5.4},{side:"right",y:.34,len:17},{side:"right",y:.585,len:15,flush:!0}],n6={...d2,brand:"Apple",n:2.7,edge:1.1,logo:zc,buttons:Mt,finish:"matte",hole:{kind:"island",w:19.6,h:5.6,y:6.2},bezel:1.5,layout:"side",magsafe:!0},bc=a=>({islands:[{x:21.4*a,y:21.4*a,w:38.6*a,h:38.6*a,r:10.6*a,up:1.6,mat:"body",gloss:!0}],lenses:[I1(12.6*a,12.6*a,7.8*a,1.6),I1(12.6*a,30.4*a,7.8*a,1.6),I1(30.8*a,21.5*a,7.8*a,1.6)],dots:[a0(31*a,8.6*a,2.6*a,"flash",1.6),a0(31*a,34.6*a,2.6*a,"lidar",1.6),a0(21.6*a,21.5*a,.6,"mic",1.6)]}),oc={...n6,size:[71.9,150,8.75],r:13.4,edge:1.9,layout:"left",unibody:!0,bezel:1.3,logo:{...zc,y:.615},window:{x:0,y:.625,w:59,h:97,r:10,center:!0},islands:[{x:0,y:22.4,w:69.6,h:41,r:12.6,up:3,mat:"body",center:!0,soft:1.9}],lenses:[I1(13.8,13,8,3),I1(13.8,31.6,8,3),I1(31.8,22.3,8,3)],dots:[a0(60,12.4,2.7,"flash",3),a0(60,32.4,2.7,"lidar",3),a0(60,22.4,.7,"mic",3)]},uc={...n6,size:[71.6,147.6,7.8],r:12.6,islands:[{x:13.4,y:22.6,w:18.4,h:37.6,r:9.2,up:1.5,mat:"body",gloss:!0}],lenses:[I1(13.4,13.4,7.4,1.5),I1(13.4,31.8,7.4,1.5)],dots:[a0(28.6,22.6,2.5),a0(13.4,22.6,.5,"mic",1.5)]},mc={...n6,size:[71.6,147.6,7.8],r:12.2,buttons:Mt.slice(0,4),islands:[{x:18.8,y:18.8,w:32,h:32,r:9.2,up:1.3,mat:"body",gloss:!0}],lenses:[I1(11.8,11.8,6.7,1.3),I1(25.8,25.8,6.7,1.3)],dots:[a0(25.8,11.8,2.4,"flash",1.3),a0(11.8,25.8,.5,"mic",1.3)]},wo={hole:{kind:"notch",w:26,h:5.4,y:0},bezel:2.1},dt={...n6,size:[71.5,149.6,8.25],r:13.2,bezel:1.2,...bc(1)},yo={...dt,size:[70.6,146.6,8.25],r:12.6,bezel:1.5,buttons:Mt.slice(0,4),...bc(.97)},pc={...d2,brand:"OnePlus",size:[76.5,162.9,8.5],r:9.6,logo:{icon:"oneplus",w:8.6,y:.5},buttons:[{side:"right",y:.38,len:11},{side:"right",y:.26,len:20},{side:"left",y:.24,len:7}],islands:[{x:27.4,y:29,w:45,h:45,r:22.5,up:1.6,mat:"frame"},{x:27.4,y:29,w:41.4,h:41.4,r:20.7,up:2,mat:"glass"}],lenses:[I1(18.6,20.4,6.4,2,"black"),I1(36.2,20.4,6.4,2,"black"),I1(18.6,37.8,6.4,2,"black")],dots:[a0(36.2,37.8,2.8,"flash",2)]},gc={...d2,brand:"Xiaomi",size:[71.2,152.3,8.1],r:11.4,logo:{icon:"xiaomi",w:7.6,y:.88,x:.15},finish:"matte",islands:[{x:23.4,y:23.4,w:39.6,h:39.6,r:10.6,up:1.9,mat:"frame"},{x:23.4,y:23.4,w:37.4,h:37.4,r:9.6,up:2.2,mat:"glass"}],lenses:[I1(14.4,14.4,6.2,2.2,"black"),I1(32.4,14.4,6.2,2.2,"black"),I1(14.4,32.4,6.2,2.2,"black")],dots:[a0(32.4,32.4,2.8,"flash",2.2)]},Co={...d2,brand:"Nothing",size:[77.5,163.5,8.35],r:11.6,finish:"gloss",wireless:!1,layout:"bar",bezel:1.9,logo:{text:"NOTHING",w:12,y:.93,x:.17},glyph:{x:38.75,y:31,r:27},clear:!0,buttons:[{side:"right",y:.31,len:12},{side:"left",y:.27,len:9},{side:"left",y:.345,len:9}],islands:[{x:0,y:31,w:46.5,h:46.5,r:23.2,up:.7,mat:"body",center:!0},{x:0,y:31,w:43,h:15,r:7.5,up:1.7,mat:"glass",center:!0}],lenses:[I1(24.6,31,5.6,1.7,"black"),I1(38.7,31,5.6,1.7,"black"),I1(52.9,31,5.6,1.7,"black")],dots:[a0(51.5,18.5,2.2,"flash",.7)]},Mc={...d2,brand:"Fairphone",size:[73.3,156.5,9.6],r:9.6,wireless:!1,bezel:2.6,logo:{icon:"fairphone",w:24,y:.5},screws:!0,lenses:[I1(13.6,14.4,7,0),I1(13.6,33,7,0)],dots:[a0(13.6,46.4,2.8)]},Ao={...Mc,size:[75.8,161.6,9.6],r:10.6,bezel:2.4,islands:[{x:21.6,y:22.6,w:36,h:38,r:11,up:1.4,mat:"body"}],lenses:[I1(13.4,13.6,6,1.4),I1(13.4,31.6,6,1.4),I1(29.6,22.6,6,1.4)],dots:[a0(30,9.8,1.9,"flash",1.4)]},gt=[h1("Cobalt Violet","#6f6c93","#8b88ab"),h1("Sky Blue","#b9cfdf","#c6d7e3"),h1("Black","#25262a","#3a3b40"),h1("White","#eceeed","#d9dbdb")],vc=[h1("Navy","#2b4377","#41598f",{top:"#3d5b98"}),h1("Icyblue","#cdd6e6","#cdd7e8"),h1("Mint","#d2e4d8","#d3e3da"),h1("Silver Shadow","#a2a3a7","#b9babe",{top:"#c6c7cb"}),h1("Pinkgold","#ead8ca","#ecd6c4"),h1("Coralred","#f4767b","#ee747a"),h1("Blueblack","#333743","#434854",{top:"#464b59"})],G0={obsidian:h1("Obsidian","#2b2d30","#3a3c40"),porcelain:h1("Porcelain","#ece9e1","#d6d1c6")},e0=(a,t,e,c)=>({...e,id:a,name:t,...c}),j4=[e0("s26-ultra","Galaxy S26 Ultra",vt,{codes:["SM-S948"],size:[78.1,163.6,7.9],r:10.6,n:2.3,colors:gt,islands:[{x:13.8,y:33,w:20.4,h:57.2,r:10.2,up:1.3,mat:"body"}],lenses:[I1(13.8,14.6,7.3,1.3),I1(13.8,33,7.3,1.3),I1(13.8,51.4,7.3,1.3),I1(31.4,42.4,4.3)],dots:[a0(31.4,17.5,1.7,"sensor"),a0(31.4,27,2.3)]}),e0("s26-plus","Galaxy S26+",rc,{codes:["SM-S947"],size:[75.8,158.4,7.3],r:10.8,colors:gt}),e0("s26","Galaxy S26",rc,{codes:["SM-S942"],colors:gt}),e0("s25-ultra","Galaxy S25 Ultra",vt,{codes:["SM-S938"],colors:[h1("Titanium Silverblue","#8f97ad","#c3cad8",{top:"#d6dcec"}),h1("Titanium Black","#2d2e31","#47484b"),h1("Titanium Gray","#a19e99","#b3afa8"),h1("Titanium Whitesilver","#dfe1e2","#d3d5d6")]}),e0("s25-plus","Galaxy S25+",i6,{codes:["SM-S936"],colors:vc}),e0("s25","Galaxy S25",ft,{codes:["SM-S931"],colors:vc}),e0("s24-ultra","Galaxy S24 Ultra",nc,{codes:["SM-S928"],colors:[h1("Titanium Gray","#98958f","#aaa59c"),h1("Titanium Black","#36373a","#4c4d50"),h1("Titanium Violet","#5d5870","#7b768b"),h1("Titanium Yellow","#e4d9b4","#d3c7a2")]}),e0("s24-plus","Galaxy S24+",pt,{codes:["SM-S926"],size:[75.9,158.5,7.7],logo:i6.logo,dots:i6.dots,antennas:i6.antennas,ports:i6.ports,lenses:f8(13.05,7.1,1.5,"metal",13.1,30,47),buttons:z8(.2424,20.2,.3997,11.2),colors:[h1("Cobalt Violet","#57536c","#6f6b83"),h1("Onyx Black","#2c2d30","#43444a"),h1("Marble Gray","#c9cacb","#cfd0d1"),h1("Amber Yellow","#f0dfae","#e3d3a5")]}),e0("s24","Galaxy S24",pt,{codes:["SM-S921"],colors:[h1("Cobalt Violet","#57536c","#6f6b83"),h1("Onyx Black","#2c2d30","#43444a"),h1("Marble Gray","#c9cacb","#cfd0d1"),h1("Amber Yellow","#f0dfae","#e3d3a5")]}),e0("s23-ultra","Galaxy S23 Ultra",nc,{codes:["SM-S918"],size:[78.1,163.4,8.9],r:2.4,edge:2.4,edgeB:2.4,polish:!0,colors:[h1("Phantom Black","#2a2b2c","#3c3d3e"),h1("Cream","#ece4d8","#d9cdbb"),h1("Green","#4d5a50","#6b776d"),h1("Lavender","#dcd2dc","#d9ced9")]}),e0("s23","Galaxy S23",pt,{codes:["SM-S911"],kin:{"SM-S916":"Galaxy S23+"},size:[70.9,146.3,7.6],edge:1.9,edgeB:1.9,polish:!0,colors:[h1("Phantom Black","#2a2b2c","#3c3d3e"),h1("Cream","#ece4d8","#d9cdbb"),h1("Green","#4d5a50","#6b776d"),h1("Lavender","#dcd2dc","#d9ced9")]}),e0("a57","Galaxy A57",bo,{codes:["SM-A576"],colors:[h1("Icyblue","#dfe9f1","#ccd3de",{rim:"#7fb2d2"}),h1("Lilac","#c3aee0","#c9bfdc",{rim:"#a78ad0"}),h1("Gray","#66656a","#7e7d83",{rim:"#77757c"}),h1("Navy","#1a202e","#333e54",{rim:"#3f5c86"})]}),e0("a56","Galaxy A56",d8,{codes:["SM-A566"],kin:{"SM-A366":"Galaxy A36"},size:[77.5,162.2,7.4],islands:[{x:13.4,y:30,w:17.6,h:50,r:8.8,up:1,mat:"glass"}],lenses:[I1(13.4,14,6,1,"black"),I1(13.4,30,6,1,"black"),I1(13.4,45.4,4.6,1,"black")],dots:[a0(28,21.6,2.3)],colors:[h1("Graphite","#4a4b4e","#6a6b6e"),h1("Lightgray","#d9dadb","#cfd0d1"),h1("Olive","#6d7363","#82887a"),h1("Pink","#ecd0cd","#e2c8c5")]}),e0("a55","Galaxy A55",d8,{codes:["SM-A556"],kin:{"SM-A546":"Galaxy A54"},size:[77.4,161.1,8.2],lenses:[I1(13,14,6.4),I1(13,30.4,6.4),I1(13,46.4,5.4)],dots:[a0(27.4,22,2.3)],colors:[h1("Navy","#2f3547","#4b5163"),h1("Iceblue","#cfe0ec","#c8d8e3"),h1("Lilac","#ddd2ea","#d3c9df"),h1("Lemon","#f1edc0","#dfdbb2")]}),e0("a16","Galaxy A16",d8,{codes:["SM-A165","SM-A166"],kin:{"SM-A155":"Galaxy A15","SM-A156":"Galaxy A15","SM-A256":"Galaxy A25","SM-A266":"Galaxy A26"},size:[77.9,164.4,7.9],bezel:2.9,hole:{kind:"drop",r:2.2,y:3.4},lenses:[I1(13,14,6.2),I1(13,30,6.2),I1(13,45.4,5)],dots:[a0(27,22,2.3)],colors:[h1("Blue Black","#2c313b","#3d434f"),h1("Light Green","#c9dccb","#bdd0c0"),h1("Gray","#b9bcc0","#b4b7bb")]}),e0("pixel-10-pro-xl","Pixel 10 Pro XL",l6,{names:["Pixel 10 Pro XL"],size:[76.6,162.8,8.5],r:12,...r6(67,[[16.4,6.8],[32,6.8],[46.4,5.2]],[[58.6,23,2.2,"flash"],[58.6,31,2,"sensor"]]),colors:[h1("Moonstone","#7d8793","#9aa3ad"),h1("Jade","#ccd0b4","#d8c8a0"),G0.porcelain,G0.obsidian]}),e0("pixel-10-pro","Pixel 10 Pro",l6,{names:["Pixel 10 Pro"],colors:[h1("Moonstone","#7d8793","#9aa3ad"),h1("Jade","#ccd0b4","#d8c8a0"),G0.porcelain,G0.obsidian]}),e0("pixel-10","Pixel 10",fc,{names:["Pixel 10"],colors:[h1("Indigo","#5670b8","#4a63a8"),h1("Frost","#c5cfe6","#b4bfd8"),h1("Lemongrass","#e6eba4","#d3d893"),G0.obsidian]}),e0("pixel-9-pro-xl","Pixel 9 Pro XL",l6,{names:["Pixel 9 Pro XL"],size:[76.6,162.8,8.5],r:12,...r6(67,[[16.4,6.8],[32,6.8],[46.4,5.2]],[[58.6,23,2.2,"flash"],[58.6,31,2,"sensor"]]),colors:[h1("Hazel","#8d938a","#a3a89e"),h1("Rose Quartz","#e6cfcc","#dcc0b8"),G0.porcelain,G0.obsidian]}),e0("pixel-9-pro","Pixel 9 Pro",l6,{names:["Pixel 9 Pro"],size:[72,152.8,8.5],colors:[h1("Hazel","#8d938a","#a3a89e"),h1("Rose Quartz","#e6cfcc","#dcc0b8"),G0.porcelain,G0.obsidian]}),e0("pixel-9","Pixel 9",Mo,{names:["Pixel 9"],colors:[h1("Peony","#f08a9e","#e27d91"),h1("Wintergreen","#cfe0cd","#bcd0bb"),G0.porcelain,G0.obsidian]}),e0("pixel-9a","Pixel 9a",xo,{names:["Pixel 9a"],kin:{"Pixel 10a":"Pixel 10a"},colors:[h1("Iris","#a9b0ea","#9aa1dc"),h1("Peony","#f3a0ae","#e592a0"),G0.porcelain,G0.obsidian]}),e0("pixel-8-pro","Pixel 8 Pro",hc,{names:["Pixel 8 Pro"],size:[76.5,162.6,8.8],finish:"matte",polish:!0,islands:[{x:0,y:28,w:76,h:24,r:2.4,up:1.8,mat:"frame",center:!0},{x:32.5,y:28,w:51,h:17.6,r:8.8,up:2.1,mat:"glass"}],lenses:[I1(15.8,28,6.2,2.1,"black"),I1(31.4,28,6.2,2.1,"black"),I1(47.6,28,6.2,2.1,"black")],dots:[a0(65.4,23.6,2.2,"flash",1.8),a0(65.4,32.4,2,"sensor",1.8)],colors:[h1("Bay","#a5cbe8","#a8c6dd"),G0.porcelain,G0.obsidian]}),e0("pixel-8","Pixel 8",hc,{names:["Pixel 8"],kin:{"Pixel 8a":"Pixel 8a","Pixel 7":"Pixel 7","Pixel 7a":"Pixel 7a"},colors:[h1("Hazel","#8b8f88","#9da197"),h1("Rose","#edccc3","#dfbcae"),G0.obsidian]}),e0("iphone-17-pro-max","iPhone 17 Pro Max",oc,{size:[78,163.4,8.75],r:14,window:{x:0,y:.625,w:64.6,h:109,r:11,center:!0},islands:[{x:0,y:22.8,w:75.6,h:41.6,r:12.9,up:3,mat:"body",center:!0,soft:1.9}],dots:[a0(66,12.6,2.7,"flash",3),a0(66,33,2.7,"lidar",3),a0(66,22.8,.7,"mic",3)],colors:[h1("Cosmic Orange","#e2793f","#e07a43",{window:"#dd8656"}),h1("Deep Blue","#35425c","#3b4966",{window:"#3e4b66"}),h1("Silver","#dfe0e1","#d9dadb",{window:"#ebecec"})]}),e0("iphone-17-pro","iPhone 17 Pro",oc,{colors:[h1("Cosmic Orange","#e2793f","#e07a43",{window:"#dd8656"}),h1("Deep Blue","#35425c","#3b4966",{window:"#3e4b66"}),h1("Silver","#dfe0e1","#d9dadb",{window:"#ebecec"})]}),e0("iphone-air","iPhone Air",n6,{size:[74.7,156.2,5.64],r:13.4,edge:1.3,polish:!0,layout:"left",bezel:1.3,islands:[{x:0,y:16,w:69.4,h:24,r:12,up:4,mat:"body",center:!0,soft:2.4,gloss:!0}],lenses:[I1(15.4,16,8.4,4)],dots:[a0(57.6,16,2.7,"flash",4),a0(50,16,.6,"mic",4)],colors:[h1("Sky Blue","#dbe7ef","#c9dae5"),h1("Light Gold","#f1e8d8","#e4d2b2"),h1("Cloud White","#f1f1ef","#dcdcda"),h1("Space Black","#26272a","#34353a")]}),e0("iphone-17","iPhone 17",uc,{size:[71.5,149.6,7.95],r:13.2,bezel:1.3,colors:[h1("Lavender","#ddd3ea","#cdc2dc"),h1("Mist Blue","#a9bdd6","#9db1ca"),h1("Sage","#b4c09b","#a5b18d"),h1("White","#f3f3f1","#dededc"),h1("Black","#2e3033","#3b3d41")]}),e0("iphone-16-pro-max","iPhone 16 Pro Max",dt,{size:[77.6,163,8.25],r:13.8,colors:[h1("Desert Titanium","#c9b29b","#bfa58c"),h1("Natural Titanium","#c2bcb2","#aea79c"),h1("White Titanium","#f0efec","#d6d5d1"),h1("Black Titanium","#3b3b3d","#4a4a4c")]}),e0("iphone-16-pro","iPhone 16 Pro",dt,{colors:[h1("Desert Titanium","#c9b29b","#bfa58c"),h1("Natural Titanium","#c2bcb2","#aea79c"),h1("White Titanium","#f0efec","#d6d5d1"),h1("Black Titanium","#3b3b3d","#4a4a4c")]}),e0("iphone-16","iPhone 16",uc,{colors:[h1("Ultramarine","#97a9f0","#8093e6"),h1("Teal","#a5d0cf","#8bbcbb"),h1("Pink","#f3b1da","#e698c8"),h1("White","#f5f5f3","#dfdfdd"),h1("Black","#3a3d40","#46494d")]}),e0("iphone-15-pro","iPhone 15 Pro",yo,{colors:[h1("Natural Titanium","#a9a297","#9c958a"),h1("Blue Titanium","#3c4656","#4b5463"),h1("White Titanium","#eceae5","#d3d1cb"),h1("Black Titanium","#343536","#444546")]}),e0("iphone-15","iPhone 15",mc,{colors:[h1("Pink","#f3d9d9","#e8c8c8"),h1("Yellow","#f0ebc9","#e4deb6"),h1("Green","#d6e2d0","#c8d6c2"),h1("Blue","#d3e0e8","#c3d2dc"),h1("Black","#3a3d40","#484b4e")]}),e0("iphone-14","iPhone 14",mc,{size:[71.5,146.7,7.8],edge:.6,finish:"gloss",...wo,colors:[h1("Blue","#a5bccf","#9ab0c3"),h1("Purple","#e2dbe8","#d5cddc"),h1("Midnight","#26303a","#36404b"),h1("Starlight","#f5f0e7","#e4ddd0"),h1("Red","#c8263a","#b72237")]}),e0("oneplus-13","OnePlus 13",pc,{codes:["CPH2649","CPH2653","CPH2655","PJZ110"],colors:[h1("Midnight Ocean","#27344f","#5d6677"),h1("Black Eclipse","#26262a","#3d3d42"),h1("Arctic Dawn","#e8ecef","#d2d7db")]}),e0("oneplus-12","OnePlus 12",pc,{codes:["CPH2573","CPH2581","CPH2583","PJD110"],size:[75.8,164.3,9.2],edge:2.4,polish:!0,islands:[{x:25.4,y:29,w:49,h:49,r:24.5,up:1.8,mat:"frame"},{x:25.4,y:29,w:44,h:44,r:22,up:2.2,mat:"glass"}],lenses:[I1(16.4,20.2,6.6,2.2,"black"),I1(34.6,20.2,6.6,2.2,"black"),I1(16.4,38,6.6,2.2,"black")],dots:[a0(34.6,38,3,"flash",2.2)],colors:[h1("Flowy Emerald","#3f6a5b","#6b8579"),h1("Silky Black","#2b2b2e","#46464a")]}),e0("xiaomi-15","Xiaomi 15",gc,{codes:["24129PN74"],colors:[h1("Black","#29292b","#414144"),h1("White","#ededeb","#d5d5d3"),h1("Green","#b9c9b5","#aebda9")]}),e0("xiaomi-14","Xiaomi 14",gc,{codes:["23127PN0C"],size:[71.5,152.8,8.2],colors:[h1("Jade Green","#a9bfb0","#a0b3a6"),h1("Black","#29292b","#414144"),h1("White","#ededeb","#d5d5d3")]}),e0("nothing-3a","Nothing Phone (3a)",Co,{codes:["A059"],colors:[h1("White","#e4e6e7","#cfd1d3"),h1("Black","#2a2b2d","#3b3c3f"),h1("Blue","#8fa6bd","#8399ae")]}),e0("fairphone-6","Fairphone (Gen. 6)",Mc,{names:["Fairphone (Gen. 6)","FP6"],colors:[h1("Forest Green","#4d5f50","#5b6c5e"),h1("Cloud White","#e9eae6","#d5d6d2"),h1("Horizon Black","#2c2e31","#3f4246")]}),e0("fairphone-5","Fairphone 5",Ao,{names:["FP5","Fairphone 5"],colors:[h1("Sky Blue","#a9c9dc","#a5b7c2"),h1("Matte Black","#2b2c2e","#4a4b4d")]}),e0("standaard","Standaardtelefoon",d2,{brand:"Standaard",size:[74,158,8],r:11,finish:"matte",bezel:1.8,islands:[{x:21,y:23,w:34,h:38,r:10,up:1.3,mat:"body",gloss:!0}],lenses:[I1(13,14,6.4,1.3),I1(13,32,6.4,1.3),I1(29.4,23,6.4,1.3)],dots:[a0(30,9.6,2,"flash",1.3)],colors:[h1("Leisteen","#5b6670","#76818b"),h1("Zand","#dfd6c6","#cfc5b3"),h1("Klei","#c9785c","#bd7159"),h1("Inkt","#26292e","#3a3e45")]})],c4="standaard",xt=a=>j4.find(t=>t.id===a)||j4.find(t=>t.id===c4),v8=a=>String(a||"").toLowerCase().replace(/^(samsung|google|apple|xiaomi|oneplus|nothing|fairphone)\s+/,"").replace(/\s+5g$/,"").trim();function xc(a){if(!a)return null;let t=String(a.model||"").trim(),e=t.toUpperCase(),c=j4.filter(i=>i.id!==c4),s=c.find(i=>{var l;return(l=i.codes)==null?void 0:l.some(r=>e.startsWith(r))});if(s)return{phone:s,name:s.name,exact:!0};for(let i of[t,a.marketName,a.deviceName]){let l=v8(i);if(!l)continue;let r=c.find(h=>[h.name,...h.names||[]].some(n=>v8(n)===l));if(r)return{phone:r,name:r.name,exact:!0}}for(let i of c)for(let[l,r]of Object.entries(i.kin||{}))if(e.startsWith("SM-")?e.startsWith(l):v8(t)===v8(l))return{phone:i,name:r,exact:!1};return null}var wt=(a,t)=>{try{return JSON.parse(a)??t}catch{return t}};function wc(a){return{live:!0,device:()=>wt(a.device(),{}),sample:()=>wt(a.sample(),null),history:()=>wt(a.history(),[]),copy:t=>(a.copy(t),Promise.resolve())}}var b8=[{id:"rest",name:"In rust",battery:{temp:28.6,level:78,charging:!1},load:.12,brightness:.35,headroom:.42,thermalStatus:0},{id:"game",name:"Gamen",battery:{temp:39.4,level:54,charging:!1},load:.94,brightness:.9,headroom:.96,thermalStatus:1},{id:"charge",name:"Snelladen",battery:{temp:37.2,level:41,charging:!0,current:5200,volt:4.2},load:.22,brightness:.3,headroom:.66,thermalStatus:0},{id:"sun",name:"In de zon",battery:{temp:45.3,level:66,charging:!1},load:.6,brightness:1,headroom:1.12,thermalStatus:3}];function yc(){let a=b8[0],t=[],e=Date.now()/1e3;for(let c=e-7*86400;c<=e;c+=c>e-3600?60:900){let s=new Date(c*1e3),i=s.getHours()+s.getMinutes()/60,l=s.getDate(),r=(n,o,u)=>u*Math.exp(-((i-n)**2)/o),h=Math.sin(c/1700)*.5+Math.sin(c/610+l)*.35;t.push([Math.round(c),26.4+r(8.3,.7,4.5)+r(13,2.5,3)+r(20.4,2.2,7+l%3*2.4)+r(23.4,.5,5)+h])}return{live:!1,device:()=>({}),set scene(c){a=b8.find(s=>s.id===c)||a},get scene(){return a.id},sample(){let c=Date.now()/1e3;return{...a,battery:{...a.battery,temp:a.battery.temp+Math.sin(c/7)*.15},load:Math.min(1,Math.max(.03,a.load+Math.sin(c/3)*.05))}},history:()=>t,copy:c=>navigator.clipboard.writeText(c)}}var Cc=new Intl.NumberFormat("nl-NL",{minimumFractionDigits:1,maximumFractionDigits:1}),M8=a=>new Date(a*1e3).toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"}),Ac=a=>new Date(a*1e3).toLocaleDateString("nl-NL",{weekday:"short"});function Lo(a,t,e,c){let s=(e-t)/c,i=[];for(let[l,r]of a){if(l<t||l>e||!Number.isFinite(r))continue;let h=Math.min(c-1,Math.floor((l-t)/s)),n=i[i.length-1];n&&n.i===h?(n.sum+=r,n.n++,n.t+=(l-n.t)/n.n):i.push({i:h,t:l,sum:r,n:1})}return i.map(l=>({t:l.t,v:l.sum/l.n}))}function Lc(a,t){let e=a.filter(([l,r])=>l>=t&&Number.isFinite(r));if(!e.length)return null;let c=0,s=0;e.forEach(([l,r],h)=>{var o;let n=Math.min(1800,Math.max(1,(((o=e[h+1])==null?void 0:o[0])??l+60)-l));c+=r*n,s+=n});let i=e.map(l=>l[1]);return{min:Math.min(...i),max:Math.max(...i),avg:c/s,count:e.length}}function Sc(a,t,e,c){let s=Date.now()/1e3,i=s-e*3600,l=Lo(t,i,s,e===1?60:e===24?96:168);if(l.length<2){a.innerHTML='<p class="empty">Nog te weinig metingen voor deze periode. Graadje meet elk kwartier, ook als de app dicht is.</p>';return}let r=a.clientWidth,h=a.clientHeight,n=34,o=8,u=14,m=26,p=Math.floor((Math.min(...l.map(Z=>Z.v))-1.5)/5)*5,d=Math.ceil((Math.max(...l.map(Z=>Z.v))+1.5)/5)*5;d-p<10&&(d=p+10);let f=Z=>n+(Z-i)/(s-i)*(r-n-o),v=Z=>u+(1-(Z-p)/(d-p))*(h-u-m),g=Math.max(e*3600/24,2700),x="";l.forEach((Z,U)=>{x+=`${U&&Z.t-l[U-1].t<g?"L":"M"}${f(Z.t).toFixed(1)} ${v(Z.v).toFixed(1)}`});let b="";for(let Z=p;Z<=d;Z+=d-p>20?10:5)b+=`<line class="grid" x1="${n}" x2="${r-o}" y1="${v(Z)}" y2="${v(Z)}"/><text x="0" y="${v(Z)+4.5}">${Z}°</text>`;for(let[Z,U]of c)Z>p&&Z<d&&(b+=`<line class="limit" x1="${n}" x2="${r-o}" y1="${v(Z)}" y2="${v(Z)}"/><text x="${n+4}" y="${v(Z)-5}">${U}</text>`);let z=[];if(e===168){let Z=new Date(i*1e3);for(Z.setHours(12,0,0,0);Z/1e3<s;Z.setDate(Z.getDate()+1))Z/1e3>i&&z.push([Z/1e3,Ac(Z/1e3)])}else{let Z=e===1?900:21600,U=new Date(i*1e3);U.setMinutes(0,0,0),e===24&&U.setHours(0);for(let W=U/1e3;W<s;W+=Z)W>i&&z.push([W,M8(W)])}let L=z.filter(([Z])=>f(Z)>n+16&&f(Z)<r-o-14).map(([Z,U])=>`<text x="${f(Z)}" y="${h-4}" text-anchor="middle">${U}</text>`).join(""),S=l[l.length-1];a.innerHTML=`<svg role="img" aria-label="Batterijtemperatuur, nu ${Cc.format(S.v)} graden">${b}${L}<path class="data" d="${x}"/><circle class="dot" r="5" cx="${f(S.t)}" cy="${v(S.v)}"/><g class="hover" visibility="hidden"><line class="cross" y1="${u}" y2="${h-m}"/><circle class="dot" r="5"/></g></svg><div class="tip" hidden></div>`;let V=a.querySelector(".tip"),F=a.querySelector(".hover"),[w,y]=F.children,R=Z=>{let U=Z.clientX-a.getBoundingClientRect().left,W=l.reduce((J,a1)=>Math.abs(f(a1.t)-U)<Math.abs(f(J.t)-U)?a1:J);w.setAttribute("x1",f(W.t)),w.setAttribute("x2",f(W.t)),y.setAttribute("cx",f(W.t)),y.setAttribute("cy",v(W.v)),F.setAttribute("visibility","visible"),V.hidden=!1,V.textContent=`${Cc.format(W.v)}° om ${e===168?`${Ac(W.t)} `:""}${M8(W.t)}`,V.style.transform=`translateX(${Math.min(r-V.offsetWidth,Math.max(0,f(W.t)-V.offsetWidth/2))}px)`};a.onpointermove=a.onpointerdown=R,a.onpointerleave=()=>{F.setAttribute("visibility","hidden"),V.hidden=!0}}function _c(a,t){let e=Date.now()/1e3,c=t===1?600:t===24?7200:86400,s=new Map;for(let[i,l]of a){if(i<e-t*3600||!Number.isFinite(l))continue;let r=new Date(i*1e3);t===168?r.setHours(0,0,0,0):t===24?r.setHours(r.getHours()-r.getHours()%2,0,0,0):r.setMinutes(r.getMinutes()-r.getMinutes()%10,0,0);let h=r/1e3;s.has(h)||s.set(h,[]),s.get(h).push(l)}return[...s].reverse().map(([i,l])=>[t===168?new Date(i*1e3).toLocaleDateString("nl-NL",{weekday:"long",day:"numeric",month:"short"}):`${M8(i)} tot ${M8(i+c)}`,Math.min(...l),l.reduce((r,h)=>r+h)/l.length,Math.max(...l)])}var yt="http://www.w3.org/2000/svg",x8,Hc,So=/Chrom(e|ium)\/\d/.test(navigator.userAgent)&&((Hc=(x8=window.CSS)==null?void 0:x8.supports)==null?void 0:Hc.call(x8,"backdrop-filter","url(#x)"))&&!matchMedia("(prefers-reduced-transparency: reduce)").matches,X4=new Map,Y4=null,_o=0;function Ho(a,t,e,c){let s=`${a}x${t}r${e}b${c}`;if(X4.has(s))return X4.get(s);let i=Object.assign(document.createElement("canvas"),{width:a,height:t}),l=i.getContext("2d"),r=l.createImageData(a,t),h=r.data;for(let o=0;o<t;o++)for(let u=0;u<a;u++){let m=u+.5-a/2,p=o+.5-t/2,d=Math.sign(m),f=Math.sign(p),v=Math.abs(m)-(a/2-e),g=Math.abs(p)-(t/2-e),x,b=0,z=0;if(v>0&&g>0){let F=Math.hypot(v,g)||1;x=e-F,b=v/F*d,z=g/F*f}else v>g?(x=e-v,b=d):(x=e-g,z=f);let L=Math.min(1,Math.max(0,x/c)),S=(1-L)**2.2,V=(o*a+u)*4;h[V]=128-b*S*127,h[V+1]=128-z*S*127,h[V+2]=128,h[V+3]=255}l.putImageData(r,0,0);let n=i.toDataURL();return X4.size>60&&X4.delete(X4.keys().next().value),X4.set(s,n),n}function g3(a,{bezel:t=14,bend:e=16,blur:c=2}={}){if(a.classList.add("glass"),!So)return;Y4||(Y4=document.createElementNS(yt,"svg"),Y4.setAttribute("aria-hidden","true"),Y4.style.cssText="position:absolute;width:0;height:0",document.body.prepend(Y4));let s=`glas${++_o}`,i=document.createElementNS(yt,"filter"),l=(o,u)=>{let m=document.createElementNS(yt,o);for(let p in u)m.setAttribute(p,u[p]);return i.append(m),m};i.id=s;for(let[o,u]of Object.entries({x:0,y:0,width:"100%",height:"100%","color-interpolation-filters":"sRGB"}))i.setAttribute(o,u);l("feGaussianBlur",{in:"SourceGraphic",stdDeviation:c,result:"soft"});let r=l("feImage",{x:0,y:0,preserveAspectRatio:"none",result:"map"});l("feDisplacementMap",{in:"soft",in2:"map",scale:e*2,xChannelSelector:"R",yChannelSelector:"G"}),Y4.append(i);let h="",n=()=>{let o=Math.round(a.offsetWidth),u=Math.round(a.offsetHeight);if(o<4||u<4||h===`${o}x${u}`)return;h=`${o}x${u}`;let m=Math.min(parseFloat(getComputedStyle(a).borderTopLeftRadius)||0,o/2,u/2);r.setAttribute("width",o),r.setAttribute("height",u),r.setAttribute("href",Ho(o,u,m,Math.min(t,o/2,u/2))),a.style.backdropFilter=`url(#${s}) saturate(1.35)`};new ResizeObserver(n).observe(a,{box:"border-box"}),n()}var Vo=a=>new Promise((t,e)=>{let c=new Image;c.onload=()=>t(c),c.onerror=e,c.src=`mat/${a}.webp`}),Ct={},At=a=>Ct[a]??(Ct[a]=Vo(a)),f2={w:390,shelf:176,foot:936,step:15,seam:416,most:18,fade:24},y2={w:1440,h:900,x:475,y:491,phone:610},w8={staal:{w:90,h:440,len:380},nylon:{w:90,h:390,len:330}};function y8(a,t,e,c,s,i,l){let r=i/e.len;a.save(),a.translate(c,s),a.rotate(l),a.drawImage(t,-e.w/2*r,-e.h/2*r,e.w*r,e.h*r),a.restore()}function Vc(a,t,e,c){let s=Math.hypot(t,e),i=a.createRadialGradient(t*.2,e*.04,0,t*.2,e*.04,s);i.addColorStop(0,"rgba(255,255,255,.10)"),i.addColorStop(.3,"rgba(255,255,255,0)"),i.addColorStop(.45,"rgba(0,38,84,0)"),i.addColorStop(1,"rgba(0,38,84,.30)"),a.fillStyle=i,a.fillRect(0,0,t,e);let l=192,r=Object.assign(document.createElement("canvas"),{width:l,height:l}),h=r.getContext("2d"),n=h.createImageData(l,l);for(let o=0;o<n.data.length;o+=4){let u=Math.random()+Math.random()-1;n.data.fill(u>0?255:0,o,o+3),n.data[o+3]=Math.abs(u)*17}h.putImageData(n,0,0),a.save(),a.setTransform(1,0,0,1,0,0),a.fillStyle=a.createPattern(r,"repeat"),a.fillRect(0,0,t*c,e*c),a.restore()}async function Ec(a,t,e,{top:c,foot:s,phone:i},l=()=>!0){let r=t<640&&e>t*1.25,[h,n,o]=await Promise.all([At(r?"staand":"liggend"),At("staal"),At("nylon")]);if(!l())return;let u=Math.min(window.devicePixelRatio||1,3);a.width=Math.round(t*u),a.height=Math.round(e*u);let m=a.getContext("2d");if(m.scale(u,u),m.imageSmoothingQuality="high",r){let v=t/f2.w,g=h.width/f2.w,x=c-f2.shelf*v,b=Math.max(0,Math.min(f2.most,Math.round((f2.foot-f2.shelf-(s-c)/v)/f2.step)))*f2.step,z=(y,R,Z,U)=>y.drawImage(h,0,R*g,h.width,(Z-R)*g,0,x+(R-U)*v,t,(Z-R)*v),L=h.height/g;if(z(m,0,b?f2.seam+f2.fade:L,0),b){let y=Object.assign(document.createElement("canvas"),{width:a.width,height:a.height}),R=y.getContext("2d");R.scale(u,u),R.imageSmoothingQuality="high",z(R,f2.seam+b,L,b);let Z=x+f2.seam*v,U=R.createLinearGradient(0,Z,0,Z+f2.fade*v);U.addColorStop(0,"transparent"),U.addColorStop(1,"#000"),R.globalCompositeOperation="destination-in",R.fillStyle=U,R.fillRect(0,0,t,e),m.setTransform(1,0,0,1,0,0),m.drawImage(y,0,0),m.setTransform(u,0,0,u,0,0)}Vc(m,t,e,u);let S=36.5*v,V=(s-c)/v-40,F=V>540,w=F?V*.53:Math.min(V-20,380);y8(m,n,w8.staal,S,c+(30+w/2)*v,w*v,.012),F&&y8(m,o,w8.nylon,S-1,c+(30+w+14+(V-w-30)/2)*v,(V-w-30)*v,-.014);return}let p=Math.max(i.h/y2.phone,i.x/y2.x,(t-i.x)/(y2.w-y2.x),i.y/y2.y,(e-i.y)/(y2.h-y2.y));m.drawImage(h,i.x-y2.x*p,i.y-y2.y*p,y2.w*p,y2.h*p),Vc(m,t,e,u);let d=Math.max(0,i.x-(y2.x-62)*p),f=i.x-i.w/2-d;if(f>60*p){let v=Math.min(400*p,i.h*.78);y8(m,n,w8.staal,d+f*.66,i.y-i.h*.03,v,.07),f>120*p&&y8(m,o,w8.nylon,d+f*.3,i.y+i.h*.02,v*.9,.13)}}var O1=a=>document.getElementById(a),U1=(a,t={},...e)=>{let c=Object.assign(document.createElement(a),t);return c.append(...e),c},Nc=matchMedia("(prefers-reduced-motion: reduce)").matches,kc=window.GraadjeNative,Eo=O1("flip"),Y0=kc?wc(kc):yc(),Oc="graadje",b0={phone:null,color:{},view:"inside",range:24};try{b0={...b0,...JSON.parse(localStorage.getItem(Oc))}}catch{}var $4=()=>{try{localStorage.setItem(Oc,JSON.stringify(b0))}catch{}},s4=Y0.device(),R2=xc(s4),Uc=()=>{if(R2)return R2.name;if(s4.marketName)return s4.marketName;let a=s4.manufacturer?s4.manufacturer[0].toUpperCase()+s4.manufacturer.slice(1):"",t=s4.model||"";return t.toLowerCase().startsWith(a.toLowerCase())?t:`${a} ${t}`.trim()};function _t(){if(b0.phone){let e=xt(b0.phone);return{phone:e,name:e.name,note:""}}if(R2)return{phone:R2.phone,name:R2.name,note:R2.exact?"":`Getoond als ${R2.phone.name}`};let a=Uc(),t=xt(a||Y0.live?c4:"s25");return{phone:t,name:a||t.name,note:a?"Getoond als standaardtelefoon":""}}var l0=null,v3=null,Y2=null,A8=O1("stage"),Et=matchMedia("(min-width: 900px) and (min-height: 521px)"),Gc=matchMedia("(max-height: 520px) and (min-width: 560px)");try{l0=new g8(O1("phone"),{reducedMotion:Nc,ground:!0,onFrame:Tt,onSlow:()=>document.body.classList.add("plain"),onPick:a=>t5(a===Y2?null:a)})}catch{O1("phone").replaceWith(U1("img",{id:"photo",alt:""}))}var kt={};for(let a of a4){let t=document.createElementNS("http://www.w3.org/2000/svg","g");t.innerHTML='<path class="under"/><path/><circle r="4.2"/>',O1("lines").append(t);let e=document.createTextNode("–"),c=U1("small"),s=U1("button",{className:"drop off",onclick:()=>t5(Y2===a.id?null:a.id)},U1("b",{},U1("i"),e),U1("span",{textContent:a.name}),c);O1("drops").append(s),g3(s,{bezel:15,bend:15,blur:2.2}),kt[a.id]={g:t,lines:t.querySelectorAll("path"),dot:t.lastChild,b:s,value:e,state:c}}g3(O1("views"),{bezel:22,bend:26,blur:2.6});g3(O1("open-sheet"),{bezel:22,bend:26,blur:2.6});g3(O1("open-picker"),{bezel:18,bend:20,blur:2});g3(O1("flip"),{bezel:18,bend:20,blur:2});g3(O1("colors"),{bezel:18,bend:20,blur:2.6});g3(O1("sheet"),{bezel:26,bend:34,blur:16});var ko={soc:[4,-10],memory:[-6,30],modem:[30,26],camera:[-6,6],port:[0,4],speaker:[-10,0]},Ht=!1;function Tt(){if(!Ht||!(l0!=null&&l0.phone))return;let a=A8.clientWidth,t=A8.clientHeight,e=l0.margin,c=l0.backness>.12,s=l0.backness<-.12,i=b0.view!=="outside",l=l0.scale()/520,r=[];for(let o of a4){let u=kt[o.id],m=i&&(o.id==="display"?c||s:c);if(u.b.classList.toggle("off",!m),u.b.tabIndex=m?0:-1,!m){u.g.classList.add("off");continue}let p=l0.where(o.id),[d,f]=ko[o.id]||[0,0],v=o.id==="display"&&c,g=u.b.offsetWidth,x=u.b.offsetHeight;r.push({D:u,at:p,w:g,h:x,x:p.x+d*l+(v?g*.34:0),y:p.y+f*l,firm:o.id===Y2?6:1})}let h=5,n=o=>{o.x=Math.min(a-e.right-8-o.w/2,Math.max(e.left+8+o.w/2,o.x)),o.y=Math.min(t-e.bottom+4-o.h/2,Math.max(e.top+o.h/2,o.y))};for(let o=0;o<40;o++){let u=!0;for(let m=0;m<r.length;m++)for(let p=m+1;p<r.length;p++){let d=r[m],f=r[p],v=f.x-d.x,g=f.y-d.y,x=(d.w+f.w)/2+h-Math.abs(v),b=(d.h+f.h)/2+h-Math.abs(g);if(x<=0||b<=0)continue;u=!1;let z=f.firm/(d.firm+f.firm);if(b<=x*1.15){let L=(g<0?-1:1)*b;d.y-=L*z,f.y+=L*(1-z)}else{let L=(v<0?-1:1)*x;d.x-=L*z,f.x+=L*(1-z)}}if(r.forEach(n),u)break}for(let{D:o,at:u,w:m,h:p,x:d,y:f}of r){o.b.style.transform=`translate(${(d-m/2).toFixed(1)}px, ${(f-p/2).toFixed(1)}px)`;let v=Math.min(d+m/2,Math.max(d-m/2,u.x)),g=Math.min(f+p/2,Math.max(f-p/2,u.y)),x=Math.hypot(u.x-v,u.y-g)>7;if(o.g.classList.toggle("off",!x),!!x){for(let b of o.lines)b.setAttribute("d",`M${v.toFixed(1)} ${g.toFixed(1)}L${u.x.toFixed(1)} ${u.y.toFixed(1)}`);o.dot.setAttribute("cx",u.x),o.dot.setAttribute("cy",u.y)}}}function Q4(){let a=O1("top").getBoundingClientRect(),t=O1("dock").getBoundingClientRect(),e=Gc.matches,c=e?{top:6,bottom:12,left:0,right:0}:{top:a.bottom+8,bottom:innerHeight-t.bottom+64+(b0.view==="outside"?76:14),left:0,right:Et.matches?O1("sheet").offsetWidth+20:0};l0&&(l0.margin=c,l0.resize());let s=A8.clientWidth,i=A8.clientHeight,{left:l,right:r}=c,h=O1("dock").querySelector("nav").getBoundingClientRect(),n=e?26:a.bottom+4,o=e?i-20:h.top-8,u=[s,i,Math.round(n),Math.round(o),r].join();u===Lt||!s||!i||(Lt=u,cancelAnimationFrame(Tc),Tc=requestAnimationFrame(()=>{var d;let m=(l0==null?void 0:l0.scale())??i-220,p=((d=l0==null?void 0:l0.phone)==null?void 0:d.size)??{W:72,H:150};Ec(O1("mat"),s,i,{top:n,foot:o,phone:{x:(l+s-r)/2,y:(c.top+i-c.bottom)/2,w:m*p.W/p.H,h:m}},()=>Lt===u).catch(()=>{})}))}var Lt="",Tc=0;function Ft(){let{phone:a,name:t}=_t();O1("model-name").textContent=t;let e=Math.min(b0.color[a.id]||0,a.colors.length-1),c=a.colors[e];l0?l0.setPhone(a,c):O1("photo").src=`thumbs/${a.id}.webp`,O1("colors").replaceChildren(...a.colors.map((s,i)=>{let l=U1("button",{title:s.name,onclick:()=>{b0.color[a.id]=i,$4(),Ft(),O1("colors").children[i].focus({preventScroll:!0})}},U1("i"));return l.setAttribute("role","radio"),l.setAttribute("aria-label",s.name),l.setAttribute("aria-checked",i===e),l.firstChild.style.background=s.top??s.back,l}))}function K4(a){let t=O1("views").querySelector(".lens");[...O1("views").querySelectorAll("button")].forEach((e,c)=>{let s=e.dataset.view===b0.view;e.setAttribute("aria-checked",s),s&&t.dataset.at!==String(c)&&(t.style.setProperty("--at",c),t.dataset.at&&(t.classList.remove("go"),t.offsetWidth,t.classList.add("go")),t.dataset.at=c)}),O1("colors").hidden=b0.view!=="outside"||!l0,Q4(),l0&&l0.setView(b0.view,a),Zt()}var Zt=()=>O1("flip").setAttribute("aria-label",!l0||l0.facingBack()?"Voorkant tonen":"Achterkant tonen"),qc={};for(let a of a4){let t=U1("small"),e=U1("em"),c=U1("i"),s=U1("button",{onclick:()=>t5(Y2===a.id?null:a.id)},U1("span",{},U1("b",{textContent:a.name}),t),e,U1("span",{className:"track"},c),U1("p",{textContent:`${a.what} Warm vanaf ${a.warm}°, te heet vanaf ${a.hot}°.`}));s.setAttribute("aria-pressed","false"),O1("parts").append(U1("li",{},s)),qc[a.id]={b:s,how:t,temp:e,bar:c}}var C8=a=>a.measured?`${c6(a.temp)}°`:`±${c6(a.temp,!1)}°`;function Rt(){if(!v3){O1("status").textContent="Geen batterijtemperatuur beschikbaar";return}let a=lc(v3),t=a.id==="camera"?"zijn":"is";O1("status").textContent=a.level<.2?"Alles is koel":a.level<.6?"Niets is te warm":`${a.name} ${t} ${a.state.name.toLowerCase()}`,O1("status-dot").style.setProperty("--heat",q4(a.level)),O1("status-dot").style.background=q4(a.level);for(let e of v3){let c=kt[e.id],s=qc[e.id];c.value.data!==C8(e)&&(c.value.data=C8(e)),c.state.textContent=`${e.state.name}, ${e.measured?"gemeten":"geschat"}`,c.b.dataset.state=e.state.id,c.b.style.setProperty("--heat",q4(e.level)),c.dot.setAttribute("fill",q4(e.level)),c.b.setAttribute("aria-label",`${e.name}, ${C8(e)}, ${e.state.name}`),c.b.setAttribute("aria-pressed",e.id===Y2),c.b.classList.toggle("on",e.id===Y2),s.how.textContent=e.measured?"gemeten":"geschat",s.temp.replaceChildren(U1("small",{textContent:e.state.name}),C8(e)),s.bar.style.width=`${Math.max(3,e.level*100)}%`,s.bar.style.backgroundColor=q4(e.level),s.b.setAttribute("aria-pressed",e.id===Y2)}}function t5(a){Y2=a,l0&&(a&&b0.view==="outside"&&(b0.view="inside",$4(),K4()),a&&a!=="display"&&!l0.facingBack()&&l0.face("back"),l0.select(a),Zt()),Rt(),Tt()}var To=["Geen beperking","Licht afgeremd","Matig afgeremd","Sterk afgeremd","Kritiek","Noodstand","Schakelt uit"];function Fo(a){let t=(a==null?void 0:a.load)??mt(a==null?void 0:a.cores),e=(a==null?void 0:a.battery)||{},c=e.charging&&e.current&&e.volt?Math.abs(e.current/1e3)*e.volt:null,s=[["Batterij",e.level>=0?`${e.level}%${e.charging?", laadt op":""}`:"Onbekend"],["Laadvermogen",e.charging?c?`${Math.round(c)} watt`:"Onbekend":"Niet aan de lader"],["Drukte processor",t==null?"Afgeschermd":`${Math.round(t*100)}%`],["Ingreep door Android",(a==null?void 0:a.thermalStatus)>=0?To[a.thermalStatus]:"Onbekend"]];O1("facts").replaceChildren(...s.map(([i,l])=>U1("div",{},U1("dt",{textContent:i}),U1("dd",{textContent:l}))))}function J4(){let a=Y0.history(),t=b0.range;for(let i of O1("ranges").children)i.setAttribute("aria-checked",+i.dataset.range===t);let e=Lc(a,Date.now()/1e3-t*3600),c=cc("battery");O1("stats").replaceChildren(...[["Laagst",e==null?void 0:e.min],["Gemiddeld",e==null?void 0:e.avg],["Hoogst",e==null?void 0:e.max]].map(([i,l])=>U1("div",{},U1("dt",{textContent:i}),U1("dd",{textContent:l===void 0?"–":`${c6(l)}°`})))),Sc(O1("chart"),a,t,[[c.warm,"warm"],[c.hot,"te heet"]]);let s=U1("tr");for(let i of["Periode","Laagst","Gemiddeld","Hoogst"])s.append(U1("th",{textContent:i}));O1("table").replaceChildren(U1("thead",{},s),U1("tbody",{},..._c(a,t).map(i=>U1("tr",{},...i.map((l,r)=>U1("td",{textContent:r?`${c6(l)}°`:l}))))))}var Fc="adb shell pm grant nl.graadje.app android.permission.DUMP",Zc="";function Zo(a){let t=(v3==null?void 0:v3.filter(l=>l.measured).length)??0,e=`${t}${a==null?void 0:a.precise}${_t().phone.id}`;if(e===Zc)return;Zc=e;let{phone:c,note:s}=_t(),i=[U1("h2",{textContent:Y0.live?`${t} van de ${a4.length} onderdelen gemeten`:"Gemeten of geschat"})];if(i.push(U1("p",{textContent:"Android geeft elke app de echte temperatuur van de batterij. De rest houden de meeste fabrikanten afgeschermd. Die onderdelen schat Graadje uit de batterij, de drukte van de processor, het laden en de helderheid. Een schatting herken je aan ±."})),Y0.live&&!(a!=null&&a.precise)){let l=U1("button",{textContent:"Kopieer",onclick:()=>Y0.copy(Fc).then(()=>{l.textContent="Gekopieerd",setTimeout(()=>{l.textContent="Kopieer"},1800)}).catch(()=>{})});i.push(U1("p",{textContent:"Wil je meer echte metingen? Geef Graadje dan eenmalig toegang vanaf een computer. Zet USB-foutopsporing aan, sluit je telefoon aan en voer dit uit:"}),U1("div",{className:"code"},U1("code",{textContent:Fc}),l),U1("p",{textContent:"Open Graadje daarna opnieuw. Welke onderdelen erbij komen, verschilt per fabrikant."}))}Y0.live&&(a!=null&&a.precise)&&i.push(U1("p",{textContent:"Uitgebreid meten staat aan. Graadje toont alle sensoren die jouw fabrikant doorgeeft."})),Y0.live||i.push(U1("p",{textContent:"In de browser zie je voorbeeldwaarden, want een website mag de sensoren van je telefoon niet lezen. De Android-app doet dat wel. Een iPhone geeft geen enkele app temperaturen in graden. Je kunt iPhones hier wel bekijken, maar niet meten."})),i.push(U1("p",{textContent:c.inside==="a57"?"De Galaxy A57 is nagemeten op productfoto’s, en het binnenwerk is nagetekend van foto’s van een opengemaakte A57. Daar was de luidspreker al uit gehaald: het label wijst naar de opening waar hij zit. Waar het geheugen en het modem precies onder de afschermkappen zitten, is een inschatting.":c.inside?`De buitenkant van de ${c.name} is nagemeten op productfoto’s. Het binnenwerk is nagetekend van foto’s van een opengemaakte S25+${c.inside==="s25"?" en op maat gemaakt voor de S25":""}. Waar het geheugen en het modem precies onder de afschermkap zitten, is een inschatting.`:"Van dit model is de plek van de onderdelen binnenin bij benadering getekend."})),s&&i.push(U1("p",{textContent:`${s}.`})),O1("how").replaceChildren(...i)}var K2=O1("picker"),Rc=a=>U1("img",{src:`thumbs/${a}.webp`,alt:"",loading:"lazy",width:78,height:120});function St(a){b0.phone=a,$4(),K2.close(),Ft(),K4(!0),L8()}function Wc(){let a=O1("search").value.trim().toLowerCase(),t=[];if(Y0.live&&!a){let c=U1("button",{className:"mine",onclick:()=>St(null)},Rc((R2==null?void 0:R2.phone.id)||c4),U1("span",{},U1("b",{textContent:Uc()||"Deze telefoon"}),U1("small",{textContent:R2?"Automatisch herkend":"Staat nog niet in de lijst, dus getoond als standaardtelefoon"})));c.setAttribute("aria-pressed",!b0.phone),t.push(c)}let e=[...new Set(j4.map(c=>c.brand))];for(let c of e){let s=j4.filter(i=>i.brand===c&&`${i.brand} ${i.name}`.toLowerCase().includes(a));s.length&&t.push(U1("h3",{textContent:c==="Standaard"?"Staat je telefoon er niet bij?":c}),U1("div",{className:"grid"},...s.map(i=>{let l=U1("button",{onclick:()=>St(i.id)},Rc(i.id),U1("span",{textContent:i.name}));return l.setAttribute("aria-pressed",b0.phone?b0.phone===i.id:!Y0.live&&i.id===c4),l})))}t.length||t.push(U1("p",{className:"none"},"Niets gevonden. ",U1("button",{textContent:"Gebruik de standaardtelefoon",style:"text-decoration:underline;min-height:44px",onclick:()=>St(c4)}))),O1("phones").replaceChildren(...t)}O1("open-picker").onclick=()=>{O1("search").value="",Wc(),K2.showModal(),K2.scrollTop=0};O1("close-picker").onclick=()=>K2.close();K2.addEventListener("click",a=>a.target===K2&&K2.close());O1("search").oninput=Wc;window.graadjeBack=()=>K2.open?(K2.close(),!0):Pt()?(e5(!1),!0):Y2?(t5(null),!0):!1;O1("views").onclick=a=>{var e;let t=(e=a.target.closest("button"))==null?void 0:e.dataset.view;t&&t!==b0.view&&(b0.view=t,$4(),t==="outside"&&t5(null),K4(),Rt())};O1("ranges").onclick=a=>{var e;let t=(e=a.target.dataset)==null?void 0:e.range;t&&(b0.range=+t,$4(),J4())};O1("flip").onclick=()=>{l0&&(l0.facingBack()&&b0.view==="inside"&&(b0.view="heat",$4(),K4()),l0.flip(),Zt())};var Pt=()=>!Et.matches&&document.body.classList.contains("sheet-open");function e5(a){document.body.classList.toggle("sheet-open",a),O1("open-sheet").setAttribute("aria-expanded",a),a?(J4(),O1("tabs").querySelector("[aria-selected=true]").focus({preventScroll:!0})):O1("open-sheet").focus({preventScroll:!0})}O1("open-sheet").onclick=()=>e5(!0);O1("close-sheet").onclick=()=>e5(!1);var Dc;(Dc=O1("phone"))==null||Dc.addEventListener("pointerdown",()=>Pt()&&e5(!1));{let a=null,t=O1("close-sheet"),e=O1("sheet").style;t.addEventListener("pointerdown",s=>{a=s.clientY,t.setPointerCapture(s.pointerId),e.transition="none"}),t.addEventListener("pointermove",s=>{a!==null&&(e.transform=`translateY(${Math.max(0,s.clientY-a)}px)`)});let c=s=>{if(a===null)return;let i=s.clientY-a>70;a=null,e.transition=e.transform="",i&&e5(!1)};t.addEventListener("pointerup",c),t.addEventListener("pointercancel",c)}addEventListener("keydown",a=>{a.key==="Escape"&&!K2.open&&(Pt()?e5(!1):Y2&&t5(null))});function jc(a){for(let t of O1("tabs").children){let e=t.id===`tab-${a}`;t.setAttribute("aria-selected",e),t.tabIndex=e?0:-1,O1(t.getAttribute("aria-controls")).hidden=!e}document.querySelector(".pages").scrollTop=0,a==="history"&&J4()}O1("tabs").onclick=a=>{let t=a.target.closest("[role=tab]");t&&jc(t.id.slice(4))};jc("parts");for(let a of document.querySelectorAll("[role=radiogroup], [role=tablist]"))a.addEventListener("keydown",t=>{let e={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[t.key];if(!e)return;let c=[...a.querySelectorAll("button")],s=c[(c.indexOf(document.activeElement)+e+c.length)%c.length];t.preventDefault(),s.focus(),s.click()});if(!Y0.live){document.body.classList.add("is-demo"),Y0.scene="game";let a=U1("select",{onchange:()=>{Y0.scene=a.value,L8()}},...b8.map(c=>U1("option",{value:c.id,textContent:c.name,selected:c.id===Y0.scene}))),t=U1("div",{className:"demo"},U1("label",{},U1("span",{textContent:"Voorbeeld"}),a));t.insertAdjacentHTML("beforeend",'<svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 8 5 5 5-5"/></svg>');let e=U1("div",{className:"tools"});O1("flip").replaceWith(e),g3(t,{bezel:14,bend:16,blur:2}),e.append(t,Eo)}var Pc=0,Ro=0;function L8(){let a=Y0.sample();v3=ic(a),v3&&l0&&l0.setHeat(v3),Rt(),Fo(a),Zo(a),Tt()}function Vt(){clearInterval(Pc),!document.hidden&&(L8(),J4(),Pc=setInterval(()=>{L8(),++Ro%20===0&&J4()},3e3))}document.addEventListener("visibilitychange",Vt);new ResizeObserver(()=>J4()).observe(O1("chart"));var Bc,Ic,Po=Promise.race([Promise.all([(Bc=document.fonts)==null?void 0:Bc.load('500 20px "Geist Variable"'),(Ic=document.fonts)==null?void 0:Ic.load('700 20px "Geist Variable"')]).catch(()=>{}),new Promise(a=>setTimeout(a,700))]);Po.then(()=>{Ft(),l0&&!Nc&&b0.view==="inside"?(K4(!0),l0.setView("outside",!0),Vt(),setTimeout(()=>{Ht=!0,l0.setView(b0.view)},900)):(Ht=!0,K4(!0),Vt())});addEventListener("resize",Q4);Et.addEventListener("change",()=>{document.body.classList.remove("sheet-open"),Q4()});Gc.addEventListener("change",Q4);new ResizeObserver(Q4).observe(O1("dock"));new MutationObserver(Q4).observe(document.documentElement,{attributes:!0,attributeFilter:["style"]});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
