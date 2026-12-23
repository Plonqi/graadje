(()=>{var qt=0,K8=1,Wt=2;var J8=1,jt=2,T2=3,j2=0,k0=1,n2=2,J2=0,H3=1,$8=2,Q8=3,t9=4,Xt=5,m3=100,Yt=101,Kt=102,Jt=103,$t=104,Qt=200,te=201,ee=202,ae=203,x6=204,w6=205,ce=206,se=207,ie=208,le=209,re=210,ne=211,he=212,oe=213,ue=214,X6=0,Y6=1,K6=2,V3=3,J6=4,$6=5,Q6=6,t7=7,e9=0,me=1,pe=2,$2=0,ge=1,ve=2,de=3,fe=4,ze=5,be=6,e7=7;var a9=300,D3=301,R3=302,a7=303,c7=304,k5=306,r4=1e3,u3=1001,y6=1002,X0=1003,Me=1004;var T5=1005;var s2=1006,s7=1007;var z3=1008;var y2=1009,c9=1010,s9=1011,b4=1012,i7=1013,b3=1014,C2=1015,M4=1016,l7=1017,r7=1018,x4=1020,i9=35902,l9=35899,r9=1021,n9=1022,K0=1023,n4=1026,w4=1027,n7=1028,h7=1029,h9=1030,o7=1031;var u7=1033,F5=33776,Z5=33777,D5=33778,R5=33779,m7=35840,p7=35841,g7=35842,v7=35843,d7=36196,f7=37492,z7=37496,b7=37808,M7=37809,x7=37810,w7=37811,y7=37812,C7=37813,A7=37814,L7=37815,S7=37816,_7=37817,H7=37818,V7=37819,E7=37820,k7=37821,T7=36492,F7=36494,Z7=36495,D7=36283,R7=36284,P7=36285,B7=36286;var a5=2300,C6=2301,M6=2302,Z8=2400,D8=2401,R8=2402;var xe=3200,we=3201;var o9=0,ye=1,Q2="",L0="srgb",E3="srgb-linear",c5="linear",m0="srgb";var _3=7680;var P8=519,Ce=512,Ae=513,Le=514,u9=515,Se=516,_e=517,He=518,Ve=519,B8=35044;var m9="300 es",z2=2e3,s5=2001;var X2=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let c=this._listeners;c[t]===void 0&&(c[t]=[]),c[t].indexOf(e)===-1&&c[t].push(e)}hasEventListener(t,e){let c=this._listeners;return c===void 0?!1:c[t]!==void 0&&c[t].indexOf(e)!==-1}removeEventListener(t,e){let c=this._listeners;if(c===void 0)return;let s=c[t];if(s!==void 0){let i=s.indexOf(e);i!==-1&&s.splice(i,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let c=e[t.type];if(c!==void 0){t.target=this;let s=c.slice(0);for(let i=0,l=s.length;i<l;i++)s[i].call(this,t);t.target=null}}},F0=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var n8=Math.PI/180,A6=180/Math.PI;function y4(){let a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,c=Math.random()*4294967295|0;return(F0[a&255]+F0[a>>8&255]+F0[a>>16&255]+F0[a>>24&255]+"-"+F0[t&255]+F0[t>>8&255]+"-"+F0[t>>16&15|64]+F0[t>>24&255]+"-"+F0[e&63|128]+F0[e>>8&255]+"-"+F0[e>>16&255]+F0[e>>24&255]+F0[c&255]+F0[c>>8&255]+F0[c>>16&255]+F0[c>>24&255]).toLowerCase()}function a0(a,t,e){return Math.max(t,Math.min(e,a))}function Cc(a,t){return(a%t+t)%t}function h8(a,t,e){return(1-e)*a+e*t}function W4(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function W0(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}var p1=class a{constructor(t=0,e=0){a.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,c=this.y,s=t.elements;return this.x=s[0]*e+s[3]*c+s[6],this.y=s[1]*e+s[4]*c+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=a0(this.x,t.x,e.x),this.y=a0(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=a0(this.x,t,e),this.y=a0(this.y,t,e),this}clampLength(t,e){let c=this.length();return this.divideScalar(c||1).multiplyScalar(a0(c,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let c=this.dot(t)/e;return Math.acos(a0(c,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,c=this.y-t.y;return e*e+c*c}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,c){return this.x=t.x+(e.x-t.x)*c,this.y=t.y+(e.y-t.y)*c,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let c=Math.cos(e),s=Math.sin(e),i=this.x-t.x,l=this.y-t.y;return this.x=i*c-l*s+t.x,this.y=i*s+l*c+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Y2=class{constructor(t=0,e=0,c=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=c,this._w=s}static slerpFlat(t,e,c,s,i,l,r){let n=c[s+0],h=c[s+1],o=c[s+2],u=c[s+3],m=i[l+0],g=i[l+1],f=i[l+2],d=i[l+3];if(r===0){t[e+0]=n,t[e+1]=h,t[e+2]=o,t[e+3]=u;return}if(r===1){t[e+0]=m,t[e+1]=g,t[e+2]=f,t[e+3]=d;return}if(u!==d||n!==m||h!==g||o!==f){let v=1-r,p=n*m+h*g+o*f+u*d,y=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let E=Math.sqrt(b),H=Math.atan2(E,p*y);v=Math.sin(v*H)/E,r=Math.sin(r*H)/E}let z=r*y;if(n=n*v+m*z,h=h*v+g*z,o=o*v+f*z,u=u*v+d*z,v===1-r){let E=1/Math.sqrt(n*n+h*h+o*o+u*u);n*=E,h*=E,o*=E,u*=E}}t[e]=n,t[e+1]=h,t[e+2]=o,t[e+3]=u}static multiplyQuaternionsFlat(t,e,c,s,i,l){let r=c[s],n=c[s+1],h=c[s+2],o=c[s+3],u=i[l],m=i[l+1],g=i[l+2],f=i[l+3];return t[e]=r*f+o*u+n*g-h*m,t[e+1]=n*f+o*m+h*u-r*g,t[e+2]=h*f+o*g+r*m-n*u,t[e+3]=o*f-r*u-n*m-h*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,c,s){return this._x=t,this._y=e,this._z=c,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let c=t._x,s=t._y,i=t._z,l=t._order,r=Math.cos,n=Math.sin,h=r(c/2),o=r(s/2),u=r(i/2),m=n(c/2),g=n(s/2),f=n(i/2);switch(l){case"XYZ":this._x=m*o*u+h*g*f,this._y=h*g*u-m*o*f,this._z=h*o*f+m*g*u,this._w=h*o*u-m*g*f;break;case"YXZ":this._x=m*o*u+h*g*f,this._y=h*g*u-m*o*f,this._z=h*o*f-m*g*u,this._w=h*o*u+m*g*f;break;case"ZXY":this._x=m*o*u-h*g*f,this._y=h*g*u+m*o*f,this._z=h*o*f+m*g*u,this._w=h*o*u-m*g*f;break;case"ZYX":this._x=m*o*u-h*g*f,this._y=h*g*u+m*o*f,this._z=h*o*f-m*g*u,this._w=h*o*u+m*g*f;break;case"YZX":this._x=m*o*u+h*g*f,this._y=h*g*u+m*o*f,this._z=h*o*f-m*g*u,this._w=h*o*u-m*g*f;break;case"XZY":this._x=m*o*u-h*g*f,this._y=h*g*u-m*o*f,this._z=h*o*f+m*g*u,this._w=h*o*u+m*g*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let c=e/2,s=Math.sin(c);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(c),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,c=e[0],s=e[4],i=e[8],l=e[1],r=e[5],n=e[9],h=e[2],o=e[6],u=e[10],m=c+r+u;if(m>0){let g=.5/Math.sqrt(m+1);this._w=.25/g,this._x=(o-n)*g,this._y=(i-h)*g,this._z=(l-s)*g}else if(c>r&&c>u){let g=2*Math.sqrt(1+c-r-u);this._w=(o-n)/g,this._x=.25*g,this._y=(s+l)/g,this._z=(i+h)/g}else if(r>u){let g=2*Math.sqrt(1+r-c-u);this._w=(i-h)/g,this._x=(s+l)/g,this._y=.25*g,this._z=(n+o)/g}else{let g=2*Math.sqrt(1+u-c-r);this._w=(l-s)/g,this._x=(i+h)/g,this._y=(n+o)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let c=t.dot(e)+1;return c<1e-8?(c=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=c):(this._x=0,this._y=-t.z,this._z=t.y,this._w=c)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=c),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(a0(this.dot(t),-1,1)))}rotateTowards(t,e){let c=this.angleTo(t);if(c===0)return this;let s=Math.min(1,e/c);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let c=t._x,s=t._y,i=t._z,l=t._w,r=e._x,n=e._y,h=e._z,o=e._w;return this._x=c*o+l*r+s*h-i*n,this._y=s*o+l*n+i*r-c*h,this._z=i*o+l*h+c*n-s*r,this._w=l*o-c*r-s*n-i*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let c=this._x,s=this._y,i=this._z,l=this._w,r=l*t._w+c*t._x+s*t._y+i*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=l,this._x=c,this._y=s,this._z=i,this;let n=1-r*r;if(n<=Number.EPSILON){let g=1-e;return this._w=g*l+e*this._w,this._x=g*c+e*this._x,this._y=g*s+e*this._y,this._z=g*i+e*this._z,this.normalize(),this}let h=Math.sqrt(n),o=Math.atan2(h,r),u=Math.sin((1-e)*o)/h,m=Math.sin(e*o)/h;return this._w=l*u+this._w*m,this._x=c*u+this._x*m,this._y=s*u+this._y*m,this._z=i*u+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,c){return this.copy(t).slerp(e,c)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),c=Math.random(),s=Math.sqrt(1-c),i=Math.sqrt(c);return this.set(s*Math.sin(t),s*Math.cos(t),i*Math.sin(e),i*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class a{constructor(t=0,e=0,c=0){a.prototype.isVector3=!0,this.x=t,this.y=e,this.z=c}set(t,e,c){return c===void 0&&(c=this.z),this.x=t,this.y=e,this.z=c,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ft.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ft.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,c=this.y,s=this.z,i=t.elements;return this.x=i[0]*e+i[3]*c+i[6]*s,this.y=i[1]*e+i[4]*c+i[7]*s,this.z=i[2]*e+i[5]*c+i[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,c=this.y,s=this.z,i=t.elements,l=1/(i[3]*e+i[7]*c+i[11]*s+i[15]);return this.x=(i[0]*e+i[4]*c+i[8]*s+i[12])*l,this.y=(i[1]*e+i[5]*c+i[9]*s+i[13])*l,this.z=(i[2]*e+i[6]*c+i[10]*s+i[14])*l,this}applyQuaternion(t){let e=this.x,c=this.y,s=this.z,i=t.x,l=t.y,r=t.z,n=t.w,h=2*(l*s-r*c),o=2*(r*e-i*s),u=2*(i*c-l*e);return this.x=e+n*h+l*u-r*o,this.y=c+n*o+r*h-i*u,this.z=s+n*u+i*o-l*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,c=this.y,s=this.z,i=t.elements;return this.x=i[0]*e+i[4]*c+i[8]*s,this.y=i[1]*e+i[5]*c+i[9]*s,this.z=i[2]*e+i[6]*c+i[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=a0(this.x,t.x,e.x),this.y=a0(this.y,t.y,e.y),this.z=a0(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=a0(this.x,t,e),this.y=a0(this.y,t,e),this.z=a0(this.z,t,e),this}clampLength(t,e){let c=this.length();return this.divideScalar(c||1).multiplyScalar(a0(c,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,c){return this.x=t.x+(e.x-t.x)*c,this.y=t.y+(e.y-t.y)*c,this.z=t.z+(e.z-t.z)*c,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let c=t.x,s=t.y,i=t.z,l=e.x,r=e.y,n=e.z;return this.x=s*n-i*r,this.y=i*l-c*n,this.z=c*r-s*l,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let c=t.dot(this)/e;return this.copy(t).multiplyScalar(c)}projectOnPlane(t){return o8.copy(this).projectOnVector(t),this.sub(o8)}reflect(t){return this.sub(o8.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let c=this.dot(t)/e;return Math.acos(a0(c,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,c=this.y-t.y,s=this.z-t.z;return e*e+c*c+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,c){let s=Math.sin(e)*t;return this.x=s*Math.sin(c),this.y=Math.cos(e)*t,this.z=s*Math.cos(c),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,c){return this.x=t*Math.sin(e),this.y=c,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),c=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=c,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,c=Math.sqrt(1-e*e);return this.x=c*Math.cos(t),this.y=e,this.z=c*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},o8=new j,ft=new Y2,X1=class a{constructor(t,e,c,s,i,l,r,n,h){a.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,c,s,i,l,r,n,h)}set(t,e,c,s,i,l,r,n,h){let o=this.elements;return o[0]=t,o[1]=s,o[2]=r,o[3]=e,o[4]=i,o[5]=n,o[6]=c,o[7]=l,o[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,c=t.elements;return e[0]=c[0],e[1]=c[1],e[2]=c[2],e[3]=c[3],e[4]=c[4],e[5]=c[5],e[6]=c[6],e[7]=c[7],e[8]=c[8],this}extractBasis(t,e,c){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),c.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let c=t.elements,s=e.elements,i=this.elements,l=c[0],r=c[3],n=c[6],h=c[1],o=c[4],u=c[7],m=c[2],g=c[5],f=c[8],d=s[0],v=s[3],p=s[6],y=s[1],b=s[4],z=s[7],E=s[2],H=s[5],k=s[8];return i[0]=l*d+r*y+n*E,i[3]=l*v+r*b+n*H,i[6]=l*p+r*z+n*k,i[1]=h*d+o*y+u*E,i[4]=h*v+o*b+u*H,i[7]=h*p+o*z+u*k,i[2]=m*d+g*y+f*E,i[5]=m*v+g*b+f*H,i[8]=m*p+g*z+f*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],c=t[1],s=t[2],i=t[3],l=t[4],r=t[5],n=t[6],h=t[7],o=t[8];return e*l*o-e*r*h-c*i*o+c*r*n+s*i*h-s*l*n}invert(){let t=this.elements,e=t[0],c=t[1],s=t[2],i=t[3],l=t[4],r=t[5],n=t[6],h=t[7],o=t[8],u=o*l-r*h,m=r*n-o*i,g=h*i-l*n,f=e*u+c*m+s*g;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let d=1/f;return t[0]=u*d,t[1]=(s*h-o*c)*d,t[2]=(r*c-s*l)*d,t[3]=m*d,t[4]=(o*e-s*n)*d,t[5]=(s*i-r*e)*d,t[6]=g*d,t[7]=(c*n-h*e)*d,t[8]=(l*e-c*i)*d,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,c,s,i,l,r){let n=Math.cos(i),h=Math.sin(i);return this.set(c*n,c*h,-c*(n*l+h*r)+l+t,-s*h,s*n,-s*(-h*l+n*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(u8.makeScale(t,e)),this}rotate(t){return this.premultiply(u8.makeRotation(-t)),this}translate(t,e){return this.premultiply(u8.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),c=Math.sin(t);return this.set(e,-c,0,c,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,c=t.elements;for(let s=0;s<9;s++)if(e[s]!==c[s])return!1;return!0}fromArray(t,e=0){for(let c=0;c<9;c++)this.elements[c]=t[c+e];return this}toArray(t=[],e=0){let c=this.elements;return t[e]=c[0],t[e+1]=c[1],t[e+2]=c[2],t[e+3]=c[3],t[e+4]=c[4],t[e+5]=c[5],t[e+6]=c[6],t[e+7]=c[7],t[e+8]=c[8],t}clone(){return new this.constructor().fromArray(this.elements)}},u8=new X1;function p9(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function i5(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function Ee(){let a=i5("canvas");return a.style.display="block",a}var zt={};function h4(a){a in zt||(zt[a]=!0,console.warn(a))}function ke(a,t,e){return new Promise(function(c,s){function i(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:s();break;case a.TIMEOUT_EXPIRED:setTimeout(i,e);break;default:c()}}setTimeout(i,e)})}var bt=new X1().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mt=new X1().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ac(){let a={enabled:!0,workingColorSpace:E3,spaces:{},convert:function(s,i,l){return this.enabled===!1||i===l||!i||!l||(this.spaces[i].transfer===m0&&(s.r=W2(s.r),s.g=W2(s.g),s.b=W2(s.b)),this.spaces[i].primaries!==this.spaces[l].primaries&&(s.applyMatrix3(this.spaces[i].toXYZ),s.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===m0&&(s.r=l4(s.r),s.g=l4(s.g),s.b=l4(s.b))),s},workingToColorSpace:function(s,i){return this.convert(s,this.workingColorSpace,i)},colorSpaceToWorking:function(s,i){return this.convert(s,i,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Q2?c5:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,i=this.workingColorSpace){return s.fromArray(this.spaces[i].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,i,l){return s.copy(this.spaces[i].toXYZ).multiply(this.spaces[l].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,i){return h4("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(s,i)},toWorkingColorSpace:function(s,i){return h4("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(s,i)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],c=[.3127,.329];return a.define({[E3]:{primaries:t,whitePoint:c,transfer:c5,toXYZ:bt,fromXYZ:Mt,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:L0},outputColorSpaceConfig:{drawingBufferColorSpace:L0}},[L0]:{primaries:t,whitePoint:c,transfer:m0,toXYZ:bt,fromXYZ:Mt,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:L0}}}),a}var r0=Ac();function W2(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function l4(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}var j3,L6=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let c;if(t instanceof HTMLCanvasElement)c=t;else{j3===void 0&&(j3=i5("canvas")),j3.width=t.width,j3.height=t.height;let s=j3.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),c=j3}return c.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=i5("canvas");e.width=t.width,e.height=t.height;let c=e.getContext("2d");c.drawImage(t,0,0,t.width,t.height);let s=c.getImageData(0,0,t.width,t.height),i=s.data;for(let l=0;l<i.length;l++)i[l]=W2(i[l]/255)*255;return c.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let c=0;c<e.length;c++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[c]=Math.floor(W2(e[c]/255)*255):e[c]=W2(e[c]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lc=0,o4=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lc++}),this.uuid=y4(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let c={uuid:this.uuid,url:""},s=this.data;if(s!==null){let i;if(Array.isArray(s)){i=[];for(let l=0,r=s.length;l<r;l++)s[l].isDataTexture?i.push(m8(s[l].image)):i.push(m8(s[l]))}else i=m8(s);c.url=i}return e||(t.images[this.uuid]=c),c}};function m8(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?L6.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Sc=0,p8=new j,N0=class a extends X2{constructor(t=a.DEFAULT_IMAGE,e=a.DEFAULT_MAPPING,c=u3,s=u3,i=s2,l=z3,r=K0,n=y2,h=a.DEFAULT_ANISOTROPY,o=Q2){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sc++}),this.uuid=y4(),this.name="",this.source=new o4(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=c,this.wrapT=s,this.magFilter=i,this.minFilter=l,this.anisotropy=h,this.format=r,this.internalFormat=null,this.type=n,this.offset=new p1(0,0),this.repeat=new p1(1,1),this.center=new p1(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new X1,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=o,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(p8).x}get height(){return this.source.getSize(p8).y}get depth(){return this.source.getSize(p8).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let c=t[e];if(c===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&c&&s.isVector2&&c.isVector2||s&&c&&s.isVector3&&c.isVector3||s&&c&&s.isMatrix3&&c.isMatrix3?s.copy(c):this[e]=c}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let c={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(c.userData=this.userData),e||(t.textures[this.uuid]=c),c}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==a9)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case r4:t.x=t.x-Math.floor(t.x);break;case u3:t.x=t.x<0?0:1;break;case y6:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case r4:t.y=t.y-Math.floor(t.y);break;case u3:t.y=t.y<0?0:1;break;case y6:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};N0.DEFAULT_IMAGE=null;N0.DEFAULT_MAPPING=a9;N0.DEFAULT_ANISOTROPY=1;var w0=class a{constructor(t=0,e=0,c=0,s=1){a.prototype.isVector4=!0,this.x=t,this.y=e,this.z=c,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,c,s){return this.x=t,this.y=e,this.z=c,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,c=this.y,s=this.z,i=this.w,l=t.elements;return this.x=l[0]*e+l[4]*c+l[8]*s+l[12]*i,this.y=l[1]*e+l[5]*c+l[9]*s+l[13]*i,this.z=l[2]*e+l[6]*c+l[10]*s+l[14]*i,this.w=l[3]*e+l[7]*c+l[11]*s+l[15]*i,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,c,s,i,n=t.elements,h=n[0],o=n[4],u=n[8],m=n[1],g=n[5],f=n[9],d=n[2],v=n[6],p=n[10];if(Math.abs(o-m)<.01&&Math.abs(u-d)<.01&&Math.abs(f-v)<.01){if(Math.abs(o+m)<.1&&Math.abs(u+d)<.1&&Math.abs(f+v)<.1&&Math.abs(h+g+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(h+1)/2,z=(g+1)/2,E=(p+1)/2,H=(o+m)/4,k=(u+d)/4,Z=(f+v)/4;return b>z&&b>E?b<.01?(c=0,s=.707106781,i=.707106781):(c=Math.sqrt(b),s=H/c,i=k/c):z>E?z<.01?(c=.707106781,s=0,i=.707106781):(s=Math.sqrt(z),c=H/s,i=Z/s):E<.01?(c=.707106781,s=.707106781,i=0):(i=Math.sqrt(E),c=k/i,s=Z/i),this.set(c,s,i,e),this}let y=Math.sqrt((v-f)*(v-f)+(u-d)*(u-d)+(m-o)*(m-o));return Math.abs(y)<.001&&(y=1),this.x=(v-f)/y,this.y=(u-d)/y,this.z=(m-o)/y,this.w=Math.acos((h+g+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=a0(this.x,t.x,e.x),this.y=a0(this.y,t.y,e.y),this.z=a0(this.z,t.z,e.z),this.w=a0(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=a0(this.x,t,e),this.y=a0(this.y,t,e),this.z=a0(this.z,t,e),this.w=a0(this.w,t,e),this}clampLength(t,e){let c=this.length();return this.divideScalar(c||1).multiplyScalar(a0(c,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,c){return this.x=t.x+(e.x-t.x)*c,this.y=t.y+(e.y-t.y)*c,this.z=t.z+(e.z-t.z)*c,this.w=t.w+(e.w-t.w)*c,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},S6=class extends X2{constructor(t=1,e=1,c={}){super(),c=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s2,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},c),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=c.depth,this.scissor=new w0(0,0,t,e),this.scissorTest=!1,this.viewport=new w0(0,0,t,e);let s={width:t,height:e,depth:c.depth},i=new N0(s);this.textures=[];let l=c.count;for(let r=0;r<l;r++)this.textures[r]=i.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(c),this.depthBuffer=c.depthBuffer,this.stencilBuffer=c.stencilBuffer,this.resolveDepthBuffer=c.resolveDepthBuffer,this.resolveStencilBuffer=c.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=c.depthTexture,this.samples=c.samples,this.multiview=c.multiview}_setTextureOptions(t={}){let e={minFilter:s2,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let c=0;c<this.textures.length;c++)this.textures[c].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,c=1){if(this.width!==t||this.height!==e||this.depth!==c){this.width=t,this.height=e,this.depth=c;for(let s=0,i=this.textures.length;s<i;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=c,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,c=t.textures.length;e<c;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new o4(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_2=class extends S6{constructor(t=1,e=1,c={}){super(t,e,c),this.isWebGLRenderTarget=!0}},l5=class extends N0{constructor(t=null,e=1,c=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:c,depth:s},this.magFilter=X0,this.minFilter=X0,this.wrapR=u3,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _6=class extends N0{constructor(t=null,e=1,c=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:c,depth:s},this.magFilter=X0,this.minFilter=X0,this.wrapR=u3,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var H2=class{constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,c=t.length;e<c;e+=3)this.expandByPoint(v2.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,c=t.count;e<c;e++)this.expandByPoint(v2.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,c=t.length;e<c;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let c=v2.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(c),this.max.copy(t).add(c),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let c=t.geometry;if(c!==void 0){let i=c.getAttribute("position");if(e===!0&&i!==void 0&&t.isInstancedMesh!==!0)for(let l=0,r=i.count;l<r;l++)t.isMesh===!0?t.getVertexPosition(l,v2):v2.fromBufferAttribute(i,l),v2.applyMatrix4(t.matrixWorld),this.expandByPoint(v2);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$5.copy(t.boundingBox)):(c.boundingBox===null&&c.computeBoundingBox(),$5.copy(c.boundingBox)),$5.applyMatrix4(t.matrixWorld),this.union($5)}let s=t.children;for(let i=0,l=s.length;i<l;i++)this.expandByObject(s[i],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,v2),v2.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,c;return t.normal.x>0?(e=t.normal.x*this.min.x,c=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,c=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,c+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,c+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,c+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,c+=t.normal.z*this.min.z),e<=-t.constant&&c>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(j4),Q5.subVectors(this.max,j4),X3.subVectors(t.a,j4),Y3.subVectors(t.b,j4),K3.subVectors(t.c,j4),s3.subVectors(Y3,X3),i3.subVectors(K3,Y3),C3.subVectors(X3,K3);let e=[0,-s3.z,s3.y,0,-i3.z,i3.y,0,-C3.z,C3.y,s3.z,0,-s3.x,i3.z,0,-i3.x,C3.z,0,-C3.x,-s3.y,s3.x,0,-i3.y,i3.x,0,-C3.y,C3.x,0];return!g8(e,X3,Y3,K3,Q5)||(e=[1,0,0,0,1,0,0,0,1],!g8(e,X3,Y3,K3,Q5))?!1:(t6.crossVectors(s3,i3),e=[t6.x,t6.y,t6.z],g8(e,X3,Y3,K3,Q5))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,v2).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(v2).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(I2[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),I2[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),I2[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),I2[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),I2[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),I2[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),I2[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),I2[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(I2),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},I2=[new j,new j,new j,new j,new j,new j,new j,new j],v2=new j,$5=new H2,X3=new j,Y3=new j,K3=new j,s3=new j,i3=new j,C3=new j,j4=new j,Q5=new j,t6=new j,A3=new j;function g8(a,t,e,c,s){for(let i=0,l=a.length-3;i<=l;i+=3){A3.fromArray(a,i);let r=s.x*Math.abs(A3.x)+s.y*Math.abs(A3.y)+s.z*Math.abs(A3.z),n=t.dot(A3),h=e.dot(A3),o=c.dot(A3);if(Math.max(-Math.max(n,h,o),Math.min(n,h,o))>r)return!1}return!0}var _c=new H2,X4=new j,v8=new j,p3=class{constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let c=this.center;e!==void 0?c.copy(e):_c.setFromPoints(t).getCenter(c);let s=0;for(let i=0,l=t.length;i<l;i++)s=Math.max(s,c.distanceToSquared(t[i]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let c=this.center.distanceToSquared(t);return e.copy(t),c>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;X4.subVectors(t,this.center);let e=X4.lengthSq();if(e>this.radius*this.radius){let c=Math.sqrt(e),s=(c-this.radius)*.5;this.center.addScaledVector(X4,s/c),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(v8.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(X4.copy(t.center).add(v8)),this.expandByPoint(X4.copy(t.center).sub(v8))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},N2=new j,d8=new j,e6=new j,l3=new j,f8=new j,a6=new j,z8=new j,r5=class{constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,N2)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let c=e.dot(this.direction);return c<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,c)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=N2.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(N2.copy(this.origin).addScaledVector(this.direction,e),N2.distanceToSquared(t))}distanceSqToSegment(t,e,c,s){d8.copy(t).add(e).multiplyScalar(.5),e6.copy(e).sub(t).normalize(),l3.copy(this.origin).sub(d8);let i=t.distanceTo(e)*.5,l=-this.direction.dot(e6),r=l3.dot(this.direction),n=-l3.dot(e6),h=l3.lengthSq(),o=Math.abs(1-l*l),u,m,g,f;if(o>0)if(u=l*n-r,m=l*r-n,f=i*o,u>=0)if(m>=-f)if(m<=f){let d=1/o;u*=d,m*=d,g=u*(u+l*m+2*r)+m*(l*u+m+2*n)+h}else m=i,u=Math.max(0,-(l*m+r)),g=-u*u+m*(m+2*n)+h;else m=-i,u=Math.max(0,-(l*m+r)),g=-u*u+m*(m+2*n)+h;else m<=-f?(u=Math.max(0,-(-l*i+r)),m=u>0?-i:Math.min(Math.max(-i,-n),i),g=-u*u+m*(m+2*n)+h):m<=f?(u=0,m=Math.min(Math.max(-i,-n),i),g=m*(m+2*n)+h):(u=Math.max(0,-(l*i+r)),m=u>0?i:Math.min(Math.max(-i,-n),i),g=-u*u+m*(m+2*n)+h);else m=l>0?-i:i,u=Math.max(0,-(l*m+r)),g=-u*u+m*(m+2*n)+h;return c&&c.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(d8).addScaledVector(e6,m),g}intersectSphere(t,e){N2.subVectors(t.center,this.origin);let c=N2.dot(this.direction),s=N2.dot(N2)-c*c,i=t.radius*t.radius;if(s>i)return null;let l=Math.sqrt(i-s),r=c-l,n=c+l;return n<0?null:r<0?this.at(n,e):this.at(r,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let c=-(this.origin.dot(t.normal)+t.constant)/e;return c>=0?c:null}intersectPlane(t,e){let c=this.distanceToPlane(t);return c===null?null:this.at(c,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let c,s,i,l,r,n,h=1/this.direction.x,o=1/this.direction.y,u=1/this.direction.z,m=this.origin;return h>=0?(c=(t.min.x-m.x)*h,s=(t.max.x-m.x)*h):(c=(t.max.x-m.x)*h,s=(t.min.x-m.x)*h),o>=0?(i=(t.min.y-m.y)*o,l=(t.max.y-m.y)*o):(i=(t.max.y-m.y)*o,l=(t.min.y-m.y)*o),c>l||i>s||((i>c||isNaN(c))&&(c=i),(l<s||isNaN(s))&&(s=l),u>=0?(r=(t.min.z-m.z)*u,n=(t.max.z-m.z)*u):(r=(t.max.z-m.z)*u,n=(t.min.z-m.z)*u),c>n||r>s)||((r>c||c!==c)&&(c=r),(n<s||s!==s)&&(s=n),s<0)?null:this.at(c>=0?c:s,e)}intersectsBox(t){return this.intersectBox(t,N2)!==null}intersectTriangle(t,e,c,s,i){f8.subVectors(e,t),a6.subVectors(c,t),z8.crossVectors(f8,a6);let l=this.direction.dot(z8),r;if(l>0){if(s)return null;r=1}else if(l<0)r=-1,l=-l;else return null;l3.subVectors(this.origin,t);let n=r*this.direction.dot(a6.crossVectors(l3,a6));if(n<0)return null;let h=r*this.direction.dot(f8.cross(l3));if(h<0||n+h>l)return null;let o=-r*l3.dot(z8);return o<0?null:this.at(o/l,i)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},h0=class a{constructor(t,e,c,s,i,l,r,n,h,o,u,m,g,f,d,v){a.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,c,s,i,l,r,n,h,o,u,m,g,f,d,v)}set(t,e,c,s,i,l,r,n,h,o,u,m,g,f,d,v){let p=this.elements;return p[0]=t,p[4]=e,p[8]=c,p[12]=s,p[1]=i,p[5]=l,p[9]=r,p[13]=n,p[2]=h,p[6]=o,p[10]=u,p[14]=m,p[3]=g,p[7]=f,p[11]=d,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new a().fromArray(this.elements)}copy(t){let e=this.elements,c=t.elements;return e[0]=c[0],e[1]=c[1],e[2]=c[2],e[3]=c[3],e[4]=c[4],e[5]=c[5],e[6]=c[6],e[7]=c[7],e[8]=c[8],e[9]=c[9],e[10]=c[10],e[11]=c[11],e[12]=c[12],e[13]=c[13],e[14]=c[14],e[15]=c[15],this}copyPosition(t){let e=this.elements,c=t.elements;return e[12]=c[12],e[13]=c[13],e[14]=c[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,c){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),c.setFromMatrixColumn(this,2),this}makeBasis(t,e,c){return this.set(t.x,e.x,c.x,0,t.y,e.y,c.y,0,t.z,e.z,c.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,c=t.elements,s=1/J3.setFromMatrixColumn(t,0).length(),i=1/J3.setFromMatrixColumn(t,1).length(),l=1/J3.setFromMatrixColumn(t,2).length();return e[0]=c[0]*s,e[1]=c[1]*s,e[2]=c[2]*s,e[3]=0,e[4]=c[4]*i,e[5]=c[5]*i,e[6]=c[6]*i,e[7]=0,e[8]=c[8]*l,e[9]=c[9]*l,e[10]=c[10]*l,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,c=t.x,s=t.y,i=t.z,l=Math.cos(c),r=Math.sin(c),n=Math.cos(s),h=Math.sin(s),o=Math.cos(i),u=Math.sin(i);if(t.order==="XYZ"){let m=l*o,g=l*u,f=r*o,d=r*u;e[0]=n*o,e[4]=-n*u,e[8]=h,e[1]=g+f*h,e[5]=m-d*h,e[9]=-r*n,e[2]=d-m*h,e[6]=f+g*h,e[10]=l*n}else if(t.order==="YXZ"){let m=n*o,g=n*u,f=h*o,d=h*u;e[0]=m+d*r,e[4]=f*r-g,e[8]=l*h,e[1]=l*u,e[5]=l*o,e[9]=-r,e[2]=g*r-f,e[6]=d+m*r,e[10]=l*n}else if(t.order==="ZXY"){let m=n*o,g=n*u,f=h*o,d=h*u;e[0]=m-d*r,e[4]=-l*u,e[8]=f+g*r,e[1]=g+f*r,e[5]=l*o,e[9]=d-m*r,e[2]=-l*h,e[6]=r,e[10]=l*n}else if(t.order==="ZYX"){let m=l*o,g=l*u,f=r*o,d=r*u;e[0]=n*o,e[4]=f*h-g,e[8]=m*h+d,e[1]=n*u,e[5]=d*h+m,e[9]=g*h-f,e[2]=-h,e[6]=r*n,e[10]=l*n}else if(t.order==="YZX"){let m=l*n,g=l*h,f=r*n,d=r*h;e[0]=n*o,e[4]=d-m*u,e[8]=f*u+g,e[1]=u,e[5]=l*o,e[9]=-r*o,e[2]=-h*o,e[6]=g*u+f,e[10]=m-d*u}else if(t.order==="XZY"){let m=l*n,g=l*h,f=r*n,d=r*h;e[0]=n*o,e[4]=-u,e[8]=h*o,e[1]=m*u+d,e[5]=l*o,e[9]=g*u-f,e[2]=f*u-g,e[6]=r*o,e[10]=d*u+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hc,t,Vc)}lookAt(t,e,c){let s=this.elements;return e2.subVectors(t,e),e2.lengthSq()===0&&(e2.z=1),e2.normalize(),r3.crossVectors(c,e2),r3.lengthSq()===0&&(Math.abs(c.z)===1?e2.x+=1e-4:e2.z+=1e-4,e2.normalize(),r3.crossVectors(c,e2)),r3.normalize(),c6.crossVectors(e2,r3),s[0]=r3.x,s[4]=c6.x,s[8]=e2.x,s[1]=r3.y,s[5]=c6.y,s[9]=e2.y,s[2]=r3.z,s[6]=c6.z,s[10]=e2.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let c=t.elements,s=e.elements,i=this.elements,l=c[0],r=c[4],n=c[8],h=c[12],o=c[1],u=c[5],m=c[9],g=c[13],f=c[2],d=c[6],v=c[10],p=c[14],y=c[3],b=c[7],z=c[11],E=c[15],H=s[0],k=s[4],Z=s[8],L=s[12],A=s[1],D=s[5],F=s[9],B=s[13],I=s[2],X=s[6],Y=s[10],c1=s[14],R=s[3],o1=s[7],g1=s[11],x1=s[15];return i[0]=l*H+r*A+n*I+h*R,i[4]=l*k+r*D+n*X+h*o1,i[8]=l*Z+r*F+n*Y+h*g1,i[12]=l*L+r*B+n*c1+h*x1,i[1]=o*H+u*A+m*I+g*R,i[5]=o*k+u*D+m*X+g*o1,i[9]=o*Z+u*F+m*Y+g*g1,i[13]=o*L+u*B+m*c1+g*x1,i[2]=f*H+d*A+v*I+p*R,i[6]=f*k+d*D+v*X+p*o1,i[10]=f*Z+d*F+v*Y+p*g1,i[14]=f*L+d*B+v*c1+p*x1,i[3]=y*H+b*A+z*I+E*R,i[7]=y*k+b*D+z*X+E*o1,i[11]=y*Z+b*F+z*Y+E*g1,i[15]=y*L+b*B+z*c1+E*x1,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],c=t[4],s=t[8],i=t[12],l=t[1],r=t[5],n=t[9],h=t[13],o=t[2],u=t[6],m=t[10],g=t[14],f=t[3],d=t[7],v=t[11],p=t[15];return f*(+i*n*u-s*h*u-i*r*m+c*h*m+s*r*g-c*n*g)+d*(+e*n*g-e*h*m+i*l*m-s*l*g+s*h*o-i*n*o)+v*(+e*h*u-e*r*g-i*l*u+c*l*g+i*r*o-c*h*o)+p*(-s*r*o-e*n*u+e*r*m+s*l*u-c*l*m+c*n*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,c){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=c),this}invert(){let t=this.elements,e=t[0],c=t[1],s=t[2],i=t[3],l=t[4],r=t[5],n=t[6],h=t[7],o=t[8],u=t[9],m=t[10],g=t[11],f=t[12],d=t[13],v=t[14],p=t[15],y=u*v*h-d*m*h+d*n*g-r*v*g-u*n*p+r*m*p,b=f*m*h-o*v*h-f*n*g+l*v*g+o*n*p-l*m*p,z=o*d*h-f*u*h+f*r*g-l*d*g-o*r*p+l*u*p,E=f*u*n-o*d*n-f*r*m+l*d*m+o*r*v-l*u*v,H=e*y+c*b+s*z+i*E;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/H;return t[0]=y*k,t[1]=(d*m*i-u*v*i-d*s*g+c*v*g+u*s*p-c*m*p)*k,t[2]=(r*v*i-d*n*i+d*s*h-c*v*h-r*s*p+c*n*p)*k,t[3]=(u*n*i-r*m*i-u*s*h+c*m*h+r*s*g-c*n*g)*k,t[4]=b*k,t[5]=(o*v*i-f*m*i+f*s*g-e*v*g-o*s*p+e*m*p)*k,t[6]=(f*n*i-l*v*i-f*s*h+e*v*h+l*s*p-e*n*p)*k,t[7]=(l*m*i-o*n*i+o*s*h-e*m*h-l*s*g+e*n*g)*k,t[8]=z*k,t[9]=(f*u*i-o*d*i-f*c*g+e*d*g+o*c*p-e*u*p)*k,t[10]=(l*d*i-f*r*i+f*c*h-e*d*h-l*c*p+e*r*p)*k,t[11]=(o*r*i-l*u*i-o*c*h+e*u*h+l*c*g-e*r*g)*k,t[12]=E*k,t[13]=(o*d*s-f*u*s+f*c*m-e*d*m-o*c*v+e*u*v)*k,t[14]=(f*r*s-l*d*s-f*c*n+e*d*n+l*c*v-e*r*v)*k,t[15]=(l*u*s-o*r*s+o*c*n-e*u*n-l*c*m+e*r*m)*k,this}scale(t){let e=this.elements,c=t.x,s=t.y,i=t.z;return e[0]*=c,e[4]*=s,e[8]*=i,e[1]*=c,e[5]*=s,e[9]*=i,e[2]*=c,e[6]*=s,e[10]*=i,e[3]*=c,e[7]*=s,e[11]*=i,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],c=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,c,s))}makeTranslation(t,e,c){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,c,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),c=Math.sin(t);return this.set(1,0,0,0,0,e,-c,0,0,c,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),c=Math.sin(t);return this.set(e,0,c,0,0,1,0,0,-c,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),c=Math.sin(t);return this.set(e,-c,0,0,c,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let c=Math.cos(e),s=Math.sin(e),i=1-c,l=t.x,r=t.y,n=t.z,h=i*l,o=i*r;return this.set(h*l+c,h*r-s*n,h*n+s*r,0,h*r+s*n,o*r+c,o*n-s*l,0,h*n-s*r,o*n+s*l,i*n*n+c,0,0,0,0,1),this}makeScale(t,e,c){return this.set(t,0,0,0,0,e,0,0,0,0,c,0,0,0,0,1),this}makeShear(t,e,c,s,i,l){return this.set(1,c,i,0,t,1,l,0,e,s,1,0,0,0,0,1),this}compose(t,e,c){let s=this.elements,i=e._x,l=e._y,r=e._z,n=e._w,h=i+i,o=l+l,u=r+r,m=i*h,g=i*o,f=i*u,d=l*o,v=l*u,p=r*u,y=n*h,b=n*o,z=n*u,E=c.x,H=c.y,k=c.z;return s[0]=(1-(d+p))*E,s[1]=(g+z)*E,s[2]=(f-b)*E,s[3]=0,s[4]=(g-z)*H,s[5]=(1-(m+p))*H,s[6]=(v+y)*H,s[7]=0,s[8]=(f+b)*k,s[9]=(v-y)*k,s[10]=(1-(m+d))*k,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,c){let s=this.elements,i=J3.set(s[0],s[1],s[2]).length(),l=J3.set(s[4],s[5],s[6]).length(),r=J3.set(s[8],s[9],s[10]).length();this.determinant()<0&&(i=-i),t.x=s[12],t.y=s[13],t.z=s[14],d2.copy(this);let h=1/i,o=1/l,u=1/r;return d2.elements[0]*=h,d2.elements[1]*=h,d2.elements[2]*=h,d2.elements[4]*=o,d2.elements[5]*=o,d2.elements[6]*=o,d2.elements[8]*=u,d2.elements[9]*=u,d2.elements[10]*=u,e.setFromRotationMatrix(d2),c.x=i,c.y=l,c.z=r,this}makePerspective(t,e,c,s,i,l,r=z2,n=!1){let h=this.elements,o=2*i/(e-t),u=2*i/(c-s),m=(e+t)/(e-t),g=(c+s)/(c-s),f,d;if(n)f=i/(l-i),d=l*i/(l-i);else if(r===z2)f=-(l+i)/(l-i),d=-2*l*i/(l-i);else if(r===s5)f=-l/(l-i),d=-l*i/(l-i);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return h[0]=o,h[4]=0,h[8]=m,h[12]=0,h[1]=0,h[5]=u,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=d,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,c,s,i,l,r=z2,n=!1){let h=this.elements,o=2/(e-t),u=2/(c-s),m=-(e+t)/(e-t),g=-(c+s)/(c-s),f,d;if(n)f=1/(l-i),d=l/(l-i);else if(r===z2)f=-2/(l-i),d=-(l+i)/(l-i);else if(r===s5)f=-1/(l-i),d=-i/(l-i);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return h[0]=o,h[4]=0,h[8]=0,h[12]=m,h[1]=0,h[5]=u,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=f,h[14]=d,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,c=t.elements;for(let s=0;s<16;s++)if(e[s]!==c[s])return!1;return!0}fromArray(t,e=0){for(let c=0;c<16;c++)this.elements[c]=t[c+e];return this}toArray(t=[],e=0){let c=this.elements;return t[e]=c[0],t[e+1]=c[1],t[e+2]=c[2],t[e+3]=c[3],t[e+4]=c[4],t[e+5]=c[5],t[e+6]=c[6],t[e+7]=c[7],t[e+8]=c[8],t[e+9]=c[9],t[e+10]=c[10],t[e+11]=c[11],t[e+12]=c[12],t[e+13]=c[13],t[e+14]=c[14],t[e+15]=c[15],t}},J3=new j,d2=new h0,Hc=new j(0,0,0),Vc=new j(1,1,1),r3=new j,c6=new j,e2=new j,xt=new h0,wt=new Y2,b2=class a{constructor(t=0,e=0,c=0,s=a.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=c,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,c,s=this._order){return this._x=t,this._y=e,this._z=c,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,c=!0){let s=t.elements,i=s[0],l=s[4],r=s[8],n=s[1],h=s[5],o=s[9],u=s[2],m=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(a0(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-o,g),this._z=Math.atan2(-l,i)):(this._x=Math.atan2(m,h),this._z=0);break;case"YXZ":this._x=Math.asin(-a0(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(r,g),this._z=Math.atan2(n,h)):(this._y=Math.atan2(-u,i),this._z=0);break;case"ZXY":this._x=Math.asin(a0(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-l,h)):(this._y=0,this._z=Math.atan2(n,i));break;case"ZYX":this._y=Math.asin(-a0(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,g),this._z=Math.atan2(n,i)):(this._x=0,this._z=Math.atan2(-l,h));break;case"YZX":this._z=Math.asin(a0(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(-o,h),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(r,g));break;case"XZY":this._z=Math.asin(-a0(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(m,h),this._y=Math.atan2(r,i)):(this._x=Math.atan2(-o,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,c===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,c){return xt.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xt,e,c)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wt.setFromEuler(this),this.setFromQuaternion(wt,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};b2.DEFAULT_ORDER="XYZ";var u4=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ec=0,yt=new j,$3=new Y2,O2=new h0,s6=new j,Y4=new j,kc=new j,Tc=new Y2,Ct=new j(1,0,0),At=new j(0,1,0),Lt=new j(0,0,1),St={type:"added"},Fc={type:"removed"},Q3={type:"childadded",child:null},b8={type:"childremoved",child:null},O0=class a extends X2{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ec++}),this.uuid=y4(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a.DEFAULT_UP.clone();let t=new j,e=new b2,c=new Y2,s=new j(1,1,1);function i(){c.setFromEuler(e,!1)}function l(){e.setFromQuaternion(c,void 0,!1)}e._onChange(i),c._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:c},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new h0},normalMatrix:{value:new X1}}),this.matrix=new h0,this.matrixWorld=new h0,this.matrixAutoUpdate=a.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=a.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new u4,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $3.setFromAxisAngle(t,e),this.quaternion.multiply($3),this}rotateOnWorldAxis(t,e){return $3.setFromAxisAngle(t,e),this.quaternion.premultiply($3),this}rotateX(t){return this.rotateOnAxis(Ct,t)}rotateY(t){return this.rotateOnAxis(At,t)}rotateZ(t){return this.rotateOnAxis(Lt,t)}translateOnAxis(t,e){return yt.copy(t).applyQuaternion(this.quaternion),this.position.add(yt.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ct,t)}translateY(t){return this.translateOnAxis(At,t)}translateZ(t){return this.translateOnAxis(Lt,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(O2.copy(this.matrixWorld).invert())}lookAt(t,e,c){t.isVector3?s6.copy(t):s6.set(t,e,c);let s=this.parent;this.updateWorldMatrix(!0,!1),Y4.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?O2.lookAt(Y4,s6,this.up):O2.lookAt(s6,Y4,this.up),this.quaternion.setFromRotationMatrix(O2),s&&(O2.extractRotation(s.matrixWorld),$3.setFromRotationMatrix(O2),this.quaternion.premultiply($3.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(St),Q3.child=t,this.dispatchEvent(Q3),Q3.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let c=0;c<arguments.length;c++)this.remove(arguments[c]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fc),b8.child=t,this.dispatchEvent(b8),b8.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),O2.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),O2.multiply(t.parent.matrixWorld)),t.applyMatrix4(O2),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(St),Q3.child=t,this.dispatchEvent(Q3),Q3.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let c=0,s=this.children.length;c<s;c++){let l=this.children[c].getObjectByProperty(t,e);if(l!==void 0)return l}}getObjectsByProperty(t,e,c=[]){this[t]===e&&c.push(this);let s=this.children;for(let i=0,l=s.length;i<l;i++)s[i].getObjectsByProperty(t,e,c);return c}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Y4,t,kc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Y4,Tc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let c=0,s=e.length;c<s;c++)e[c].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let c=0,s=e.length;c<s;c++)e[c].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let c=0,s=e.length;c<s;c++)e[c].updateMatrixWorld(t)}updateWorldMatrix(t,e){let c=this.parent;if(t===!0&&c!==null&&c.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let i=0,l=s.length;i<l;i++)s[i].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",c={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},c.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(r=>({...r})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function i(r,n){return r[n.uuid]===void 0&&(r[n.uuid]=n.toJSON(t)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=i(t.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let n=r.shapes;if(Array.isArray(n))for(let h=0,o=n.length;h<o;h++){let u=n[h];i(t.shapes,u)}else i(t.shapes,n)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let n=0,h=this.material.length;n<h;n++)r.push(i(t.materials,this.material[n]));s.material=r}else s.material=i(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){let n=this.animations[r];s.animations.push(i(t.animations,n))}}if(e){let r=l(t.geometries),n=l(t.materials),h=l(t.textures),o=l(t.images),u=l(t.shapes),m=l(t.skeletons),g=l(t.animations),f=l(t.nodes);r.length>0&&(c.geometries=r),n.length>0&&(c.materials=n),h.length>0&&(c.textures=h),o.length>0&&(c.images=o),u.length>0&&(c.shapes=u),m.length>0&&(c.skeletons=m),g.length>0&&(c.animations=g),f.length>0&&(c.nodes=f)}return c.object=s,c;function l(r){let n=[];for(let h in r){let o=r[h];delete o.metadata,n.push(o)}return n}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let c=0;c<t.children.length;c++){let s=t.children[c];this.add(s.clone())}return this}};O0.DEFAULT_UP=new j(0,1,0);O0.DEFAULT_MATRIX_AUTO_UPDATE=!0;O0.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var f2=new j,U2=new j,M8=new j,G2=new j,t4=new j,e4=new j,_t=new j,x8=new j,w8=new j,y8=new j,C8=new w0,A8=new w0,L8=new w0,o3=class a{constructor(t=new j,e=new j,c=new j){this.a=t,this.b=e,this.c=c}static getNormal(t,e,c,s){s.subVectors(c,e),f2.subVectors(t,e),s.cross(f2);let i=s.lengthSq();return i>0?s.multiplyScalar(1/Math.sqrt(i)):s.set(0,0,0)}static getBarycoord(t,e,c,s,i){f2.subVectors(s,e),U2.subVectors(c,e),M8.subVectors(t,e);let l=f2.dot(f2),r=f2.dot(U2),n=f2.dot(M8),h=U2.dot(U2),o=U2.dot(M8),u=l*h-r*r;if(u===0)return i.set(0,0,0),null;let m=1/u,g=(h*n-r*o)*m,f=(l*o-r*n)*m;return i.set(1-g-f,f,g)}static containsPoint(t,e,c,s){return this.getBarycoord(t,e,c,s,G2)===null?!1:G2.x>=0&&G2.y>=0&&G2.x+G2.y<=1}static getInterpolation(t,e,c,s,i,l,r,n){return this.getBarycoord(t,e,c,s,G2)===null?(n.x=0,n.y=0,"z"in n&&(n.z=0),"w"in n&&(n.w=0),null):(n.setScalar(0),n.addScaledVector(i,G2.x),n.addScaledVector(l,G2.y),n.addScaledVector(r,G2.z),n)}static getInterpolatedAttribute(t,e,c,s,i,l){return C8.setScalar(0),A8.setScalar(0),L8.setScalar(0),C8.fromBufferAttribute(t,e),A8.fromBufferAttribute(t,c),L8.fromBufferAttribute(t,s),l.setScalar(0),l.addScaledVector(C8,i.x),l.addScaledVector(A8,i.y),l.addScaledVector(L8,i.z),l}static isFrontFacing(t,e,c,s){return f2.subVectors(c,e),U2.subVectors(t,e),f2.cross(U2).dot(s)<0}set(t,e,c){return this.a.copy(t),this.b.copy(e),this.c.copy(c),this}setFromPointsAndIndices(t,e,c,s){return this.a.copy(t[e]),this.b.copy(t[c]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,c,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,c),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return f2.subVectors(this.c,this.b),U2.subVectors(this.a,this.b),f2.cross(U2).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return a.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return a.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,c,s,i){return a.getInterpolation(t,this.a,this.b,this.c,e,c,s,i)}containsPoint(t){return a.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return a.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let c=this.a,s=this.b,i=this.c,l,r;t4.subVectors(s,c),e4.subVectors(i,c),x8.subVectors(t,c);let n=t4.dot(x8),h=e4.dot(x8);if(n<=0&&h<=0)return e.copy(c);w8.subVectors(t,s);let o=t4.dot(w8),u=e4.dot(w8);if(o>=0&&u<=o)return e.copy(s);let m=n*u-o*h;if(m<=0&&n>=0&&o<=0)return l=n/(n-o),e.copy(c).addScaledVector(t4,l);y8.subVectors(t,i);let g=t4.dot(y8),f=e4.dot(y8);if(f>=0&&g<=f)return e.copy(i);let d=g*h-n*f;if(d<=0&&h>=0&&f<=0)return r=h/(h-f),e.copy(c).addScaledVector(e4,r);let v=o*f-g*u;if(v<=0&&u-o>=0&&g-f>=0)return _t.subVectors(i,s),r=(u-o)/(u-o+(g-f)),e.copy(s).addScaledVector(_t,r);let p=1/(v+d+m);return l=d*p,r=m*p,e.copy(c).addScaledVector(t4,l).addScaledVector(e4,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Te={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},n3={h:0,s:0,l:0},i6={h:0,s:0,l:0};function S8(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}var K1=class{constructor(t,e,c){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,c)}set(t,e,c){if(e===void 0&&c===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,c);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=L0){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,r0.colorSpaceToWorking(this,e),this}setRGB(t,e,c,s=r0.workingColorSpace){return this.r=t,this.g=e,this.b=c,r0.colorSpaceToWorking(this,s),this}setHSL(t,e,c,s=r0.workingColorSpace){if(t=Cc(t,1),e=a0(e,0,1),c=a0(c,0,1),e===0)this.r=this.g=this.b=c;else{let i=c<=.5?c*(1+e):c+e-c*e,l=2*c-i;this.r=S8(l,i,t+1/3),this.g=S8(l,i,t),this.b=S8(l,i,t-1/3)}return r0.colorSpaceToWorking(this,s),this}setStyle(t,e=L0){function c(i){i!==void 0&&parseFloat(i)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let i,l=s[1],r=s[2];switch(l){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return c(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,e);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return c(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,e);break;case"hsl":case"hsla":if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return c(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let i=s[1],l=i.length;if(l===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,e);if(l===6)return this.setHex(parseInt(i,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=L0){let c=Te[t.toLowerCase()];return c!==void 0?this.setHex(c,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=W2(t.r),this.g=W2(t.g),this.b=W2(t.b),this}copyLinearToSRGB(t){return this.r=l4(t.r),this.g=l4(t.g),this.b=l4(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=L0){return r0.workingToColorSpace(Z0.copy(this),t),Math.round(a0(Z0.r*255,0,255))*65536+Math.round(a0(Z0.g*255,0,255))*256+Math.round(a0(Z0.b*255,0,255))}getHexString(t=L0){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=r0.workingColorSpace){r0.workingToColorSpace(Z0.copy(this),e);let c=Z0.r,s=Z0.g,i=Z0.b,l=Math.max(c,s,i),r=Math.min(c,s,i),n,h,o=(r+l)/2;if(r===l)n=0,h=0;else{let u=l-r;switch(h=o<=.5?u/(l+r):u/(2-l-r),l){case c:n=(s-i)/u+(s<i?6:0);break;case s:n=(i-c)/u+2;break;case i:n=(c-s)/u+4;break}n/=6}return t.h=n,t.s=h,t.l=o,t}getRGB(t,e=r0.workingColorSpace){return r0.workingToColorSpace(Z0.copy(this),e),t.r=Z0.r,t.g=Z0.g,t.b=Z0.b,t}getStyle(t=L0){r0.workingToColorSpace(Z0.copy(this),t);let e=Z0.r,c=Z0.g,s=Z0.b;return t!==L0?`color(${t} ${e.toFixed(3)} ${c.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(c*255)},${Math.round(s*255)})`}offsetHSL(t,e,c){return this.getHSL(n3),this.setHSL(n3.h+t,n3.s+e,n3.l+c)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,c){return this.r=t.r+(e.r-t.r)*c,this.g=t.g+(e.g-t.g)*c,this.b=t.b+(e.b-t.b)*c,this}lerpHSL(t,e){this.getHSL(n3),t.getHSL(i6);let c=h8(n3.h,i6.h,e),s=h8(n3.s,i6.s,e),i=h8(n3.l,i6.l,e);return this.setHSL(c,s,i),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,c=this.g,s=this.b,i=t.elements;return this.r=i[0]*e+i[3]*c+i[6]*s,this.g=i[1]*e+i[4]*c+i[7]*s,this.b=i[2]*e+i[5]*c+i[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Z0=new K1;K1.NAMES=Te;var Zc=0,g3=class extends X2{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zc++}),this.uuid=y4(),this.name="",this.type="Material",this.blending=H3,this.side=j2,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=x6,this.blendDst=w6,this.blendEquation=m3,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K1(0,0,0),this.blendAlpha=0,this.depthFunc=V3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=P8,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_3,this.stencilZFail=_3,this.stencilZPass=_3,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let c=t[e];if(c===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(c):s&&s.isVector3&&c&&c.isVector3?s.copy(c):this[e]=c}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let c={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};c.uuid=this.uuid,c.type=this.type,this.name!==""&&(c.name=this.name),this.color&&this.color.isColor&&(c.color=this.color.getHex()),this.roughness!==void 0&&(c.roughness=this.roughness),this.metalness!==void 0&&(c.metalness=this.metalness),this.sheen!==void 0&&(c.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(c.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(c.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(c.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(c.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(c.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(c.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(c.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(c.shininess=this.shininess),this.clearcoat!==void 0&&(c.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(c.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(c.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(c.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(c.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,c.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(c.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(c.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(c.dispersion=this.dispersion),this.iridescence!==void 0&&(c.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(c.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(c.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(c.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(c.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(c.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(c.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(c.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(c.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(c.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(c.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(c.lightMap=this.lightMap.toJSON(t).uuid,c.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(c.aoMap=this.aoMap.toJSON(t).uuid,c.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(c.bumpMap=this.bumpMap.toJSON(t).uuid,c.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(c.normalMap=this.normalMap.toJSON(t).uuid,c.normalMapType=this.normalMapType,c.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(c.displacementMap=this.displacementMap.toJSON(t).uuid,c.displacementScale=this.displacementScale,c.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(c.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(c.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(c.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(c.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(c.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(c.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(c.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(c.combine=this.combine)),this.envMapRotation!==void 0&&(c.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(c.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(c.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(c.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(c.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(c.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(c.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(c.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(c.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(c.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(c.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(c.size=this.size),this.shadowSide!==null&&(c.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(c.sizeAttenuation=this.sizeAttenuation),this.blending!==H3&&(c.blending=this.blending),this.side!==j2&&(c.side=this.side),this.vertexColors===!0&&(c.vertexColors=!0),this.opacity<1&&(c.opacity=this.opacity),this.transparent===!0&&(c.transparent=!0),this.blendSrc!==x6&&(c.blendSrc=this.blendSrc),this.blendDst!==w6&&(c.blendDst=this.blendDst),this.blendEquation!==m3&&(c.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(c.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(c.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(c.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(c.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(c.blendAlpha=this.blendAlpha),this.depthFunc!==V3&&(c.depthFunc=this.depthFunc),this.depthTest===!1&&(c.depthTest=this.depthTest),this.depthWrite===!1&&(c.depthWrite=this.depthWrite),this.colorWrite===!1&&(c.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(c.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==P8&&(c.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(c.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(c.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_3&&(c.stencilFail=this.stencilFail),this.stencilZFail!==_3&&(c.stencilZFail=this.stencilZFail),this.stencilZPass!==_3&&(c.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(c.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(c.rotation=this.rotation),this.polygonOffset===!0&&(c.polygonOffset=!0),this.polygonOffsetFactor!==0&&(c.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(c.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(c.linewidth=this.linewidth),this.dashSize!==void 0&&(c.dashSize=this.dashSize),this.gapSize!==void 0&&(c.gapSize=this.gapSize),this.scale!==void 0&&(c.scale=this.scale),this.dithering===!0&&(c.dithering=!0),this.alphaTest>0&&(c.alphaTest=this.alphaTest),this.alphaHash===!0&&(c.alphaHash=!0),this.alphaToCoverage===!0&&(c.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(c.premultipliedAlpha=!0),this.forceSinglePass===!0&&(c.forceSinglePass=!0),this.wireframe===!0&&(c.wireframe=!0),this.wireframeLinewidth>1&&(c.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(c.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(c.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(c.flatShading=!0),this.visible===!1&&(c.visible=!1),this.toneMapped===!1&&(c.toneMapped=!1),this.fog===!1&&(c.fog=!1),Object.keys(this.userData).length>0&&(c.userData=this.userData);function s(i){let l=[];for(let r in i){let n=i[r];delete n.metadata,l.push(n)}return l}if(e){let i=s(t.textures),l=s(t.images);i.length>0&&(c.textures=i),l.length>0&&(c.images=l)}return c}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,c=null;if(e!==null){let s=e.length;c=new Array(s);for(let i=0;i!==s;++i)c[i]=e[i].clone()}return this.clippingPlanes=c,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},i2=class extends g3{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new K1(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new b2,this.combine=e9,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var A0=new j,l6=new p1,Dc=0,j0=class{constructor(t,e,c=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dc++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=c,this.usage=B8,this.updateRanges=[],this.gpuType=C2,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,c){t*=this.itemSize,c*=e.itemSize;for(let s=0,i=this.itemSize;s<i;s++)this.array[t+s]=e.array[c+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,c=this.count;e<c;e++)l6.fromBufferAttribute(this,e),l6.applyMatrix3(t),this.setXY(e,l6.x,l6.y);else if(this.itemSize===3)for(let e=0,c=this.count;e<c;e++)A0.fromBufferAttribute(this,e),A0.applyMatrix3(t),this.setXYZ(e,A0.x,A0.y,A0.z);return this}applyMatrix4(t){for(let e=0,c=this.count;e<c;e++)A0.fromBufferAttribute(this,e),A0.applyMatrix4(t),this.setXYZ(e,A0.x,A0.y,A0.z);return this}applyNormalMatrix(t){for(let e=0,c=this.count;e<c;e++)A0.fromBufferAttribute(this,e),A0.applyNormalMatrix(t),this.setXYZ(e,A0.x,A0.y,A0.z);return this}transformDirection(t){for(let e=0,c=this.count;e<c;e++)A0.fromBufferAttribute(this,e),A0.transformDirection(t),this.setXYZ(e,A0.x,A0.y,A0.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let c=this.array[t*this.itemSize+e];return this.normalized&&(c=W4(c,this.array)),c}setComponent(t,e,c){return this.normalized&&(c=W0(c,this.array)),this.array[t*this.itemSize+e]=c,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=W4(e,this.array)),e}setX(t,e){return this.normalized&&(e=W0(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=W4(e,this.array)),e}setY(t,e){return this.normalized&&(e=W0(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=W4(e,this.array)),e}setZ(t,e){return this.normalized&&(e=W0(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=W4(e,this.array)),e}setW(t,e){return this.normalized&&(e=W0(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,c){return t*=this.itemSize,this.normalized&&(e=W0(e,this.array),c=W0(c,this.array)),this.array[t+0]=e,this.array[t+1]=c,this}setXYZ(t,e,c,s){return t*=this.itemSize,this.normalized&&(e=W0(e,this.array),c=W0(c,this.array),s=W0(s,this.array)),this.array[t+0]=e,this.array[t+1]=c,this.array[t+2]=s,this}setXYZW(t,e,c,s,i){return t*=this.itemSize,this.normalized&&(e=W0(e,this.array),c=W0(c,this.array),s=W0(s,this.array),i=W0(i,this.array)),this.array[t+0]=e,this.array[t+1]=c,this.array[t+2]=s,this.array[t+3]=i,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==B8&&(t.usage=this.usage),t}};var n5=class extends j0{constructor(t,e,c){super(new Uint16Array(t),e,c)}};var h5=class extends j0{constructor(t,e,c){super(new Uint32Array(t),e,c)}};var i0=class extends j0{constructor(t,e,c){super(new Float32Array(t),e,c)}},Rc=0,m2=new h0,_8=new O0,a4=new j,a2=new H2,K4=new H2,V0=new j,E0=class a extends X2{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rc++}),this.uuid=y4(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(p9(t)?h5:n5)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,c=0){this.groups.push({start:t,count:e,materialIndex:c})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let c=this.attributes.normal;if(c!==void 0){let i=new X1().getNormalMatrix(t);c.applyNormalMatrix(i),c.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return m2.makeRotationFromQuaternion(t),this.applyMatrix4(m2),this}rotateX(t){return m2.makeRotationX(t),this.applyMatrix4(m2),this}rotateY(t){return m2.makeRotationY(t),this.applyMatrix4(m2),this}rotateZ(t){return m2.makeRotationZ(t),this.applyMatrix4(m2),this}translate(t,e,c){return m2.makeTranslation(t,e,c),this.applyMatrix4(m2),this}scale(t,e,c){return m2.makeScale(t,e,c),this.applyMatrix4(m2),this}lookAt(t){return _8.lookAt(t),_8.updateMatrix(),this.applyMatrix4(_8.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(a4).negate(),this.translate(a4.x,a4.y,a4.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let c=[];for(let s=0,i=t.length;s<i;s++){let l=t[s];c.push(l.x,l.y,l.z||0)}this.setAttribute("position",new i0(c,3))}else{let c=Math.min(t.length,e.count);for(let s=0;s<c;s++){let i=t[s];e.setXYZ(s,i.x,i.y,i.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new H2);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let c=0,s=e.length;c<s;c++){let i=e[c];a2.setFromBufferAttribute(i),this.morphTargetsRelative?(V0.addVectors(this.boundingBox.min,a2.min),this.boundingBox.expandByPoint(V0),V0.addVectors(this.boundingBox.max,a2.max),this.boundingBox.expandByPoint(V0)):(this.boundingBox.expandByPoint(a2.min),this.boundingBox.expandByPoint(a2.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new p3);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){let c=this.boundingSphere.center;if(a2.setFromBufferAttribute(t),e)for(let i=0,l=e.length;i<l;i++){let r=e[i];K4.setFromBufferAttribute(r),this.morphTargetsRelative?(V0.addVectors(a2.min,K4.min),a2.expandByPoint(V0),V0.addVectors(a2.max,K4.max),a2.expandByPoint(V0)):(a2.expandByPoint(K4.min),a2.expandByPoint(K4.max))}a2.getCenter(c);let s=0;for(let i=0,l=t.count;i<l;i++)V0.fromBufferAttribute(t,i),s=Math.max(s,c.distanceToSquared(V0));if(e)for(let i=0,l=e.length;i<l;i++){let r=e[i],n=this.morphTargetsRelative;for(let h=0,o=r.count;h<o;h++)V0.fromBufferAttribute(r,h),n&&(a4.fromBufferAttribute(t,h),V0.add(a4)),s=Math.max(s,c.distanceToSquared(V0))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let c=e.position,s=e.normal,i=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new j0(new Float32Array(4*c.count),4));let l=this.getAttribute("tangent"),r=[],n=[];for(let Z=0;Z<c.count;Z++)r[Z]=new j,n[Z]=new j;let h=new j,o=new j,u=new j,m=new p1,g=new p1,f=new p1,d=new j,v=new j;function p(Z,L,A){h.fromBufferAttribute(c,Z),o.fromBufferAttribute(c,L),u.fromBufferAttribute(c,A),m.fromBufferAttribute(i,Z),g.fromBufferAttribute(i,L),f.fromBufferAttribute(i,A),o.sub(h),u.sub(h),g.sub(m),f.sub(m);let D=1/(g.x*f.y-f.x*g.y);isFinite(D)&&(d.copy(o).multiplyScalar(f.y).addScaledVector(u,-g.y).multiplyScalar(D),v.copy(u).multiplyScalar(g.x).addScaledVector(o,-f.x).multiplyScalar(D),r[Z].add(d),r[L].add(d),r[A].add(d),n[Z].add(v),n[L].add(v),n[A].add(v))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let Z=0,L=y.length;Z<L;++Z){let A=y[Z],D=A.start,F=A.count;for(let B=D,I=D+F;B<I;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let b=new j,z=new j,E=new j,H=new j;function k(Z){E.fromBufferAttribute(s,Z),H.copy(E);let L=r[Z];b.copy(L),b.sub(E.multiplyScalar(E.dot(L))).normalize(),z.crossVectors(H,L);let D=z.dot(n[Z])<0?-1:1;l.setXYZW(Z,b.x,b.y,b.z,D)}for(let Z=0,L=y.length;Z<L;++Z){let A=y[Z],D=A.start,F=A.count;for(let B=D,I=D+F;B<I;B+=3)k(t.getX(B+0)),k(t.getX(B+1)),k(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let c=this.getAttribute("normal");if(c===void 0)c=new j0(new Float32Array(e.count*3),3),this.setAttribute("normal",c);else for(let m=0,g=c.count;m<g;m++)c.setXYZ(m,0,0,0);let s=new j,i=new j,l=new j,r=new j,n=new j,h=new j,o=new j,u=new j;if(t)for(let m=0,g=t.count;m<g;m+=3){let f=t.getX(m+0),d=t.getX(m+1),v=t.getX(m+2);s.fromBufferAttribute(e,f),i.fromBufferAttribute(e,d),l.fromBufferAttribute(e,v),o.subVectors(l,i),u.subVectors(s,i),o.cross(u),r.fromBufferAttribute(c,f),n.fromBufferAttribute(c,d),h.fromBufferAttribute(c,v),r.add(o),n.add(o),h.add(o),c.setXYZ(f,r.x,r.y,r.z),c.setXYZ(d,n.x,n.y,n.z),c.setXYZ(v,h.x,h.y,h.z)}else for(let m=0,g=e.count;m<g;m+=3)s.fromBufferAttribute(e,m+0),i.fromBufferAttribute(e,m+1),l.fromBufferAttribute(e,m+2),o.subVectors(l,i),u.subVectors(s,i),o.cross(u),c.setXYZ(m+0,o.x,o.y,o.z),c.setXYZ(m+1,o.x,o.y,o.z),c.setXYZ(m+2,o.x,o.y,o.z);this.normalizeNormals(),c.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,c=t.count;e<c;e++)V0.fromBufferAttribute(t,e),V0.normalize(),t.setXYZ(e,V0.x,V0.y,V0.z)}toNonIndexed(){function t(r,n){let h=r.array,o=r.itemSize,u=r.normalized,m=new h.constructor(n.length*o),g=0,f=0;for(let d=0,v=n.length;d<v;d++){r.isInterleavedBufferAttribute?g=n[d]*r.data.stride+r.offset:g=n[d]*o;for(let p=0;p<o;p++)m[f++]=h[g++]}return new j0(m,o,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new a,c=this.index.array,s=this.attributes;for(let r in s){let n=s[r],h=t(n,c);e.setAttribute(r,h)}let i=this.morphAttributes;for(let r in i){let n=[],h=i[r];for(let o=0,u=h.length;o<u;o++){let m=h[o],g=t(m,c);n.push(g)}e.morphAttributes[r]=n}e.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let r=0,n=l.length;r<n;r++){let h=l[r];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let n=this.parameters;for(let h in n)n[h]!==void 0&&(t[h]=n[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let c=this.attributes;for(let n in c){let h=c[n];t.data.attributes[n]=h.toJSON(t.data)}let s={},i=!1;for(let n in this.morphAttributes){let h=this.morphAttributes[n],o=[];for(let u=0,m=h.length;u<m;u++){let g=h[u];o.push(g.toJSON(t.data))}o.length>0&&(s[n]=o,i=!0)}i&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(t.data.groups=JSON.parse(JSON.stringify(l)));let r=this.boundingSphere;return r!==null&&(t.data.boundingSphere=r.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let c=t.index;c!==null&&this.setIndex(c.clone());let s=t.attributes;for(let h in s){let o=s[h];this.setAttribute(h,o.clone(e))}let i=t.morphAttributes;for(let h in i){let o=[],u=i[h];for(let m=0,g=u.length;m<g;m++)o.push(u[m].clone(e));this.morphAttributes[h]=o}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let h=0,o=l.length;h<o;h++){let u=l[h];this.addGroup(u.start,u.count,u.materialIndex)}let r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());let n=t.boundingSphere;return n!==null&&(this.boundingSphere=n.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ht=new h0,L3=new r5,r6=new p3,Vt=new j,n6=new j,h6=new j,o6=new j,H8=new j,u6=new j,Et=new j,m6=new j,c0=class extends O0{constructor(t=new E0,e=new i2){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,c=Object.keys(e);if(c.length>0){let s=e[c[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,l=s.length;i<l;i++){let r=s[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=i}}}}getVertexPosition(t,e){let c=this.geometry,s=c.attributes.position,i=c.morphAttributes.position,l=c.morphTargetsRelative;e.fromBufferAttribute(s,t);let r=this.morphTargetInfluences;if(i&&r){u6.set(0,0,0);for(let n=0,h=i.length;n<h;n++){let o=r[n],u=i[n];o!==0&&(H8.fromBufferAttribute(u,t),l?u6.addScaledVector(H8,o):u6.addScaledVector(H8.sub(e),o))}e.add(u6)}return e}raycast(t,e){let c=this.geometry,s=this.material,i=this.matrixWorld;s!==void 0&&(c.boundingSphere===null&&c.computeBoundingSphere(),r6.copy(c.boundingSphere),r6.applyMatrix4(i),L3.copy(t.ray).recast(t.near),!(r6.containsPoint(L3.origin)===!1&&(L3.intersectSphere(r6,Vt)===null||L3.origin.distanceToSquared(Vt)>(t.far-t.near)**2))&&(Ht.copy(i).invert(),L3.copy(t.ray).applyMatrix4(Ht),!(c.boundingBox!==null&&L3.intersectsBox(c.boundingBox)===!1)&&this._computeIntersections(t,e,L3)))}_computeIntersections(t,e,c){let s,i=this.geometry,l=this.material,r=i.index,n=i.attributes.position,h=i.attributes.uv,o=i.attributes.uv1,u=i.attributes.normal,m=i.groups,g=i.drawRange;if(r!==null)if(Array.isArray(l))for(let f=0,d=m.length;f<d;f++){let v=m[f],p=l[v.materialIndex],y=Math.max(v.start,g.start),b=Math.min(r.count,Math.min(v.start+v.count,g.start+g.count));for(let z=y,E=b;z<E;z+=3){let H=r.getX(z),k=r.getX(z+1),Z=r.getX(z+2);s=p6(this,p,t,c,h,o,u,H,k,Z),s&&(s.faceIndex=Math.floor(z/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let f=Math.max(0,g.start),d=Math.min(r.count,g.start+g.count);for(let v=f,p=d;v<p;v+=3){let y=r.getX(v),b=r.getX(v+1),z=r.getX(v+2);s=p6(this,l,t,c,h,o,u,y,b,z),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(n!==void 0)if(Array.isArray(l))for(let f=0,d=m.length;f<d;f++){let v=m[f],p=l[v.materialIndex],y=Math.max(v.start,g.start),b=Math.min(n.count,Math.min(v.start+v.count,g.start+g.count));for(let z=y,E=b;z<E;z+=3){let H=z,k=z+1,Z=z+2;s=p6(this,p,t,c,h,o,u,H,k,Z),s&&(s.faceIndex=Math.floor(z/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let f=Math.max(0,g.start),d=Math.min(n.count,g.start+g.count);for(let v=f,p=d;v<p;v+=3){let y=v,b=v+1,z=v+2;s=p6(this,l,t,c,h,o,u,y,b,z),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};function Pc(a,t,e,c,s,i,l,r){let n;if(t.side===k0?n=c.intersectTriangle(l,i,s,!0,r):n=c.intersectTriangle(s,i,l,t.side===j2,r),n===null)return null;m6.copy(r),m6.applyMatrix4(a.matrixWorld);let h=e.ray.origin.distanceTo(m6);return h<e.near||h>e.far?null:{distance:h,point:m6.clone(),object:a}}function p6(a,t,e,c,s,i,l,r,n,h){a.getVertexPosition(r,n6),a.getVertexPosition(n,h6),a.getVertexPosition(h,o6);let o=Pc(a,t,e,c,n6,h6,o6,Et);if(o){let u=new j;o3.getBarycoord(Et,n6,h6,o6,u),s&&(o.uv=o3.getInterpolatedAttribute(s,r,n,h,u,new p1)),i&&(o.uv1=o3.getInterpolatedAttribute(i,r,n,h,u,new p1)),l&&(o.normal=o3.getInterpolatedAttribute(l,r,n,h,u,new j),o.normal.dot(c.direction)>0&&o.normal.multiplyScalar(-1));let m={a:r,b:n,c:h,normal:new j,materialIndex:0};o3.getNormal(n6,h6,o6,m.normal),o.face=m,o.barycoord=u}return o}var Y0=class a extends E0{constructor(t=1,e=1,c=1,s=1,i=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:c,widthSegments:s,heightSegments:i,depthSegments:l};let r=this;s=Math.floor(s),i=Math.floor(i),l=Math.floor(l);let n=[],h=[],o=[],u=[],m=0,g=0;f("z","y","x",-1,-1,c,e,t,l,i,0),f("z","y","x",1,-1,c,e,-t,l,i,1),f("x","z","y",1,1,t,c,e,s,l,2),f("x","z","y",1,-1,t,c,-e,s,l,3),f("x","y","z",1,-1,t,e,c,s,i,4),f("x","y","z",-1,-1,t,e,-c,s,i,5),this.setIndex(n),this.setAttribute("position",new i0(h,3)),this.setAttribute("normal",new i0(o,3)),this.setAttribute("uv",new i0(u,2));function f(d,v,p,y,b,z,E,H,k,Z,L){let A=z/k,D=E/Z,F=z/2,B=E/2,I=H/2,X=k+1,Y=Z+1,c1=0,R=0,o1=new j;for(let g1=0;g1<Y;g1++){let x1=g1*D-B;for(let S1=0;S1<X;S1++){let G1=S1*A-F;o1[d]=G1*y,o1[v]=x1*b,o1[p]=I,h.push(o1.x,o1.y,o1.z),o1[d]=0,o1[v]=0,o1[p]=H>0?1:-1,o.push(o1.x,o1.y,o1.z),u.push(S1/k),u.push(1-g1/Z),c1+=1}}for(let g1=0;g1<Z;g1++)for(let x1=0;x1<k;x1++){let S1=m+x1+X*g1,G1=m+x1+X*(g1+1),K=m+(x1+1)+X*(g1+1),P=m+(x1+1)+X*g1;n.push(S1,G1,P),n.push(G1,K,P),R+=6}r.addGroup(g,R,L),g+=R,m+=c1}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function P3(a){let t={};for(let e in a){t[e]={};for(let c in a[e]){let s=a[e][c];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][c]=null):t[e][c]=s.clone():Array.isArray(s)?t[e][c]=s.slice():t[e][c]=s}}return t}function P0(a){let t={};for(let e=0;e<a.length;e++){let c=P3(a[e]);for(let s in c)t[s]=c[s]}return t}function Bc(a){let t=[];for(let e=0;e<a.length;e++)t.push(a[e].clone());return t}function g9(a){let t=a.getRenderTarget();return t===null?a.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:r0.workingColorSpace}var Fe={clone:P3,merge:P0},Ic=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,M2=class extends g3{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ic,this.fragmentShader=Nc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=P3(t.uniforms),this.uniformsGroups=Bc(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let l=this.uniforms[s].value;l&&l.isTexture?e.uniforms[s]={type:"t",value:l.toJSON(t).uuid}:l&&l.isColor?e.uniforms[s]={type:"c",value:l.getHex()}:l&&l.isVector2?e.uniforms[s]={type:"v2",value:l.toArray()}:l&&l.isVector3?e.uniforms[s]={type:"v3",value:l.toArray()}:l&&l.isVector4?e.uniforms[s]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?e.uniforms[s]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?e.uniforms[s]={type:"m4",value:l.toArray()}:e.uniforms[s]={value:l}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let c={};for(let s in this.extensions)this.extensions[s]===!0&&(c[s]=!0);return Object.keys(c).length>0&&(e.extensions=c),e}},o5=class extends O0{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new h0,this.projectionMatrix=new h0,this.projectionMatrixInverse=new h0,this.coordinateSystem=z2,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},h3=new j,kt=new p1,Tt=new p1,D0=class extends o5{constructor(t=50,e=1,c=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=c,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=A6*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(n8*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return A6*2*Math.atan(Math.tan(n8*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,c){h3.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(h3.x,h3.y).multiplyScalar(-t/h3.z),h3.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),c.set(h3.x,h3.y).multiplyScalar(-t/h3.z)}getViewSize(t,e){return this.getViewBounds(t,kt,Tt),e.subVectors(Tt,kt)}setViewOffset(t,e,c,s,i,l){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=c,this.view.offsetY=s,this.view.width=i,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(n8*.5*this.fov)/this.zoom,c=2*e,s=this.aspect*c,i=-.5*s,l=this.view;if(this.view!==null&&this.view.enabled){let n=l.fullWidth,h=l.fullHeight;i+=l.offsetX*s/n,e-=l.offsetY*c/h,s*=l.width/n,c*=l.height/h}let r=this.filmOffset;r!==0&&(i+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+s,e,e-c,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},c4=-90,s4=1,H6=class extends O0{constructor(t,e,c){super(),this.type="CubeCamera",this.renderTarget=c,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new D0(c4,s4,t,e);s.layers=this.layers,this.add(s);let i=new D0(c4,s4,t,e);i.layers=this.layers,this.add(i);let l=new D0(c4,s4,t,e);l.layers=this.layers,this.add(l);let r=new D0(c4,s4,t,e);r.layers=this.layers,this.add(r);let n=new D0(c4,s4,t,e);n.layers=this.layers,this.add(n);let h=new D0(c4,s4,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[c,s,i,l,r,n]=e;for(let h of e)this.remove(h);if(t===z2)c.up.set(0,1,0),c.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),n.up.set(0,1,0),n.lookAt(0,0,-1);else if(t===s5)c.up.set(0,-1,0),c.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),n.up.set(0,-1,0),n.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:c,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[i,l,r,n,h,o]=this.children,u=t.getRenderTarget(),m=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let d=c.texture.generateMipmaps;c.texture.generateMipmaps=!1,t.setRenderTarget(c,0,s),t.render(e,i),t.setRenderTarget(c,1,s),t.render(e,l),t.setRenderTarget(c,2,s),t.render(e,r),t.setRenderTarget(c,3,s),t.render(e,n),t.setRenderTarget(c,4,s),t.render(e,h),c.texture.generateMipmaps=d,t.setRenderTarget(c,5,s),t.render(e,o),t.setRenderTarget(u,m,g),t.xr.enabled=f,c.texture.needsPMREMUpdate=!0}},u5=class extends N0{constructor(t=[],e=D3,c,s,i,l,r,n,h,o){super(t,e,c,s,i,l,r,n,h,o),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},V6=class extends _2{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let c={width:t,height:t,depth:1},s=[c,c,c,c,c,c];this.texture=new u5(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let c={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Y0(5,5,5),i=new M2({name:"CubemapFromEquirect",uniforms:P3(c.uniforms),vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,side:k0,blending:J2});i.uniforms.tEquirect.value=e;let l=new c0(s,i),r=e.minFilter;return e.minFilter===z3&&(e.minFilter=s2),new H6(1,10,this).update(t,l),e.minFilter=r,l.geometry.dispose(),l.material.dispose(),this}clear(t,e=!0,c=!0,s=!0){let i=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(e,c,s);t.setRenderTarget(i)}},R0=class extends O0{constructor(){super(),this.isGroup=!0,this.type="Group"}},Oc={type:"move"},m4=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new R0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new R0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new R0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let c of t.hand.values())this._getHandJoint(e,c)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,c){let s=null,i=null,l=null,r=this._targetRay,n=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){l=!0;for(let d of t.hand.values()){let v=e.getJointPose(d,c),p=this._getHandJoint(h,d);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}let o=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],m=o.position.distanceTo(u.position),g=.02,f=.005;h.inputState.pinching&&m>g+f?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&m<=g-f&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else n!==null&&t.gripSpace&&(i=e.getPose(t.gripSpace,c),i!==null&&(n.matrix.fromArray(i.transform.matrix),n.matrix.decompose(n.position,n.rotation,n.scale),n.matrixWorldNeedsUpdate=!0,i.linearVelocity?(n.hasLinearVelocity=!0,n.linearVelocity.copy(i.linearVelocity)):n.hasLinearVelocity=!1,i.angularVelocity?(n.hasAngularVelocity=!0,n.angularVelocity.copy(i.angularVelocity)):n.hasAngularVelocity=!1));r!==null&&(s=e.getPose(t.targetRaySpace,c),s===null&&i!==null&&(s=i),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Oc)))}return r!==null&&(r.visible=s!==null),n!==null&&(n.visible=i!==null),h!==null&&(h.visible=l!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let c=new R0;c.matrixAutoUpdate=!1,c.visible=!1,t.joints[e.jointName]=c,t.add(c)}return t.joints[e.jointName]}};var p4=class extends O0{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new b2,this.environmentIntensity=1,this.environmentRotation=new b2,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var g4=class extends N0{constructor(t=null,e=1,c=1,s,i,l,r,n,h=X0,o=X0,u,m){super(null,l,r,n,h,o,s,i,u,m),this.isDataTexture=!0,this.image={data:t,width:e,height:c},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var m5=class extends j0{constructor(t,e,c,s=1){super(t,e,c),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},i4=new h0,Ft=new h0,g6=[],Zt=new H2,Uc=new h0,J4=new c0,$4=new p3,v3=class extends c0{constructor(t,e,c){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new m5(new Float32Array(c*16),16),this.instanceColor=null,this.morphTexture=null,this.count=c,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<c;s++)this.setMatrixAt(s,Uc)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new H2),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let c=0;c<e;c++)this.getMatrixAt(c,i4),Zt.copy(t.boundingBox).applyMatrix4(i4),this.boundingBox.union(Zt)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new p3),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let c=0;c<e;c++)this.getMatrixAt(c,i4),$4.copy(t.boundingSphere).applyMatrix4(i4),this.boundingSphere.union($4)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let c=e.morphTargetInfluences,s=this.morphTexture.source.data.data,i=c.length+1,l=t*i+1;for(let r=0;r<c.length;r++)c[r]=s[l+r]}raycast(t,e){let c=this.matrixWorld,s=this.count;if(J4.geometry=this.geometry,J4.material=this.material,J4.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$4.copy(this.boundingSphere),$4.applyMatrix4(c),t.ray.intersectsSphere($4)!==!1))for(let i=0;i<s;i++){this.getMatrixAt(i,i4),Ft.multiplyMatrices(c,i4),J4.matrixWorld=Ft,J4.raycast(t,g6);for(let l=0,r=g6.length;l<r;l++){let n=g6[l];n.instanceId=i,n.object=this,e.push(n)}g6.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new m5(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let c=e.morphTargetInfluences,s=c.length+1;this.morphTexture===null&&(this.morphTexture=new g4(new Float32Array(s*this.count),s,this.count,n7,C2));let i=this.morphTexture.source.data.data,l=0;for(let h=0;h<c.length;h++)l+=c[h];let r=this.geometry.morphTargetsRelative?1:1-l,n=s*t;i[n]=r,i.set(c,n+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},V8=new j,Gc=new j,qc=new X1,S2=class{constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,c,s){return this.normal.set(t,e,c),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,c){let s=V8.subVectors(c,e).cross(Gc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let c=t.delta(V8),s=this.normal.dot(c);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let i=-(t.start.dot(this.normal)+this.constant)/s;return i<0||i>1?null:e.copy(t.start).addScaledVector(c,i)}intersectsLine(t){let e=this.distanceToPoint(t.start),c=this.distanceToPoint(t.end);return e<0&&c>0||c<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let c=e||qc.getNormalMatrix(t),s=this.coplanarPoint(V8).applyMatrix4(t),i=this.normal.applyMatrix3(c).normalize();return this.constant=-s.dot(i),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},S3=new p3,Wc=new p1(.5,.5),v6=new j,v4=class{constructor(t=new S2,e=new S2,c=new S2,s=new S2,i=new S2,l=new S2){this.planes=[t,e,c,s,i,l]}set(t,e,c,s,i,l){let r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(c),r[3].copy(s),r[4].copy(i),r[5].copy(l),this}copy(t){let e=this.planes;for(let c=0;c<6;c++)e[c].copy(t.planes[c]);return this}setFromProjectionMatrix(t,e=z2,c=!1){let s=this.planes,i=t.elements,l=i[0],r=i[1],n=i[2],h=i[3],o=i[4],u=i[5],m=i[6],g=i[7],f=i[8],d=i[9],v=i[10],p=i[11],y=i[12],b=i[13],z=i[14],E=i[15];if(s[0].setComponents(h-l,g-o,p-f,E-y).normalize(),s[1].setComponents(h+l,g+o,p+f,E+y).normalize(),s[2].setComponents(h+r,g+u,p+d,E+b).normalize(),s[3].setComponents(h-r,g-u,p-d,E-b).normalize(),c)s[4].setComponents(n,m,v,z).normalize(),s[5].setComponents(h-n,g-m,p-v,E-z).normalize();else if(s[4].setComponents(h-n,g-m,p-v,E-z).normalize(),e===z2)s[5].setComponents(h+n,g+m,p+v,E+z).normalize();else if(e===s5)s[5].setComponents(n,m,v,z).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),S3.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),S3.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(S3)}intersectsSprite(t){S3.center.set(0,0,0);let e=Wc.distanceTo(t.center);return S3.radius=.7071067811865476+e,S3.applyMatrix4(t.matrixWorld),this.intersectsSphere(S3)}intersectsSphere(t){let e=this.planes,c=t.center,s=-t.radius;for(let i=0;i<6;i++)if(e[i].distanceToPoint(c)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let c=0;c<6;c++){let s=e[c];if(v6.x=s.normal.x>0?t.max.x:t.min.x,v6.y=s.normal.y>0?t.max.y:t.min.y,v6.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(v6)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let c=0;c<6;c++)if(e[c].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var p5=class extends N0{constructor(t,e,c,s,i,l,r,n,h){super(t,e,c,s,i,l,r,n,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},g5=class extends N0{constructor(t,e,c=b3,s,i,l,r=X0,n=X0,h,o=n4,u=1){if(o!==n4&&o!==w4)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:u};super(m,s,i,l,r,n,o,c,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new o4(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},v5=class extends N0{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var d5=class a extends E0{constructor(t=1,e=32,c=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:c,thetaLength:s},e=Math.max(3,e);let i=[],l=[],r=[],n=[],h=new j,o=new p1;l.push(0,0,0),r.push(0,0,1),n.push(.5,.5);for(let u=0,m=3;u<=e;u++,m+=3){let g=c+u/e*s;h.x=t*Math.cos(g),h.y=t*Math.sin(g),l.push(h.x,h.y,h.z),r.push(0,0,1),o.x=(l[m]/t+1)/2,o.y=(l[m+1]/t+1)/2,n.push(o.x,o.y)}for(let u=1;u<=e;u++)i.push(u,u+1,0);this.setIndex(i),this.setAttribute("position",new i0(l,3)),this.setAttribute("normal",new i0(r,3)),this.setAttribute("uv",new i0(n,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.radius,t.segments,t.thetaStart,t.thetaLength)}},K2=class a extends E0{constructor(t=1,e=1,c=1,s=32,i=1,l=!1,r=0,n=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:c,radialSegments:s,heightSegments:i,openEnded:l,thetaStart:r,thetaLength:n};let h=this;s=Math.floor(s),i=Math.floor(i);let o=[],u=[],m=[],g=[],f=0,d=[],v=c/2,p=0;y(),l===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(o),this.setAttribute("position",new i0(u,3)),this.setAttribute("normal",new i0(m,3)),this.setAttribute("uv",new i0(g,2));function y(){let z=new j,E=new j,H=0,k=(e-t)/c;for(let Z=0;Z<=i;Z++){let L=[],A=Z/i,D=A*(e-t)+t;for(let F=0;F<=s;F++){let B=F/s,I=B*n+r,X=Math.sin(I),Y=Math.cos(I);E.x=D*X,E.y=-A*c+v,E.z=D*Y,u.push(E.x,E.y,E.z),z.set(X,k,Y).normalize(),m.push(z.x,z.y,z.z),g.push(B,1-A),L.push(f++)}d.push(L)}for(let Z=0;Z<s;Z++)for(let L=0;L<i;L++){let A=d[L][Z],D=d[L+1][Z],F=d[L+1][Z+1],B=d[L][Z+1];(t>0||L!==0)&&(o.push(A,D,B),H+=3),(e>0||L!==i-1)&&(o.push(D,F,B),H+=3)}h.addGroup(p,H,0),p+=H}function b(z){let E=f,H=new p1,k=new j,Z=0,L=z===!0?t:e,A=z===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,v*A,0),m.push(0,A,0),g.push(.5,.5),f++;let D=f;for(let F=0;F<=s;F++){let I=F/s*n+r,X=Math.cos(I),Y=Math.sin(I);k.x=L*Y,k.y=v*A,k.z=L*X,u.push(k.x,k.y,k.z),m.push(0,A,0),H.x=X*.5+.5,H.y=Y*.5*A+.5,g.push(H.x,H.y),f++}for(let F=0;F<s;F++){let B=E+F,I=D+F;z===!0?o.push(I,I+1,B):o.push(I+1,I,B),Z+=3}h.addGroup(p,Z,z===!0?1:2),p+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var l2=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let c=this.getUtoTmapping(t);return this.getPoint(c,e)}getPoints(t=5){let e=[];for(let c=0;c<=t;c++)e.push(this.getPoint(c/t));return e}getSpacedPoints(t=5){let e=[];for(let c=0;c<=t;c++)e.push(this.getPointAt(c/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],c,s=this.getPoint(0),i=0;e.push(0);for(let l=1;l<=t;l++)c=this.getPoint(l/t),i+=c.distanceTo(s),e.push(i),s=c;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let c=this.getLengths(),s=0,i=c.length,l;e?l=e:l=t*c[i-1];let r=0,n=i-1,h;for(;r<=n;)if(s=Math.floor(r+(n-r)/2),h=c[s]-l,h<0)r=s+1;else if(h>0)n=s-1;else{n=s;break}if(s=n,c[s]===l)return s/(i-1);let o=c[s],m=c[s+1]-o,g=(l-o)/m;return(s+g)/(i-1)}getTangent(t,e){let s=t-1e-4,i=t+1e-4;s<0&&(s=0),i>1&&(i=1);let l=this.getPoint(s),r=this.getPoint(i),n=e||(l.isVector2?new p1:new j);return n.copy(r).sub(l).normalize(),n}getTangentAt(t,e){let c=this.getUtoTmapping(t);return this.getTangent(c,e)}computeFrenetFrames(t,e=!1){let c=new j,s=[],i=[],l=[],r=new j,n=new h0;for(let g=0;g<=t;g++){let f=g/t;s[g]=this.getTangentAt(f,new j)}i[0]=new j,l[0]=new j;let h=Number.MAX_VALUE,o=Math.abs(s[0].x),u=Math.abs(s[0].y),m=Math.abs(s[0].z);o<=h&&(h=o,c.set(1,0,0)),u<=h&&(h=u,c.set(0,1,0)),m<=h&&c.set(0,0,1),r.crossVectors(s[0],c).normalize(),i[0].crossVectors(s[0],r),l[0].crossVectors(s[0],i[0]);for(let g=1;g<=t;g++){if(i[g]=i[g-1].clone(),l[g]=l[g-1].clone(),r.crossVectors(s[g-1],s[g]),r.length()>Number.EPSILON){r.normalize();let f=Math.acos(a0(s[g-1].dot(s[g]),-1,1));i[g].applyMatrix4(n.makeRotationAxis(r,f))}l[g].crossVectors(s[g],i[g])}if(e===!0){let g=Math.acos(a0(i[0].dot(i[t]),-1,1));g/=t,s[0].dot(r.crossVectors(i[0],i[t]))>0&&(g=-g);for(let f=1;f<=t;f++)i[f].applyMatrix4(n.makeRotationAxis(s[f],g*f)),l[f].crossVectors(s[f],i[f])}return{tangents:s,normals:i,binormals:l}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},d4=class extends l2{constructor(t=0,e=0,c=1,s=1,i=0,l=Math.PI*2,r=!1,n=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=c,this.yRadius=s,this.aStartAngle=i,this.aEndAngle=l,this.aClockwise=r,this.aRotation=n}getPoint(t,e=new p1){let c=e,s=Math.PI*2,i=this.aEndAngle-this.aStartAngle,l=Math.abs(i)<Number.EPSILON;for(;i<0;)i+=s;for(;i>s;)i-=s;i<Number.EPSILON&&(l?i=0:i=s),this.aClockwise===!0&&!l&&(i===s?i=-s:i=i-s);let r=this.aStartAngle+t*i,n=this.aX+this.xRadius*Math.cos(r),h=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){let o=Math.cos(this.aRotation),u=Math.sin(this.aRotation),m=n-this.aX,g=h-this.aY;n=m*o-g*u+this.aX,h=m*u+g*o+this.aY}return c.set(n,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},E6=class extends d4{constructor(t,e,c,s,i,l){super(t,e,c,c,s,i,l),this.isArcCurve=!0,this.type="ArcCurve"}};function v9(){let a=0,t=0,e=0,c=0;function s(i,l,r,n){a=i,t=r,e=-3*i+3*l-2*r-n,c=2*i-2*l+r+n}return{initCatmullRom:function(i,l,r,n,h){s(l,r,h*(r-i),h*(n-l))},initNonuniformCatmullRom:function(i,l,r,n,h,o,u){let m=(l-i)/h-(r-i)/(h+o)+(r-l)/o,g=(r-l)/o-(n-l)/(o+u)+(n-r)/u;m*=o,g*=o,s(l,r,m,g)},calc:function(i){let l=i*i,r=l*i;return a+t*i+e*l+c*r}}}var d6=new j,E8=new v9,k8=new v9,T8=new v9,k3=class extends l2{constructor(t=[],e=!1,c="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=c,this.tension=s}getPoint(t,e=new j){let c=e,s=this.points,i=s.length,l=(i-(this.closed?0:1))*t,r=Math.floor(l),n=l-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/i)+1)*i:n===0&&r===i-1&&(r=i-2,n=1);let h,o;this.closed||r>0?h=s[(r-1)%i]:(d6.subVectors(s[0],s[1]).add(s[0]),h=d6);let u=s[r%i],m=s[(r+1)%i];if(this.closed||r+2<i?o=s[(r+2)%i]:(d6.subVectors(s[i-1],s[i-2]).add(s[i-1]),o=d6),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,f=Math.pow(h.distanceToSquared(u),g),d=Math.pow(u.distanceToSquared(m),g),v=Math.pow(m.distanceToSquared(o),g);d<1e-4&&(d=1),f<1e-4&&(f=d),v<1e-4&&(v=d),E8.initNonuniformCatmullRom(h.x,u.x,m.x,o.x,f,d,v),k8.initNonuniformCatmullRom(h.y,u.y,m.y,o.y,f,d,v),T8.initNonuniformCatmullRom(h.z,u.z,m.z,o.z,f,d,v)}else this.curveType==="catmullrom"&&(E8.initCatmullRom(h.x,u.x,m.x,o.x,this.tension),k8.initCatmullRom(h.y,u.y,m.y,o.y,this.tension),T8.initCatmullRom(h.z,u.z,m.z,o.z,this.tension));return c.set(E8.calc(n),k8.calc(n),T8.calc(n)),c}copy(t){super.copy(t),this.points=[];for(let e=0,c=t.points.length;e<c;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,c=this.points.length;e<c;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,c=t.points.length;e<c;e++){let s=t.points[e];this.points.push(new j().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Dt(a,t,e,c,s){let i=(c-t)*.5,l=(s-e)*.5,r=a*a,n=a*r;return(2*e-2*c+i+l)*n+(-3*e+3*c-2*i-l)*r+i*a+e}function jc(a,t){let e=1-a;return e*e*t}function Xc(a,t){return 2*(1-a)*a*t}function Yc(a,t){return a*a*t}function t5(a,t,e,c){return jc(a,t)+Xc(a,e)+Yc(a,c)}function Kc(a,t){let e=1-a;return e*e*e*t}function Jc(a,t){let e=1-a;return 3*e*e*a*t}function $c(a,t){return 3*(1-a)*a*a*t}function Qc(a,t){return a*a*a*t}function e5(a,t,e,c,s){return Kc(a,t)+Jc(a,e)+$c(a,c)+Qc(a,s)}var f5=class extends l2{constructor(t=new p1,e=new p1,c=new p1,s=new p1){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=c,this.v3=s}getPoint(t,e=new p1){let c=e,s=this.v0,i=this.v1,l=this.v2,r=this.v3;return c.set(e5(t,s.x,i.x,l.x,r.x),e5(t,s.y,i.y,l.y,r.y)),c}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},k6=class extends l2{constructor(t=new j,e=new j,c=new j,s=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=c,this.v3=s}getPoint(t,e=new j){let c=e,s=this.v0,i=this.v1,l=this.v2,r=this.v3;return c.set(e5(t,s.x,i.x,l.x,r.x),e5(t,s.y,i.y,l.y,r.y),e5(t,s.z,i.z,l.z,r.z)),c}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},z5=class extends l2{constructor(t=new p1,e=new p1){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new p1){let c=e;return t===1?c.copy(this.v2):(c.copy(this.v2).sub(this.v1),c.multiplyScalar(t).add(this.v1)),c}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new p1){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},T6=class extends l2{constructor(t=new j,e=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new j){let c=e;return t===1?c.copy(this.v2):(c.copy(this.v2).sub(this.v1),c.multiplyScalar(t).add(this.v1)),c}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new j){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},b5=class extends l2{constructor(t=new p1,e=new p1,c=new p1){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=c}getPoint(t,e=new p1){let c=e,s=this.v0,i=this.v1,l=this.v2;return c.set(t5(t,s.x,i.x,l.x),t5(t,s.y,i.y,l.y)),c}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},F6=class extends l2{constructor(t=new j,e=new j,c=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=c}getPoint(t,e=new j){let c=e,s=this.v0,i=this.v1,l=this.v2;return c.set(t5(t,s.x,i.x,l.x),t5(t,s.y,i.y,l.y),t5(t,s.z,i.z,l.z)),c}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},M5=class extends l2{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new p1){let c=e,s=this.points,i=(s.length-1)*t,l=Math.floor(i),r=i-l,n=s[l===0?l:l-1],h=s[l],o=s[l>s.length-2?s.length-1:l+1],u=s[l>s.length-3?s.length-1:l+2];return c.set(Dt(r,n.x,h.x,o.x,u.x),Dt(r,n.y,h.y,o.y,u.y)),c}copy(t){super.copy(t),this.points=[];for(let e=0,c=t.points.length;e<c;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,c=this.points.length;e<c;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,c=t.points.length;e<c;e++){let s=t.points[e];this.points.push(new p1().fromArray(s))}return this}},I8=Object.freeze({__proto__:null,ArcCurve:E6,CatmullRomCurve3:k3,CubicBezierCurve:f5,CubicBezierCurve3:k6,EllipseCurve:d4,LineCurve:z5,LineCurve3:T6,QuadraticBezierCurve:b5,QuadraticBezierCurve3:F6,SplineCurve:M5}),Z6=class extends l2{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let c=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new I8[c](e,t))}return this}getPoint(t,e){let c=t*this.getLength(),s=this.getCurveLengths(),i=0;for(;i<s.length;){if(s[i]>=c){let l=s[i]-c,r=this.curves[i],n=r.getLength(),h=n===0?0:1-l/n;return r.getPointAt(h,e)}i++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let c=0,s=this.curves.length;c<s;c++)e+=this.curves[c].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let c=0;c<=t;c++)e.push(this.getPoint(c/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],c;for(let s=0,i=this.curves;s<i.length;s++){let l=i[s],r=l.isEllipseCurve?t*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?t*l.points.length:t,n=l.getPoints(r);for(let h=0;h<n.length;h++){let o=n[h];c&&c.equals(o)||(e.push(o),c=o)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,c=t.curves.length;e<c;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,c=this.curves.length;e<c;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,c=t.curves.length;e<c;e++){let s=t.curves[e];this.curves.push(new I8[s.type]().fromJSON(s))}return this}},V2=class extends Z6{constructor(t){super(),this.type="Path",this.currentPoint=new p1,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,c=t.length;e<c;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let c=new z5(this.currentPoint.clone(),new p1(t,e));return this.curves.push(c),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,c,s){let i=new b5(this.currentPoint.clone(),new p1(t,e),new p1(c,s));return this.curves.push(i),this.currentPoint.set(c,s),this}bezierCurveTo(t,e,c,s,i,l){let r=new f5(this.currentPoint.clone(),new p1(t,e),new p1(c,s),new p1(i,l));return this.curves.push(r),this.currentPoint.set(i,l),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),c=new M5(e);return this.curves.push(c),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,c,s,i,l){let r=this.currentPoint.x,n=this.currentPoint.y;return this.absarc(t+r,e+n,c,s,i,l),this}absarc(t,e,c,s,i,l){return this.absellipse(t,e,c,c,s,i,l),this}ellipse(t,e,c,s,i,l,r,n){let h=this.currentPoint.x,o=this.currentPoint.y;return this.absellipse(t+h,e+o,c,s,i,l,r,n),this}absellipse(t,e,c,s,i,l,r,n){let h=new d4(t,e,c,s,i,l,r,n);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let o=h.getPoint(1);return this.currentPoint.copy(o),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},p2=class extends V2{constructor(t){super(t),this.uuid=y4(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let c=0,s=this.holes.length;c<s;c++)e[c]=this.holes[c].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,c=t.holes.length;e<c;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,c=this.holes.length;e<c;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,c=t.holes.length;e<c;e++){let s=t.holes[e];this.holes.push(new V2().fromJSON(s))}return this}};function ts(a,t,e=2){let c=t&&t.length,s=c?t[0]*e:a.length,i=Ze(a,0,s,e,!0),l=[];if(!i||i.next===i.prev)return l;let r,n,h;if(c&&(i=is(a,t,i,e)),a.length>80*e){r=1/0,n=1/0;let o=-1/0,u=-1/0;for(let m=e;m<s;m+=e){let g=a[m],f=a[m+1];g<r&&(r=g),f<n&&(n=f),g>o&&(o=g),f>u&&(u=f)}h=Math.max(o-r,u-n),h=h!==0?32767/h:0}return x5(i,l,e,r,n,h,0),l}function Ze(a,t,e,c,s){let i;if(s===ds(a,t,e,c)>0)for(let l=t;l<e;l+=c)i=Rt(l/c|0,a[l],a[l+1],i);else for(let l=e-c;l>=t;l-=c)i=Rt(l/c|0,a[l],a[l+1],i);return i&&f4(i,i.next)&&(y5(i),i=i.next),i}function T3(a,t){if(!a)return a;t||(t=a);let e=a,c;do if(c=!1,!e.steiner&&(f4(e,e.next)||x0(e.prev,e,e.next)===0)){if(y5(e),e=t=e.prev,e===e.next)break;c=!0}else e=e.next;while(c||e!==t);return t}function x5(a,t,e,c,s,i,l){if(!a)return;!l&&i&&os(a,c,s,i);let r=a;for(;a.prev!==a.next;){let n=a.prev,h=a.next;if(i?as(a,c,s,i):es(a)){t.push(n.i,a.i,h.i),y5(a),a=h.next,r=h.next;continue}if(a=h,a===r){l?l===1?(a=cs(T3(a),t),x5(a,t,e,c,s,i,2)):l===2&&ss(a,t,e,c,s,i):x5(T3(a),t,e,c,s,i,1);break}}}function es(a){let t=a.prev,e=a,c=a.next;if(x0(t,e,c)>=0)return!1;let s=t.x,i=e.x,l=c.x,r=t.y,n=e.y,h=c.y,o=Math.min(s,i,l),u=Math.min(r,n,h),m=Math.max(s,i,l),g=Math.max(r,n,h),f=c.next;for(;f!==t;){if(f.x>=o&&f.x<=m&&f.y>=u&&f.y<=g&&Q4(s,r,i,n,l,h,f.x,f.y)&&x0(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function as(a,t,e,c){let s=a.prev,i=a,l=a.next;if(x0(s,i,l)>=0)return!1;let r=s.x,n=i.x,h=l.x,o=s.y,u=i.y,m=l.y,g=Math.min(r,n,h),f=Math.min(o,u,m),d=Math.max(r,n,h),v=Math.max(o,u,m),p=N8(g,f,t,e,c),y=N8(d,v,t,e,c),b=a.prevZ,z=a.nextZ;for(;b&&b.z>=p&&z&&z.z<=y;){if(b.x>=g&&b.x<=d&&b.y>=f&&b.y<=v&&b!==s&&b!==l&&Q4(r,o,n,u,h,m,b.x,b.y)&&x0(b.prev,b,b.next)>=0||(b=b.prevZ,z.x>=g&&z.x<=d&&z.y>=f&&z.y<=v&&z!==s&&z!==l&&Q4(r,o,n,u,h,m,z.x,z.y)&&x0(z.prev,z,z.next)>=0))return!1;z=z.nextZ}for(;b&&b.z>=p;){if(b.x>=g&&b.x<=d&&b.y>=f&&b.y<=v&&b!==s&&b!==l&&Q4(r,o,n,u,h,m,b.x,b.y)&&x0(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;z&&z.z<=y;){if(z.x>=g&&z.x<=d&&z.y>=f&&z.y<=v&&z!==s&&z!==l&&Q4(r,o,n,u,h,m,z.x,z.y)&&x0(z.prev,z,z.next)>=0)return!1;z=z.nextZ}return!0}function cs(a,t){let e=a;do{let c=e.prev,s=e.next.next;!f4(c,s)&&Re(c,e,e.next,s)&&w5(c,s)&&w5(s,c)&&(t.push(c.i,e.i,s.i),y5(e),y5(e.next),e=a=s),e=e.next}while(e!==a);return T3(e)}function ss(a,t,e,c,s,i){let l=a;do{let r=l.next.next;for(;r!==l.prev;){if(l.i!==r.i&&ps(l,r)){let n=Pe(l,r);l=T3(l,l.next),n=T3(n,n.next),x5(l,t,e,c,s,i,0),x5(n,t,e,c,s,i,0);return}r=r.next}l=l.next}while(l!==a)}function is(a,t,e,c){let s=[];for(let i=0,l=t.length;i<l;i++){let r=t[i]*c,n=i<l-1?t[i+1]*c:a.length,h=Ze(a,r,n,c,!1);h===h.next&&(h.steiner=!0),s.push(ms(h))}s.sort(ls);for(let i=0;i<s.length;i++)e=rs(s[i],e);return e}function ls(a,t){let e=a.x-t.x;if(e===0&&(e=a.y-t.y,e===0)){let c=(a.next.y-a.y)/(a.next.x-a.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=c-s}return e}function rs(a,t){let e=ns(a,t);if(!e)return t;let c=Pe(e,a);return T3(c,c.next),T3(e,e.next)}function ns(a,t){let e=t,c=a.x,s=a.y,i=-1/0,l;if(f4(a,e))return e;do{if(f4(a,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=c&&u>i&&(i=u,l=e.x<e.next.x?e:e.next,u===c))return l}e=e.next}while(e!==t);if(!l)return null;let r=l,n=l.x,h=l.y,o=1/0;e=l;do{if(c>=e.x&&e.x>=n&&c!==e.x&&De(s<h?c:i,s,n,h,s<h?i:c,s,e.x,e.y)){let u=Math.abs(s-e.y)/(c-e.x);w5(e,a)&&(u<o||u===o&&(e.x>l.x||e.x===l.x&&hs(l,e)))&&(l=e,o=u)}e=e.next}while(e!==r);return l}function hs(a,t){return x0(a.prev,a,t.prev)<0&&x0(t.next,a,a.next)<0}function os(a,t,e,c){let s=a;do s.z===0&&(s.z=N8(s.x,s.y,t,e,c)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==a);s.prevZ.nextZ=null,s.prevZ=null,us(s)}function us(a){let t,e=1;do{let c=a,s;a=null;let i=null;for(t=0;c;){t++;let l=c,r=0;for(let h=0;h<e&&(r++,l=l.nextZ,!!l);h++);let n=e;for(;r>0||n>0&&l;)r!==0&&(n===0||!l||c.z<=l.z)?(s=c,c=c.nextZ,r--):(s=l,l=l.nextZ,n--),i?i.nextZ=s:a=s,s.prevZ=i,i=s;c=l}i.nextZ=null,e*=2}while(t>1);return a}function N8(a,t,e,c,s){return a=(a-e)*s|0,t=(t-c)*s|0,a=(a|a<<8)&16711935,a=(a|a<<4)&252645135,a=(a|a<<2)&858993459,a=(a|a<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,a|t<<1}function ms(a){let t=a,e=a;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==a);return e}function De(a,t,e,c,s,i,l,r){return(s-l)*(t-r)>=(a-l)*(i-r)&&(a-l)*(c-r)>=(e-l)*(t-r)&&(e-l)*(i-r)>=(s-l)*(c-r)}function Q4(a,t,e,c,s,i,l,r){return!(a===l&&t===r)&&De(a,t,e,c,s,i,l,r)}function ps(a,t){return a.next.i!==t.i&&a.prev.i!==t.i&&!gs(a,t)&&(w5(a,t)&&w5(t,a)&&vs(a,t)&&(x0(a.prev,a,t.prev)||x0(a,t.prev,t))||f4(a,t)&&x0(a.prev,a,a.next)>0&&x0(t.prev,t,t.next)>0)}function x0(a,t,e){return(t.y-a.y)*(e.x-t.x)-(t.x-a.x)*(e.y-t.y)}function f4(a,t){return a.x===t.x&&a.y===t.y}function Re(a,t,e,c){let s=z6(x0(a,t,e)),i=z6(x0(a,t,c)),l=z6(x0(e,c,a)),r=z6(x0(e,c,t));return!!(s!==i&&l!==r||s===0&&f6(a,e,t)||i===0&&f6(a,c,t)||l===0&&f6(e,a,c)||r===0&&f6(e,t,c))}function f6(a,t,e){return t.x<=Math.max(a.x,e.x)&&t.x>=Math.min(a.x,e.x)&&t.y<=Math.max(a.y,e.y)&&t.y>=Math.min(a.y,e.y)}function z6(a){return a>0?1:a<0?-1:0}function gs(a,t){let e=a;do{if(e.i!==a.i&&e.next.i!==a.i&&e.i!==t.i&&e.next.i!==t.i&&Re(e,e.next,a,t))return!0;e=e.next}while(e!==a);return!1}function w5(a,t){return x0(a.prev,a,a.next)<0?x0(a,t,a.next)>=0&&x0(a,a.prev,t)>=0:x0(a,t,a.prev)<0||x0(a,a.next,t)<0}function vs(a,t){let e=a,c=!1,s=(a.x+t.x)/2,i=(a.y+t.y)/2;do e.y>i!=e.next.y>i&&e.next.y!==e.y&&s<(e.next.x-e.x)*(i-e.y)/(e.next.y-e.y)+e.x&&(c=!c),e=e.next;while(e!==a);return c}function Pe(a,t){let e=O8(a.i,a.x,a.y),c=O8(t.i,t.x,t.y),s=a.next,i=t.prev;return a.next=t,t.prev=a,e.next=s,s.prev=e,c.next=e,e.prev=c,i.next=c,c.prev=i,c}function Rt(a,t,e,c){let s=O8(a,t,e);return c?(s.next=c.next,s.prev=c,c.next.prev=s,c.next=s):(s.prev=s,s.next=s),s}function y5(a){a.next.prev=a.prev,a.prev.next=a.next,a.prevZ&&(a.prevZ.nextZ=a.nextZ),a.nextZ&&(a.nextZ.prevZ=a.prevZ)}function O8(a,t,e){return{i:a,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ds(a,t,e,c){let s=0;for(let i=t,l=e-c;i<e;i+=c)s+=(a[l]-a[i])*(a[i+1]+a[l+1]),l=i;return s}var U8=class{static triangulate(t,e,c=2){return ts(t,e,c)}},c2=class a{static area(t){let e=t.length,c=0;for(let s=e-1,i=0;i<e;s=i++)c+=t[s].x*t[i].y-t[i].x*t[s].y;return c*.5}static isClockWise(t){return a.area(t)<0}static triangulateShape(t,e){let c=[],s=[],i=[];Pt(t),Bt(c,t);let l=t.length;e.forEach(Pt);for(let n=0;n<e.length;n++)s.push(l),l+=e[n].length,Bt(c,e[n]);let r=U8.triangulate(c,s);for(let n=0;n<r.length;n+=3)i.push(r.slice(n,n+3));return i}};function Pt(a){let t=a.length;t>2&&a[t-1].equals(a[0])&&a.pop()}function Bt(a,t){for(let e=0;e<t.length;e++)a.push(t[e].x),a.push(t[e].y)}var C5=class a extends E0{constructor(t=new p2([new p1(.5,.5),new p1(-.5,.5),new p1(-.5,-.5),new p1(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let c=this,s=[],i=[];for(let r=0,n=t.length;r<n;r++){let h=t[r];l(h)}this.setAttribute("position",new i0(s,3)),this.setAttribute("uv",new i0(i,2)),this.computeVertexNormals();function l(r){let n=[],h=e.curveSegments!==void 0?e.curveSegments:12,o=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,g=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:g-.1,d=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:fs,b,z=!1,E,H,k,Z;p&&(b=p.getSpacedPoints(o),z=!0,m=!1,E=p.computeFrenetFrames(o,!1),H=new j,k=new j,Z=new j),m||(v=0,g=0,f=0,d=0);let L=r.extractPoints(h),A=L.shape,D=L.holes;if(!c2.isClockWise(A)){A=A.reverse();for(let N=0,G=D.length;N<G;N++){let Q=D[N];c2.isClockWise(Q)&&(D[N]=Q.reverse())}}function B(N){let Q=10000000000000001e-36,J=N[0];for(let M=1;M<=N.length;M++){let w=M%N.length,O=N[w],m1=O.x-J.x,b1=O.y-J.y,V=m1*m1+b1*b1,x=Math.max(Math.abs(O.x),Math.abs(O.y),Math.abs(J.x),Math.abs(J.y)),q=Q*x*x;if(V<=q){N.splice(w,1),M--;continue}J=O}}B(A),D.forEach(B);let I=D.length,X=A;for(let N=0;N<I;N++){let G=D[N];A=A.concat(G)}function Y(N,G,Q){return G||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(G,Q)}let c1=A.length;function R(N,G,Q){let J,M,w,O=N.x-G.x,m1=N.y-G.y,b1=Q.x-N.x,V=Q.y-N.y,x=O*O+m1*m1,q=O*V-m1*b1;if(Math.abs(q)>Number.EPSILON){let s1=Math.sqrt(x),v1=Math.sqrt(b1*b1+V*V),r1=G.x-m1/s1,k1=G.y+O/s1,w1=Q.x-V/v1,T1=Q.y+b1/v1,F1=((w1-r1)*V-(T1-k1)*b1)/(O*V-m1*b1);J=r1+O*F1-N.x,M=k1+m1*F1-N.y;let M1=J*J+M*M;if(M1<=2)return new p1(J,M);w=Math.sqrt(M1/2)}else{let s1=!1;O>Number.EPSILON?b1>Number.EPSILON&&(s1=!0):O<-Number.EPSILON?b1<-Number.EPSILON&&(s1=!0):Math.sign(m1)===Math.sign(V)&&(s1=!0),s1?(J=-m1,M=O,w=Math.sqrt(x)):(J=O,M=m1,w=Math.sqrt(x/2))}return new p1(J/w,M/w)}let o1=[];for(let N=0,G=X.length,Q=G-1,J=N+1;N<G;N++,Q++,J++)Q===G&&(Q=0),J===G&&(J=0),o1[N]=R(X[N],X[Q],X[J]);let g1=[],x1,S1=o1.concat();for(let N=0,G=I;N<G;N++){let Q=D[N];x1=[];for(let J=0,M=Q.length,w=M-1,O=J+1;J<M;J++,w++,O++)w===M&&(w=0),O===M&&(O=0),x1[J]=R(Q[J],Q[w],Q[O]);g1.push(x1),S1=S1.concat(x1)}let G1;if(v===0)G1=c2.triangulateShape(X,D);else{let N=[],G=[];for(let Q=0;Q<v;Q++){let J=Q/v,M=g*Math.cos(J*Math.PI/2),w=f*Math.sin(J*Math.PI/2)+d;for(let O=0,m1=X.length;O<m1;O++){let b1=Y(X[O],o1[O],w);a1(b1.x,b1.y,-M),J===0&&N.push(b1)}for(let O=0,m1=I;O<m1;O++){let b1=D[O];x1=g1[O];let V=[];for(let x=0,q=b1.length;x<q;x++){let s1=Y(b1[x],x1[x],w);a1(s1.x,s1.y,-M),J===0&&V.push(s1)}J===0&&G.push(V)}}G1=c2.triangulateShape(N,G)}let K=G1.length,P=f+d;for(let N=0;N<c1;N++){let G=m?Y(A[N],S1[N],P):A[N];z?(k.copy(E.normals[0]).multiplyScalar(G.x),H.copy(E.binormals[0]).multiplyScalar(G.y),Z.copy(b[0]).add(k).add(H),a1(Z.x,Z.y,Z.z)):a1(G.x,G.y,0)}for(let N=1;N<=o;N++)for(let G=0;G<c1;G++){let Q=m?Y(A[G],S1[G],P):A[G];z?(k.copy(E.normals[N]).multiplyScalar(Q.x),H.copy(E.binormals[N]).multiplyScalar(Q.y),Z.copy(b[N]).add(k).add(H),a1(Z.x,Z.y,Z.z)):a1(Q.x,Q.y,u/o*N)}for(let N=v-1;N>=0;N--){let G=N/v,Q=g*Math.cos(G*Math.PI/2),J=f*Math.sin(G*Math.PI/2)+d;for(let M=0,w=X.length;M<w;M++){let O=Y(X[M],o1[M],J);a1(O.x,O.y,u+Q)}for(let M=0,w=D.length;M<w;M++){let O=D[M];x1=g1[M];for(let m1=0,b1=O.length;m1<b1;m1++){let V=Y(O[m1],x1[m1],J);z?a1(V.x,V.y+b[o-1].y,b[o-1].x+Q):a1(V.x,V.y,u+Q)}}}S(),C();function S(){let N=s.length/3;if(m){let G=0,Q=c1*G;for(let J=0;J<K;J++){let M=G1[J];W(M[2]+Q,M[1]+Q,M[0]+Q)}G=o+v*2,Q=c1*G;for(let J=0;J<K;J++){let M=G1[J];W(M[0]+Q,M[1]+Q,M[2]+Q)}}else{for(let G=0;G<K;G++){let Q=G1[G];W(Q[2],Q[1],Q[0])}for(let G=0;G<K;G++){let Q=G1[G];W(Q[0]+c1*o,Q[1]+c1*o,Q[2]+c1*o)}}c.addGroup(N,s.length/3-N,0)}function C(){let N=s.length/3,G=0;t1(X,G),G+=X.length;for(let Q=0,J=D.length;Q<J;Q++){let M=D[Q];t1(M,G),G+=M.length}c.addGroup(N,s.length/3-N,1)}function t1(N,G){let Q=N.length;for(;--Q>=0;){let J=Q,M=Q-1;M<0&&(M=N.length-1);for(let w=0,O=o+v*2;w<O;w++){let m1=c1*w,b1=c1*(w+1),V=G+J+m1,x=G+M+m1,q=G+M+b1,s1=G+J+b1;u1(V,x,q,s1)}}}function a1(N,G,Q){n.push(N),n.push(G),n.push(Q)}function W(N,G,Q){f1(N),f1(G),f1(Q);let J=s.length/3,M=y.generateTopUV(c,s,J-3,J-2,J-1);T(M[0]),T(M[1]),T(M[2])}function u1(N,G,Q,J){f1(N),f1(G),f1(J),f1(G),f1(Q),f1(J);let M=s.length/3,w=y.generateSideWallUV(c,s,M-6,M-3,M-2,M-1);T(w[0]),T(w[1]),T(w[3]),T(w[1]),T(w[2]),T(w[3])}function f1(N){s.push(n[N*3+0]),s.push(n[N*3+1]),s.push(n[N*3+2])}function T(N){i.push(N.x),i.push(N.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,c=this.parameters.options;return zs(e,c,t)}static fromJSON(t,e){let c=[];for(let i=0,l=t.shapes.length;i<l;i++){let r=e[t.shapes[i]];c.push(r)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new I8[s.type]().fromJSON(s)),new a(c,t.options)}},fs={generateTopUV:function(a,t,e,c,s){let i=t[e*3],l=t[e*3+1],r=t[c*3],n=t[c*3+1],h=t[s*3],o=t[s*3+1];return[new p1(i,l),new p1(r,n),new p1(h,o)]},generateSideWallUV:function(a,t,e,c,s,i){let l=t[e*3],r=t[e*3+1],n=t[e*3+2],h=t[c*3],o=t[c*3+1],u=t[c*3+2],m=t[s*3],g=t[s*3+1],f=t[s*3+2],d=t[i*3],v=t[i*3+1],p=t[i*3+2];return Math.abs(r-o)<Math.abs(l-h)?[new p1(l,1-n),new p1(h,1-u),new p1(m,1-f),new p1(d,1-p)]:[new p1(r,1-n),new p1(o,1-u),new p1(g,1-f),new p1(v,1-p)]}};function zs(a,t,e){if(e.shapes=[],Array.isArray(a))for(let c=0,s=a.length;c<s;c++){let i=a[c];e.shapes.push(i.uuid)}else e.shapes.push(a.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var g2=class a extends E0{constructor(t=1,e=1,c=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:c,heightSegments:s};let i=t/2,l=e/2,r=Math.floor(c),n=Math.floor(s),h=r+1,o=n+1,u=t/r,m=e/n,g=[],f=[],d=[],v=[];for(let p=0;p<o;p++){let y=p*m-l;for(let b=0;b<h;b++){let z=b*u-i;f.push(z,-y,0),d.push(0,0,1),v.push(b/r),v.push(1-p/n)}}for(let p=0;p<n;p++)for(let y=0;y<r;y++){let b=y+h*p,z=y+h*(p+1),E=y+1+h*(p+1),H=y+1+h*p;g.push(b,z,H),g.push(z,E,H)}this.setIndex(g),this.setAttribute("position",new i0(f,3)),this.setAttribute("normal",new i0(d,3)),this.setAttribute("uv",new i0(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.width,t.height,t.widthSegments,t.heightSegments)}},x2=class a extends E0{constructor(t=.5,e=1,c=32,s=1,i=0,l=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:c,phiSegments:s,thetaStart:i,thetaLength:l},c=Math.max(3,c),s=Math.max(1,s);let r=[],n=[],h=[],o=[],u=t,m=(e-t)/s,g=new j,f=new p1;for(let d=0;d<=s;d++){for(let v=0;v<=c;v++){let p=i+v/c*l;g.x=u*Math.cos(p),g.y=u*Math.sin(p),n.push(g.x,g.y,g.z),h.push(0,0,1),f.x=(g.x/e+1)/2,f.y=(g.y/e+1)/2,o.push(f.x,f.y)}u+=m}for(let d=0;d<s;d++){let v=d*(c+1);for(let p=0;p<c;p++){let y=p+v,b=y,z=y+c+1,E=y+c+2,H=y+1;r.push(b,z,H),r.push(z,E,H)}}this.setIndex(r),this.setAttribute("position",new i0(n,3)),this.setAttribute("normal",new i0(h,3)),this.setAttribute("uv",new i0(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},A5=class a extends E0{constructor(t=new p2([new p1(0,.5),new p1(-.5,-.5),new p1(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let c=[],s=[],i=[],l=[],r=0,n=0;if(Array.isArray(t)===!1)h(t);else for(let o=0;o<t.length;o++)h(t[o]),this.addGroup(r,n,o),r+=n,n=0;this.setIndex(c),this.setAttribute("position",new i0(s,3)),this.setAttribute("normal",new i0(i,3)),this.setAttribute("uv",new i0(l,2));function h(o){let u=s.length/3,m=o.extractPoints(e),g=m.shape,f=m.holes;c2.isClockWise(g)===!1&&(g=g.reverse());for(let v=0,p=f.length;v<p;v++){let y=f[v];c2.isClockWise(y)===!0&&(f[v]=y.reverse())}let d=c2.triangulateShape(g,f);for(let v=0,p=f.length;v<p;v++){let y=f[v];g=g.concat(y)}for(let v=0,p=g.length;v<p;v++){let y=g[v];s.push(y.x,y.y,0),i.push(0,0,1),l.push(y.x,y.y)}for(let v=0,p=d.length;v<p;v++){let y=d[v],b=y[0]+u,z=y[1]+u,E=y[2]+u;c.push(b,z,E),n+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return bs(e,t)}static fromJSON(t,e){let c=[];for(let s=0,i=t.shapes.length;s<i;s++){let l=e[t.shapes[s]];c.push(l)}return new a(c,t.curveSegments)}};function bs(a,t){if(t.shapes=[],Array.isArray(a))for(let e=0,c=a.length;e<c;e++){let s=a[e];t.shapes.push(s.uuid)}else t.shapes.push(a.uuid);return t}var L5=class a extends E0{constructor(t=1,e=32,c=16,s=0,i=Math.PI*2,l=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:c,phiStart:s,phiLength:i,thetaStart:l,thetaLength:r},e=Math.max(3,Math.floor(e)),c=Math.max(2,Math.floor(c));let n=Math.min(l+r,Math.PI),h=0,o=[],u=new j,m=new j,g=[],f=[],d=[],v=[];for(let p=0;p<=c;p++){let y=[],b=p/c,z=0;p===0&&l===0?z=.5/e:p===c&&n===Math.PI&&(z=-.5/e);for(let E=0;E<=e;E++){let H=E/e;u.x=-t*Math.cos(s+H*i)*Math.sin(l+b*r),u.y=t*Math.cos(l+b*r),u.z=t*Math.sin(s+H*i)*Math.sin(l+b*r),f.push(u.x,u.y,u.z),m.copy(u).normalize(),d.push(m.x,m.y,m.z),v.push(H+z,1-b),y.push(h++)}o.push(y)}for(let p=0;p<c;p++)for(let y=0;y<e;y++){let b=o[p][y+1],z=o[p][y],E=o[p+1][y],H=o[p+1][y+1];(p!==0||l>0)&&g.push(b,z,H),(p!==c-1||n<Math.PI)&&g.push(z,E,H)}this.setIndex(g),this.setAttribute("position",new i0(f,3)),this.setAttribute("normal",new i0(d,3)),this.setAttribute("uv",new i0(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var E2=class extends g3{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new K1(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K1(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=o9,this.normalScale=new p1(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new b2,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},k2=class extends E2{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new p1(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return a0(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new K1(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new K1(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new K1(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var D6=class extends g3{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xe,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},R6=class extends g3{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function b6(a,t){return!a||a.constructor===t?a:typeof t.BYTES_PER_ELEMENT=="number"?new t(a):Array.prototype.slice.call(a)}function Ms(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}var F3=class{constructor(t,e,c,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(c),this.sampleValues=e,this.valueSize=c,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,c=this._cachedIndex,s=e[c],i=e[c-1];a:{t:{let l;e:{c:if(!(t<s)){for(let r=c+2;;){if(s===void 0){if(t<i)break c;return c=e.length,this._cachedIndex=c,this.copySampleValue_(c-1)}if(c===r)break;if(i=s,s=e[++c],t<s)break t}l=e.length;break e}if(!(t>=i)){let r=e[1];t<r&&(c=2,i=r);for(let n=c-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(c===n)break;if(s=i,i=e[--c-1],t>=i)break t}l=c,c=0;break e}break a}for(;c<l;){let r=c+l>>>1;t<e[r]?l=r:c=r+1}if(s=e[c],i=e[c-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return c=e.length,this._cachedIndex=c,this.copySampleValue_(c-1)}this._cachedIndex=c,this.intervalChanged_(c,i,s)}return this.interpolate_(c,i,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,c=this.sampleValues,s=this.valueSize,i=t*s;for(let l=0;l!==s;++l)e[l]=c[i+l];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},P6=class extends F3{constructor(t,e,c,s){super(t,e,c,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Z8,endingEnd:Z8}}intervalChanged_(t,e,c){let s=this.parameterPositions,i=t-2,l=t+1,r=s[i],n=s[l];if(r===void 0)switch(this.getSettings_().endingStart){case D8:i=t,r=2*e-c;break;case R8:i=s.length-2,r=e+s[i]-s[i+1];break;default:i=t,r=c}if(n===void 0)switch(this.getSettings_().endingEnd){case D8:l=t,n=2*c-e;break;case R8:l=1,n=c+s[1]-s[0];break;default:l=t-1,n=e}let h=(c-e)*.5,o=this.valueSize;this._weightPrev=h/(e-r),this._weightNext=h/(n-c),this._offsetPrev=i*o,this._offsetNext=l*o}interpolate_(t,e,c,s){let i=this.resultBuffer,l=this.sampleValues,r=this.valueSize,n=t*r,h=n-r,o=this._offsetPrev,u=this._offsetNext,m=this._weightPrev,g=this._weightNext,f=(c-e)/(s-e),d=f*f,v=d*f,p=-m*v+2*m*d-m*f,y=(1+m)*v+(-1.5-2*m)*d+(-.5+m)*f+1,b=(-1-g)*v+(1.5+g)*d+.5*f,z=g*v-g*d;for(let E=0;E!==r;++E)i[E]=p*l[o+E]+y*l[h+E]+b*l[n+E]+z*l[u+E];return i}},B6=class extends F3{constructor(t,e,c,s){super(t,e,c,s)}interpolate_(t,e,c,s){let i=this.resultBuffer,l=this.sampleValues,r=this.valueSize,n=t*r,h=n-r,o=(c-e)/(s-e),u=1-o;for(let m=0;m!==r;++m)i[m]=l[h+m]*u+l[n+m]*o;return i}},I6=class extends F3{constructor(t,e,c,s){super(t,e,c,s)}interpolate_(t){return this.copySampleValue_(t-1)}},r2=class{constructor(t,e,c,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=b6(e,this.TimeBufferType),this.values=b6(c,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,c;if(e.toJSON!==this.toJSON)c=e.toJSON(t);else{c={name:t.name,times:b6(t.times,Array),values:b6(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(c.interpolation=s)}return c.type=t.ValueTypeName,c}InterpolantFactoryMethodDiscrete(t){return new I6(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new B6(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new P6(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case a5:e=this.InterpolantFactoryMethodDiscrete;break;case C6:e=this.InterpolantFactoryMethodLinear;break;case M6:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let c="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(c);return console.warn("THREE.KeyframeTrack:",c),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return a5;case this.InterpolantFactoryMethodLinear:return C6;case this.InterpolantFactoryMethodSmooth:return M6}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let c=0,s=e.length;c!==s;++c)e[c]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let c=0,s=e.length;c!==s;++c)e[c]*=t}return this}trim(t,e){let c=this.times,s=c.length,i=0,l=s-1;for(;i!==s&&c[i]<t;)++i;for(;l!==-1&&c[l]>e;)--l;if(++l,i!==0||l!==s){i>=l&&(l=Math.max(l,1),i=l-1);let r=this.getValueSize();this.times=c.slice(i,l),this.values=this.values.slice(i*r,l*r)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let c=this.times,s=this.values,i=c.length;i===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let l=null;for(let r=0;r!==i;r++){let n=c[r];if(typeof n=="number"&&isNaN(n)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,r,n),t=!1;break}if(l!==null&&l>n){console.error("THREE.KeyframeTrack: Out of order keys.",this,r,n,l),t=!1;break}l=n}if(s!==void 0&&Ms(s))for(let r=0,n=s.length;r!==n;++r){let h=s[r];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,r,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),c=this.getValueSize(),s=this.getInterpolation()===M6,i=t.length-1,l=1;for(let r=1;r<i;++r){let n=!1,h=t[r],o=t[r+1];if(h!==o&&(r!==1||h!==t[0]))if(s)n=!0;else{let u=r*c,m=u-c,g=u+c;for(let f=0;f!==c;++f){let d=e[u+f];if(d!==e[m+f]||d!==e[g+f]){n=!0;break}}}if(n){if(r!==l){t[l]=t[r];let u=r*c,m=l*c;for(let g=0;g!==c;++g)e[m+g]=e[u+g]}++l}}if(i>0){t[l]=t[i];for(let r=i*c,n=l*c,h=0;h!==c;++h)e[n+h]=e[r+h];++l}return l!==t.length?(this.times=t.slice(0,l),this.values=e.slice(0,l*c)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),c=this.constructor,s=new c(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};r2.prototype.ValueTypeName="";r2.prototype.TimeBufferType=Float32Array;r2.prototype.ValueBufferType=Float32Array;r2.prototype.DefaultInterpolation=C6;var d3=class extends r2{constructor(t,e,c){super(t,e,c)}};d3.prototype.ValueTypeName="bool";d3.prototype.ValueBufferType=Array;d3.prototype.DefaultInterpolation=a5;d3.prototype.InterpolantFactoryMethodLinear=void 0;d3.prototype.InterpolantFactoryMethodSmooth=void 0;var N6=class extends r2{constructor(t,e,c,s){super(t,e,c,s)}};N6.prototype.ValueTypeName="color";var O6=class extends r2{constructor(t,e,c,s){super(t,e,c,s)}};O6.prototype.ValueTypeName="number";var U6=class extends F3{constructor(t,e,c,s){super(t,e,c,s)}interpolate_(t,e,c,s){let i=this.resultBuffer,l=this.sampleValues,r=this.valueSize,n=(c-e)/(s-e),h=t*r;for(let o=h+r;h!==o;h+=4)Y2.slerpFlat(i,0,l,h-r,l,h,n);return i}},S5=class extends r2{constructor(t,e,c,s){super(t,e,c,s)}InterpolantFactoryMethodLinear(t){return new U6(this.times,this.values,this.getValueSize(),t)}};S5.prototype.ValueTypeName="quaternion";S5.prototype.InterpolantFactoryMethodSmooth=void 0;var f3=class extends r2{constructor(t,e,c){super(t,e,c)}};f3.prototype.ValueTypeName="string";f3.prototype.ValueBufferType=Array;f3.prototype.DefaultInterpolation=a5;f3.prototype.InterpolantFactoryMethodLinear=void 0;f3.prototype.InterpolantFactoryMethodSmooth=void 0;var G6=class extends r2{constructor(t,e,c,s){super(t,e,c,s)}};G6.prototype.ValueTypeName="vector";var G8={enabled:!1,files:{},add:function(a,t){this.enabled!==!1&&(this.files[a]=t)},get:function(a){if(this.enabled!==!1)return this.files[a]},remove:function(a){delete this.files[a]},clear:function(){this.files={}}},q6=class{constructor(t,e,c){let s=this,i=!1,l=0,r=0,n,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=c,this.abortController=new AbortController,this.itemStart=function(o){r++,i===!1&&s.onStart!==void 0&&s.onStart(o,l,r),i=!0},this.itemEnd=function(o){l++,s.onProgress!==void 0&&s.onProgress(o,l,r),l===r&&(i=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(o){s.onError!==void 0&&s.onError(o)},this.resolveURL=function(o){return n?n(o):o},this.setURLModifier=function(o){return n=o,this},this.addHandler=function(o,u){return h.push(o,u),this},this.removeHandler=function(o){let u=h.indexOf(o);return u!==-1&&h.splice(u,2),this},this.getHandler=function(o){for(let u=0,m=h.length;u<m;u+=2){let g=h[u],f=h[u+1];if(g.global&&(g.lastIndex=0),g.test(o))return f}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Be=new q6,Z3=class{constructor(t){this.manager=t!==void 0?t:Be,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let c=this;return new Promise(function(s,i){c.load(t,s,e,i)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Z3.DEFAULT_MATERIAL_NAME="__DEFAULT";var q2={},q8=class extends Error{constructor(t,e){super(t),this.response=e}},_5=class extends Z3{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,c,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let i=G8.get(`file:${t}`);if(i!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(i),this.manager.itemEnd(t)},0),i;if(q2[t]!==void 0){q2[t].push({onLoad:e,onProgress:c,onError:s});return}q2[t]=[],q2[t].push({onLoad:e,onProgress:c,onError:s});let l=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),r=this.mimeType,n=this.responseType;fetch(l).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;let o=q2[t],u=h.body.getReader(),m=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),g=m?parseInt(m):0,f=g!==0,d=0,v=new ReadableStream({start(p){y();function y(){u.read().then(({done:b,value:z})=>{if(b)p.close();else{d+=z.byteLength;let E=new ProgressEvent("progress",{lengthComputable:f,loaded:d,total:g});for(let H=0,k=o.length;H<k;H++){let Z=o[H];Z.onProgress&&Z.onProgress(E)}p.enqueue(z),y()}},b=>{p.error(b)})}}});return new Response(v)}else throw new q8(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(n){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(o=>new DOMParser().parseFromString(o,r));case"json":return h.json();default:if(r==="")return h.text();{let u=/charset="?([^;"\s]*)"?/i.exec(r),m=u&&u[1]?u[1].toLowerCase():void 0,g=new TextDecoder(m);return h.arrayBuffer().then(f=>g.decode(f))}}}).then(h=>{G8.add(`file:${t}`,h);let o=q2[t];delete q2[t];for(let u=0,m=o.length;u<m;u++){let g=o[u];g.onLoad&&g.onLoad(h)}}).catch(h=>{let o=q2[t];if(o===void 0)throw this.manager.itemError(t),h;delete q2[t];for(let u=0,m=o.length;u<m;u++){let g=o[u];g.onError&&g.onError(h)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var W6=class extends O0{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new K1(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var F8=new h0,It=new j,Nt=new j,W8=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new p1(512,512),this.mapType=y2,this.map=null,this.mapPass=null,this.matrix=new h0,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new v4,this._frameExtents=new p1(1,1),this._viewportCount=1,this._viewports=[new w0(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,c=this.matrix;It.setFromMatrixPosition(t.matrixWorld),e.position.copy(It),Nt.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nt),e.updateMatrixWorld(),F8.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(F8,e.coordinateSystem,e.reversedDepth),e.reversedDepth?c.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):c.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),c.multiply(F8)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var H5=class extends o5{constructor(t=-1,e=1,c=1,s=-1,i=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=c,this.bottom=s,this.near=i,this.far=l,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,c,s,i,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=c,this.view.offsetY=s,this.view.width=i,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),c=(this.right+this.left)/2,s=(this.top+this.bottom)/2,i=c-t,l=c+t,r=s+e,n=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,o=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=h*this.view.offsetX,l=i+h*this.view.width,r-=o*this.view.offsetY,n=r-o*this.view.height}this.projectionMatrix.makeOrthographic(i,l,r,n,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},j8=class extends W8{constructor(){super(new H5(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},z4=class extends W6{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(O0.DEFAULT_UP),this.updateMatrix(),this.target=new O0,this.shadow=new j8}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var j6=class extends D0{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var d9="\\[\\]\\.:\\/",xs=new RegExp("["+d9+"]","g"),f9="[^"+d9+"]",ws="[^"+d9.replace("\\.","")+"]",ys=/((?:WC+[\/:])*)/.source.replace("WC",f9),Cs=/(WCOD+)?/.source.replace("WCOD",ws),As=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",f9),Ls=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",f9),Ss=new RegExp("^"+ys+Cs+As+Ls+"$"),_s=["material","materials","bones","map"],X8=class{constructor(t,e,c){let s=c||z0.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let c=this._targetGroup.nCachedObjects_,s=this._bindings[c];s!==void 0&&s.getValue(t,e)}setValue(t,e){let c=this._bindings;for(let s=this._targetGroup.nCachedObjects_,i=c.length;s!==i;++s)c[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,c=t.length;e!==c;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,c=t.length;e!==c;++e)t[e].unbind()}},z0=class a{constructor(t,e,c){this.path=e,this.parsedPath=c||a.parseTrackName(e),this.node=a.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,c){return t&&t.isAnimationObjectGroup?new a.Composite(t,e,c):new a(t,e,c)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xs,"")}static parseTrackName(t){let e=Ss.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let c={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=c.nodeName&&c.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let i=c.nodeName.substring(s+1);_s.indexOf(i)!==-1&&(c.nodeName=c.nodeName.substring(0,s),c.objectName=i)}if(c.propertyName===null||c.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return c}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let c=t.skeleton.getBoneByName(e);if(c!==void 0)return c}if(t.children){let c=function(i){for(let l=0;l<i.length;l++){let r=i[l];if(r.name===e||r.uuid===e)return r;let n=c(r.children);if(n)return n}return null},s=c(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let c=this.resolvedProperty;for(let s=0,i=c.length;s!==i;++s)t[e++]=c[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let c=this.resolvedProperty;for(let s=0,i=c.length;s!==i;++s)c[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let c=this.resolvedProperty;for(let s=0,i=c.length;s!==i;++s)c[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let c=this.resolvedProperty;for(let s=0,i=c.length;s!==i;++s)c[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,c=e.objectName,s=e.propertyName,i=e.propertyIndex;if(t||(t=a.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(c){let h=e.objectIndex;switch(c){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let o=0;o<t.length;o++)if(t[o].name===h){h=o;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[c]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[c]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let l=t[s];if(l===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let r=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?r=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let n=this.BindingType.Direct;if(i!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[i]!==void 0&&(i=t.morphTargetDictionary[i])}n=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=i}else l.fromArray!==void 0&&l.toArray!==void 0?(n=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(n=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=s;this.getValue=this.GetterByBindingType[n],this.setValue=this.SetterByBindingTypeAndVersioning[n][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};z0.Composite=X8;z0.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};z0.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};z0.prototype.GetterByBindingType=[z0.prototype._getValue_direct,z0.prototype._getValue_array,z0.prototype._getValue_arrayElement,z0.prototype._getValue_toArray];z0.prototype.SetterByBindingTypeAndVersioning=[[z0.prototype._setValue_direct,z0.prototype._setValue_direct_setNeedsUpdate,z0.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[z0.prototype._setValue_array,z0.prototype._setValue_array_setNeedsUpdate,z0.prototype._setValue_array_setMatrixWorldNeedsUpdate],[z0.prototype._setValue_arrayElement,z0.prototype._setValue_arrayElement_setNeedsUpdate,z0.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[z0.prototype._setValue_fromArray,z0.prototype._setValue_fromArray_setNeedsUpdate,z0.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jh=new Float32Array(1);var Ot=new h0,V5=class{constructor(t,e,c=0,s=1/0){this.ray=new r5(t,e),this.near=c,this.far=s,this.camera=null,this.layers=new u4,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ot.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ot),this}intersectObject(t,e=!0,c=[]){return Y8(t,this,c,e),c.sort(Ut),c}intersectObjects(t,e=!0,c=[]){for(let s=0,i=t.length;s<i;s++)Y8(t[s],this,c,e);return c.sort(Ut),c}};function Ut(a,t){return a.distance-t.distance}function Y8(a,t,e,c){let s=!0;if(a.layers.test(t.layers)&&a.raycast(t,e)===!1&&(s=!1),s===!0&&c===!0){let i=a.children;for(let l=0,r=i.length;l<r;l++)Y8(i[l],t,e,!0)}}var Gt=new p1,E5=class{constructor(t=new p1(1/0,1/0),e=new p1(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,c=t.length;e<c;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let c=Gt.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(c),this.max.copy(t).add(c),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gt).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var w2=class{constructor(){this.type="ShapePath",this.color=new K1,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new V2,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,c,s){return this.currentPath.quadraticCurveTo(t,e,c,s),this}bezierCurveTo(t,e,c,s,i,l){return this.currentPath.bezierCurveTo(t,e,c,s,i,l),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(p){let y=[];for(let b=0,z=p.length;b<z;b++){let E=p[b],H=new p2;H.curves=E.curves,y.push(H)}return y}function c(p,y){let b=y.length,z=!1;for(let E=b-1,H=0;H<b;E=H++){let k=y[E],Z=y[H],L=Z.x-k.x,A=Z.y-k.y;if(Math.abs(A)>Number.EPSILON){if(A<0&&(k=y[H],L=-L,Z=y[E],A=-A),p.y<k.y||p.y>Z.y)continue;if(p.y===k.y){if(p.x===k.x)return!0}else{let D=A*(p.x-k.x)-L*(p.y-k.y);if(D===0)return!0;if(D<0)continue;z=!z}}else{if(p.y!==k.y)continue;if(Z.x<=p.x&&p.x<=k.x||k.x<=p.x&&p.x<=Z.x)return!0}}return z}let s=c2.isClockWise,i=this.subPaths;if(i.length===0)return[];let l,r,n,h=[];if(i.length===1)return r=i[0],n=new p2,n.curves=r.curves,h.push(n),h;let o=!s(i[0].getPoints());o=t?!o:o;let u=[],m=[],g=[],f=0,d;m[f]=void 0,g[f]=[];for(let p=0,y=i.length;p<y;p++)r=i[p],d=r.getPoints(),l=s(d),l=t?!l:l,l?(!o&&m[f]&&f++,m[f]={s:new p2,p:d},m[f].s.curves=r.curves,o&&f++,g[f]=[]):g[f].push({h:r,p:d[0]});if(!m[0])return e(i);if(m.length>1){let p=!1,y=0;for(let b=0,z=m.length;b<z;b++)u[b]=[];for(let b=0,z=m.length;b<z;b++){let E=g[b];for(let H=0;H<E.length;H++){let k=E[H],Z=!0;for(let L=0;L<m.length;L++)c(k.p,m[L].p)&&(b!==L&&y++,Z?(Z=!1,u[L].push(k)):p=!0);Z&&u[b].push(k)}}y>0&&p===!1&&(g=u)}let v;for(let p=0,y=m.length;p<y;p++){n=m[p].s,h.push(n),v=g[p];for(let b=0,z=v.length;b<z;b++)n.holes.push(v[b].h)}return h}};function z9(a,t,e,c){let s=Hs(c);switch(e){case r9:return a*t;case n7:return a*t/s.components*s.byteLength;case h7:return a*t/s.components*s.byteLength;case h9:return a*t*2/s.components*s.byteLength;case o7:return a*t*2/s.components*s.byteLength;case n9:return a*t*3/s.components*s.byteLength;case K0:return a*t*4/s.components*s.byteLength;case u7:return a*t*4/s.components*s.byteLength;case F5:case Z5:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case D5:case R5:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case p7:case v7:return Math.max(a,16)*Math.max(t,8)/4;case m7:case g7:return Math.max(a,8)*Math.max(t,8)/2;case d7:case f7:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case z7:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case b7:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case M7:return Math.floor((a+4)/5)*Math.floor((t+3)/4)*16;case x7:return Math.floor((a+4)/5)*Math.floor((t+4)/5)*16;case w7:return Math.floor((a+5)/6)*Math.floor((t+4)/5)*16;case y7:return Math.floor((a+5)/6)*Math.floor((t+5)/6)*16;case C7:return Math.floor((a+7)/8)*Math.floor((t+4)/5)*16;case A7:return Math.floor((a+7)/8)*Math.floor((t+5)/6)*16;case L7:return Math.floor((a+7)/8)*Math.floor((t+7)/8)*16;case S7:return Math.floor((a+9)/10)*Math.floor((t+4)/5)*16;case _7:return Math.floor((a+9)/10)*Math.floor((t+5)/6)*16;case H7:return Math.floor((a+9)/10)*Math.floor((t+7)/8)*16;case V7:return Math.floor((a+9)/10)*Math.floor((t+9)/10)*16;case E7:return Math.floor((a+11)/12)*Math.floor((t+9)/10)*16;case k7:return Math.floor((a+11)/12)*Math.floor((t+11)/12)*16;case T7:case F7:case Z7:return Math.ceil(a/4)*Math.ceil(t/4)*16;case D7:case R7:return Math.ceil(a/4)*Math.ceil(t/4)*8;case P7:case B7:return Math.ceil(a/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hs(a){switch(a){case y2:case c9:return{byteLength:1,components:1};case b4:case s9:case M4:return{byteLength:2,components:1};case l7:case r7:return{byteLength:2,components:4};case b3:case i7:case C2:return{byteLength:4,components:1};case i9:case l9:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ha(){let a=null,t=!1,e=null,c=null;function s(i,l){e(i,l),c=a.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(c=a.requestAnimationFrame(s),t=!0)},stop:function(){a.cancelAnimationFrame(c),t=!1},setAnimationLoop:function(i){e=i},setContext:function(i){a=i}}}function Es(a){let t=new WeakMap;function e(r,n){let h=r.array,o=r.usage,u=h.byteLength,m=a.createBuffer();a.bindBuffer(n,m),a.bufferData(n,h,o),r.onUploadCallback();let g;if(h instanceof Float32Array)g=a.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=a.HALF_FLOAT;else if(h instanceof Uint16Array)r.isFloat16BufferAttribute?g=a.HALF_FLOAT:g=a.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=a.SHORT;else if(h instanceof Uint32Array)g=a.UNSIGNED_INT;else if(h instanceof Int32Array)g=a.INT;else if(h instanceof Int8Array)g=a.BYTE;else if(h instanceof Uint8Array)g=a.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:r.version,size:u}}function c(r,n,h){let o=n.array,u=n.updateRanges;if(a.bindBuffer(h,r),u.length===0)a.bufferSubData(h,0,o);else{u.sort((g,f)=>g.start-f.start);let m=0;for(let g=1;g<u.length;g++){let f=u[m],d=u[g];d.start<=f.start+f.count+1?f.count=Math.max(f.count,d.start+d.count-f.start):(++m,u[m]=d)}u.length=m+1;for(let g=0,f=u.length;g<f;g++){let d=u[g];a.bufferSubData(h,d.start*o.BYTES_PER_ELEMENT,o,d.start,d.count)}n.clearUpdateRanges()}n.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function i(r){r.isInterleavedBufferAttribute&&(r=r.data);let n=t.get(r);n&&(a.deleteBuffer(n.buffer),t.delete(r))}function l(r,n){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let o=t.get(r);(!o||o.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let h=t.get(r);if(h===void 0)t.set(r,e(r,n));else if(h.version<r.version){if(h.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");c(h.buffer,r,n),h.version=r.version}}return{get:s,remove:i,update:l}}var ks=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ts=`#ifdef USE_ALPHAHASH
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
#endif`,Fs=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zs=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ds=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rs=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ps=`#ifdef USE_AOMAP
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
#endif`,Bs=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Is=`#ifdef USE_BATCHING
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
#endif`,Ns=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Os=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Us=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gs=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qs=`#ifdef USE_IRIDESCENCE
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
#endif`,Ws=`#ifdef USE_BUMPMAP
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
#endif`,js=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ys=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ks=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Js=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$s=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qs=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ti=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ei=`#define PI 3.141592653589793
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
} // validated`,ai=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ci=`vec3 transformedNormal = objectNormal;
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
#endif`,si=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ii=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,li=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ri=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ni="gl_FragColor = linearToOutputTexel( gl_FragColor );",hi=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,oi=`#ifdef USE_ENVMAP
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
#endif`,ui=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mi=`#ifdef USE_ENVMAP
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
#endif`,pi=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gi=`#ifdef USE_ENVMAP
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
#endif`,vi=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,di=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fi=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zi=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bi=`#ifdef USE_GRADIENTMAP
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
}`,Mi=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xi=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wi=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yi=`uniform bool receiveShadow;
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
#endif`,Ci=`#ifdef USE_ENVMAP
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
#endif`,Ai=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Li=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Si=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_i=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hi=`PhysicalMaterial material;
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
#endif`,Vi=`struct PhysicalMaterial {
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
}`,Ei=`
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
#endif`,ki=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ti=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fi=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zi=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Di=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ri=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pi=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bi=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ii=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ni=`#if defined( USE_POINTS_UV )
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
#endif`,Oi=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ui=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gi=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qi=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wi=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ji=`#ifdef USE_MORPHTARGETS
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
#endif`,Xi=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yi=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ki=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ji=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$i=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qi=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tl=`#ifdef USE_NORMALMAP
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
#endif`,el=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,al=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,il=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ll=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ol=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ul=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ml=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dl=`float getShadowMask() {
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
}`,fl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zl=`#ifdef USE_SKINNING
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
#endif`,bl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ml=`#ifdef USE_SKINNING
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
#endif`,xl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cl=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Al=`#ifdef USE_TRANSMISSION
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
#endif`,Ll=`#ifdef USE_TRANSMISSION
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
#endif`,Sl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_l=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,El=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kl=`uniform sampler2D t2D;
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
}`,Tl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fl=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dl=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rl=`#include <common>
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
}`,Pl=`#if DEPTH_PACKING == 3200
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
}`,Bl=`#define DISTANCE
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
}`,Il=`#define DISTANCE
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
}`,Nl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ol=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ul=`uniform float scale;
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
}`,Gl=`uniform vec3 diffuse;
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
}`,ql=`#include <common>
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
}`,Wl=`uniform vec3 diffuse;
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
}`,jl=`#define LAMBERT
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
}`,Xl=`#define LAMBERT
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
}`,Yl=`#define MATCAP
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
}`,Kl=`#define MATCAP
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
}`,Jl=`#define NORMAL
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
}`,$l=`#define NORMAL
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
}`,Ql=`#define PHONG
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
}`,tr=`#define PHONG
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
}`,er=`#define STANDARD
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
}`,ar=`#define STANDARD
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
}`,cr=`#define TOON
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
}`,sr=`#define TOON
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
}`,ir=`uniform float size;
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
}`,lr=`uniform vec3 diffuse;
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
}`,rr=`#include <common>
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
}`,nr=`uniform vec3 color;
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
}`,hr=`uniform float rotation;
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
}`,or=`uniform vec3 diffuse;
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
}`,t0={alphahash_fragment:ks,alphahash_pars_fragment:Ts,alphamap_fragment:Fs,alphamap_pars_fragment:Zs,alphatest_fragment:Ds,alphatest_pars_fragment:Rs,aomap_fragment:Ps,aomap_pars_fragment:Bs,batching_pars_vertex:Is,batching_vertex:Ns,begin_vertex:Os,beginnormal_vertex:Us,bsdfs:Gs,iridescence_fragment:qs,bumpmap_pars_fragment:Ws,clipping_planes_fragment:js,clipping_planes_pars_fragment:Xs,clipping_planes_pars_vertex:Ys,clipping_planes_vertex:Ks,color_fragment:Js,color_pars_fragment:$s,color_pars_vertex:Qs,color_vertex:ti,common:ei,cube_uv_reflection_fragment:ai,defaultnormal_vertex:ci,displacementmap_pars_vertex:si,displacementmap_vertex:ii,emissivemap_fragment:li,emissivemap_pars_fragment:ri,colorspace_fragment:ni,colorspace_pars_fragment:hi,envmap_fragment:oi,envmap_common_pars_fragment:ui,envmap_pars_fragment:mi,envmap_pars_vertex:pi,envmap_physical_pars_fragment:Ci,envmap_vertex:gi,fog_vertex:vi,fog_pars_vertex:di,fog_fragment:fi,fog_pars_fragment:zi,gradientmap_pars_fragment:bi,lightmap_pars_fragment:Mi,lights_lambert_fragment:xi,lights_lambert_pars_fragment:wi,lights_pars_begin:yi,lights_toon_fragment:Ai,lights_toon_pars_fragment:Li,lights_phong_fragment:Si,lights_phong_pars_fragment:_i,lights_physical_fragment:Hi,lights_physical_pars_fragment:Vi,lights_fragment_begin:Ei,lights_fragment_maps:ki,lights_fragment_end:Ti,logdepthbuf_fragment:Fi,logdepthbuf_pars_fragment:Zi,logdepthbuf_pars_vertex:Di,logdepthbuf_vertex:Ri,map_fragment:Pi,map_pars_fragment:Bi,map_particle_fragment:Ii,map_particle_pars_fragment:Ni,metalnessmap_fragment:Oi,metalnessmap_pars_fragment:Ui,morphinstance_vertex:Gi,morphcolor_vertex:qi,morphnormal_vertex:Wi,morphtarget_pars_vertex:ji,morphtarget_vertex:Xi,normal_fragment_begin:Yi,normal_fragment_maps:Ki,normal_pars_fragment:Ji,normal_pars_vertex:$i,normal_vertex:Qi,normalmap_pars_fragment:tl,clearcoat_normal_fragment_begin:el,clearcoat_normal_fragment_maps:al,clearcoat_pars_fragment:cl,iridescence_pars_fragment:sl,opaque_fragment:il,packing:ll,premultiplied_alpha_fragment:rl,project_vertex:nl,dithering_fragment:hl,dithering_pars_fragment:ol,roughnessmap_fragment:ul,roughnessmap_pars_fragment:ml,shadowmap_pars_fragment:pl,shadowmap_pars_vertex:gl,shadowmap_vertex:vl,shadowmask_pars_fragment:dl,skinbase_vertex:fl,skinning_pars_vertex:zl,skinning_vertex:bl,skinnormal_vertex:Ml,specularmap_fragment:xl,specularmap_pars_fragment:wl,tonemapping_fragment:yl,tonemapping_pars_fragment:Cl,transmission_fragment:Al,transmission_pars_fragment:Ll,uv_pars_fragment:Sl,uv_pars_vertex:_l,uv_vertex:Hl,worldpos_vertex:Vl,background_vert:El,background_frag:kl,backgroundCube_vert:Tl,backgroundCube_frag:Fl,cube_vert:Zl,cube_frag:Dl,depth_vert:Rl,depth_frag:Pl,distanceRGBA_vert:Bl,distanceRGBA_frag:Il,equirect_vert:Nl,equirect_frag:Ol,linedashed_vert:Ul,linedashed_frag:Gl,meshbasic_vert:ql,meshbasic_frag:Wl,meshlambert_vert:jl,meshlambert_frag:Xl,meshmatcap_vert:Yl,meshmatcap_frag:Kl,meshnormal_vert:Jl,meshnormal_frag:$l,meshphong_vert:Ql,meshphong_frag:tr,meshphysical_vert:er,meshphysical_frag:ar,meshtoon_vert:cr,meshtoon_frag:sr,points_vert:ir,points_frag:lr,shadow_vert:rr,shadow_frag:nr,sprite_vert:hr,sprite_frag:or},V1={common:{diffuse:{value:new K1(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new X1},alphaMap:{value:null},alphaMapTransform:{value:new X1},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new X1}},envmap:{envMap:{value:null},envMapRotation:{value:new X1},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new X1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new X1}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new X1},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new X1},normalScale:{value:new p1(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new X1},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new X1}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new X1}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new X1}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K1(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new K1(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new X1},alphaTest:{value:0},uvTransform:{value:new X1}},sprite:{diffuse:{value:new K1(16777215)},opacity:{value:1},center:{value:new p1(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new X1},alphaMap:{value:null},alphaMapTransform:{value:new X1},alphaTest:{value:0}}},F2={basic:{uniforms:P0([V1.common,V1.specularmap,V1.envmap,V1.aomap,V1.lightmap,V1.fog]),vertexShader:t0.meshbasic_vert,fragmentShader:t0.meshbasic_frag},lambert:{uniforms:P0([V1.common,V1.specularmap,V1.envmap,V1.aomap,V1.lightmap,V1.emissivemap,V1.bumpmap,V1.normalmap,V1.displacementmap,V1.fog,V1.lights,{emissive:{value:new K1(0)}}]),vertexShader:t0.meshlambert_vert,fragmentShader:t0.meshlambert_frag},phong:{uniforms:P0([V1.common,V1.specularmap,V1.envmap,V1.aomap,V1.lightmap,V1.emissivemap,V1.bumpmap,V1.normalmap,V1.displacementmap,V1.fog,V1.lights,{emissive:{value:new K1(0)},specular:{value:new K1(1118481)},shininess:{value:30}}]),vertexShader:t0.meshphong_vert,fragmentShader:t0.meshphong_frag},standard:{uniforms:P0([V1.common,V1.envmap,V1.aomap,V1.lightmap,V1.emissivemap,V1.bumpmap,V1.normalmap,V1.displacementmap,V1.roughnessmap,V1.metalnessmap,V1.fog,V1.lights,{emissive:{value:new K1(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:t0.meshphysical_vert,fragmentShader:t0.meshphysical_frag},toon:{uniforms:P0([V1.common,V1.aomap,V1.lightmap,V1.emissivemap,V1.bumpmap,V1.normalmap,V1.displacementmap,V1.gradientmap,V1.fog,V1.lights,{emissive:{value:new K1(0)}}]),vertexShader:t0.meshtoon_vert,fragmentShader:t0.meshtoon_frag},matcap:{uniforms:P0([V1.common,V1.bumpmap,V1.normalmap,V1.displacementmap,V1.fog,{matcap:{value:null}}]),vertexShader:t0.meshmatcap_vert,fragmentShader:t0.meshmatcap_frag},points:{uniforms:P0([V1.points,V1.fog]),vertexShader:t0.points_vert,fragmentShader:t0.points_frag},dashed:{uniforms:P0([V1.common,V1.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:t0.linedashed_vert,fragmentShader:t0.linedashed_frag},depth:{uniforms:P0([V1.common,V1.displacementmap]),vertexShader:t0.depth_vert,fragmentShader:t0.depth_frag},normal:{uniforms:P0([V1.common,V1.bumpmap,V1.normalmap,V1.displacementmap,{opacity:{value:1}}]),vertexShader:t0.meshnormal_vert,fragmentShader:t0.meshnormal_frag},sprite:{uniforms:P0([V1.sprite,V1.fog]),vertexShader:t0.sprite_vert,fragmentShader:t0.sprite_frag},background:{uniforms:{uvTransform:{value:new X1},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:t0.background_vert,fragmentShader:t0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new X1}},vertexShader:t0.backgroundCube_vert,fragmentShader:t0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:t0.cube_vert,fragmentShader:t0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:t0.equirect_vert,fragmentShader:t0.equirect_frag},distanceRGBA:{uniforms:P0([V1.common,V1.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:t0.distanceRGBA_vert,fragmentShader:t0.distanceRGBA_frag},shadow:{uniforms:P0([V1.lights,V1.fog,{color:{value:new K1(0)},opacity:{value:1}}]),vertexShader:t0.shadow_vert,fragmentShader:t0.shadow_frag}};F2.physical={uniforms:P0([F2.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new X1},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new X1},clearcoatNormalScale:{value:new p1(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new X1},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new X1},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new X1},sheen:{value:0},sheenColor:{value:new K1(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new X1},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new X1},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new X1},transmissionSamplerSize:{value:new p1},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new X1},attenuationDistance:{value:0},attenuationColor:{value:new K1(0)},specularColor:{value:new K1(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new X1},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new X1},anisotropyVector:{value:new p1},anisotropyMap:{value:null},anisotropyMapTransform:{value:new X1}}]),vertexShader:t0.meshphysical_vert,fragmentShader:t0.meshphysical_frag};var I7={r:0,b:0,g:0},B3=new b2,ur=new h0;function mr(a,t,e,c,s,i,l){let r=new K1(0),n=i===!0?0:1,h,o,u=null,m=0,g=null;function f(b){let z=b.isScene===!0?b.background:null;return z&&z.isTexture&&(z=(b.backgroundBlurriness>0?e:t).get(z)),z}function d(b){let z=!1,E=f(b);E===null?p(r,n):E&&E.isColor&&(p(E,1),z=!0);let H=a.xr.getEnvironmentBlendMode();H==="additive"?c.buffers.color.setClear(0,0,0,1,l):H==="alpha-blend"&&c.buffers.color.setClear(0,0,0,0,l),(a.autoClear||z)&&(c.buffers.depth.setTest(!0),c.buffers.depth.setMask(!0),c.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function v(b,z){let E=f(z);E&&(E.isCubeTexture||E.mapping===k5)?(o===void 0&&(o=new c0(new Y0(1,1,1),new M2({name:"BackgroundCubeMaterial",uniforms:P3(F2.backgroundCube.uniforms),vertexShader:F2.backgroundCube.vertexShader,fragmentShader:F2.backgroundCube.fragmentShader,side:k0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(H,k,Z){this.matrixWorld.copyPosition(Z.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(o)),B3.copy(z.backgroundRotation),B3.x*=-1,B3.y*=-1,B3.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(B3.y*=-1,B3.z*=-1),o.material.uniforms.envMap.value=E,o.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,o.material.uniforms.backgroundBlurriness.value=z.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(ur.makeRotationFromEuler(B3)),o.material.toneMapped=r0.getTransfer(E.colorSpace)!==m0,(u!==E||m!==E.version||g!==a.toneMapping)&&(o.material.needsUpdate=!0,u=E,m=E.version,g=a.toneMapping),o.layers.enableAll(),b.unshift(o,o.geometry,o.material,0,0,null)):E&&E.isTexture&&(h===void 0&&(h=new c0(new g2(2,2),new M2({name:"BackgroundMaterial",uniforms:P3(F2.background.uniforms),vertexShader:F2.background.vertexShader,fragmentShader:F2.background.fragmentShader,side:j2,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=E,h.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,h.material.toneMapped=r0.getTransfer(E.colorSpace)!==m0,E.matrixAutoUpdate===!0&&E.updateMatrix(),h.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||m!==E.version||g!==a.toneMapping)&&(h.material.needsUpdate=!0,u=E,m=E.version,g=a.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null))}function p(b,z){b.getRGB(I7,g9(a)),c.buffers.color.setClear(I7.r,I7.g,I7.b,z,l)}function y(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return r},setClearColor:function(b,z=1){r.set(b),n=z,p(r,n)},getClearAlpha:function(){return n},setClearAlpha:function(b){n=b,p(r,n)},render:d,addToRenderList:v,dispose:y}}function pr(a,t){let e=a.getParameter(a.MAX_VERTEX_ATTRIBS),c={},s=m(null),i=s,l=!1;function r(A,D,F,B,I){let X=!1,Y=u(B,F,D);i!==Y&&(i=Y,h(i.object)),X=g(A,B,F,I),X&&f(A,B,F,I),I!==null&&t.update(I,a.ELEMENT_ARRAY_BUFFER),(X||l)&&(l=!1,z(A,D,F,B),I!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function n(){return a.createVertexArray()}function h(A){return a.bindVertexArray(A)}function o(A){return a.deleteVertexArray(A)}function u(A,D,F){let B=F.wireframe===!0,I=c[A.id];I===void 0&&(I={},c[A.id]=I);let X=I[D.id];X===void 0&&(X={},I[D.id]=X);let Y=X[B];return Y===void 0&&(Y=m(n()),X[B]=Y),Y}function m(A){let D=[],F=[],B=[];for(let I=0;I<e;I++)D[I]=0,F[I]=0,B[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:B,object:A,attributes:{},index:null}}function g(A,D,F,B){let I=i.attributes,X=D.attributes,Y=0,c1=F.getAttributes();for(let R in c1)if(c1[R].location>=0){let g1=I[R],x1=X[R];if(x1===void 0&&(R==="instanceMatrix"&&A.instanceMatrix&&(x1=A.instanceMatrix),R==="instanceColor"&&A.instanceColor&&(x1=A.instanceColor)),g1===void 0||g1.attribute!==x1||x1&&g1.data!==x1.data)return!0;Y++}return i.attributesNum!==Y||i.index!==B}function f(A,D,F,B){let I={},X=D.attributes,Y=0,c1=F.getAttributes();for(let R in c1)if(c1[R].location>=0){let g1=X[R];g1===void 0&&(R==="instanceMatrix"&&A.instanceMatrix&&(g1=A.instanceMatrix),R==="instanceColor"&&A.instanceColor&&(g1=A.instanceColor));let x1={};x1.attribute=g1,g1&&g1.data&&(x1.data=g1.data),I[R]=x1,Y++}i.attributes=I,i.attributesNum=Y,i.index=B}function d(){let A=i.newAttributes;for(let D=0,F=A.length;D<F;D++)A[D]=0}function v(A){p(A,0)}function p(A,D){let F=i.newAttributes,B=i.enabledAttributes,I=i.attributeDivisors;F[A]=1,B[A]===0&&(a.enableVertexAttribArray(A),B[A]=1),I[A]!==D&&(a.vertexAttribDivisor(A,D),I[A]=D)}function y(){let A=i.newAttributes,D=i.enabledAttributes;for(let F=0,B=D.length;F<B;F++)D[F]!==A[F]&&(a.disableVertexAttribArray(F),D[F]=0)}function b(A,D,F,B,I,X,Y){Y===!0?a.vertexAttribIPointer(A,D,F,I,X):a.vertexAttribPointer(A,D,F,B,I,X)}function z(A,D,F,B){d();let I=B.attributes,X=F.getAttributes(),Y=D.defaultAttributeValues;for(let c1 in X){let R=X[c1];if(R.location>=0){let o1=I[c1];if(o1===void 0&&(c1==="instanceMatrix"&&A.instanceMatrix&&(o1=A.instanceMatrix),c1==="instanceColor"&&A.instanceColor&&(o1=A.instanceColor)),o1!==void 0){let g1=o1.normalized,x1=o1.itemSize,S1=t.get(o1);if(S1===void 0)continue;let G1=S1.buffer,K=S1.type,P=S1.bytesPerElement,S=K===a.INT||K===a.UNSIGNED_INT||o1.gpuType===i7;if(o1.isInterleavedBufferAttribute){let C=o1.data,t1=C.stride,a1=o1.offset;if(C.isInstancedInterleavedBuffer){for(let W=0;W<R.locationSize;W++)p(R.location+W,C.meshPerAttribute);A.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let W=0;W<R.locationSize;W++)v(R.location+W);a.bindBuffer(a.ARRAY_BUFFER,G1);for(let W=0;W<R.locationSize;W++)b(R.location+W,x1/R.locationSize,K,g1,t1*P,(a1+x1/R.locationSize*W)*P,S)}else{if(o1.isInstancedBufferAttribute){for(let C=0;C<R.locationSize;C++)p(R.location+C,o1.meshPerAttribute);A.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=o1.meshPerAttribute*o1.count)}else for(let C=0;C<R.locationSize;C++)v(R.location+C);a.bindBuffer(a.ARRAY_BUFFER,G1);for(let C=0;C<R.locationSize;C++)b(R.location+C,x1/R.locationSize,K,g1,x1*P,x1/R.locationSize*C*P,S)}}else if(Y!==void 0){let g1=Y[c1];if(g1!==void 0)switch(g1.length){case 2:a.vertexAttrib2fv(R.location,g1);break;case 3:a.vertexAttrib3fv(R.location,g1);break;case 4:a.vertexAttrib4fv(R.location,g1);break;default:a.vertexAttrib1fv(R.location,g1)}}}}y()}function E(){Z();for(let A in c){let D=c[A];for(let F in D){let B=D[F];for(let I in B)o(B[I].object),delete B[I];delete D[F]}delete c[A]}}function H(A){if(c[A.id]===void 0)return;let D=c[A.id];for(let F in D){let B=D[F];for(let I in B)o(B[I].object),delete B[I];delete D[F]}delete c[A.id]}function k(A){for(let D in c){let F=c[D];if(F[A.id]===void 0)continue;let B=F[A.id];for(let I in B)o(B[I].object),delete B[I];delete F[A.id]}}function Z(){L(),l=!0,i!==s&&(i=s,h(i.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:Z,resetDefaultState:L,dispose:E,releaseStatesOfGeometry:H,releaseStatesOfProgram:k,initAttributes:d,enableAttribute:v,disableUnusedAttributes:y}}function gr(a,t,e){let c;function s(h){c=h}function i(h,o){a.drawArrays(c,h,o),e.update(o,c,1)}function l(h,o,u){u!==0&&(a.drawArraysInstanced(c,h,o,u),e.update(o,c,u))}function r(h,o,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(c,h,0,o,0,u);let g=0;for(let f=0;f<u;f++)g+=o[f];e.update(g,c,1)}function n(h,o,u,m){if(u===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<h.length;f++)l(h[f],o[f],m[f]);else{g.multiDrawArraysInstancedWEBGL(c,h,0,o,0,m,0,u);let f=0;for(let d=0;d<u;d++)f+=o[d]*m[d];e.update(f,c,1)}}this.setMode=s,this.render=i,this.renderInstances=l,this.renderMultiDraw=r,this.renderMultiDrawInstances=n}function vr(a,t,e,c){let s;function i(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let k=t.get("EXT_texture_filter_anisotropic");s=a.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function l(k){return!(k!==K0&&c.convert(k)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(k){let Z=k===M4&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(k!==y2&&c.convert(k)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==C2&&!Z)}function n(k){if(k==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",o=n(h);o!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",o,"instead."),h=o);let u=e.logarithmicDepthBuffer===!0,m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),f=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=a.getParameter(a.MAX_TEXTURE_SIZE),v=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),p=a.getParameter(a.MAX_VERTEX_ATTRIBS),y=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),b=a.getParameter(a.MAX_VARYING_VECTORS),z=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),E=f>0,H=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:i,getMaxPrecision:n,textureFormatReadable:l,textureTypeReadable:r,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:z,vertexTextures:E,maxSamples:H}}function dr(a){let t=this,e=null,c=0,s=!1,i=!1,l=new S2,r=new X1,n={value:null,needsUpdate:!1};this.uniform=n,this.numPlanes=0,this.numIntersection=0,this.init=function(u,m){let g=u.length!==0||m||c!==0||s;return s=m,c=u.length,g},this.beginShadows=function(){i=!0,o(null)},this.endShadows=function(){i=!1},this.setGlobalState=function(u,m){e=o(u,m,0)},this.setState=function(u,m,g){let f=u.clippingPlanes,d=u.clipIntersection,v=u.clipShadows,p=a.get(u);if(!s||f===null||f.length===0||i&&!v)i?o(null):h();else{let y=i?0:c,b=y*4,z=p.clippingState||null;n.value=z,z=o(f,m,b,g);for(let E=0;E!==b;++E)z[E]=e[E];p.clippingState=z,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=y}};function h(){n.value!==e&&(n.value=e,n.needsUpdate=c>0),t.numPlanes=c,t.numIntersection=0}function o(u,m,g,f){let d=u!==null?u.length:0,v=null;if(d!==0){if(v=n.value,f!==!0||v===null){let p=g+d*4,y=m.matrixWorldInverse;r.getNormalMatrix(y),(v===null||v.length<p)&&(v=new Float32Array(p));for(let b=0,z=g;b!==d;++b,z+=4)l.copy(u[b]).applyMatrix4(y,r),l.normal.toArray(v,z),v[z+3]=l.constant}n.value=v,n.needsUpdate=!0}return t.numPlanes=d,t.numIntersection=0,v}}function fr(a){let t=new WeakMap;function e(l,r){return r===a7?l.mapping=D3:r===c7&&(l.mapping=R3),l}function c(l){if(l&&l.isTexture){let r=l.mapping;if(r===a7||r===c7)if(t.has(l)){let n=t.get(l).texture;return e(n,l.mapping)}else{let n=l.image;if(n&&n.height>0){let h=new V6(n.height);return h.fromEquirectangularTexture(a,l),t.set(l,h),l.addEventListener("dispose",s),e(h.texture,l.mapping)}else return null}}return l}function s(l){let r=l.target;r.removeEventListener("dispose",s);let n=t.get(r);n!==void 0&&(t.delete(r),n.dispose())}function i(){t=new WeakMap}return{get:c,dispose:i}}var A4=4,Ie=[.125,.215,.35,.446,.526,.582],O3=20,b9=new H5,Ne=new K1,M9=null,x9=0,w9=0,y9=!1,N3=(1+Math.sqrt(5))/2,C4=1/N3,Oe=[new j(-N3,C4,0),new j(N3,C4,0),new j(-C4,0,N3),new j(C4,0,N3),new j(0,N3,-C4),new j(0,N3,C4),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],zr=new j,S4=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,c=.1,s=100,i={}){let{size:l=256,position:r=zr}=i;M9=this._renderer.getRenderTarget(),x9=this._renderer.getActiveCubeFace(),w9=this._renderer.getActiveMipmapLevel(),y9=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(l);let n=this._allocateTargets();return n.depthBuffer=!0,this._sceneToCubeUV(t,c,s,n,r),e>0&&this._blur(n,0,0,e),this._applyPMREM(n),this._cleanup(n),n}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qe(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ge(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(M9,x9,w9),this._renderer.xr.enabled=y9,t.scissorTest=!1,N7(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===D3||t.mapping===R3?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),M9=this._renderer.getRenderTarget(),x9=this._renderer.getActiveCubeFace(),w9=this._renderer.getActiveMipmapLevel(),y9=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let c=e||this._allocateTargets();return this._textureToCubeUV(t,c),this._applyPMREM(c),this._cleanup(c),c}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,c={magFilter:s2,minFilter:s2,generateMipmaps:!1,type:M4,format:K0,colorSpace:E3,depthBuffer:!1},s=Ue(t,e,c);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ue(t,e,c);let{_lodMax:i}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=br(i)),this._blurMaterial=Mr(i,t,e)}return s}_compileMaterial(t){let e=new c0(this._lodPlanes[0],t);this._renderer.compile(e,b9)}_sceneToCubeUV(t,e,c,s,i){let n=new D0(90,1,e,c),h=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],u=this._renderer,m=u.autoClear,g=u.toneMapping;u.getClearColor(Ne),u.toneMapping=$2,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let d=new i2({name:"PMREM.Background",side:k0,depthWrite:!1,depthTest:!1}),v=new c0(new Y0,d),p=!1,y=t.background;y?y.isColor&&(d.color.copy(y),t.background=null,p=!0):(d.color.copy(Ne),p=!0);for(let b=0;b<6;b++){let z=b%3;z===0?(n.up.set(0,h[b],0),n.position.set(i.x,i.y,i.z),n.lookAt(i.x+o[b],i.y,i.z)):z===1?(n.up.set(0,0,h[b]),n.position.set(i.x,i.y,i.z),n.lookAt(i.x,i.y+o[b],i.z)):(n.up.set(0,h[b],0),n.position.set(i.x,i.y,i.z),n.lookAt(i.x,i.y,i.z+o[b]));let E=this._cubeSize;N7(s,z*E,b>2?E:0,E,E),u.setRenderTarget(s),p&&u.render(v,n),u.render(t,n)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=g,u.autoClear=m,t.background=y}_textureToCubeUV(t,e){let c=this._renderer,s=t.mapping===D3||t.mapping===R3;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qe()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ge());let i=s?this._cubemapMaterial:this._equirectMaterial,l=new c0(this._lodPlanes[0],i),r=i.uniforms;r.envMap.value=t;let n=this._cubeSize;N7(e,0,0,3*n,2*n),c.setRenderTarget(e),c.render(l,b9)}_applyPMREM(t){let e=this._renderer,c=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let i=1;i<s;i++){let l=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),r=Oe[(s-i-1)%Oe.length];this._blur(t,i-1,i,l,r)}e.autoClear=c}_blur(t,e,c,s,i){let l=this._pingPongRenderTarget;this._halfBlur(t,l,e,c,s,"latitudinal",i),this._halfBlur(l,t,c,c,s,"longitudinal",i)}_halfBlur(t,e,c,s,i,l,r){let n=this._renderer,h=this._blurMaterial;l!=="latitudinal"&&l!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let o=3,u=new c0(this._lodPlanes[s],h),m=h.uniforms,g=this._sizeLods[c]-1,f=isFinite(i)?Math.PI/(2*g):2*Math.PI/(2*O3-1),d=i/f,v=isFinite(i)?1+Math.floor(o*d):O3;v>O3&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${O3}`);let p=[],y=0;for(let k=0;k<O3;++k){let Z=k/d,L=Math.exp(-Z*Z/2);p.push(L),k===0?y+=L:k<v&&(y+=2*L)}for(let k=0;k<p.length;k++)p[k]=p[k]/y;m.envMap.value=t.texture,m.samples.value=v,m.weights.value=p,m.latitudinal.value=l==="latitudinal",r&&(m.poleAxis.value=r);let{_lodMax:b}=this;m.dTheta.value=f,m.mipInt.value=b-c;let z=this._sizeLods[s],E=3*z*(s>b-A4?s-b+A4:0),H=4*(this._cubeSize-z);N7(e,E,H,3*z,2*z),n.setRenderTarget(e),n.render(u,b9)}};function br(a){let t=[],e=[],c=[],s=a,i=a-A4+1+Ie.length;for(let l=0;l<i;l++){let r=Math.pow(2,s);e.push(r);let n=1/r;l>a-A4?n=Ie[l-a+A4-1]:l===0&&(n=0),c.push(n);let h=1/(r-2),o=-h,u=1+h,m=[o,o,u,o,u,u,o,o,u,u,o,u],g=6,f=6,d=3,v=2,p=1,y=new Float32Array(d*f*g),b=new Float32Array(v*f*g),z=new Float32Array(p*f*g);for(let H=0;H<g;H++){let k=H%3*2/3-1,Z=H>2?0:-1,L=[k,Z,0,k+2/3,Z,0,k+2/3,Z+1,0,k,Z,0,k+2/3,Z+1,0,k,Z+1,0];y.set(L,d*f*H),b.set(m,v*f*H);let A=[H,H,H,H,H,H];z.set(A,p*f*H)}let E=new E0;E.setAttribute("position",new j0(y,d)),E.setAttribute("uv",new j0(b,v)),E.setAttribute("faceIndex",new j0(z,p)),t.push(E),s>A4&&s--}return{lodPlanes:t,sizeLods:e,sigmas:c}}function Ue(a,t,e){let c=new _2(a,t,e);return c.texture.mapping=k5,c.texture.name="PMREM.cubeUv",c.scissorTest=!0,c}function N7(a,t,e,c,s){a.viewport.set(t,e,c,s),a.scissor.set(t,e,c,s)}function Mr(a,t,e){let c=new Float32Array(O3),s=new j(0,1,0);return new M2({name:"SphericalGaussianBlur",defines:{n:O3,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:T9(),fragmentShader:`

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
		`,blending:J2,depthTest:!1,depthWrite:!1})}function Ge(){return new M2({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:T9(),fragmentShader:`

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
		`,blending:J2,depthTest:!1,depthWrite:!1})}function qe(){return new M2({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:T9(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:J2,depthTest:!1,depthWrite:!1})}function T9(){return`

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
	`}function xr(a){let t=new WeakMap,e=null;function c(r){if(r&&r.isTexture){let n=r.mapping,h=n===a7||n===c7,o=n===D3||n===R3;if(h||o){let u=t.get(r),m=u!==void 0?u.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==m)return e===null&&(e=new S4(a)),u=h?e.fromEquirectangular(r,u):e.fromCubemap(r,u),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),u.texture;if(u!==void 0)return u.texture;{let g=r.image;return h&&g&&g.height>0||o&&g&&s(g)?(e===null&&(e=new S4(a)),u=h?e.fromEquirectangular(r):e.fromCubemap(r),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),r.addEventListener("dispose",i),u.texture):null}}}return r}function s(r){let n=0,h=6;for(let o=0;o<h;o++)r[o]!==void 0&&n++;return n===h}function i(r){let n=r.target;n.removeEventListener("dispose",i);let h=t.get(n);h!==void 0&&(t.delete(n),h.dispose())}function l(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:c,dispose:l}}function wr(a){let t={};function e(c){if(t[c]!==void 0)return t[c];let s;switch(c){case"WEBGL_depth_texture":s=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=a.getExtension(c)}return t[c]=s,s}return{has:function(c){return e(c)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(c){let s=e(c);return s===null&&h4("THREE.WebGLRenderer: "+c+" extension not supported."),s}}}function yr(a,t,e,c){let s={},i=new WeakMap;function l(u){let m=u.target;m.index!==null&&t.remove(m.index);for(let f in m.attributes)t.remove(m.attributes[f]);m.removeEventListener("dispose",l),delete s[m.id];let g=i.get(m);g&&(t.remove(g),i.delete(m)),c.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function r(u,m){return s[m.id]===!0||(m.addEventListener("dispose",l),s[m.id]=!0,e.memory.geometries++),m}function n(u){let m=u.attributes;for(let g in m)t.update(m[g],a.ARRAY_BUFFER)}function h(u){let m=[],g=u.index,f=u.attributes.position,d=0;if(g!==null){let y=g.array;d=g.version;for(let b=0,z=y.length;b<z;b+=3){let E=y[b+0],H=y[b+1],k=y[b+2];m.push(E,H,H,k,k,E)}}else if(f!==void 0){let y=f.array;d=f.version;for(let b=0,z=y.length/3-1;b<z;b+=3){let E=b+0,H=b+1,k=b+2;m.push(E,H,H,k,k,E)}}else return;let v=new(p9(m)?h5:n5)(m,1);v.version=d;let p=i.get(u);p&&t.remove(p),i.set(u,v)}function o(u){let m=i.get(u);if(m){let g=u.index;g!==null&&m.version<g.version&&h(u)}else h(u);return i.get(u)}return{get:r,update:n,getWireframeAttribute:o}}function Cr(a,t,e){let c;function s(m){c=m}let i,l;function r(m){i=m.type,l=m.bytesPerElement}function n(m,g){a.drawElements(c,g,i,m*l),e.update(g,c,1)}function h(m,g,f){f!==0&&(a.drawElementsInstanced(c,g,i,m*l,f),e.update(g,c,f))}function o(m,g,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(c,g,0,i,m,0,f);let v=0;for(let p=0;p<f;p++)v+=g[p];e.update(v,c,1)}function u(m,g,f,d){if(f===0)return;let v=t.get("WEBGL_multi_draw");if(v===null)for(let p=0;p<m.length;p++)h(m[p]/l,g[p],d[p]);else{v.multiDrawElementsInstancedWEBGL(c,g,0,i,m,0,d,0,f);let p=0;for(let y=0;y<f;y++)p+=g[y]*d[y];e.update(p,c,1)}}this.setMode=s,this.setIndex=r,this.render=n,this.renderInstances=h,this.renderMultiDraw=o,this.renderMultiDrawInstances=u}function Ar(a){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function c(i,l,r){switch(e.calls++,l){case a.TRIANGLES:e.triangles+=r*(i/3);break;case a.LINES:e.lines+=r*(i/2);break;case a.LINE_STRIP:e.lines+=r*(i-1);break;case a.LINE_LOOP:e.lines+=r*i;break;case a.POINTS:e.points+=r*i;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",l);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:c}}function Lr(a,t,e){let c=new WeakMap,s=new w0;function i(l,r,n){let h=l.morphTargetInfluences,o=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,u=o!==void 0?o.length:0,m=c.get(r);if(m===void 0||m.count!==u){let L=function(){k.dispose(),c.delete(r),r.removeEventListener("dispose",L)};m!==void 0&&m.texture.dispose();let g=r.morphAttributes.position!==void 0,f=r.morphAttributes.normal!==void 0,d=r.morphAttributes.color!==void 0,v=r.morphAttributes.position||[],p=r.morphAttributes.normal||[],y=r.morphAttributes.color||[],b=0;g===!0&&(b=1),f===!0&&(b=2),d===!0&&(b=3);let z=r.attributes.position.count*b,E=1;z>t.maxTextureSize&&(E=Math.ceil(z/t.maxTextureSize),z=t.maxTextureSize);let H=new Float32Array(z*E*4*u),k=new l5(H,z,E,u);k.type=C2,k.needsUpdate=!0;let Z=b*4;for(let A=0;A<u;A++){let D=v[A],F=p[A],B=y[A],I=z*E*4*A;for(let X=0;X<D.count;X++){let Y=X*Z;g===!0&&(s.fromBufferAttribute(D,X),H[I+Y+0]=s.x,H[I+Y+1]=s.y,H[I+Y+2]=s.z,H[I+Y+3]=0),f===!0&&(s.fromBufferAttribute(F,X),H[I+Y+4]=s.x,H[I+Y+5]=s.y,H[I+Y+6]=s.z,H[I+Y+7]=0),d===!0&&(s.fromBufferAttribute(B,X),H[I+Y+8]=s.x,H[I+Y+9]=s.y,H[I+Y+10]=s.z,H[I+Y+11]=B.itemSize===4?s.w:1)}}m={count:u,texture:k,size:new p1(z,E)},c.set(r,m),r.addEventListener("dispose",L)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)n.getUniforms().setValue(a,"morphTexture",l.morphTexture,e);else{let g=0;for(let d=0;d<h.length;d++)g+=h[d];let f=r.morphTargetsRelative?1:1-g;n.getUniforms().setValue(a,"morphTargetBaseInfluence",f),n.getUniforms().setValue(a,"morphTargetInfluences",h)}n.getUniforms().setValue(a,"morphTargetsTexture",m.texture,e),n.getUniforms().setValue(a,"morphTargetsTextureSize",m.size)}return{update:i}}function Sr(a,t,e,c){let s=new WeakMap;function i(n){let h=c.render.frame,o=n.geometry,u=t.get(n,o);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),n.isInstancedMesh&&(n.hasEventListener("dispose",r)===!1&&n.addEventListener("dispose",r),s.get(n)!==h&&(e.update(n.instanceMatrix,a.ARRAY_BUFFER),n.instanceColor!==null&&e.update(n.instanceColor,a.ARRAY_BUFFER),s.set(n,h))),n.isSkinnedMesh){let m=n.skeleton;s.get(m)!==h&&(m.update(),s.set(m,h))}return u}function l(){s=new WeakMap}function r(n){let h=n.target;h.removeEventListener("dispose",r),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:i,dispose:l}}var oa=new N0,We=new g5(1,1),ua=new l5,ma=new _6,pa=new u5,je=[],Xe=[],Ye=new Float32Array(16),Ke=new Float32Array(9),Je=new Float32Array(4);function _4(a,t,e){let c=a[0];if(c<=0||c>0)return a;let s=t*e,i=je[s];if(i===void 0&&(i=new Float32Array(s),je[s]=i),t!==0){c.toArray(i,0);for(let l=1,r=0;l!==t;++l)r+=e,a[l].toArray(i,r)}return i}function S0(a,t){if(a.length!==t.length)return!1;for(let e=0,c=a.length;e<c;e++)if(a[e]!==t[e])return!1;return!0}function _0(a,t){for(let e=0,c=t.length;e<c;e++)a[e]=t[e]}function G7(a,t){let e=Xe[t];e===void 0&&(e=new Int32Array(t),Xe[t]=e);for(let c=0;c!==t;++c)e[c]=a.allocateTextureUnit();return e}function _r(a,t){let e=this.cache;e[0]!==t&&(a.uniform1f(this.addr,t),e[0]=t)}function Hr(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(S0(e,t))return;a.uniform2fv(this.addr,t),_0(e,t)}}function Vr(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(S0(e,t))return;a.uniform3fv(this.addr,t),_0(e,t)}}function Er(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(S0(e,t))return;a.uniform4fv(this.addr,t),_0(e,t)}}function kr(a,t){let e=this.cache,c=t.elements;if(c===void 0){if(S0(e,t))return;a.uniformMatrix2fv(this.addr,!1,t),_0(e,t)}else{if(S0(e,c))return;Je.set(c),a.uniformMatrix2fv(this.addr,!1,Je),_0(e,c)}}function Tr(a,t){let e=this.cache,c=t.elements;if(c===void 0){if(S0(e,t))return;a.uniformMatrix3fv(this.addr,!1,t),_0(e,t)}else{if(S0(e,c))return;Ke.set(c),a.uniformMatrix3fv(this.addr,!1,Ke),_0(e,c)}}function Fr(a,t){let e=this.cache,c=t.elements;if(c===void 0){if(S0(e,t))return;a.uniformMatrix4fv(this.addr,!1,t),_0(e,t)}else{if(S0(e,c))return;Ye.set(c),a.uniformMatrix4fv(this.addr,!1,Ye),_0(e,c)}}function Zr(a,t){let e=this.cache;e[0]!==t&&(a.uniform1i(this.addr,t),e[0]=t)}function Dr(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(S0(e,t))return;a.uniform2iv(this.addr,t),_0(e,t)}}function Rr(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(S0(e,t))return;a.uniform3iv(this.addr,t),_0(e,t)}}function Pr(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(S0(e,t))return;a.uniform4iv(this.addr,t),_0(e,t)}}function Br(a,t){let e=this.cache;e[0]!==t&&(a.uniform1ui(this.addr,t),e[0]=t)}function Ir(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(S0(e,t))return;a.uniform2uiv(this.addr,t),_0(e,t)}}function Nr(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(S0(e,t))return;a.uniform3uiv(this.addr,t),_0(e,t)}}function Or(a,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(S0(e,t))return;a.uniform4uiv(this.addr,t),_0(e,t)}}function Ur(a,t,e){let c=this.cache,s=e.allocateTextureUnit();c[0]!==s&&(a.uniform1i(this.addr,s),c[0]=s);let i;this.type===a.SAMPLER_2D_SHADOW?(We.compareFunction=u9,i=We):i=oa,e.setTexture2D(t||i,s)}function Gr(a,t,e){let c=this.cache,s=e.allocateTextureUnit();c[0]!==s&&(a.uniform1i(this.addr,s),c[0]=s),e.setTexture3D(t||ma,s)}function qr(a,t,e){let c=this.cache,s=e.allocateTextureUnit();c[0]!==s&&(a.uniform1i(this.addr,s),c[0]=s),e.setTextureCube(t||pa,s)}function Wr(a,t,e){let c=this.cache,s=e.allocateTextureUnit();c[0]!==s&&(a.uniform1i(this.addr,s),c[0]=s),e.setTexture2DArray(t||ua,s)}function jr(a){switch(a){case 5126:return _r;case 35664:return Hr;case 35665:return Vr;case 35666:return Er;case 35674:return kr;case 35675:return Tr;case 35676:return Fr;case 5124:case 35670:return Zr;case 35667:case 35671:return Dr;case 35668:case 35672:return Rr;case 35669:case 35673:return Pr;case 5125:return Br;case 36294:return Ir;case 36295:return Nr;case 36296:return Or;case 35678:case 36198:case 36298:case 36306:case 35682:return Ur;case 35679:case 36299:case 36307:return Gr;case 35680:case 36300:case 36308:case 36293:return qr;case 36289:case 36303:case 36311:case 36292:return Wr}}function Xr(a,t){a.uniform1fv(this.addr,t)}function Yr(a,t){let e=_4(t,this.size,2);a.uniform2fv(this.addr,e)}function Kr(a,t){let e=_4(t,this.size,3);a.uniform3fv(this.addr,e)}function Jr(a,t){let e=_4(t,this.size,4);a.uniform4fv(this.addr,e)}function $r(a,t){let e=_4(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,e)}function Qr(a,t){let e=_4(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,e)}function tn(a,t){let e=_4(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,e)}function en(a,t){a.uniform1iv(this.addr,t)}function an(a,t){a.uniform2iv(this.addr,t)}function cn(a,t){a.uniform3iv(this.addr,t)}function sn(a,t){a.uniform4iv(this.addr,t)}function ln(a,t){a.uniform1uiv(this.addr,t)}function rn(a,t){a.uniform2uiv(this.addr,t)}function nn(a,t){a.uniform3uiv(this.addr,t)}function hn(a,t){a.uniform4uiv(this.addr,t)}function on(a,t,e){let c=this.cache,s=t.length,i=G7(e,s);S0(c,i)||(a.uniform1iv(this.addr,i),_0(c,i));for(let l=0;l!==s;++l)e.setTexture2D(t[l]||oa,i[l])}function un(a,t,e){let c=this.cache,s=t.length,i=G7(e,s);S0(c,i)||(a.uniform1iv(this.addr,i),_0(c,i));for(let l=0;l!==s;++l)e.setTexture3D(t[l]||ma,i[l])}function mn(a,t,e){let c=this.cache,s=t.length,i=G7(e,s);S0(c,i)||(a.uniform1iv(this.addr,i),_0(c,i));for(let l=0;l!==s;++l)e.setTextureCube(t[l]||pa,i[l])}function pn(a,t,e){let c=this.cache,s=t.length,i=G7(e,s);S0(c,i)||(a.uniform1iv(this.addr,i),_0(c,i));for(let l=0;l!==s;++l)e.setTexture2DArray(t[l]||ua,i[l])}function gn(a){switch(a){case 5126:return Xr;case 35664:return Yr;case 35665:return Kr;case 35666:return Jr;case 35674:return $r;case 35675:return Qr;case 35676:return tn;case 5124:case 35670:return en;case 35667:case 35671:return an;case 35668:case 35672:return cn;case 35669:case 35673:return sn;case 5125:return ln;case 36294:return rn;case 36295:return nn;case 36296:return hn;case 35678:case 36198:case 36298:case 36306:case 35682:return on;case 35679:case 36299:case 36307:return un;case 35680:case 36300:case 36308:case 36293:return mn;case 36289:case 36303:case 36311:case 36292:return pn}}var A9=class{constructor(t,e,c){this.id=t,this.addr=c,this.cache=[],this.type=e.type,this.setValue=jr(e.type)}},L9=class{constructor(t,e,c){this.id=t,this.addr=c,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gn(e.type)}},S9=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,c){let s=this.seq;for(let i=0,l=s.length;i!==l;++i){let r=s[i];r.setValue(t,e[r.id],c)}}},C9=/(\w+)(\])?(\[|\.)?/g;function $e(a,t){a.seq.push(t),a.map[t.id]=t}function vn(a,t,e){let c=a.name,s=c.length;for(C9.lastIndex=0;;){let i=C9.exec(c),l=C9.lastIndex,r=i[1],n=i[2]==="]",h=i[3];if(n&&(r=r|0),h===void 0||h==="["&&l+2===s){$e(e,h===void 0?new A9(r,a,t):new L9(r,a,t));break}else{let u=e.map[r];u===void 0&&(u=new S9(r),$e(e,u)),e=u}}}var L4=class{constructor(t,e){this.seq=[],this.map={};let c=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<c;++s){let i=t.getActiveUniform(e,s),l=t.getUniformLocation(e,i.name);vn(i,l,this)}}setValue(t,e,c,s){let i=this.map[e];i!==void 0&&i.setValue(t,c,s)}setOptional(t,e,c){let s=e[c];s!==void 0&&this.setValue(t,c,s)}static upload(t,e,c,s){for(let i=0,l=e.length;i!==l;++i){let r=e[i],n=c[r.id];n.needsUpdate!==!1&&r.setValue(t,n.value,s)}}static seqWithValue(t,e){let c=[];for(let s=0,i=t.length;s!==i;++s){let l=t[s];l.id in e&&c.push(l)}return c}};function Qe(a,t,e){let c=a.createShader(t);return a.shaderSource(c,e),a.compileShader(c),c}var dn=37297,fn=0;function zn(a,t){let e=a.split(`
`),c=[],s=Math.max(t-6,0),i=Math.min(t+6,e.length);for(let l=s;l<i;l++){let r=l+1;c.push(`${r===t?">":" "} ${r}: ${e[l]}`)}return c.join(`
`)}var ta=new X1;function bn(a){r0._getMatrix(ta,r0.workingColorSpace,a);let t=`mat3( ${ta.elements.map(e=>e.toFixed(4))} )`;switch(r0.getTransfer(a)){case c5:return[t,"LinearTransferOETF"];case m0:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[t,"LinearTransferOETF"]}}function ea(a,t,e){let c=a.getShaderParameter(t,a.COMPILE_STATUS),i=(a.getShaderInfoLog(t)||"").trim();if(c&&i==="")return"";let l=/ERROR: 0:(\d+)/.exec(i);if(l){let r=parseInt(l[1]);return e.toUpperCase()+`

`+i+`

`+zn(a.getShaderSource(t),r)}else return i}function Mn(a,t){let e=bn(t);return[`vec4 ${a}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function xn(a,t){let e;switch(t){case ge:e="Linear";break;case ve:e="Reinhard";break;case de:e="Cineon";break;case fe:e="ACESFilmic";break;case be:e="AgX";break;case e7:e="Neutral";break;case ze:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+a+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var O7=new j;function wn(){r0.getLuminanceCoefficients(O7);let a=O7.x.toFixed(4),t=O7.y.toFixed(4),e=O7.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yn(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(P5).join(`
`)}function Cn(a){let t=[];for(let e in a){let c=a[e];c!==!1&&t.push("#define "+e+" "+c)}return t.join(`
`)}function An(a,t){let e={},c=a.getProgramParameter(t,a.ACTIVE_ATTRIBUTES);for(let s=0;s<c;s++){let i=a.getActiveAttrib(t,s),l=i.name,r=1;i.type===a.FLOAT_MAT2&&(r=2),i.type===a.FLOAT_MAT3&&(r=3),i.type===a.FLOAT_MAT4&&(r=4),e[l]={type:i.type,location:a.getAttribLocation(t,l),locationSize:r}}return e}function P5(a){return a!==""}function aa(a,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ca(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ln=/^[ \t]*#include +<([\w\d./]+)>/gm;function _9(a){return a.replace(Ln,_n)}var Sn=new Map;function _n(a,t){let e=t0[t];if(e===void 0){let c=Sn.get(t);if(c!==void 0)e=t0[c],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,c);else throw new Error("Can not resolve #include <"+t+">")}return _9(e)}var Hn=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sa(a){return a.replace(Hn,Vn)}function Vn(a,t,e,c){let s="";for(let i=parseInt(t);i<parseInt(e);i++)s+=c.replace(/\[\s*i\s*\]/g,"[ "+i+" ]").replace(/UNROLLED_LOOP_INDEX/g,i);return s}function ia(a){let t=`precision ${a.precision} float;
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
#define LOW_PRECISION`),t}function En(a){let t="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===J8?t="SHADOWMAP_TYPE_PCF":a.shadowMapType===jt?t="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===T2&&(t="SHADOWMAP_TYPE_VSM"),t}function kn(a){let t="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case D3:case R3:t="ENVMAP_TYPE_CUBE";break;case k5:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Tn(a){let t="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case R3:t="ENVMAP_MODE_REFRACTION";break}return t}function Fn(a){let t="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case e9:t="ENVMAP_BLENDING_MULTIPLY";break;case me:t="ENVMAP_BLENDING_MIX";break;case pe:t="ENVMAP_BLENDING_ADD";break}return t}function Zn(a){let t=a.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,c=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:c,maxMip:e}}function Dn(a,t,e,c){let s=a.getContext(),i=e.defines,l=e.vertexShader,r=e.fragmentShader,n=En(e),h=kn(e),o=Tn(e),u=Fn(e),m=Zn(e),g=yn(e),f=Cn(i),d=s.createProgram(),v,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(P5).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(P5).join(`
`),p.length>0&&(p+=`
`)):(v=[ia(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+o:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+n:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(P5).join(`
`),p=[ia(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+o:"",e.envMap?"#define "+u:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+n:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$2?"#define TONE_MAPPING":"",e.toneMapping!==$2?t0.tonemapping_pars_fragment:"",e.toneMapping!==$2?xn("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",t0.colorspace_pars_fragment,Mn("linearToOutputTexel",e.outputColorSpace),wn(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(P5).join(`
`)),l=_9(l),l=aa(l,e),l=ca(l,e),r=_9(r),r=aa(r,e),r=ca(r,e),l=sa(l),r=sa(r),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,v=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===m9?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===m9?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=y+v+l,z=y+p+r,E=Qe(s,s.VERTEX_SHADER,b),H=Qe(s,s.FRAGMENT_SHADER,z);s.attachShader(d,E),s.attachShader(d,H),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function k(D){if(a.debug.checkShaderErrors){let F=s.getProgramInfoLog(d)||"",B=s.getShaderInfoLog(E)||"",I=s.getShaderInfoLog(H)||"",X=F.trim(),Y=B.trim(),c1=I.trim(),R=!0,o1=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(R=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(s,d,E,H);else{let g1=ea(s,E,"vertex"),x1=ea(s,H,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+X+`
`+g1+`
`+x1)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(Y===""||c1==="")&&(o1=!1);o1&&(D.diagnostics={runnable:R,programLog:X,vertexShader:{log:Y,prefix:v},fragmentShader:{log:c1,prefix:p}})}s.deleteShader(E),s.deleteShader(H),Z=new L4(s,d),L=An(s,d)}let Z;this.getUniforms=function(){return Z===void 0&&k(this),Z};let L;this.getAttributes=function(){return L===void 0&&k(this),L};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(d,dn)),A},this.destroy=function(){c.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fn++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=E,this.fragmentShader=H,this}var Rn=0,H9=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,c=t.fragmentShader,s=this._getShaderStage(e),i=this._getShaderStage(c),l=this._getShaderCacheForMaterial(t);return l.has(s)===!1&&(l.add(s),s.usedTimes++),l.has(i)===!1&&(l.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let c of e)c.usedTimes--,c.usedTimes===0&&this.shaderCache.delete(c.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,c=e.get(t);return c===void 0&&(c=new Set,e.set(t,c)),c}_getShaderStage(t){let e=this.shaderCache,c=e.get(t);return c===void 0&&(c=new V9(t),e.set(t,c)),c}},V9=class{constructor(t){this.id=Rn++,this.code=t,this.usedTimes=0}};function Pn(a,t,e,c,s,i,l){let r=new u4,n=new H9,h=new Set,o=[],u=s.logarithmicDepthBuffer,m=s.vertexTextures,g=s.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(L){return h.add(L),L===0?"uv":`uv${L}`}function v(L,A,D,F,B){let I=F.fog,X=B.geometry,Y=L.isMeshStandardMaterial?F.environment:null,c1=(L.isMeshStandardMaterial?e:t).get(L.envMap||Y),R=c1&&c1.mapping===k5?c1.image.height:null,o1=f[L.type];L.precision!==null&&(g=s.getMaxPrecision(L.precision),g!==L.precision&&console.warn("THREE.WebGLProgram.getParameters:",L.precision,"not supported, using",g,"instead."));let g1=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,x1=g1!==void 0?g1.length:0,S1=0;X.morphAttributes.position!==void 0&&(S1=1),X.morphAttributes.normal!==void 0&&(S1=2),X.morphAttributes.color!==void 0&&(S1=3);let G1,K,P,S;if(o1){let u0=F2[o1];G1=u0.vertexShader,K=u0.fragmentShader}else G1=L.vertexShader,K=L.fragmentShader,n.update(L),P=n.getVertexShaderID(L),S=n.getFragmentShaderID(L);let C=a.getRenderTarget(),t1=a.state.buffers.depth.getReversed(),a1=B.isInstancedMesh===!0,W=B.isBatchedMesh===!0,u1=!!L.map,f1=!!L.matcap,T=!!c1,N=!!L.aoMap,G=!!L.lightMap,Q=!!L.bumpMap,J=!!L.normalMap,M=!!L.displacementMap,w=!!L.emissiveMap,O=!!L.metalnessMap,m1=!!L.roughnessMap,b1=L.anisotropy>0,V=L.clearcoat>0,x=L.dispersion>0,q=L.iridescence>0,s1=L.sheen>0,v1=L.transmission>0,r1=b1&&!!L.anisotropyMap,k1=V&&!!L.clearcoatMap,w1=V&&!!L.clearcoatNormalMap,T1=V&&!!L.clearcoatRoughnessMap,F1=q&&!!L.iridescenceMap,M1=q&&!!L.iridescenceThicknessMap,h1=s1&&!!L.sheenColorMap,H1=s1&&!!L.sheenRoughnessMap,y1=!!L.specularMap,z1=!!L.specularColorMap,N1=!!L.specularIntensityMap,U=v1&&!!L.transmissionMap,C1=v1&&!!L.thicknessMap,_1=!!L.gradientMap,D1=!!L.alphaMap,A1=L.alphaTest>0,d1=!!L.alphaHash,B1=!!L.extensions,$1=$2;L.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&($1=a.toneMapping);let v0={shaderID:o1,shaderType:L.type,shaderName:L.name,vertexShader:G1,fragmentShader:K,defines:L.defines,customVertexShaderID:P,customFragmentShaderID:S,isRawShaderMaterial:L.isRawShaderMaterial===!0,glslVersion:L.glslVersion,precision:g,batching:W,batchingColor:W&&B._colorsTexture!==null,instancing:a1,instancingColor:a1&&B.instanceColor!==null,instancingMorph:a1&&B.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:C===null?a.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:E3,alphaToCoverage:!!L.alphaToCoverage,map:u1,matcap:f1,envMap:T,envMapMode:T&&c1.mapping,envMapCubeUVHeight:R,aoMap:N,lightMap:G,bumpMap:Q,normalMap:J,displacementMap:m&&M,emissiveMap:w,normalMapObjectSpace:J&&L.normalMapType===ye,normalMapTangentSpace:J&&L.normalMapType===o9,metalnessMap:O,roughnessMap:m1,anisotropy:b1,anisotropyMap:r1,clearcoat:V,clearcoatMap:k1,clearcoatNormalMap:w1,clearcoatRoughnessMap:T1,dispersion:x,iridescence:q,iridescenceMap:F1,iridescenceThicknessMap:M1,sheen:s1,sheenColorMap:h1,sheenRoughnessMap:H1,specularMap:y1,specularColorMap:z1,specularIntensityMap:N1,transmission:v1,transmissionMap:U,thicknessMap:C1,gradientMap:_1,opaque:L.transparent===!1&&L.blending===H3&&L.alphaToCoverage===!1,alphaMap:D1,alphaTest:A1,alphaHash:d1,combine:L.combine,mapUv:u1&&d(L.map.channel),aoMapUv:N&&d(L.aoMap.channel),lightMapUv:G&&d(L.lightMap.channel),bumpMapUv:Q&&d(L.bumpMap.channel),normalMapUv:J&&d(L.normalMap.channel),displacementMapUv:M&&d(L.displacementMap.channel),emissiveMapUv:w&&d(L.emissiveMap.channel),metalnessMapUv:O&&d(L.metalnessMap.channel),roughnessMapUv:m1&&d(L.roughnessMap.channel),anisotropyMapUv:r1&&d(L.anisotropyMap.channel),clearcoatMapUv:k1&&d(L.clearcoatMap.channel),clearcoatNormalMapUv:w1&&d(L.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:T1&&d(L.clearcoatRoughnessMap.channel),iridescenceMapUv:F1&&d(L.iridescenceMap.channel),iridescenceThicknessMapUv:M1&&d(L.iridescenceThicknessMap.channel),sheenColorMapUv:h1&&d(L.sheenColorMap.channel),sheenRoughnessMapUv:H1&&d(L.sheenRoughnessMap.channel),specularMapUv:y1&&d(L.specularMap.channel),specularColorMapUv:z1&&d(L.specularColorMap.channel),specularIntensityMapUv:N1&&d(L.specularIntensityMap.channel),transmissionMapUv:U&&d(L.transmissionMap.channel),thicknessMapUv:C1&&d(L.thicknessMap.channel),alphaMapUv:D1&&d(L.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(J||b1),vertexColors:L.vertexColors,vertexAlphas:L.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!X.attributes.uv&&(u1||D1),fog:!!I,useFog:L.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:L.flatShading===!0&&L.wireframe===!1,sizeAttenuation:L.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:t1,skinning:B.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:x1,morphTextureStride:S1,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:L.dithering,shadowMapEnabled:a.shadowMap.enabled&&D.length>0,shadowMapType:a.shadowMap.type,toneMapping:$1,decodeVideoTexture:u1&&L.map.isVideoTexture===!0&&r0.getTransfer(L.map.colorSpace)===m0,decodeVideoTextureEmissive:w&&L.emissiveMap.isVideoTexture===!0&&r0.getTransfer(L.emissiveMap.colorSpace)===m0,premultipliedAlpha:L.premultipliedAlpha,doubleSided:L.side===n2,flipSided:L.side===k0,useDepthPacking:L.depthPacking>=0,depthPacking:L.depthPacking||0,index0AttributeName:L.index0AttributeName,extensionClipCullDistance:B1&&L.extensions.clipCullDistance===!0&&c.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(B1&&L.extensions.multiDraw===!0||W)&&c.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:c.has("KHR_parallel_shader_compile"),customProgramCacheKey:L.customProgramCacheKey()};return v0.vertexUv1s=h.has(1),v0.vertexUv2s=h.has(2),v0.vertexUv3s=h.has(3),h.clear(),v0}function p(L){let A=[];if(L.shaderID?A.push(L.shaderID):(A.push(L.customVertexShaderID),A.push(L.customFragmentShaderID)),L.defines!==void 0)for(let D in L.defines)A.push(D),A.push(L.defines[D]);return L.isRawShaderMaterial===!1&&(y(A,L),b(A,L),A.push(a.outputColorSpace)),A.push(L.customProgramCacheKey),A.join()}function y(L,A){L.push(A.precision),L.push(A.outputColorSpace),L.push(A.envMapMode),L.push(A.envMapCubeUVHeight),L.push(A.mapUv),L.push(A.alphaMapUv),L.push(A.lightMapUv),L.push(A.aoMapUv),L.push(A.bumpMapUv),L.push(A.normalMapUv),L.push(A.displacementMapUv),L.push(A.emissiveMapUv),L.push(A.metalnessMapUv),L.push(A.roughnessMapUv),L.push(A.anisotropyMapUv),L.push(A.clearcoatMapUv),L.push(A.clearcoatNormalMapUv),L.push(A.clearcoatRoughnessMapUv),L.push(A.iridescenceMapUv),L.push(A.iridescenceThicknessMapUv),L.push(A.sheenColorMapUv),L.push(A.sheenRoughnessMapUv),L.push(A.specularMapUv),L.push(A.specularColorMapUv),L.push(A.specularIntensityMapUv),L.push(A.transmissionMapUv),L.push(A.thicknessMapUv),L.push(A.combine),L.push(A.fogExp2),L.push(A.sizeAttenuation),L.push(A.morphTargetsCount),L.push(A.morphAttributeCount),L.push(A.numDirLights),L.push(A.numPointLights),L.push(A.numSpotLights),L.push(A.numSpotLightMaps),L.push(A.numHemiLights),L.push(A.numRectAreaLights),L.push(A.numDirLightShadows),L.push(A.numPointLightShadows),L.push(A.numSpotLightShadows),L.push(A.numSpotLightShadowsWithMaps),L.push(A.numLightProbes),L.push(A.shadowMapType),L.push(A.toneMapping),L.push(A.numClippingPlanes),L.push(A.numClipIntersection),L.push(A.depthPacking)}function b(L,A){r.disableAll(),A.supportsVertexTextures&&r.enable(0),A.instancing&&r.enable(1),A.instancingColor&&r.enable(2),A.instancingMorph&&r.enable(3),A.matcap&&r.enable(4),A.envMap&&r.enable(5),A.normalMapObjectSpace&&r.enable(6),A.normalMapTangentSpace&&r.enable(7),A.clearcoat&&r.enable(8),A.iridescence&&r.enable(9),A.alphaTest&&r.enable(10),A.vertexColors&&r.enable(11),A.vertexAlphas&&r.enable(12),A.vertexUv1s&&r.enable(13),A.vertexUv2s&&r.enable(14),A.vertexUv3s&&r.enable(15),A.vertexTangents&&r.enable(16),A.anisotropy&&r.enable(17),A.alphaHash&&r.enable(18),A.batching&&r.enable(19),A.dispersion&&r.enable(20),A.batchingColor&&r.enable(21),A.gradientMap&&r.enable(22),L.push(r.mask),r.disableAll(),A.fog&&r.enable(0),A.useFog&&r.enable(1),A.flatShading&&r.enable(2),A.logarithmicDepthBuffer&&r.enable(3),A.reversedDepthBuffer&&r.enable(4),A.skinning&&r.enable(5),A.morphTargets&&r.enable(6),A.morphNormals&&r.enable(7),A.morphColors&&r.enable(8),A.premultipliedAlpha&&r.enable(9),A.shadowMapEnabled&&r.enable(10),A.doubleSided&&r.enable(11),A.flipSided&&r.enable(12),A.useDepthPacking&&r.enable(13),A.dithering&&r.enable(14),A.transmission&&r.enable(15),A.sheen&&r.enable(16),A.opaque&&r.enable(17),A.pointsUvs&&r.enable(18),A.decodeVideoTexture&&r.enable(19),A.decodeVideoTextureEmissive&&r.enable(20),A.alphaToCoverage&&r.enable(21),L.push(r.mask)}function z(L){let A=f[L.type],D;if(A){let F=F2[A];D=Fe.clone(F.uniforms)}else D=L.uniforms;return D}function E(L,A){let D;for(let F=0,B=o.length;F<B;F++){let I=o[F];if(I.cacheKey===A){D=I,++D.usedTimes;break}}return D===void 0&&(D=new Dn(a,A,L,i),o.push(D)),D}function H(L){if(--L.usedTimes===0){let A=o.indexOf(L);o[A]=o[o.length-1],o.pop(),L.destroy()}}function k(L){n.remove(L)}function Z(){n.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:z,acquireProgram:E,releaseProgram:H,releaseShaderCache:k,programs:o,dispose:Z}}function Bn(){let a=new WeakMap;function t(l){return a.has(l)}function e(l){let r=a.get(l);return r===void 0&&(r={},a.set(l,r)),r}function c(l){a.delete(l)}function s(l,r,n){a.get(l)[r]=n}function i(){a=new WeakMap}return{has:t,get:e,remove:c,update:s,dispose:i}}function In(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.z!==t.z?a.z-t.z:a.id-t.id}function la(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function ra(){let a=[],t=0,e=[],c=[],s=[];function i(){t=0,e.length=0,c.length=0,s.length=0}function l(u,m,g,f,d,v){let p=a[t];return p===void 0?(p={id:u.id,object:u,geometry:m,material:g,groupOrder:f,renderOrder:u.renderOrder,z:d,group:v},a[t]=p):(p.id=u.id,p.object=u,p.geometry=m,p.material=g,p.groupOrder=f,p.renderOrder=u.renderOrder,p.z=d,p.group=v),t++,p}function r(u,m,g,f,d,v){let p=l(u,m,g,f,d,v);g.transmission>0?c.push(p):g.transparent===!0?s.push(p):e.push(p)}function n(u,m,g,f,d,v){let p=l(u,m,g,f,d,v);g.transmission>0?c.unshift(p):g.transparent===!0?s.unshift(p):e.unshift(p)}function h(u,m){e.length>1&&e.sort(u||In),c.length>1&&c.sort(m||la),s.length>1&&s.sort(m||la)}function o(){for(let u=t,m=a.length;u<m;u++){let g=a[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:c,transparent:s,init:i,push:r,unshift:n,finish:o,sort:h}}function Nn(){let a=new WeakMap;function t(c,s){let i=a.get(c),l;return i===void 0?(l=new ra,a.set(c,[l])):s>=i.length?(l=new ra,i.push(l)):l=i[s],l}function e(){a=new WeakMap}return{get:t,dispose:e}}function On(){let a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new j,color:new K1};break;case"SpotLight":e={position:new j,direction:new j,color:new K1,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new K1,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new K1,groundColor:new K1};break;case"RectAreaLight":e={color:new K1,position:new j,halfWidth:new j,halfHeight:new j};break}return a[t.id]=e,e}}}function Un(){let a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new p1};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new p1};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new p1,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=e,e}}}var Gn=0;function qn(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function Wn(a){let t=new On,e=Un(),c={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)c.probe.push(new j);let s=new j,i=new h0,l=new h0;function r(h){let o=0,u=0,m=0;for(let L=0;L<9;L++)c.probe[L].set(0,0,0);let g=0,f=0,d=0,v=0,p=0,y=0,b=0,z=0,E=0,H=0,k=0;h.sort(qn);for(let L=0,A=h.length;L<A;L++){let D=h[L],F=D.color,B=D.intensity,I=D.distance,X=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)o+=F.r*B,u+=F.g*B,m+=F.b*B;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)c.probe[Y].addScaledVector(D.sh.coefficients[Y],B);k++}else if(D.isDirectionalLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let c1=D.shadow,R=e.get(D);R.shadowIntensity=c1.intensity,R.shadowBias=c1.bias,R.shadowNormalBias=c1.normalBias,R.shadowRadius=c1.radius,R.shadowMapSize=c1.mapSize,c.directionalShadow[g]=R,c.directionalShadowMap[g]=X,c.directionalShadowMatrix[g]=D.shadow.matrix,y++}c.directional[g]=Y,g++}else if(D.isSpotLight){let Y=t.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(F).multiplyScalar(B),Y.distance=I,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,c.spot[d]=Y;let c1=D.shadow;if(D.map&&(c.spotLightMap[E]=D.map,E++,c1.updateMatrices(D),D.castShadow&&H++),c.spotLightMatrix[d]=c1.matrix,D.castShadow){let R=e.get(D);R.shadowIntensity=c1.intensity,R.shadowBias=c1.bias,R.shadowNormalBias=c1.normalBias,R.shadowRadius=c1.radius,R.shadowMapSize=c1.mapSize,c.spotShadow[d]=R,c.spotShadowMap[d]=X,z++}d++}else if(D.isRectAreaLight){let Y=t.get(D);Y.color.copy(F).multiplyScalar(B),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),c.rectArea[v]=Y,v++}else if(D.isPointLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){let c1=D.shadow,R=e.get(D);R.shadowIntensity=c1.intensity,R.shadowBias=c1.bias,R.shadowNormalBias=c1.normalBias,R.shadowRadius=c1.radius,R.shadowMapSize=c1.mapSize,R.shadowCameraNear=c1.camera.near,R.shadowCameraFar=c1.camera.far,c.pointShadow[f]=R,c.pointShadowMap[f]=X,c.pointShadowMatrix[f]=D.shadow.matrix,b++}c.point[f]=Y,f++}else if(D.isHemisphereLight){let Y=t.get(D);Y.skyColor.copy(D.color).multiplyScalar(B),Y.groundColor.copy(D.groundColor).multiplyScalar(B),c.hemi[p]=Y,p++}}v>0&&(a.has("OES_texture_float_linear")===!0?(c.rectAreaLTC1=V1.LTC_FLOAT_1,c.rectAreaLTC2=V1.LTC_FLOAT_2):(c.rectAreaLTC1=V1.LTC_HALF_1,c.rectAreaLTC2=V1.LTC_HALF_2)),c.ambient[0]=o,c.ambient[1]=u,c.ambient[2]=m;let Z=c.hash;(Z.directionalLength!==g||Z.pointLength!==f||Z.spotLength!==d||Z.rectAreaLength!==v||Z.hemiLength!==p||Z.numDirectionalShadows!==y||Z.numPointShadows!==b||Z.numSpotShadows!==z||Z.numSpotMaps!==E||Z.numLightProbes!==k)&&(c.directional.length=g,c.spot.length=d,c.rectArea.length=v,c.point.length=f,c.hemi.length=p,c.directionalShadow.length=y,c.directionalShadowMap.length=y,c.pointShadow.length=b,c.pointShadowMap.length=b,c.spotShadow.length=z,c.spotShadowMap.length=z,c.directionalShadowMatrix.length=y,c.pointShadowMatrix.length=b,c.spotLightMatrix.length=z+E-H,c.spotLightMap.length=E,c.numSpotLightShadowsWithMaps=H,c.numLightProbes=k,Z.directionalLength=g,Z.pointLength=f,Z.spotLength=d,Z.rectAreaLength=v,Z.hemiLength=p,Z.numDirectionalShadows=y,Z.numPointShadows=b,Z.numSpotShadows=z,Z.numSpotMaps=E,Z.numLightProbes=k,c.version=Gn++)}function n(h,o){let u=0,m=0,g=0,f=0,d=0,v=o.matrixWorldInverse;for(let p=0,y=h.length;p<y;p++){let b=h[p];if(b.isDirectionalLight){let z=c.directional[u];z.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),z.direction.sub(s),z.direction.transformDirection(v),u++}else if(b.isSpotLight){let z=c.spot[g];z.position.setFromMatrixPosition(b.matrixWorld),z.position.applyMatrix4(v),z.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),z.direction.sub(s),z.direction.transformDirection(v),g++}else if(b.isRectAreaLight){let z=c.rectArea[f];z.position.setFromMatrixPosition(b.matrixWorld),z.position.applyMatrix4(v),l.identity(),i.copy(b.matrixWorld),i.premultiply(v),l.extractRotation(i),z.halfWidth.set(b.width*.5,0,0),z.halfHeight.set(0,b.height*.5,0),z.halfWidth.applyMatrix4(l),z.halfHeight.applyMatrix4(l),f++}else if(b.isPointLight){let z=c.point[m];z.position.setFromMatrixPosition(b.matrixWorld),z.position.applyMatrix4(v),m++}else if(b.isHemisphereLight){let z=c.hemi[d];z.direction.setFromMatrixPosition(b.matrixWorld),z.direction.transformDirection(v),d++}}}return{setup:r,setupView:n,state:c}}function na(a){let t=new Wn(a),e=[],c=[];function s(o){h.camera=o,e.length=0,c.length=0}function i(o){e.push(o)}function l(o){c.push(o)}function r(){t.setup(e)}function n(o){t.setupView(e,o)}let h={lightsArray:e,shadowsArray:c,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:r,setupLightsView:n,pushLight:i,pushShadow:l}}function jn(a){let t=new WeakMap;function e(s,i=0){let l=t.get(s),r;return l===void 0?(r=new na(a),t.set(s,[r])):i>=l.length?(r=new na(a),l.push(r)):r=l[i],r}function c(){t=new WeakMap}return{get:e,dispose:c}}var Xn=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yn=`uniform sampler2D shadow_pass;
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
}`;function Kn(a,t,e){let c=new v4,s=new p1,i=new p1,l=new w0,r=new D6({depthPacking:we}),n=new R6,h={},o=e.maxTextureSize,u={[j2]:k0,[k0]:j2,[n2]:n2},m=new M2({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new p1},radius:{value:4}},vertexShader:Xn,fragmentShader:Yn}),g=m.clone();g.defines.HORIZONTAL_PASS=1;let f=new E0;f.setAttribute("position",new j0(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let d=new c0(f,m),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=J8;let p=this.type;this.render=function(H,k,Z){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||H.length===0)return;let L=a.getRenderTarget(),A=a.getActiveCubeFace(),D=a.getActiveMipmapLevel(),F=a.state;F.setBlending(J2),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let B=p!==T2&&this.type===T2,I=p===T2&&this.type!==T2;for(let X=0,Y=H.length;X<Y;X++){let c1=H[X],R=c1.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",c1,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let o1=R.getFrameExtents();if(s.multiply(o1),i.copy(R.mapSize),(s.x>o||s.y>o)&&(s.x>o&&(i.x=Math.floor(o/o1.x),s.x=i.x*o1.x,R.mapSize.x=i.x),s.y>o&&(i.y=Math.floor(o/o1.y),s.y=i.y*o1.y,R.mapSize.y=i.y)),R.map===null||B===!0||I===!0){let x1=this.type!==T2?{minFilter:X0,magFilter:X0}:{};R.map!==null&&R.map.dispose(),R.map=new _2(s.x,s.y,x1),R.map.texture.name=c1.name+".shadowMap",R.camera.updateProjectionMatrix()}a.setRenderTarget(R.map),a.clear();let g1=R.getViewportCount();for(let x1=0;x1<g1;x1++){let S1=R.getViewport(x1);l.set(i.x*S1.x,i.y*S1.y,i.x*S1.z,i.y*S1.w),F.viewport(l),R.updateMatrices(c1,x1),c=R.getFrustum(),z(k,Z,R.camera,c1,this.type)}R.isPointLightShadow!==!0&&this.type===T2&&y(R,Z),R.needsUpdate=!1}p=this.type,v.needsUpdate=!1,a.setRenderTarget(L,A,D)};function y(H,k){let Z=t.update(d);m.defines.VSM_SAMPLES!==H.blurSamples&&(m.defines.VSM_SAMPLES=H.blurSamples,g.defines.VSM_SAMPLES=H.blurSamples,m.needsUpdate=!0,g.needsUpdate=!0),H.mapPass===null&&(H.mapPass=new _2(s.x,s.y)),m.uniforms.shadow_pass.value=H.map.texture,m.uniforms.resolution.value=H.mapSize,m.uniforms.radius.value=H.radius,a.setRenderTarget(H.mapPass),a.clear(),a.renderBufferDirect(k,null,Z,m,d,null),g.uniforms.shadow_pass.value=H.mapPass.texture,g.uniforms.resolution.value=H.mapSize,g.uniforms.radius.value=H.radius,a.setRenderTarget(H.map),a.clear(),a.renderBufferDirect(k,null,Z,g,d,null)}function b(H,k,Z,L){let A=null,D=Z.isPointLight===!0?H.customDistanceMaterial:H.customDepthMaterial;if(D!==void 0)A=D;else if(A=Z.isPointLight===!0?n:r,a.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0||k.alphaToCoverage===!0){let F=A.uuid,B=k.uuid,I=h[F];I===void 0&&(I={},h[F]=I);let X=I[B];X===void 0&&(X=A.clone(),I[B]=X,k.addEventListener("dispose",E)),A=X}if(A.visible=k.visible,A.wireframe=k.wireframe,L===T2?A.side=k.shadowSide!==null?k.shadowSide:k.side:A.side=k.shadowSide!==null?k.shadowSide:u[k.side],A.alphaMap=k.alphaMap,A.alphaTest=k.alphaToCoverage===!0?.5:k.alphaTest,A.map=k.map,A.clipShadows=k.clipShadows,A.clippingPlanes=k.clippingPlanes,A.clipIntersection=k.clipIntersection,A.displacementMap=k.displacementMap,A.displacementScale=k.displacementScale,A.displacementBias=k.displacementBias,A.wireframeLinewidth=k.wireframeLinewidth,A.linewidth=k.linewidth,Z.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let F=a.properties.get(A);F.light=Z}return A}function z(H,k,Z,L,A){if(H.visible===!1)return;if(H.layers.test(k.layers)&&(H.isMesh||H.isLine||H.isPoints)&&(H.castShadow||H.receiveShadow&&A===T2)&&(!H.frustumCulled||c.intersectsObject(H))){H.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,H.matrixWorld);let B=t.update(H),I=H.material;if(Array.isArray(I)){let X=B.groups;for(let Y=0,c1=X.length;Y<c1;Y++){let R=X[Y],o1=I[R.materialIndex];if(o1&&o1.visible){let g1=b(H,o1,L,A);H.onBeforeShadow(a,H,k,Z,B,g1,R),a.renderBufferDirect(Z,null,B,g1,H,R),H.onAfterShadow(a,H,k,Z,B,g1,R)}}}else if(I.visible){let X=b(H,I,L,A);H.onBeforeShadow(a,H,k,Z,B,X,null),a.renderBufferDirect(Z,null,B,X,H,null),H.onAfterShadow(a,H,k,Z,B,X,null)}}let F=H.children;for(let B=0,I=F.length;B<I;B++)z(F[B],k,Z,L,A)}function E(H){H.target.removeEventListener("dispose",E);for(let Z in h){let L=h[Z],A=H.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}}var Jn={[X6]:Y6,[K6]:Q6,[J6]:t7,[V3]:$6,[Y6]:X6,[Q6]:K6,[t7]:J6,[$6]:V3};function $n(a,t){function e(){let U=!1,C1=new w0,_1=null,D1=new w0(0,0,0,0);return{setMask:function(A1){_1!==A1&&!U&&(a.colorMask(A1,A1,A1,A1),_1=A1)},setLocked:function(A1){U=A1},setClear:function(A1,d1,B1,$1,v0){v0===!0&&(A1*=$1,d1*=$1,B1*=$1),C1.set(A1,d1,B1,$1),D1.equals(C1)===!1&&(a.clearColor(A1,d1,B1,$1),D1.copy(C1))},reset:function(){U=!1,_1=null,D1.set(-1,0,0,0)}}}function c(){let U=!1,C1=!1,_1=null,D1=null,A1=null;return{setReversed:function(d1){if(C1!==d1){let B1=t.get("EXT_clip_control");d1?B1.clipControlEXT(B1.LOWER_LEFT_EXT,B1.ZERO_TO_ONE_EXT):B1.clipControlEXT(B1.LOWER_LEFT_EXT,B1.NEGATIVE_ONE_TO_ONE_EXT),C1=d1;let $1=A1;A1=null,this.setClear($1)}},getReversed:function(){return C1},setTest:function(d1){d1?C(a.DEPTH_TEST):t1(a.DEPTH_TEST)},setMask:function(d1){_1!==d1&&!U&&(a.depthMask(d1),_1=d1)},setFunc:function(d1){if(C1&&(d1=Jn[d1]),D1!==d1){switch(d1){case X6:a.depthFunc(a.NEVER);break;case Y6:a.depthFunc(a.ALWAYS);break;case K6:a.depthFunc(a.LESS);break;case V3:a.depthFunc(a.LEQUAL);break;case J6:a.depthFunc(a.EQUAL);break;case $6:a.depthFunc(a.GEQUAL);break;case Q6:a.depthFunc(a.GREATER);break;case t7:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}D1=d1}},setLocked:function(d1){U=d1},setClear:function(d1){A1!==d1&&(C1&&(d1=1-d1),a.clearDepth(d1),A1=d1)},reset:function(){U=!1,_1=null,D1=null,A1=null,C1=!1}}}function s(){let U=!1,C1=null,_1=null,D1=null,A1=null,d1=null,B1=null,$1=null,v0=null;return{setTest:function(u0){U||(u0?C(a.STENCIL_TEST):t1(a.STENCIL_TEST))},setMask:function(u0){C1!==u0&&!U&&(a.stencilMask(u0),C1=u0)},setFunc:function(u0,B2,L2){(_1!==u0||D1!==B2||A1!==L2)&&(a.stencilFunc(u0,B2,L2),_1=u0,D1=B2,A1=L2)},setOp:function(u0,B2,L2){(d1!==u0||B1!==B2||$1!==L2)&&(a.stencilOp(u0,B2,L2),d1=u0,B1=B2,$1=L2)},setLocked:function(u0){U=u0},setClear:function(u0){v0!==u0&&(a.clearStencil(u0),v0=u0)},reset:function(){U=!1,C1=null,_1=null,D1=null,A1=null,d1=null,B1=null,$1=null,v0=null}}}let i=new e,l=new c,r=new s,n=new WeakMap,h=new WeakMap,o={},u={},m=new WeakMap,g=[],f=null,d=!1,v=null,p=null,y=null,b=null,z=null,E=null,H=null,k=new K1(0,0,0),Z=0,L=!1,A=null,D=null,F=null,B=null,I=null,X=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,c1=0,R=a.getParameter(a.VERSION);R.indexOf("WebGL")!==-1?(c1=parseFloat(/^WebGL (\d)/.exec(R)[1]),Y=c1>=1):R.indexOf("OpenGL ES")!==-1&&(c1=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),Y=c1>=2);let o1=null,g1={},x1=a.getParameter(a.SCISSOR_BOX),S1=a.getParameter(a.VIEWPORT),G1=new w0().fromArray(x1),K=new w0().fromArray(S1);function P(U,C1,_1,D1){let A1=new Uint8Array(4),d1=a.createTexture();a.bindTexture(U,d1),a.texParameteri(U,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(U,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let B1=0;B1<_1;B1++)U===a.TEXTURE_3D||U===a.TEXTURE_2D_ARRAY?a.texImage3D(C1,0,a.RGBA,1,1,D1,0,a.RGBA,a.UNSIGNED_BYTE,A1):a.texImage2D(C1+B1,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,A1);return d1}let S={};S[a.TEXTURE_2D]=P(a.TEXTURE_2D,a.TEXTURE_2D,1),S[a.TEXTURE_CUBE_MAP]=P(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),S[a.TEXTURE_2D_ARRAY]=P(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),S[a.TEXTURE_3D]=P(a.TEXTURE_3D,a.TEXTURE_3D,1,1),i.setClear(0,0,0,1),l.setClear(1),r.setClear(0),C(a.DEPTH_TEST),l.setFunc(V3),Q(!1),J(K8),C(a.CULL_FACE),N(J2);function C(U){o[U]!==!0&&(a.enable(U),o[U]=!0)}function t1(U){o[U]!==!1&&(a.disable(U),o[U]=!1)}function a1(U,C1){return u[U]!==C1?(a.bindFramebuffer(U,C1),u[U]=C1,U===a.DRAW_FRAMEBUFFER&&(u[a.FRAMEBUFFER]=C1),U===a.FRAMEBUFFER&&(u[a.DRAW_FRAMEBUFFER]=C1),!0):!1}function W(U,C1){let _1=g,D1=!1;if(U){_1=m.get(C1),_1===void 0&&(_1=[],m.set(C1,_1));let A1=U.textures;if(_1.length!==A1.length||_1[0]!==a.COLOR_ATTACHMENT0){for(let d1=0,B1=A1.length;d1<B1;d1++)_1[d1]=a.COLOR_ATTACHMENT0+d1;_1.length=A1.length,D1=!0}}else _1[0]!==a.BACK&&(_1[0]=a.BACK,D1=!0);D1&&a.drawBuffers(_1)}function u1(U){return f!==U?(a.useProgram(U),f=U,!0):!1}let f1={[m3]:a.FUNC_ADD,[Yt]:a.FUNC_SUBTRACT,[Kt]:a.FUNC_REVERSE_SUBTRACT};f1[Jt]=a.MIN,f1[$t]=a.MAX;let T={[Qt]:a.ZERO,[te]:a.ONE,[ee]:a.SRC_COLOR,[x6]:a.SRC_ALPHA,[re]:a.SRC_ALPHA_SATURATE,[ie]:a.DST_COLOR,[ce]:a.DST_ALPHA,[ae]:a.ONE_MINUS_SRC_COLOR,[w6]:a.ONE_MINUS_SRC_ALPHA,[le]:a.ONE_MINUS_DST_COLOR,[se]:a.ONE_MINUS_DST_ALPHA,[ne]:a.CONSTANT_COLOR,[he]:a.ONE_MINUS_CONSTANT_COLOR,[oe]:a.CONSTANT_ALPHA,[ue]:a.ONE_MINUS_CONSTANT_ALPHA};function N(U,C1,_1,D1,A1,d1,B1,$1,v0,u0){if(U===J2){d===!0&&(t1(a.BLEND),d=!1);return}if(d===!1&&(C(a.BLEND),d=!0),U!==Xt){if(U!==v||u0!==L){if((p!==m3||z!==m3)&&(a.blendEquation(a.FUNC_ADD),p=m3,z=m3),u0)switch(U){case H3:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case $8:a.blendFunc(a.ONE,a.ONE);break;case Q8:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case t9:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case H3:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case $8:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case Q8:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case t9:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,b=null,E=null,H=null,k.set(0,0,0),Z=0,v=U,L=u0}return}A1=A1||C1,d1=d1||_1,B1=B1||D1,(C1!==p||A1!==z)&&(a.blendEquationSeparate(f1[C1],f1[A1]),p=C1,z=A1),(_1!==y||D1!==b||d1!==E||B1!==H)&&(a.blendFuncSeparate(T[_1],T[D1],T[d1],T[B1]),y=_1,b=D1,E=d1,H=B1),($1.equals(k)===!1||v0!==Z)&&(a.blendColor($1.r,$1.g,$1.b,v0),k.copy($1),Z=v0),v=U,L=!1}function G(U,C1){U.side===n2?t1(a.CULL_FACE):C(a.CULL_FACE);let _1=U.side===k0;C1&&(_1=!_1),Q(_1),U.blending===H3&&U.transparent===!1?N(J2):N(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),i.setMask(U.colorWrite);let D1=U.stencilWrite;r.setTest(D1),D1&&(r.setMask(U.stencilWriteMask),r.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),r.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),w(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?C(a.SAMPLE_ALPHA_TO_COVERAGE):t1(a.SAMPLE_ALPHA_TO_COVERAGE)}function Q(U){A!==U&&(U?a.frontFace(a.CW):a.frontFace(a.CCW),A=U)}function J(U){U!==qt?(C(a.CULL_FACE),U!==D&&(U===K8?a.cullFace(a.BACK):U===Wt?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):t1(a.CULL_FACE),D=U}function M(U){U!==F&&(Y&&a.lineWidth(U),F=U)}function w(U,C1,_1){U?(C(a.POLYGON_OFFSET_FILL),(B!==C1||I!==_1)&&(a.polygonOffset(C1,_1),B=C1,I=_1)):t1(a.POLYGON_OFFSET_FILL)}function O(U){U?C(a.SCISSOR_TEST):t1(a.SCISSOR_TEST)}function m1(U){U===void 0&&(U=a.TEXTURE0+X-1),o1!==U&&(a.activeTexture(U),o1=U)}function b1(U,C1,_1){_1===void 0&&(o1===null?_1=a.TEXTURE0+X-1:_1=o1);let D1=g1[_1];D1===void 0&&(D1={type:void 0,texture:void 0},g1[_1]=D1),(D1.type!==U||D1.texture!==C1)&&(o1!==_1&&(a.activeTexture(_1),o1=_1),a.bindTexture(U,C1||S[U]),D1.type=U,D1.texture=C1)}function V(){let U=g1[o1];U!==void 0&&U.type!==void 0&&(a.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function x(){try{a.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{a.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function s1(){try{a.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function v1(){try{a.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function r1(){try{a.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k1(){try{a.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function w1(){try{a.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function T1(){try{a.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function F1(){try{a.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function M1(){try{a.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function h1(U){G1.equals(U)===!1&&(a.scissor(U.x,U.y,U.z,U.w),G1.copy(U))}function H1(U){K.equals(U)===!1&&(a.viewport(U.x,U.y,U.z,U.w),K.copy(U))}function y1(U,C1){let _1=h.get(C1);_1===void 0&&(_1=new WeakMap,h.set(C1,_1));let D1=_1.get(U);D1===void 0&&(D1=a.getUniformBlockIndex(C1,U.name),_1.set(U,D1))}function z1(U,C1){let D1=h.get(C1).get(U);n.get(C1)!==D1&&(a.uniformBlockBinding(C1,D1,U.__bindingPointIndex),n.set(C1,D1))}function N1(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),l.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),o={},o1=null,g1={},u={},m=new WeakMap,g=[],f=null,d=!1,v=null,p=null,y=null,b=null,z=null,E=null,H=null,k=new K1(0,0,0),Z=0,L=!1,A=null,D=null,F=null,B=null,I=null,G1.set(0,0,a.canvas.width,a.canvas.height),K.set(0,0,a.canvas.width,a.canvas.height),i.reset(),l.reset(),r.reset()}return{buffers:{color:i,depth:l,stencil:r},enable:C,disable:t1,bindFramebuffer:a1,drawBuffers:W,useProgram:u1,setBlending:N,setMaterial:G,setFlipSided:Q,setCullFace:J,setLineWidth:M,setPolygonOffset:w,setScissorTest:O,activeTexture:m1,bindTexture:b1,unbindTexture:V,compressedTexImage2D:x,compressedTexImage3D:q,texImage2D:F1,texImage3D:M1,updateUBOMapping:y1,uniformBlockBinding:z1,texStorage2D:w1,texStorage3D:T1,texSubImage2D:s1,texSubImage3D:v1,compressedTexSubImage2D:r1,compressedTexSubImage3D:k1,scissor:h1,viewport:H1,reset:N1}}function Qn(a,t,e,c,s,i,l){let r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,n=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new p1,o=new WeakMap,u,m=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(V,x){return g?new OffscreenCanvas(V,x):i5("canvas")}function d(V,x,q){let s1=1,v1=b1(V);if((v1.width>q||v1.height>q)&&(s1=q/Math.max(v1.width,v1.height)),s1<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let r1=Math.floor(s1*v1.width),k1=Math.floor(s1*v1.height);u===void 0&&(u=f(r1,k1));let w1=x?f(r1,k1):u;return w1.width=r1,w1.height=k1,w1.getContext("2d").drawImage(V,0,0,r1,k1),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+v1.width+"x"+v1.height+") to ("+r1+"x"+k1+")."),w1}else return"data"in V&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+v1.width+"x"+v1.height+")."),V;return V}function v(V){return V.generateMipmaps}function p(V){a.generateMipmap(V)}function y(V){return V.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?a.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function b(V,x,q,s1,v1=!1){if(V!==null){if(a[V]!==void 0)return a[V];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let r1=x;if(x===a.RED&&(q===a.FLOAT&&(r1=a.R32F),q===a.HALF_FLOAT&&(r1=a.R16F),q===a.UNSIGNED_BYTE&&(r1=a.R8)),x===a.RED_INTEGER&&(q===a.UNSIGNED_BYTE&&(r1=a.R8UI),q===a.UNSIGNED_SHORT&&(r1=a.R16UI),q===a.UNSIGNED_INT&&(r1=a.R32UI),q===a.BYTE&&(r1=a.R8I),q===a.SHORT&&(r1=a.R16I),q===a.INT&&(r1=a.R32I)),x===a.RG&&(q===a.FLOAT&&(r1=a.RG32F),q===a.HALF_FLOAT&&(r1=a.RG16F),q===a.UNSIGNED_BYTE&&(r1=a.RG8)),x===a.RG_INTEGER&&(q===a.UNSIGNED_BYTE&&(r1=a.RG8UI),q===a.UNSIGNED_SHORT&&(r1=a.RG16UI),q===a.UNSIGNED_INT&&(r1=a.RG32UI),q===a.BYTE&&(r1=a.RG8I),q===a.SHORT&&(r1=a.RG16I),q===a.INT&&(r1=a.RG32I)),x===a.RGB_INTEGER&&(q===a.UNSIGNED_BYTE&&(r1=a.RGB8UI),q===a.UNSIGNED_SHORT&&(r1=a.RGB16UI),q===a.UNSIGNED_INT&&(r1=a.RGB32UI),q===a.BYTE&&(r1=a.RGB8I),q===a.SHORT&&(r1=a.RGB16I),q===a.INT&&(r1=a.RGB32I)),x===a.RGBA_INTEGER&&(q===a.UNSIGNED_BYTE&&(r1=a.RGBA8UI),q===a.UNSIGNED_SHORT&&(r1=a.RGBA16UI),q===a.UNSIGNED_INT&&(r1=a.RGBA32UI),q===a.BYTE&&(r1=a.RGBA8I),q===a.SHORT&&(r1=a.RGBA16I),q===a.INT&&(r1=a.RGBA32I)),x===a.RGB&&(q===a.UNSIGNED_INT_5_9_9_9_REV&&(r1=a.RGB9_E5),q===a.UNSIGNED_INT_10F_11F_11F_REV&&(r1=a.R11F_G11F_B10F)),x===a.RGBA){let k1=v1?c5:r0.getTransfer(s1);q===a.FLOAT&&(r1=a.RGBA32F),q===a.HALF_FLOAT&&(r1=a.RGBA16F),q===a.UNSIGNED_BYTE&&(r1=k1===m0?a.SRGB8_ALPHA8:a.RGBA8),q===a.UNSIGNED_SHORT_4_4_4_4&&(r1=a.RGBA4),q===a.UNSIGNED_SHORT_5_5_5_1&&(r1=a.RGB5_A1)}return(r1===a.R16F||r1===a.R32F||r1===a.RG16F||r1===a.RG32F||r1===a.RGBA16F||r1===a.RGBA32F)&&t.get("EXT_color_buffer_float"),r1}function z(V,x){let q;return V?x===null||x===b3||x===x4?q=a.DEPTH24_STENCIL8:x===C2?q=a.DEPTH32F_STENCIL8:x===b4&&(q=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===b3||x===x4?q=a.DEPTH_COMPONENT24:x===C2?q=a.DEPTH_COMPONENT32F:x===b4&&(q=a.DEPTH_COMPONENT16),q}function E(V,x){return v(V)===!0||V.isFramebufferTexture&&V.minFilter!==X0&&V.minFilter!==s2?Math.log2(Math.max(x.width,x.height))+1:V.mipmaps!==void 0&&V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?x.mipmaps.length:1}function H(V){let x=V.target;x.removeEventListener("dispose",H),Z(x),x.isVideoTexture&&o.delete(x)}function k(V){let x=V.target;x.removeEventListener("dispose",k),A(x)}function Z(V){let x=c.get(V);if(x.__webglInit===void 0)return;let q=V.source,s1=m.get(q);if(s1){let v1=s1[x.__cacheKey];v1.usedTimes--,v1.usedTimes===0&&L(V),Object.keys(s1).length===0&&m.delete(q)}c.remove(V)}function L(V){let x=c.get(V);a.deleteTexture(x.__webglTexture);let q=V.source,s1=m.get(q);delete s1[x.__cacheKey],l.memory.textures--}function A(V){let x=c.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),c.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let s1=0;s1<6;s1++){if(Array.isArray(x.__webglFramebuffer[s1]))for(let v1=0;v1<x.__webglFramebuffer[s1].length;v1++)a.deleteFramebuffer(x.__webglFramebuffer[s1][v1]);else a.deleteFramebuffer(x.__webglFramebuffer[s1]);x.__webglDepthbuffer&&a.deleteRenderbuffer(x.__webglDepthbuffer[s1])}else{if(Array.isArray(x.__webglFramebuffer))for(let s1=0;s1<x.__webglFramebuffer.length;s1++)a.deleteFramebuffer(x.__webglFramebuffer[s1]);else a.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&a.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&a.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let s1=0;s1<x.__webglColorRenderbuffer.length;s1++)x.__webglColorRenderbuffer[s1]&&a.deleteRenderbuffer(x.__webglColorRenderbuffer[s1]);x.__webglDepthRenderbuffer&&a.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let q=V.textures;for(let s1=0,v1=q.length;s1<v1;s1++){let r1=c.get(q[s1]);r1.__webglTexture&&(a.deleteTexture(r1.__webglTexture),l.memory.textures--),c.remove(q[s1])}c.remove(V)}let D=0;function F(){D=0}function B(){let V=D;return V>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+V+" texture units while this GPU supports only "+s.maxTextures),D+=1,V}function I(V){let x=[];return x.push(V.wrapS),x.push(V.wrapT),x.push(V.wrapR||0),x.push(V.magFilter),x.push(V.minFilter),x.push(V.anisotropy),x.push(V.internalFormat),x.push(V.format),x.push(V.type),x.push(V.generateMipmaps),x.push(V.premultiplyAlpha),x.push(V.flipY),x.push(V.unpackAlignment),x.push(V.colorSpace),x.join()}function X(V,x){let q=c.get(V);if(V.isVideoTexture&&O(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&q.__version!==V.version){let s1=V.image;if(s1===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(s1.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{S(q,V,x);return}}else V.isExternalTexture&&(q.__webglTexture=V.sourceTexture?V.sourceTexture:null);e.bindTexture(a.TEXTURE_2D,q.__webglTexture,a.TEXTURE0+x)}function Y(V,x){let q=c.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&q.__version!==V.version){S(q,V,x);return}e.bindTexture(a.TEXTURE_2D_ARRAY,q.__webglTexture,a.TEXTURE0+x)}function c1(V,x){let q=c.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&q.__version!==V.version){S(q,V,x);return}e.bindTexture(a.TEXTURE_3D,q.__webglTexture,a.TEXTURE0+x)}function R(V,x){let q=c.get(V);if(V.version>0&&q.__version!==V.version){C(q,V,x);return}e.bindTexture(a.TEXTURE_CUBE_MAP,q.__webglTexture,a.TEXTURE0+x)}let o1={[r4]:a.REPEAT,[u3]:a.CLAMP_TO_EDGE,[y6]:a.MIRRORED_REPEAT},g1={[X0]:a.NEAREST,[Me]:a.NEAREST_MIPMAP_NEAREST,[T5]:a.NEAREST_MIPMAP_LINEAR,[s2]:a.LINEAR,[s7]:a.LINEAR_MIPMAP_NEAREST,[z3]:a.LINEAR_MIPMAP_LINEAR},x1={[Ce]:a.NEVER,[Ve]:a.ALWAYS,[Ae]:a.LESS,[u9]:a.LEQUAL,[Le]:a.EQUAL,[He]:a.GEQUAL,[Se]:a.GREATER,[_e]:a.NOTEQUAL};function S1(V,x){if(x.type===C2&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===s2||x.magFilter===s7||x.magFilter===T5||x.magFilter===z3||x.minFilter===s2||x.minFilter===s7||x.minFilter===T5||x.minFilter===z3)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(V,a.TEXTURE_WRAP_S,o1[x.wrapS]),a.texParameteri(V,a.TEXTURE_WRAP_T,o1[x.wrapT]),(V===a.TEXTURE_3D||V===a.TEXTURE_2D_ARRAY)&&a.texParameteri(V,a.TEXTURE_WRAP_R,o1[x.wrapR]),a.texParameteri(V,a.TEXTURE_MAG_FILTER,g1[x.magFilter]),a.texParameteri(V,a.TEXTURE_MIN_FILTER,g1[x.minFilter]),x.compareFunction&&(a.texParameteri(V,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(V,a.TEXTURE_COMPARE_FUNC,x1[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===X0||x.minFilter!==T5&&x.minFilter!==z3||x.type===C2&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||c.get(x).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");a.texParameterf(V,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),c.get(x).__currentAnisotropy=x.anisotropy}}}function G1(V,x){let q=!1;V.__webglInit===void 0&&(V.__webglInit=!0,x.addEventListener("dispose",H));let s1=x.source,v1=m.get(s1);v1===void 0&&(v1={},m.set(s1,v1));let r1=I(x);if(r1!==V.__cacheKey){v1[r1]===void 0&&(v1[r1]={texture:a.createTexture(),usedTimes:0},l.memory.textures++,q=!0),v1[r1].usedTimes++;let k1=v1[V.__cacheKey];k1!==void 0&&(v1[V.__cacheKey].usedTimes--,k1.usedTimes===0&&L(x)),V.__cacheKey=r1,V.__webglTexture=v1[r1].texture}return q}function K(V,x,q){return Math.floor(Math.floor(V/q)/x)}function P(V,x,q,s1){let r1=V.updateRanges;if(r1.length===0)e.texSubImage2D(a.TEXTURE_2D,0,0,0,x.width,x.height,q,s1,x.data);else{r1.sort((M1,h1)=>M1.start-h1.start);let k1=0;for(let M1=1;M1<r1.length;M1++){let h1=r1[k1],H1=r1[M1],y1=h1.start+h1.count,z1=K(H1.start,x.width,4),N1=K(h1.start,x.width,4);H1.start<=y1+1&&z1===N1&&K(H1.start+H1.count-1,x.width,4)===z1?h1.count=Math.max(h1.count,H1.start+H1.count-h1.start):(++k1,r1[k1]=H1)}r1.length=k1+1;let w1=a.getParameter(a.UNPACK_ROW_LENGTH),T1=a.getParameter(a.UNPACK_SKIP_PIXELS),F1=a.getParameter(a.UNPACK_SKIP_ROWS);a.pixelStorei(a.UNPACK_ROW_LENGTH,x.width);for(let M1=0,h1=r1.length;M1<h1;M1++){let H1=r1[M1],y1=Math.floor(H1.start/4),z1=Math.ceil(H1.count/4),N1=y1%x.width,U=Math.floor(y1/x.width),C1=z1,_1=1;a.pixelStorei(a.UNPACK_SKIP_PIXELS,N1),a.pixelStorei(a.UNPACK_SKIP_ROWS,U),e.texSubImage2D(a.TEXTURE_2D,0,N1,U,C1,_1,q,s1,x.data)}V.clearUpdateRanges(),a.pixelStorei(a.UNPACK_ROW_LENGTH,w1),a.pixelStorei(a.UNPACK_SKIP_PIXELS,T1),a.pixelStorei(a.UNPACK_SKIP_ROWS,F1)}}function S(V,x,q){let s1=a.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(s1=a.TEXTURE_2D_ARRAY),x.isData3DTexture&&(s1=a.TEXTURE_3D);let v1=G1(V,x),r1=x.source;e.bindTexture(s1,V.__webglTexture,a.TEXTURE0+q);let k1=c.get(r1);if(r1.version!==k1.__version||v1===!0){e.activeTexture(a.TEXTURE0+q);let w1=r0.getPrimaries(r0.workingColorSpace),T1=x.colorSpace===Q2?null:r0.getPrimaries(x.colorSpace),F1=x.colorSpace===Q2||w1===T1?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,x.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,x.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,F1);let M1=d(x.image,!1,s.maxTextureSize);M1=m1(x,M1);let h1=i.convert(x.format,x.colorSpace),H1=i.convert(x.type),y1=b(x.internalFormat,h1,H1,x.colorSpace,x.isVideoTexture);S1(s1,x);let z1,N1=x.mipmaps,U=x.isVideoTexture!==!0,C1=k1.__version===void 0||v1===!0,_1=r1.dataReady,D1=E(x,M1);if(x.isDepthTexture)y1=z(x.format===w4,x.type),C1&&(U?e.texStorage2D(a.TEXTURE_2D,1,y1,M1.width,M1.height):e.texImage2D(a.TEXTURE_2D,0,y1,M1.width,M1.height,0,h1,H1,null));else if(x.isDataTexture)if(N1.length>0){U&&C1&&e.texStorage2D(a.TEXTURE_2D,D1,y1,N1[0].width,N1[0].height);for(let A1=0,d1=N1.length;A1<d1;A1++)z1=N1[A1],U?_1&&e.texSubImage2D(a.TEXTURE_2D,A1,0,0,z1.width,z1.height,h1,H1,z1.data):e.texImage2D(a.TEXTURE_2D,A1,y1,z1.width,z1.height,0,h1,H1,z1.data);x.generateMipmaps=!1}else U?(C1&&e.texStorage2D(a.TEXTURE_2D,D1,y1,M1.width,M1.height),_1&&P(x,M1,h1,H1)):e.texImage2D(a.TEXTURE_2D,0,y1,M1.width,M1.height,0,h1,H1,M1.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){U&&C1&&e.texStorage3D(a.TEXTURE_2D_ARRAY,D1,y1,N1[0].width,N1[0].height,M1.depth);for(let A1=0,d1=N1.length;A1<d1;A1++)if(z1=N1[A1],x.format!==K0)if(h1!==null)if(U){if(_1)if(x.layerUpdates.size>0){let B1=z9(z1.width,z1.height,x.format,x.type);for(let $1 of x.layerUpdates){let v0=z1.data.subarray($1*B1/z1.data.BYTES_PER_ELEMENT,($1+1)*B1/z1.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,A1,0,0,$1,z1.width,z1.height,1,h1,v0)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,A1,0,0,0,z1.width,z1.height,M1.depth,h1,z1.data)}else e.compressedTexImage3D(a.TEXTURE_2D_ARRAY,A1,y1,z1.width,z1.height,M1.depth,0,z1.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?_1&&e.texSubImage3D(a.TEXTURE_2D_ARRAY,A1,0,0,0,z1.width,z1.height,M1.depth,h1,H1,z1.data):e.texImage3D(a.TEXTURE_2D_ARRAY,A1,y1,z1.width,z1.height,M1.depth,0,h1,H1,z1.data)}else{U&&C1&&e.texStorage2D(a.TEXTURE_2D,D1,y1,N1[0].width,N1[0].height);for(let A1=0,d1=N1.length;A1<d1;A1++)z1=N1[A1],x.format!==K0?h1!==null?U?_1&&e.compressedTexSubImage2D(a.TEXTURE_2D,A1,0,0,z1.width,z1.height,h1,z1.data):e.compressedTexImage2D(a.TEXTURE_2D,A1,y1,z1.width,z1.height,0,z1.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?_1&&e.texSubImage2D(a.TEXTURE_2D,A1,0,0,z1.width,z1.height,h1,H1,z1.data):e.texImage2D(a.TEXTURE_2D,A1,y1,z1.width,z1.height,0,h1,H1,z1.data)}else if(x.isDataArrayTexture)if(U){if(C1&&e.texStorage3D(a.TEXTURE_2D_ARRAY,D1,y1,M1.width,M1.height,M1.depth),_1)if(x.layerUpdates.size>0){let A1=z9(M1.width,M1.height,x.format,x.type);for(let d1 of x.layerUpdates){let B1=M1.data.subarray(d1*A1/M1.data.BYTES_PER_ELEMENT,(d1+1)*A1/M1.data.BYTES_PER_ELEMENT);e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,d1,M1.width,M1.height,1,h1,H1,B1)}x.clearLayerUpdates()}else e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,M1.width,M1.height,M1.depth,h1,H1,M1.data)}else e.texImage3D(a.TEXTURE_2D_ARRAY,0,y1,M1.width,M1.height,M1.depth,0,h1,H1,M1.data);else if(x.isData3DTexture)U?(C1&&e.texStorage3D(a.TEXTURE_3D,D1,y1,M1.width,M1.height,M1.depth),_1&&e.texSubImage3D(a.TEXTURE_3D,0,0,0,0,M1.width,M1.height,M1.depth,h1,H1,M1.data)):e.texImage3D(a.TEXTURE_3D,0,y1,M1.width,M1.height,M1.depth,0,h1,H1,M1.data);else if(x.isFramebufferTexture){if(C1)if(U)e.texStorage2D(a.TEXTURE_2D,D1,y1,M1.width,M1.height);else{let A1=M1.width,d1=M1.height;for(let B1=0;B1<D1;B1++)e.texImage2D(a.TEXTURE_2D,B1,y1,A1,d1,0,h1,H1,null),A1>>=1,d1>>=1}}else if(N1.length>0){if(U&&C1){let A1=b1(N1[0]);e.texStorage2D(a.TEXTURE_2D,D1,y1,A1.width,A1.height)}for(let A1=0,d1=N1.length;A1<d1;A1++)z1=N1[A1],U?_1&&e.texSubImage2D(a.TEXTURE_2D,A1,0,0,h1,H1,z1):e.texImage2D(a.TEXTURE_2D,A1,y1,h1,H1,z1);x.generateMipmaps=!1}else if(U){if(C1){let A1=b1(M1);e.texStorage2D(a.TEXTURE_2D,D1,y1,A1.width,A1.height)}_1&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,h1,H1,M1)}else e.texImage2D(a.TEXTURE_2D,0,y1,h1,H1,M1);v(x)&&p(s1),k1.__version=r1.version,x.onUpdate&&x.onUpdate(x)}V.__version=x.version}function C(V,x,q){if(x.image.length!==6)return;let s1=G1(V,x),v1=x.source;e.bindTexture(a.TEXTURE_CUBE_MAP,V.__webglTexture,a.TEXTURE0+q);let r1=c.get(v1);if(v1.version!==r1.__version||s1===!0){e.activeTexture(a.TEXTURE0+q);let k1=r0.getPrimaries(r0.workingColorSpace),w1=x.colorSpace===Q2?null:r0.getPrimaries(x.colorSpace),T1=x.colorSpace===Q2||k1===w1?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,x.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,x.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,T1);let F1=x.isCompressedTexture||x.image[0].isCompressedTexture,M1=x.image[0]&&x.image[0].isDataTexture,h1=[];for(let d1=0;d1<6;d1++)!F1&&!M1?h1[d1]=d(x.image[d1],!0,s.maxCubemapSize):h1[d1]=M1?x.image[d1].image:x.image[d1],h1[d1]=m1(x,h1[d1]);let H1=h1[0],y1=i.convert(x.format,x.colorSpace),z1=i.convert(x.type),N1=b(x.internalFormat,y1,z1,x.colorSpace),U=x.isVideoTexture!==!0,C1=r1.__version===void 0||s1===!0,_1=v1.dataReady,D1=E(x,H1);S1(a.TEXTURE_CUBE_MAP,x);let A1;if(F1){U&&C1&&e.texStorage2D(a.TEXTURE_CUBE_MAP,D1,N1,H1.width,H1.height);for(let d1=0;d1<6;d1++){A1=h1[d1].mipmaps;for(let B1=0;B1<A1.length;B1++){let $1=A1[B1];x.format!==K0?y1!==null?U?_1&&e.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+d1,B1,0,0,$1.width,$1.height,y1,$1.data):e.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+d1,B1,N1,$1.width,$1.height,0,$1.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?_1&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+d1,B1,0,0,$1.width,$1.height,y1,z1,$1.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+d1,B1,N1,$1.width,$1.height,0,y1,z1,$1.data)}}}else{if(A1=x.mipmaps,U&&C1){A1.length>0&&D1++;let d1=b1(h1[0]);e.texStorage2D(a.TEXTURE_CUBE_MAP,D1,N1,d1.width,d1.height)}for(let d1=0;d1<6;d1++)if(M1){U?_1&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+d1,0,0,0,h1[d1].width,h1[d1].height,y1,z1,h1[d1].data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+d1,0,N1,h1[d1].width,h1[d1].height,0,y1,z1,h1[d1].data);for(let B1=0;B1<A1.length;B1++){let v0=A1[B1].image[d1].image;U?_1&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+d1,B1+1,0,0,v0.width,v0.height,y1,z1,v0.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+d1,B1+1,N1,v0.width,v0.height,0,y1,z1,v0.data)}}else{U?_1&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+d1,0,0,0,y1,z1,h1[d1]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+d1,0,N1,y1,z1,h1[d1]);for(let B1=0;B1<A1.length;B1++){let $1=A1[B1];U?_1&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+d1,B1+1,0,0,y1,z1,$1.image[d1]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+d1,B1+1,N1,y1,z1,$1.image[d1])}}}v(x)&&p(a.TEXTURE_CUBE_MAP),r1.__version=v1.version,x.onUpdate&&x.onUpdate(x)}V.__version=x.version}function t1(V,x,q,s1,v1,r1){let k1=i.convert(q.format,q.colorSpace),w1=i.convert(q.type),T1=b(q.internalFormat,k1,w1,q.colorSpace),F1=c.get(x),M1=c.get(q);if(M1.__renderTarget=x,!F1.__hasExternalTextures){let h1=Math.max(1,x.width>>r1),H1=Math.max(1,x.height>>r1);v1===a.TEXTURE_3D||v1===a.TEXTURE_2D_ARRAY?e.texImage3D(v1,r1,T1,h1,H1,x.depth,0,k1,w1,null):e.texImage2D(v1,r1,T1,h1,H1,0,k1,w1,null)}e.bindFramebuffer(a.FRAMEBUFFER,V),w(x)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,s1,v1,M1.__webglTexture,0,M(x)):(v1===a.TEXTURE_2D||v1>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&v1<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,s1,v1,M1.__webglTexture,r1),e.bindFramebuffer(a.FRAMEBUFFER,null)}function a1(V,x,q){if(a.bindRenderbuffer(a.RENDERBUFFER,V),x.depthBuffer){let s1=x.depthTexture,v1=s1&&s1.isDepthTexture?s1.type:null,r1=z(x.stencilBuffer,v1),k1=x.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,w1=M(x);w(x)?r.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,w1,r1,x.width,x.height):q?a.renderbufferStorageMultisample(a.RENDERBUFFER,w1,r1,x.width,x.height):a.renderbufferStorage(a.RENDERBUFFER,r1,x.width,x.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,k1,a.RENDERBUFFER,V)}else{let s1=x.textures;for(let v1=0;v1<s1.length;v1++){let r1=s1[v1],k1=i.convert(r1.format,r1.colorSpace),w1=i.convert(r1.type),T1=b(r1.internalFormat,k1,w1,r1.colorSpace),F1=M(x);q&&w(x)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,F1,T1,x.width,x.height):w(x)?r.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,F1,T1,x.width,x.height):a.renderbufferStorage(a.RENDERBUFFER,T1,x.width,x.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function W(V,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(a.FRAMEBUFFER,V),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let s1=c.get(x.depthTexture);s1.__renderTarget=x,(!s1.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),X(x.depthTexture,0);let v1=s1.__webglTexture,r1=M(x);if(x.depthTexture.format===n4)w(x)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,v1,0,r1):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,v1,0);else if(x.depthTexture.format===w4)w(x)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,v1,0,r1):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,v1,0);else throw new Error("Unknown depthTexture format")}function u1(V){let x=c.get(V),q=V.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==V.depthTexture){let s1=V.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),s1){let v1=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,s1.removeEventListener("dispose",v1)};s1.addEventListener("dispose",v1),x.__depthDisposeCallback=v1}x.__boundDepthTexture=s1}if(V.depthTexture&&!x.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let s1=V.texture.mipmaps;s1&&s1.length>0?W(x.__webglFramebuffer[0],V):W(x.__webglFramebuffer,V)}else if(q){x.__webglDepthbuffer=[];for(let s1=0;s1<6;s1++)if(e.bindFramebuffer(a.FRAMEBUFFER,x.__webglFramebuffer[s1]),x.__webglDepthbuffer[s1]===void 0)x.__webglDepthbuffer[s1]=a.createRenderbuffer(),a1(x.__webglDepthbuffer[s1],V,!1);else{let v1=V.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,r1=x.__webglDepthbuffer[s1];a.bindRenderbuffer(a.RENDERBUFFER,r1),a.framebufferRenderbuffer(a.FRAMEBUFFER,v1,a.RENDERBUFFER,r1)}}else{let s1=V.texture.mipmaps;if(s1&&s1.length>0?e.bindFramebuffer(a.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(a.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=a.createRenderbuffer(),a1(x.__webglDepthbuffer,V,!1);else{let v1=V.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,r1=x.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,r1),a.framebufferRenderbuffer(a.FRAMEBUFFER,v1,a.RENDERBUFFER,r1)}}e.bindFramebuffer(a.FRAMEBUFFER,null)}function f1(V,x,q){let s1=c.get(V);x!==void 0&&t1(s1.__webglFramebuffer,V,V.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),q!==void 0&&u1(V)}function T(V){let x=V.texture,q=c.get(V),s1=c.get(x);V.addEventListener("dispose",k);let v1=V.textures,r1=V.isWebGLCubeRenderTarget===!0,k1=v1.length>1;if(k1||(s1.__webglTexture===void 0&&(s1.__webglTexture=a.createTexture()),s1.__version=x.version,l.memory.textures++),r1){q.__webglFramebuffer=[];for(let w1=0;w1<6;w1++)if(x.mipmaps&&x.mipmaps.length>0){q.__webglFramebuffer[w1]=[];for(let T1=0;T1<x.mipmaps.length;T1++)q.__webglFramebuffer[w1][T1]=a.createFramebuffer()}else q.__webglFramebuffer[w1]=a.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){q.__webglFramebuffer=[];for(let w1=0;w1<x.mipmaps.length;w1++)q.__webglFramebuffer[w1]=a.createFramebuffer()}else q.__webglFramebuffer=a.createFramebuffer();if(k1)for(let w1=0,T1=v1.length;w1<T1;w1++){let F1=c.get(v1[w1]);F1.__webglTexture===void 0&&(F1.__webglTexture=a.createTexture(),l.memory.textures++)}if(V.samples>0&&w(V)===!1){q.__webglMultisampledFramebuffer=a.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(a.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let w1=0;w1<v1.length;w1++){let T1=v1[w1];q.__webglColorRenderbuffer[w1]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,q.__webglColorRenderbuffer[w1]);let F1=i.convert(T1.format,T1.colorSpace),M1=i.convert(T1.type),h1=b(T1.internalFormat,F1,M1,T1.colorSpace,V.isXRRenderTarget===!0),H1=M(V);a.renderbufferStorageMultisample(a.RENDERBUFFER,H1,h1,V.width,V.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+w1,a.RENDERBUFFER,q.__webglColorRenderbuffer[w1])}a.bindRenderbuffer(a.RENDERBUFFER,null),V.depthBuffer&&(q.__webglDepthRenderbuffer=a.createRenderbuffer(),a1(q.__webglDepthRenderbuffer,V,!0)),e.bindFramebuffer(a.FRAMEBUFFER,null)}}if(r1){e.bindTexture(a.TEXTURE_CUBE_MAP,s1.__webglTexture),S1(a.TEXTURE_CUBE_MAP,x);for(let w1=0;w1<6;w1++)if(x.mipmaps&&x.mipmaps.length>0)for(let T1=0;T1<x.mipmaps.length;T1++)t1(q.__webglFramebuffer[w1][T1],V,x,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+w1,T1);else t1(q.__webglFramebuffer[w1],V,x,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+w1,0);v(x)&&p(a.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(k1){for(let w1=0,T1=v1.length;w1<T1;w1++){let F1=v1[w1],M1=c.get(F1),h1=a.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(h1=V.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(h1,M1.__webglTexture),S1(h1,F1),t1(q.__webglFramebuffer,V,F1,a.COLOR_ATTACHMENT0+w1,h1,0),v(F1)&&p(h1)}e.unbindTexture()}else{let w1=a.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(w1=V.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(w1,s1.__webglTexture),S1(w1,x),x.mipmaps&&x.mipmaps.length>0)for(let T1=0;T1<x.mipmaps.length;T1++)t1(q.__webglFramebuffer[T1],V,x,a.COLOR_ATTACHMENT0,w1,T1);else t1(q.__webglFramebuffer,V,x,a.COLOR_ATTACHMENT0,w1,0);v(x)&&p(w1),e.unbindTexture()}V.depthBuffer&&u1(V)}function N(V){let x=V.textures;for(let q=0,s1=x.length;q<s1;q++){let v1=x[q];if(v(v1)){let r1=y(V),k1=c.get(v1).__webglTexture;e.bindTexture(r1,k1),p(r1),e.unbindTexture()}}}let G=[],Q=[];function J(V){if(V.samples>0){if(w(V)===!1){let x=V.textures,q=V.width,s1=V.height,v1=a.COLOR_BUFFER_BIT,r1=V.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,k1=c.get(V),w1=x.length>1;if(w1)for(let F1=0;F1<x.length;F1++)e.bindFramebuffer(a.FRAMEBUFFER,k1.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+F1,a.RENDERBUFFER,null),e.bindFramebuffer(a.FRAMEBUFFER,k1.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+F1,a.TEXTURE_2D,null,0);e.bindFramebuffer(a.READ_FRAMEBUFFER,k1.__webglMultisampledFramebuffer);let T1=V.texture.mipmaps;T1&&T1.length>0?e.bindFramebuffer(a.DRAW_FRAMEBUFFER,k1.__webglFramebuffer[0]):e.bindFramebuffer(a.DRAW_FRAMEBUFFER,k1.__webglFramebuffer);for(let F1=0;F1<x.length;F1++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(v1|=a.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(v1|=a.STENCIL_BUFFER_BIT)),w1){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,k1.__webglColorRenderbuffer[F1]);let M1=c.get(x[F1]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,M1,0)}a.blitFramebuffer(0,0,q,s1,0,0,q,s1,v1,a.NEAREST),n===!0&&(G.length=0,Q.length=0,G.push(a.COLOR_ATTACHMENT0+F1),V.depthBuffer&&V.resolveDepthBuffer===!1&&(G.push(r1),Q.push(r1),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,Q)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,G))}if(e.bindFramebuffer(a.READ_FRAMEBUFFER,null),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),w1)for(let F1=0;F1<x.length;F1++){e.bindFramebuffer(a.FRAMEBUFFER,k1.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+F1,a.RENDERBUFFER,k1.__webglColorRenderbuffer[F1]);let M1=c.get(x[F1]).__webglTexture;e.bindFramebuffer(a.FRAMEBUFFER,k1.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+F1,a.TEXTURE_2D,M1,0)}e.bindFramebuffer(a.DRAW_FRAMEBUFFER,k1.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.resolveDepthBuffer===!1&&n){let x=V.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[x])}}}function M(V){return Math.min(s.maxSamples,V.samples)}function w(V){let x=c.get(V);return V.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function O(V){let x=l.render.frame;o.get(V)!==x&&(o.set(V,x),V.update())}function m1(V,x){let q=V.colorSpace,s1=V.format,v1=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||q!==E3&&q!==Q2&&(r0.getTransfer(q)===m0?(s1!==K0||v1!==y2)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),x}function b1(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(h.width=V.naturalWidth||V.width,h.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(h.width=V.displayWidth,h.height=V.displayHeight):(h.width=V.width,h.height=V.height),h}this.allocateTextureUnit=B,this.resetTextureUnits=F,this.setTexture2D=X,this.setTexture2DArray=Y,this.setTexture3D=c1,this.setTextureCube=R,this.rebindTextures=f1,this.setupRenderTarget=T,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=u1,this.setupFrameBufferTexture=t1,this.useMultisampledRTT=w}function th(a,t){function e(c,s=Q2){let i,l=r0.getTransfer(s);if(c===y2)return a.UNSIGNED_BYTE;if(c===l7)return a.UNSIGNED_SHORT_4_4_4_4;if(c===r7)return a.UNSIGNED_SHORT_5_5_5_1;if(c===i9)return a.UNSIGNED_INT_5_9_9_9_REV;if(c===l9)return a.UNSIGNED_INT_10F_11F_11F_REV;if(c===c9)return a.BYTE;if(c===s9)return a.SHORT;if(c===b4)return a.UNSIGNED_SHORT;if(c===i7)return a.INT;if(c===b3)return a.UNSIGNED_INT;if(c===C2)return a.FLOAT;if(c===M4)return a.HALF_FLOAT;if(c===r9)return a.ALPHA;if(c===n9)return a.RGB;if(c===K0)return a.RGBA;if(c===n4)return a.DEPTH_COMPONENT;if(c===w4)return a.DEPTH_STENCIL;if(c===n7)return a.RED;if(c===h7)return a.RED_INTEGER;if(c===h9)return a.RG;if(c===o7)return a.RG_INTEGER;if(c===u7)return a.RGBA_INTEGER;if(c===F5||c===Z5||c===D5||c===R5)if(l===m0)if(i=t.get("WEBGL_compressed_texture_s3tc_srgb"),i!==null){if(c===F5)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(c===Z5)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(c===D5)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(c===R5)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get("WEBGL_compressed_texture_s3tc"),i!==null){if(c===F5)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(c===Z5)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(c===D5)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(c===R5)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(c===m7||c===p7||c===g7||c===v7)if(i=t.get("WEBGL_compressed_texture_pvrtc"),i!==null){if(c===m7)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(c===p7)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(c===g7)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(c===v7)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(c===d7||c===f7||c===z7)if(i=t.get("WEBGL_compressed_texture_etc"),i!==null){if(c===d7||c===f7)return l===m0?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(c===z7)return l===m0?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(c===b7||c===M7||c===x7||c===w7||c===y7||c===C7||c===A7||c===L7||c===S7||c===_7||c===H7||c===V7||c===E7||c===k7)if(i=t.get("WEBGL_compressed_texture_astc"),i!==null){if(c===b7)return l===m0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(c===M7)return l===m0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(c===x7)return l===m0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(c===w7)return l===m0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(c===y7)return l===m0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(c===C7)return l===m0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(c===A7)return l===m0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(c===L7)return l===m0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(c===S7)return l===m0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(c===_7)return l===m0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(c===H7)return l===m0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(c===V7)return l===m0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(c===E7)return l===m0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(c===k7)return l===m0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(c===T7||c===F7||c===Z7)if(i=t.get("EXT_texture_compression_bptc"),i!==null){if(c===T7)return l===m0?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(c===F7)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(c===Z7)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(c===D7||c===R7||c===P7||c===B7)if(i=t.get("EXT_texture_compression_rgtc"),i!==null){if(c===D7)return i.COMPRESSED_RED_RGTC1_EXT;if(c===R7)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(c===P7)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(c===B7)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return c===x4?a.UNSIGNED_INT_24_8:a[c]!==void 0?a[c]:null}return{convert:e}}var eh=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ah=`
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

}`,E9=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let c=new v5(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=c}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,c=new M2({vertexShader:eh,fragmentShader:ah,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new c0(new g2(20,20),c)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},k9=class extends X2{constructor(t,e){super();let c=this,s=null,i=1,l=null,r="local-floor",n=1,h=null,o=null,u=null,m=null,g=null,f=null,d=typeof XRWebGLBinding<"u",v=new E9,p={},y=e.getContextAttributes(),b=null,z=null,E=[],H=[],k=new p1,Z=null,L=new D0;L.viewport=new w0;let A=new D0;A.viewport=new w0;let D=[L,A],F=new j6,B=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(S){let C=E[S];return C===void 0&&(C=new m4,E[S]=C),C.getTargetRaySpace()},this.getControllerGrip=function(S){let C=E[S];return C===void 0&&(C=new m4,E[S]=C),C.getGripSpace()},this.getHand=function(S){let C=E[S];return C===void 0&&(C=new m4,E[S]=C),C.getHandSpace()};function X(S){let C=H.indexOf(S.inputSource);if(C===-1)return;let t1=E[C];t1!==void 0&&(t1.update(S.inputSource,S.frame,h||l),t1.dispatchEvent({type:S.type,data:S.inputSource}))}function Y(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",c1);for(let S=0;S<E.length;S++){let C=H[S];C!==null&&(H[S]=null,E[S].disconnect(C))}B=null,I=null,v.reset();for(let S in p)delete p[S];t.setRenderTarget(b),g=null,m=null,u=null,s=null,z=null,P.stop(),c.isPresenting=!1,t.setPixelRatio(Z),t.setSize(k.width,k.height,!1),c.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(S){i=S,c.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(S){r=S,c.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||l},this.setReferenceSpace=function(S){h=S},this.getBaseLayer=function(){return m!==null?m:g},this.getBinding=function(){return u===null&&d&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(S){if(s=S,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",c1),y.xrCompatible!==!0&&await e.makeXRCompatible(),Z=t.getPixelRatio(),t.getSize(k),d&&"createProjectionLayer"in XRWebGLBinding.prototype){let t1=null,a1=null,W=null;y.depth&&(W=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,t1=y.stencil?w4:n4,a1=y.stencil?x4:b3);let u1={colorFormat:e.RGBA8,depthFormat:W,scaleFactor:i};u=this.getBinding(),m=u.createProjectionLayer(u1),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),z=new _2(m.textureWidth,m.textureHeight,{format:K0,type:y2,depthTexture:new g5(m.textureWidth,m.textureHeight,a1,void 0,void 0,void 0,void 0,void 0,void 0,t1),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let t1={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};g=new XRWebGLLayer(s,e,t1),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),z=new _2(g.framebufferWidth,g.framebufferHeight,{format:K0,type:y2,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}z.isXRRenderTarget=!0,this.setFoveation(n),h=null,l=await s.requestReferenceSpace(r),P.setContext(s),P.start(),c.isPresenting=!0,c.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function c1(S){for(let C=0;C<S.removed.length;C++){let t1=S.removed[C],a1=H.indexOf(t1);a1>=0&&(H[a1]=null,E[a1].disconnect(t1))}for(let C=0;C<S.added.length;C++){let t1=S.added[C],a1=H.indexOf(t1);if(a1===-1){for(let u1=0;u1<E.length;u1++)if(u1>=H.length){H.push(t1),a1=u1;break}else if(H[u1]===null){H[u1]=t1,a1=u1;break}if(a1===-1)break}let W=E[a1];W&&W.connect(t1)}}let R=new j,o1=new j;function g1(S,C,t1){R.setFromMatrixPosition(C.matrixWorld),o1.setFromMatrixPosition(t1.matrixWorld);let a1=R.distanceTo(o1),W=C.projectionMatrix.elements,u1=t1.projectionMatrix.elements,f1=W[14]/(W[10]-1),T=W[14]/(W[10]+1),N=(W[9]+1)/W[5],G=(W[9]-1)/W[5],Q=(W[8]-1)/W[0],J=(u1[8]+1)/u1[0],M=f1*Q,w=f1*J,O=a1/(-Q+J),m1=O*-Q;if(C.matrixWorld.decompose(S.position,S.quaternion,S.scale),S.translateX(m1),S.translateZ(O),S.matrixWorld.compose(S.position,S.quaternion,S.scale),S.matrixWorldInverse.copy(S.matrixWorld).invert(),W[10]===-1)S.projectionMatrix.copy(C.projectionMatrix),S.projectionMatrixInverse.copy(C.projectionMatrixInverse);else{let b1=f1+O,V=T+O,x=M-m1,q=w+(a1-m1),s1=N*T/V*b1,v1=G*T/V*b1;S.projectionMatrix.makePerspective(x,q,s1,v1,b1,V),S.projectionMatrixInverse.copy(S.projectionMatrix).invert()}}function x1(S,C){C===null?S.matrixWorld.copy(S.matrix):S.matrixWorld.multiplyMatrices(C.matrixWorld,S.matrix),S.matrixWorldInverse.copy(S.matrixWorld).invert()}this.updateCamera=function(S){if(s===null)return;let C=S.near,t1=S.far;v.texture!==null&&(v.depthNear>0&&(C=v.depthNear),v.depthFar>0&&(t1=v.depthFar)),F.near=A.near=L.near=C,F.far=A.far=L.far=t1,(B!==F.near||I!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),B=F.near,I=F.far),F.layers.mask=S.layers.mask|6,L.layers.mask=F.layers.mask&3,A.layers.mask=F.layers.mask&5;let a1=S.parent,W=F.cameras;x1(F,a1);for(let u1=0;u1<W.length;u1++)x1(W[u1],a1);W.length===2?g1(F,L,A):F.projectionMatrix.copy(L.projectionMatrix),S1(S,F,a1)};function S1(S,C,t1){t1===null?S.matrix.copy(C.matrixWorld):(S.matrix.copy(t1.matrixWorld),S.matrix.invert(),S.matrix.multiply(C.matrixWorld)),S.matrix.decompose(S.position,S.quaternion,S.scale),S.updateMatrixWorld(!0),S.projectionMatrix.copy(C.projectionMatrix),S.projectionMatrixInverse.copy(C.projectionMatrixInverse),S.isPerspectiveCamera&&(S.fov=A6*2*Math.atan(1/S.projectionMatrix.elements[5]),S.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(m===null&&g===null))return n},this.setFoveation=function(S){n=S,m!==null&&(m.fixedFoveation=S),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=S)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(F)},this.getCameraTexture=function(S){return p[S]};let G1=null;function K(S,C){if(o=C.getViewerPose(h||l),f=C,o!==null){let t1=o.views;g!==null&&(t.setRenderTargetFramebuffer(z,g.framebuffer),t.setRenderTarget(z));let a1=!1;t1.length!==F.cameras.length&&(F.cameras.length=0,a1=!0);for(let T=0;T<t1.length;T++){let N=t1[T],G=null;if(g!==null)G=g.getViewport(N);else{let J=u.getViewSubImage(m,N);G=J.viewport,T===0&&(t.setRenderTargetTextures(z,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(z))}let Q=D[T];Q===void 0&&(Q=new D0,Q.layers.enable(T),Q.viewport=new w0,D[T]=Q),Q.matrix.fromArray(N.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(N.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(G.x,G.y,G.width,G.height),T===0&&(F.matrix.copy(Q.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),a1===!0&&F.cameras.push(Q)}let W=s.enabledFeatures;if(W&&W.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){u=c.getBinding();let T=u.getDepthInformation(t1[0]);T&&T.isValid&&T.texture&&v.init(T,s.renderState)}if(W&&W.includes("camera-access")&&d){t.state.unbindTexture(),u=c.getBinding();for(let T=0;T<t1.length;T++){let N=t1[T].camera;if(N){let G=p[N];G||(G=new v5,p[N]=G);let Q=u.getCameraImage(N);G.sourceTexture=Q}}}}for(let t1=0;t1<E.length;t1++){let a1=H[t1],W=E[t1];a1!==null&&W!==void 0&&W.update(a1,C,h||l)}G1&&G1(S,C),C.detectedPlanes&&c.dispatchEvent({type:"planesdetected",data:C}),f=null}let P=new ha;P.setAnimationLoop(K),this.setAnimationLoop=function(S){G1=S},this.dispose=function(){}}},I3=new b2,ch=new h0;function sh(a,t){function e(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function c(v,p){p.color.getRGB(v.fogColor.value,g9(a)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function s(v,p,y,b,z){p.isMeshBasicMaterial||p.isMeshLambertMaterial?i(v,p):p.isMeshToonMaterial?(i(v,p),u(v,p)):p.isMeshPhongMaterial?(i(v,p),o(v,p)):p.isMeshStandardMaterial?(i(v,p),m(v,p),p.isMeshPhysicalMaterial&&g(v,p,z)):p.isMeshMatcapMaterial?(i(v,p),f(v,p)):p.isMeshDepthMaterial?i(v,p):p.isMeshDistanceMaterial?(i(v,p),d(v,p)):p.isMeshNormalMaterial?i(v,p):p.isLineBasicMaterial?(l(v,p),p.isLineDashedMaterial&&r(v,p)):p.isPointsMaterial?n(v,p,y,b):p.isSpriteMaterial?h(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function i(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,e(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,e(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,e(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===k0&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,e(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===k0&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,e(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,e(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);let y=t.get(p),b=y.envMap,z=y.envMapRotation;b&&(v.envMap.value=b,I3.copy(z),I3.x*=-1,I3.y*=-1,I3.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(I3.y*=-1,I3.z*=-1),v.envMapRotation.value.setFromMatrix4(ch.makeRotationFromEuler(I3)),v.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,v.aoMapTransform))}function l(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,e(p.map,v.mapTransform))}function r(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function n(v,p,y,b){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*y,v.scale.value=b*.5,p.map&&(v.map.value=p.map,e(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,e(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function h(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,e(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,e(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function o(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function u(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function m(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function g(v,p,y){v.ior.value=p.ior,p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===k0&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=y.texture,v.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,v.specularIntensityMapTransform))}function f(v,p){p.matcap&&(v.matcap.value=p.matcap)}function d(v,p){let y=t.get(p).light;v.referencePosition.value.setFromMatrixPosition(y.matrixWorld),v.nearDistance.value=y.shadow.camera.near,v.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:c,refreshMaterialUniforms:s}}function ih(a,t,e,c){let s={},i={},l=[],r=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function n(y,b){let z=b.program;c.uniformBlockBinding(y,z)}function h(y,b){let z=s[y.id];z===void 0&&(f(y),z=o(y),s[y.id]=z,y.addEventListener("dispose",v));let E=b.program;c.updateUBOMapping(y,E);let H=t.render.frame;i[y.id]!==H&&(m(y),i[y.id]=H)}function o(y){let b=u();y.__bindingPointIndex=b;let z=a.createBuffer(),E=y.__size,H=y.usage;return a.bindBuffer(a.UNIFORM_BUFFER,z),a.bufferData(a.UNIFORM_BUFFER,E,H),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,b,z),z}function u(){for(let y=0;y<r;y++)if(l.indexOf(y)===-1)return l.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(y){let b=s[y.id],z=y.uniforms,E=y.__cache;a.bindBuffer(a.UNIFORM_BUFFER,b);for(let H=0,k=z.length;H<k;H++){let Z=Array.isArray(z[H])?z[H]:[z[H]];for(let L=0,A=Z.length;L<A;L++){let D=Z[L];if(g(D,H,L,E)===!0){let F=D.__offset,B=Array.isArray(D.value)?D.value:[D.value],I=0;for(let X=0;X<B.length;X++){let Y=B[X],c1=d(Y);typeof Y=="number"||typeof Y=="boolean"?(D.__data[0]=Y,a.bufferSubData(a.UNIFORM_BUFFER,F+I,D.__data)):Y.isMatrix3?(D.__data[0]=Y.elements[0],D.__data[1]=Y.elements[1],D.__data[2]=Y.elements[2],D.__data[3]=0,D.__data[4]=Y.elements[3],D.__data[5]=Y.elements[4],D.__data[6]=Y.elements[5],D.__data[7]=0,D.__data[8]=Y.elements[6],D.__data[9]=Y.elements[7],D.__data[10]=Y.elements[8],D.__data[11]=0):(Y.toArray(D.__data,I),I+=c1.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,F,D.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function g(y,b,z,E){let H=y.value,k=b+"_"+z;if(E[k]===void 0)return typeof H=="number"||typeof H=="boolean"?E[k]=H:E[k]=H.clone(),!0;{let Z=E[k];if(typeof H=="number"||typeof H=="boolean"){if(Z!==H)return E[k]=H,!0}else if(Z.equals(H)===!1)return Z.copy(H),!0}return!1}function f(y){let b=y.uniforms,z=0,E=16;for(let k=0,Z=b.length;k<Z;k++){let L=Array.isArray(b[k])?b[k]:[b[k]];for(let A=0,D=L.length;A<D;A++){let F=L[A],B=Array.isArray(F.value)?F.value:[F.value];for(let I=0,X=B.length;I<X;I++){let Y=B[I],c1=d(Y),R=z%E,o1=R%c1.boundary,g1=R+o1;z+=o1,g1!==0&&E-g1<c1.storage&&(z+=E-g1),F.__data=new Float32Array(c1.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=z,z+=c1.storage}}}let H=z%E;return H>0&&(z+=E-H),y.__size=z,y.__cache={},this}function d(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function v(y){let b=y.target;b.removeEventListener("dispose",v);let z=l.indexOf(b.__bindingPointIndex);l.splice(z,1),a.deleteBuffer(s[b.id]),delete s[b.id],delete i[b.id]}function p(){for(let y in s)a.deleteBuffer(s[y]);l=[],s={},i={}}return{bind:n,update:h,dispose:p}}var U7=class{constructor(t={}){let{canvas:e=Ee(),context:c=null,depth:s=!0,stencil:i=!1,alpha:l=!1,antialias:r=!1,premultipliedAlpha:n=!0,preserveDrawingBuffer:h=!1,powerPreference:o="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let g;if(c!==null){if(typeof WebGLRenderingContext<"u"&&c instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=c.getContextAttributes().alpha}else g=l;let f=new Uint32Array(4),d=new Int32Array(4),v=null,p=null,y=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$2,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let z=this,E=!1;this._outputColorSpace=L0;let H=0,k=0,Z=null,L=-1,A=null,D=new w0,F=new w0,B=null,I=new K1(0),X=0,Y=e.width,c1=e.height,R=1,o1=null,g1=null,x1=new w0(0,0,Y,c1),S1=new w0(0,0,Y,c1),G1=!1,K=new v4,P=!1,S=!1,C=new h0,t1=new j,a1=new w0,W={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},u1=!1;function f1(){return Z===null?R:1}let T=c;function N(_,$){return e.getContext(_,$)}try{let _={alpha:!0,depth:s,stencil:i,antialias:r,premultipliedAlpha:n,preserveDrawingBuffer:h,powerPreference:o,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",_1,!1),e.addEventListener("webglcontextrestored",D1,!1),e.addEventListener("webglcontextcreationerror",A1,!1),T===null){let $="webgl2";if(T=N($,_),T===null)throw N($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let G,Q,J,M,w,O,m1,b1,V,x,q,s1,v1,r1,k1,w1,T1,F1,M1,h1,H1,y1,z1,N1;function U(){G=new wr(T),G.init(),y1=new th(T,G),Q=new vr(T,G,t,y1),J=new $n(T,G),Q.reversedDepthBuffer&&m&&J.buffers.depth.setReversed(!0),M=new Ar(T),w=new Bn,O=new Qn(T,G,J,w,Q,y1,M),m1=new fr(z),b1=new xr(z),V=new Es(T),z1=new pr(T,V),x=new yr(T,V,M,z1),q=new Sr(T,x,V,M),M1=new Lr(T,Q,O),w1=new dr(w),s1=new Pn(z,m1,b1,G,Q,z1,w1),v1=new sh(z,w),r1=new Nn,k1=new jn(G),F1=new mr(z,m1,b1,J,q,g,n),T1=new Kn(z,q,Q),N1=new ih(T,M,Q,J),h1=new gr(T,G,M),H1=new Cr(T,G,M),M.programs=s1.programs,z.capabilities=Q,z.extensions=G,z.properties=w,z.renderLists=r1,z.shadowMap=T1,z.state=J,z.info=M}U();let C1=new k9(z,T);this.xr=C1,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let _=G.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=G.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(_){_!==void 0&&(R=_,this.setSize(Y,c1,!1))},this.getSize=function(_){return _.set(Y,c1)},this.setSize=function(_,$,i1=!0){if(C1.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=_,c1=$,e.width=Math.floor(_*R),e.height=Math.floor($*R),i1===!0&&(e.style.width=_+"px",e.style.height=$+"px"),this.setViewport(0,0,_,$)},this.getDrawingBufferSize=function(_){return _.set(Y*R,c1*R).floor()},this.setDrawingBufferSize=function(_,$,i1){Y=_,c1=$,R=i1,e.width=Math.floor(_*i1),e.height=Math.floor($*i1),this.setViewport(0,0,_,$)},this.getCurrentViewport=function(_){return _.copy(D)},this.getViewport=function(_){return _.copy(x1)},this.setViewport=function(_,$,i1,l1){_.isVector4?x1.set(_.x,_.y,_.z,_.w):x1.set(_,$,i1,l1),J.viewport(D.copy(x1).multiplyScalar(R).round())},this.getScissor=function(_){return _.copy(S1)},this.setScissor=function(_,$,i1,l1){_.isVector4?S1.set(_.x,_.y,_.z,_.w):S1.set(_,$,i1,l1),J.scissor(F.copy(S1).multiplyScalar(R).round())},this.getScissorTest=function(){return G1},this.setScissorTest=function(_){J.setScissorTest(G1=_)},this.setOpaqueSort=function(_){o1=_},this.setTransparentSort=function(_){g1=_},this.getClearColor=function(_){return _.copy(F1.getClearColor())},this.setClearColor=function(){F1.setClearColor(...arguments)},this.getClearAlpha=function(){return F1.getClearAlpha()},this.setClearAlpha=function(){F1.setClearAlpha(...arguments)},this.clear=function(_=!0,$=!0,i1=!0){let l1=0;if(_){let e1=!1;if(Z!==null){let L1=Z.texture.format;e1=L1===u7||L1===o7||L1===h7}if(e1){let L1=Z.texture.type,E1=L1===y2||L1===b3||L1===b4||L1===x4||L1===l7||L1===r7,P1=F1.getClearColor(),Z1=F1.getClearAlpha(),j1=P1.r,Y1=P1.g,q1=P1.b;E1?(f[0]=j1,f[1]=Y1,f[2]=q1,f[3]=Z1,T.clearBufferuiv(T.COLOR,0,f)):(d[0]=j1,d[1]=Y1,d[2]=q1,d[3]=Z1,T.clearBufferiv(T.COLOR,0,d))}else l1|=T.COLOR_BUFFER_BIT}$&&(l1|=T.DEPTH_BUFFER_BIT),i1&&(l1|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(l1)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_1,!1),e.removeEventListener("webglcontextrestored",D1,!1),e.removeEventListener("webglcontextcreationerror",A1,!1),F1.dispose(),r1.dispose(),k1.dispose(),w.dispose(),m1.dispose(),b1.dispose(),q.dispose(),z1.dispose(),N1.dispose(),s1.dispose(),C1.dispose(),C1.removeEventListener("sessionstart",L2),C1.removeEventListener("sessionend",ut),w3.stop()};function _1(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function D1(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let _=M.autoReset,$=T1.enabled,i1=T1.autoUpdate,l1=T1.needsUpdate,e1=T1.type;U(),M.autoReset=_,T1.enabled=$,T1.autoUpdate=i1,T1.needsUpdate=l1,T1.type=e1}function A1(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function d1(_){let $=_.target;$.removeEventListener("dispose",d1),B1($)}function B1(_){$1(_),w.remove(_)}function $1(_){let $=w.get(_).programs;$!==void 0&&($.forEach(function(i1){s1.releaseProgram(i1)}),_.isShaderMaterial&&s1.releaseShaderCache(_))}this.renderBufferDirect=function(_,$,i1,l1,e1,L1){$===null&&($=W);let E1=e1.isMesh&&e1.matrixWorld.determinant()<0,P1=zc(_,$,i1,l1,e1);J.setMaterial(l1,E1);let Z1=i1.index,j1=1;if(l1.wireframe===!0){if(Z1=x.getWireframeAttribute(i1),Z1===void 0)return;j1=2}let Y1=i1.drawRange,q1=i1.attributes.position,s0=Y1.start*j1,p0=(Y1.start+Y1.count)*j1;L1!==null&&(s0=Math.max(s0,L1.start*j1),p0=Math.min(p0,(L1.start+L1.count)*j1)),Z1!==null?(s0=Math.max(s0,0),p0=Math.min(p0,Z1.count)):q1!=null&&(s0=Math.max(s0,0),p0=Math.min(p0,q1.count));let y0=p0-s0;if(y0<0||y0===1/0)return;z1.setup(e1,l1,P1,i1,Z1);let f0,g0=h1;if(Z1!==null&&(f0=V.get(Z1),g0=H1,g0.setIndex(f0)),e1.isMesh)l1.wireframe===!0?(J.setLineWidth(l1.wireframeLinewidth*f1()),g0.setMode(T.LINES)):g0.setMode(T.TRIANGLES);else if(e1.isLine){let W1=l1.linewidth;W1===void 0&&(W1=1),J.setLineWidth(W1*f1()),e1.isLineSegments?g0.setMode(T.LINES):e1.isLineLoop?g0.setMode(T.LINE_LOOP):g0.setMode(T.LINE_STRIP)}else e1.isPoints?g0.setMode(T.POINTS):e1.isSprite&&g0.setMode(T.TRIANGLES);if(e1.isBatchedMesh)if(e1._multiDrawInstances!==null)h4("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),g0.renderMultiDrawInstances(e1._multiDrawStarts,e1._multiDrawCounts,e1._multiDrawCount,e1._multiDrawInstances);else if(G.get("WEBGL_multi_draw"))g0.renderMultiDraw(e1._multiDrawStarts,e1._multiDrawCounts,e1._multiDrawCount);else{let W1=e1._multiDrawStarts,b0=e1._multiDrawCounts,n0=e1._multiDrawCount,Q0=Z1?V.get(Z1).bytesPerElement:1,W3=w.get(l1).currentProgram.getUniforms();for(let t2=0;t2<n0;t2++)W3.setValue(T,"_gl_DrawID",t2),g0.render(W1[t2]/Q0,b0[t2])}else if(e1.isInstancedMesh)g0.renderInstances(s0,y0,e1.count);else if(i1.isInstancedBufferGeometry){let W1=i1._maxInstanceCount!==void 0?i1._maxInstanceCount:1/0,b0=Math.min(i1.instanceCount,W1);g0.renderInstances(s0,y0,b0)}else g0.render(s0,y0)};function v0(_,$,i1){_.transparent===!0&&_.side===n2&&_.forceSinglePass===!1?(_.side=k0,_.needsUpdate=!0,J5(_,$,i1),_.side=j2,_.needsUpdate=!0,J5(_,$,i1),_.side=n2):J5(_,$,i1)}this.compile=function(_,$,i1=null){i1===null&&(i1=_),p=k1.get(i1),p.init($),b.push(p),i1.traverseVisible(function(e1){e1.isLight&&e1.layers.test($.layers)&&(p.pushLight(e1),e1.castShadow&&p.pushShadow(e1))}),_!==i1&&_.traverseVisible(function(e1){e1.isLight&&e1.layers.test($.layers)&&(p.pushLight(e1),e1.castShadow&&p.pushShadow(e1))}),p.setupLights();let l1=new Set;return _.traverse(function(e1){if(!(e1.isMesh||e1.isPoints||e1.isLine||e1.isSprite))return;let L1=e1.material;if(L1)if(Array.isArray(L1))for(let E1=0;E1<L1.length;E1++){let P1=L1[E1];v0(P1,i1,e1),l1.add(P1)}else v0(L1,i1,e1),l1.add(L1)}),p=b.pop(),l1},this.compileAsync=function(_,$,i1=null){let l1=this.compile(_,$,i1);return new Promise(e1=>{function L1(){if(l1.forEach(function(E1){w.get(E1).currentProgram.isReady()&&l1.delete(E1)}),l1.size===0){e1(_);return}setTimeout(L1,10)}G.get("KHR_parallel_shader_compile")!==null?L1():setTimeout(L1,10)})};let u0=null;function B2(_){u0&&u0(_)}function L2(){w3.stop()}function ut(){w3.start()}let w3=new ha;w3.setAnimationLoop(B2),typeof self<"u"&&w3.setContext(self),this.setAnimationLoop=function(_){u0=_,C1.setAnimationLoop(_),_===null?w3.stop():w3.start()},C1.addEventListener("sessionstart",L2),C1.addEventListener("sessionend",ut),this.render=function(_,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),C1.enabled===!0&&C1.isPresenting===!0&&(C1.cameraAutoUpdate===!0&&C1.updateCamera($),$=C1.getCamera()),_.isScene===!0&&_.onBeforeRender(z,_,$,Z),p=k1.get(_,b.length),p.init($),b.push(p),C.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),K.setFromProjectionMatrix(C,z2,$.reversedDepth),S=this.localClippingEnabled,P=w1.init(this.clippingPlanes,S),v=r1.get(_,y.length),v.init(),y.push(v),C1.enabled===!0&&C1.isPresenting===!0){let L1=z.xr.getDepthSensingMesh();L1!==null&&l8(L1,$,-1/0,z.sortObjects)}l8(_,$,0,z.sortObjects),v.finish(),z.sortObjects===!0&&v.sort(o1,g1),u1=C1.enabled===!1||C1.isPresenting===!1||C1.hasDepthSensing()===!1,u1&&F1.addToRenderList(v,_),this.info.render.frame++,P===!0&&w1.beginShadows();let i1=p.state.shadowsArray;T1.render(i1,_,$),P===!0&&w1.endShadows(),this.info.autoReset===!0&&this.info.reset();let l1=v.opaque,e1=v.transmissive;if(p.setupLights(),$.isArrayCamera){let L1=$.cameras;if(e1.length>0)for(let E1=0,P1=L1.length;E1<P1;E1++){let Z1=L1[E1];pt(l1,e1,_,Z1)}u1&&F1.render(_);for(let E1=0,P1=L1.length;E1<P1;E1++){let Z1=L1[E1];mt(v,_,Z1,Z1.viewport)}}else e1.length>0&&pt(l1,e1,_,$),u1&&F1.render(_),mt(v,_,$);Z!==null&&k===0&&(O.updateMultisampleRenderTarget(Z),O.updateRenderTargetMipmap(Z)),_.isScene===!0&&_.onAfterRender(z,_,$),z1.resetDefaultState(),L=-1,A=null,b.pop(),b.length>0?(p=b[b.length-1],P===!0&&w1.setGlobalState(z.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?v=y[y.length-1]:v=null};function l8(_,$,i1,l1){if(_.visible===!1)return;if(_.layers.test($.layers)){if(_.isGroup)i1=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update($);else if(_.isLight)p.pushLight(_),_.castShadow&&p.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||K.intersectsSprite(_)){l1&&a1.setFromMatrixPosition(_.matrixWorld).applyMatrix4(C);let E1=q.update(_),P1=_.material;P1.visible&&v.push(_,E1,P1,i1,a1.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||K.intersectsObject(_))){let E1=q.update(_),P1=_.material;if(l1&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),a1.copy(_.boundingSphere.center)):(E1.boundingSphere===null&&E1.computeBoundingSphere(),a1.copy(E1.boundingSphere.center)),a1.applyMatrix4(_.matrixWorld).applyMatrix4(C)),Array.isArray(P1)){let Z1=E1.groups;for(let j1=0,Y1=Z1.length;j1<Y1;j1++){let q1=Z1[j1],s0=P1[q1.materialIndex];s0&&s0.visible&&v.push(_,E1,s0,i1,a1.z,q1)}}else P1.visible&&v.push(_,E1,P1,i1,a1.z,null)}}let L1=_.children;for(let E1=0,P1=L1.length;E1<P1;E1++)l8(L1[E1],$,i1,l1)}function mt(_,$,i1,l1){let e1=_.opaque,L1=_.transmissive,E1=_.transparent;p.setupLightsView(i1),P===!0&&w1.setGlobalState(z.clippingPlanes,i1),l1&&J.viewport(D.copy(l1)),e1.length>0&&K5(e1,$,i1),L1.length>0&&K5(L1,$,i1),E1.length>0&&K5(E1,$,i1),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function pt(_,$,i1,l1){if((i1.isScene===!0?i1.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[l1.id]===void 0&&(p.state.transmissionRenderTarget[l1.id]=new _2(1,1,{generateMipmaps:!0,type:G.has("EXT_color_buffer_half_float")||G.has("EXT_color_buffer_float")?M4:y2,minFilter:z3,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:r0.workingColorSpace}));let L1=p.state.transmissionRenderTarget[l1.id],E1=l1.viewport||D;L1.setSize(E1.z*z.transmissionResolutionScale,E1.w*z.transmissionResolutionScale);let P1=z.getRenderTarget(),Z1=z.getActiveCubeFace(),j1=z.getActiveMipmapLevel();z.setRenderTarget(L1),z.getClearColor(I),X=z.getClearAlpha(),X<1&&z.setClearColor(16777215,.5),z.clear(),u1&&F1.render(i1);let Y1=z.toneMapping;z.toneMapping=$2;let q1=l1.viewport;if(l1.viewport!==void 0&&(l1.viewport=void 0),p.setupLightsView(l1),P===!0&&w1.setGlobalState(z.clippingPlanes,l1),K5(_,i1,l1),O.updateMultisampleRenderTarget(L1),O.updateRenderTargetMipmap(L1),G.has("WEBGL_multisampled_render_to_texture")===!1){let s0=!1;for(let p0=0,y0=$.length;p0<y0;p0++){let f0=$[p0],g0=f0.object,W1=f0.geometry,b0=f0.material,n0=f0.group;if(b0.side===n2&&g0.layers.test(l1.layers)){let Q0=b0.side;b0.side=k0,b0.needsUpdate=!0,gt(g0,i1,l1,W1,b0,n0),b0.side=Q0,b0.needsUpdate=!0,s0=!0}}s0===!0&&(O.updateMultisampleRenderTarget(L1),O.updateRenderTargetMipmap(L1))}z.setRenderTarget(P1,Z1,j1),z.setClearColor(I,X),q1!==void 0&&(l1.viewport=q1),z.toneMapping=Y1}function K5(_,$,i1){let l1=$.isScene===!0?$.overrideMaterial:null;for(let e1=0,L1=_.length;e1<L1;e1++){let E1=_[e1],P1=E1.object,Z1=E1.geometry,j1=E1.group,Y1=E1.material;Y1.allowOverride===!0&&l1!==null&&(Y1=l1),P1.layers.test(i1.layers)&&gt(P1,$,i1,Z1,Y1,j1)}}function gt(_,$,i1,l1,e1,L1){_.onBeforeRender(z,$,i1,l1,e1,L1),_.modelViewMatrix.multiplyMatrices(i1.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),e1.onBeforeRender(z,$,i1,l1,_,L1),e1.transparent===!0&&e1.side===n2&&e1.forceSinglePass===!1?(e1.side=k0,e1.needsUpdate=!0,z.renderBufferDirect(i1,$,l1,e1,_,L1),e1.side=j2,e1.needsUpdate=!0,z.renderBufferDirect(i1,$,l1,e1,_,L1),e1.side=n2):z.renderBufferDirect(i1,$,l1,e1,_,L1),_.onAfterRender(z,$,i1,l1,e1,L1)}function J5(_,$,i1){$.isScene!==!0&&($=W);let l1=w.get(_),e1=p.state.lights,L1=p.state.shadowsArray,E1=e1.state.version,P1=s1.getParameters(_,e1.state,L1,$,i1),Z1=s1.getProgramCacheKey(P1),j1=l1.programs;l1.environment=_.isMeshStandardMaterial?$.environment:null,l1.fog=$.fog,l1.envMap=(_.isMeshStandardMaterial?b1:m1).get(_.envMap||l1.environment),l1.envMapRotation=l1.environment!==null&&_.envMap===null?$.environmentRotation:_.envMapRotation,j1===void 0&&(_.addEventListener("dispose",d1),j1=new Map,l1.programs=j1);let Y1=j1.get(Z1);if(Y1!==void 0){if(l1.currentProgram===Y1&&l1.lightsStateVersion===E1)return dt(_,P1),Y1}else P1.uniforms=s1.getUniforms(_),_.onBeforeCompile(P1,z),Y1=s1.acquireProgram(P1,Z1),j1.set(Z1,Y1),l1.uniforms=P1.uniforms;let q1=l1.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(q1.clippingPlanes=w1.uniform),dt(_,P1),l1.needsLights=Mc(_),l1.lightsStateVersion=E1,l1.needsLights&&(q1.ambientLightColor.value=e1.state.ambient,q1.lightProbe.value=e1.state.probe,q1.directionalLights.value=e1.state.directional,q1.directionalLightShadows.value=e1.state.directionalShadow,q1.spotLights.value=e1.state.spot,q1.spotLightShadows.value=e1.state.spotShadow,q1.rectAreaLights.value=e1.state.rectArea,q1.ltc_1.value=e1.state.rectAreaLTC1,q1.ltc_2.value=e1.state.rectAreaLTC2,q1.pointLights.value=e1.state.point,q1.pointLightShadows.value=e1.state.pointShadow,q1.hemisphereLights.value=e1.state.hemi,q1.directionalShadowMap.value=e1.state.directionalShadowMap,q1.directionalShadowMatrix.value=e1.state.directionalShadowMatrix,q1.spotShadowMap.value=e1.state.spotShadowMap,q1.spotLightMatrix.value=e1.state.spotLightMatrix,q1.spotLightMap.value=e1.state.spotLightMap,q1.pointShadowMap.value=e1.state.pointShadowMap,q1.pointShadowMatrix.value=e1.state.pointShadowMatrix),l1.currentProgram=Y1,l1.uniformsList=null,Y1}function vt(_){if(_.uniformsList===null){let $=_.currentProgram.getUniforms();_.uniformsList=L4.seqWithValue($.seq,_.uniforms)}return _.uniformsList}function dt(_,$){let i1=w.get(_);i1.outputColorSpace=$.outputColorSpace,i1.batching=$.batching,i1.batchingColor=$.batchingColor,i1.instancing=$.instancing,i1.instancingColor=$.instancingColor,i1.instancingMorph=$.instancingMorph,i1.skinning=$.skinning,i1.morphTargets=$.morphTargets,i1.morphNormals=$.morphNormals,i1.morphColors=$.morphColors,i1.morphTargetsCount=$.morphTargetsCount,i1.numClippingPlanes=$.numClippingPlanes,i1.numIntersection=$.numClipIntersection,i1.vertexAlphas=$.vertexAlphas,i1.vertexTangents=$.vertexTangents,i1.toneMapping=$.toneMapping}function zc(_,$,i1,l1,e1){$.isScene!==!0&&($=W),O.resetTextureUnits();let L1=$.fog,E1=l1.isMeshStandardMaterial?$.environment:null,P1=Z===null?z.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:E3,Z1=(l1.isMeshStandardMaterial?b1:m1).get(l1.envMap||E1),j1=l1.vertexColors===!0&&!!i1.attributes.color&&i1.attributes.color.itemSize===4,Y1=!!i1.attributes.tangent&&(!!l1.normalMap||l1.anisotropy>0),q1=!!i1.morphAttributes.position,s0=!!i1.morphAttributes.normal,p0=!!i1.morphAttributes.color,y0=$2;l1.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(y0=z.toneMapping);let f0=i1.morphAttributes.position||i1.morphAttributes.normal||i1.morphAttributes.color,g0=f0!==void 0?f0.length:0,W1=w.get(l1),b0=p.state.lights;if(P===!0&&(S===!0||_!==A)){let I0=_===A&&l1.id===L;w1.setState(l1,_,I0)}let n0=!1;l1.version===W1.__version?(W1.needsLights&&W1.lightsStateVersion!==b0.state.version||W1.outputColorSpace!==P1||e1.isBatchedMesh&&W1.batching===!1||!e1.isBatchedMesh&&W1.batching===!0||e1.isBatchedMesh&&W1.batchingColor===!0&&e1.colorTexture===null||e1.isBatchedMesh&&W1.batchingColor===!1&&e1.colorTexture!==null||e1.isInstancedMesh&&W1.instancing===!1||!e1.isInstancedMesh&&W1.instancing===!0||e1.isSkinnedMesh&&W1.skinning===!1||!e1.isSkinnedMesh&&W1.skinning===!0||e1.isInstancedMesh&&W1.instancingColor===!0&&e1.instanceColor===null||e1.isInstancedMesh&&W1.instancingColor===!1&&e1.instanceColor!==null||e1.isInstancedMesh&&W1.instancingMorph===!0&&e1.morphTexture===null||e1.isInstancedMesh&&W1.instancingMorph===!1&&e1.morphTexture!==null||W1.envMap!==Z1||l1.fog===!0&&W1.fog!==L1||W1.numClippingPlanes!==void 0&&(W1.numClippingPlanes!==w1.numPlanes||W1.numIntersection!==w1.numIntersection)||W1.vertexAlphas!==j1||W1.vertexTangents!==Y1||W1.morphTargets!==q1||W1.morphNormals!==s0||W1.morphColors!==p0||W1.toneMapping!==y0||W1.morphTargetsCount!==g0)&&(n0=!0):(n0=!0,W1.__version=l1.version);let Q0=W1.currentProgram;n0===!0&&(Q0=J5(l1,$,e1));let W3=!1,t2=!1,q4=!1,M0=Q0.getUniforms(),o2=W1.uniforms;if(J.useProgram(Q0.program)&&(W3=!0,t2=!0,q4=!0),l1.id!==L&&(L=l1.id,t2=!0),W3||A!==_){J.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),M0.setValue(T,"projectionMatrix",_.projectionMatrix),M0.setValue(T,"viewMatrix",_.matrixWorldInverse);let q0=M0.map.cameraPosition;q0!==void 0&&q0.setValue(T,t1.setFromMatrixPosition(_.matrixWorld)),Q.logarithmicDepthBuffer&&M0.setValue(T,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(l1.isMeshPhongMaterial||l1.isMeshToonMaterial||l1.isMeshLambertMaterial||l1.isMeshBasicMaterial||l1.isMeshStandardMaterial||l1.isShaderMaterial)&&M0.setValue(T,"isOrthographic",_.isOrthographicCamera===!0),A!==_&&(A=_,t2=!0,q4=!0)}if(e1.isSkinnedMesh){M0.setOptional(T,e1,"bindMatrix"),M0.setOptional(T,e1,"bindMatrixInverse");let I0=e1.skeleton;I0&&(I0.boneTexture===null&&I0.computeBoneTexture(),M0.setValue(T,"boneTexture",I0.boneTexture,O))}e1.isBatchedMesh&&(M0.setOptional(T,e1,"batchingTexture"),M0.setValue(T,"batchingTexture",e1._matricesTexture,O),M0.setOptional(T,e1,"batchingIdTexture"),M0.setValue(T,"batchingIdTexture",e1._indirectTexture,O),M0.setOptional(T,e1,"batchingColorTexture"),e1._colorsTexture!==null&&M0.setValue(T,"batchingColorTexture",e1._colorsTexture,O));let u2=i1.morphAttributes;if((u2.position!==void 0||u2.normal!==void 0||u2.color!==void 0)&&M1.update(e1,i1,Q0),(t2||W1.receiveShadow!==e1.receiveShadow)&&(W1.receiveShadow=e1.receiveShadow,M0.setValue(T,"receiveShadow",e1.receiveShadow)),l1.isMeshGouraudMaterial&&l1.envMap!==null&&(o2.envMap.value=Z1,o2.flipEnvMap.value=Z1.isCubeTexture&&Z1.isRenderTargetTexture===!1?-1:1),l1.isMeshStandardMaterial&&l1.envMap===null&&$.environment!==null&&(o2.envMapIntensity.value=$.environmentIntensity),t2&&(M0.setValue(T,"toneMappingExposure",z.toneMappingExposure),W1.needsLights&&bc(o2,q4),L1&&l1.fog===!0&&v1.refreshFogUniforms(o2,L1),v1.refreshMaterialUniforms(o2,l1,R,c1,p.state.transmissionRenderTarget[_.id]),L4.upload(T,vt(W1),o2,O)),l1.isShaderMaterial&&l1.uniformsNeedUpdate===!0&&(L4.upload(T,vt(W1),o2,O),l1.uniformsNeedUpdate=!1),l1.isSpriteMaterial&&M0.setValue(T,"center",e1.center),M0.setValue(T,"modelViewMatrix",e1.modelViewMatrix),M0.setValue(T,"normalMatrix",e1.normalMatrix),M0.setValue(T,"modelMatrix",e1.matrixWorld),l1.isShaderMaterial||l1.isRawShaderMaterial){let I0=l1.uniformsGroups;for(let q0=0,r8=I0.length;q0<r8;q0++){let y3=I0[q0];N1.update(y3,Q0),N1.bind(y3,Q0)}}return Q0}function bc(_,$){_.ambientLightColor.needsUpdate=$,_.lightProbe.needsUpdate=$,_.directionalLights.needsUpdate=$,_.directionalLightShadows.needsUpdate=$,_.pointLights.needsUpdate=$,_.pointLightShadows.needsUpdate=$,_.spotLights.needsUpdate=$,_.spotLightShadows.needsUpdate=$,_.rectAreaLights.needsUpdate=$,_.hemisphereLights.needsUpdate=$}function Mc(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(_,$,i1){let l1=w.get(_);l1.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,l1.__autoAllocateDepthBuffer===!1&&(l1.__useRenderToTexture=!1),w.get(_.texture).__webglTexture=$,w.get(_.depthTexture).__webglTexture=l1.__autoAllocateDepthBuffer?void 0:i1,l1.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,$){let i1=w.get(_);i1.__webglFramebuffer=$,i1.__useDefaultFramebuffer=$===void 0};let xc=T.createFramebuffer();this.setRenderTarget=function(_,$=0,i1=0){Z=_,H=$,k=i1;let l1=!0,e1=null,L1=!1,E1=!1;if(_){let Z1=w.get(_);if(Z1.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(T.FRAMEBUFFER,null),l1=!1;else if(Z1.__webglFramebuffer===void 0)O.setupRenderTarget(_);else if(Z1.__hasExternalTextures)O.rebindTextures(_,w.get(_.texture).__webglTexture,w.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let q1=_.depthTexture;if(Z1.__boundDepthTexture!==q1){if(q1!==null&&w.has(q1)&&(_.width!==q1.image.width||_.height!==q1.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(_)}}let j1=_.texture;(j1.isData3DTexture||j1.isDataArrayTexture||j1.isCompressedArrayTexture)&&(E1=!0);let Y1=w.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Y1[$])?e1=Y1[$][i1]:e1=Y1[$],L1=!0):_.samples>0&&O.useMultisampledRTT(_)===!1?e1=w.get(_).__webglMultisampledFramebuffer:Array.isArray(Y1)?e1=Y1[i1]:e1=Y1,D.copy(_.viewport),F.copy(_.scissor),B=_.scissorTest}else D.copy(x1).multiplyScalar(R).floor(),F.copy(S1).multiplyScalar(R).floor(),B=G1;if(i1!==0&&(e1=xc),J.bindFramebuffer(T.FRAMEBUFFER,e1)&&l1&&J.drawBuffers(_,e1),J.viewport(D),J.scissor(F),J.setScissorTest(B),L1){let Z1=w.get(_.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+$,Z1.__webglTexture,i1)}else if(E1){let Z1=$;for(let j1=0;j1<_.textures.length;j1++){let Y1=w.get(_.textures[j1]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+j1,Y1.__webglTexture,i1,Z1)}}else if(_!==null&&i1!==0){let Z1=w.get(_.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Z1.__webglTexture,i1)}L=-1},this.readRenderTargetPixels=function(_,$,i1,l1,e1,L1,E1,P1=0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Z1=w.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&E1!==void 0&&(Z1=Z1[E1]),Z1){J.bindFramebuffer(T.FRAMEBUFFER,Z1);try{let j1=_.textures[P1],Y1=j1.format,q1=j1.type;if(!Q.textureFormatReadable(Y1)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(q1)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=_.width-l1&&i1>=0&&i1<=_.height-e1&&(_.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+P1),T.readPixels($,i1,l1,e1,y1.convert(Y1),y1.convert(q1),L1))}finally{let j1=Z!==null?w.get(Z).__webglFramebuffer:null;J.bindFramebuffer(T.FRAMEBUFFER,j1)}}},this.readRenderTargetPixelsAsync=async function(_,$,i1,l1,e1,L1,E1,P1=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Z1=w.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&E1!==void 0&&(Z1=Z1[E1]),Z1)if($>=0&&$<=_.width-l1&&i1>=0&&i1<=_.height-e1){J.bindFramebuffer(T.FRAMEBUFFER,Z1);let j1=_.textures[P1],Y1=j1.format,q1=j1.type;if(!Q.textureFormatReadable(Y1))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(q1))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let s0=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,s0),T.bufferData(T.PIXEL_PACK_BUFFER,L1.byteLength,T.STREAM_READ),_.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+P1),T.readPixels($,i1,l1,e1,y1.convert(Y1),y1.convert(q1),0);let p0=Z!==null?w.get(Z).__webglFramebuffer:null;J.bindFramebuffer(T.FRAMEBUFFER,p0);let y0=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await ke(T,y0,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,s0),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,L1),T.deleteBuffer(s0),T.deleteSync(y0),L1}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,$=null,i1=0){let l1=Math.pow(2,-i1),e1=Math.floor(_.image.width*l1),L1=Math.floor(_.image.height*l1),E1=$!==null?$.x:0,P1=$!==null?$.y:0;O.setTexture2D(_,0),T.copyTexSubImage2D(T.TEXTURE_2D,i1,0,0,E1,P1,e1,L1),J.unbindTexture()};let wc=T.createFramebuffer(),yc=T.createFramebuffer();this.copyTextureToTexture=function(_,$,i1=null,l1=null,e1=0,L1=null){L1===null&&(e1!==0?(h4("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),L1=e1,e1=0):L1=0);let E1,P1,Z1,j1,Y1,q1,s0,p0,y0,f0=_.isCompressedTexture?_.mipmaps[L1]:_.image;if(i1!==null)E1=i1.max.x-i1.min.x,P1=i1.max.y-i1.min.y,Z1=i1.isBox3?i1.max.z-i1.min.z:1,j1=i1.min.x,Y1=i1.min.y,q1=i1.isBox3?i1.min.z:0;else{let u2=Math.pow(2,-e1);E1=Math.floor(f0.width*u2),P1=Math.floor(f0.height*u2),_.isDataArrayTexture?Z1=f0.depth:_.isData3DTexture?Z1=Math.floor(f0.depth*u2):Z1=1,j1=0,Y1=0,q1=0}l1!==null?(s0=l1.x,p0=l1.y,y0=l1.z):(s0=0,p0=0,y0=0);let g0=y1.convert($.format),W1=y1.convert($.type),b0;$.isData3DTexture?(O.setTexture3D($,0),b0=T.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(O.setTexture2DArray($,0),b0=T.TEXTURE_2D_ARRAY):(O.setTexture2D($,0),b0=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,$.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,$.unpackAlignment);let n0=T.getParameter(T.UNPACK_ROW_LENGTH),Q0=T.getParameter(T.UNPACK_IMAGE_HEIGHT),W3=T.getParameter(T.UNPACK_SKIP_PIXELS),t2=T.getParameter(T.UNPACK_SKIP_ROWS),q4=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,f0.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,f0.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,j1),T.pixelStorei(T.UNPACK_SKIP_ROWS,Y1),T.pixelStorei(T.UNPACK_SKIP_IMAGES,q1);let M0=_.isDataArrayTexture||_.isData3DTexture,o2=$.isDataArrayTexture||$.isData3DTexture;if(_.isDepthTexture){let u2=w.get(_),I0=w.get($),q0=w.get(u2.__renderTarget),r8=w.get(I0.__renderTarget);J.bindFramebuffer(T.READ_FRAMEBUFFER,q0.__webglFramebuffer),J.bindFramebuffer(T.DRAW_FRAMEBUFFER,r8.__webglFramebuffer);for(let y3=0;y3<Z1;y3++)M0&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,w.get(_).__webglTexture,e1,q1+y3),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,w.get($).__webglTexture,L1,y0+y3)),T.blitFramebuffer(j1,Y1,E1,P1,s0,p0,E1,P1,T.DEPTH_BUFFER_BIT,T.NEAREST);J.bindFramebuffer(T.READ_FRAMEBUFFER,null),J.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(e1!==0||_.isRenderTargetTexture||w.has(_)){let u2=w.get(_),I0=w.get($);J.bindFramebuffer(T.READ_FRAMEBUFFER,wc),J.bindFramebuffer(T.DRAW_FRAMEBUFFER,yc);for(let q0=0;q0<Z1;q0++)M0?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,u2.__webglTexture,e1,q1+q0):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,u2.__webglTexture,e1),o2?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,I0.__webglTexture,L1,y0+q0):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,I0.__webglTexture,L1),e1!==0?T.blitFramebuffer(j1,Y1,E1,P1,s0,p0,E1,P1,T.COLOR_BUFFER_BIT,T.NEAREST):o2?T.copyTexSubImage3D(b0,L1,s0,p0,y0+q0,j1,Y1,E1,P1):T.copyTexSubImage2D(b0,L1,s0,p0,j1,Y1,E1,P1);J.bindFramebuffer(T.READ_FRAMEBUFFER,null),J.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else o2?_.isDataTexture||_.isData3DTexture?T.texSubImage3D(b0,L1,s0,p0,y0,E1,P1,Z1,g0,W1,f0.data):$.isCompressedArrayTexture?T.compressedTexSubImage3D(b0,L1,s0,p0,y0,E1,P1,Z1,g0,f0.data):T.texSubImage3D(b0,L1,s0,p0,y0,E1,P1,Z1,g0,W1,f0):_.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,L1,s0,p0,E1,P1,g0,W1,f0.data):_.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,L1,s0,p0,f0.width,f0.height,g0,f0.data):T.texSubImage2D(T.TEXTURE_2D,L1,s0,p0,E1,P1,g0,W1,f0);T.pixelStorei(T.UNPACK_ROW_LENGTH,n0),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Q0),T.pixelStorei(T.UNPACK_SKIP_PIXELS,W3),T.pixelStorei(T.UNPACK_SKIP_ROWS,t2),T.pixelStorei(T.UNPACK_SKIP_IMAGES,q4),L1===0&&$.generateMipmaps&&T.generateMipmap(b0),J.unbindTexture()},this.initRenderTarget=function(_){w.get(_).__webglFramebuffer===void 0&&O.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?O.setTextureCube(_,0):_.isData3DTexture?O.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?O.setTexture2DArray(_,0):O.setTexture2D(_,0),J.unbindTexture()},this.resetState=function(){H=0,k=0,Z=null,J.reset(),z1.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return z2}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=r0._getDrawingBufferColorSpace(t),e.unpackColorSpace=r0._getUnpackColorSpace()}};var lh=L0,B5=class a extends Z3{constructor(t){super(t),this.defaultDPI=90,this.defaultUnit="px"}load(t,e,c,s){let i=this,l=new _5(i.manager);l.setPath(i.path),l.setRequestHeader(i.requestHeader),l.setWithCredentials(i.withCredentials),l.load(t,function(r){try{e(i.parse(r))}catch(n){s?s(n):console.error(n),i.manager.itemError(t)}},c,s)}parse(t){let e=this;function c(K,P){if(K.nodeType!==1)return;let S=z(K),C=!1,t1=null;switch(K.nodeName){case"svg":P=f(K,P);break;case"style":i(K);break;case"g":P=f(K,P);break;case"path":P=f(K,P),K.hasAttribute("d")&&(t1=s(K));break;case"rect":P=f(K,P),t1=n(K);break;case"polygon":P=f(K,P),t1=h(K);break;case"polyline":P=f(K,P),t1=o(K);break;case"circle":P=f(K,P),t1=u(K);break;case"ellipse":P=f(K,P),t1=m(K);break;case"line":P=f(K,P),t1=g(K);break;case"defs":C=!0;break;case"use":P=f(K,P);let u1=(K.getAttributeNS("http://www.w3.org/1999/xlink","href")||"").substring(1),f1=K.viewportElement.getElementById(u1);f1?c(f1,P):console.warn("SVGLoader: 'use node' references non-existent node id: "+u1);break;default:}t1&&(P.fill!==void 0&&P.fill!=="none"&&t1.color.setStyle(P.fill,lh),H(t1,x1),F.push(t1),t1.userData={node:K,style:P});let a1=K.childNodes;for(let W=0;W<a1.length;W++){let u1=a1[W];C&&u1.nodeName!=="style"&&u1.nodeName!=="defs"||c(u1,P)}S&&(I.pop(),I.length>0?x1.copy(I[I.length-1]):x1.identity())}function s(K){let P=new w2,S=new p1,C=new p1,t1=new p1,a1=!0,W=!1,u1=K.getAttribute("d");if(u1===""||u1==="none")return null;let f1=u1.match(/[a-df-z][^a-df-z]*/ig);for(let T=0,N=f1.length;T<N;T++){let G=f1[T],Q=G.charAt(0),J=G.slice(1).trim();a1===!0&&(W=!0,a1=!1);let M;switch(Q){case"M":M=v(J);for(let w=0,O=M.length;w<O;w+=2)S.x=M[w+0],S.y=M[w+1],C.x=S.x,C.y=S.y,w===0?P.moveTo(S.x,S.y):P.lineTo(S.x,S.y),w===0&&t1.copy(S);break;case"H":M=v(J);for(let w=0,O=M.length;w<O;w++)S.x=M[w],C.x=S.x,C.y=S.y,P.lineTo(S.x,S.y),w===0&&W===!0&&t1.copy(S);break;case"V":M=v(J);for(let w=0,O=M.length;w<O;w++)S.y=M[w],C.x=S.x,C.y=S.y,P.lineTo(S.x,S.y),w===0&&W===!0&&t1.copy(S);break;case"L":M=v(J);for(let w=0,O=M.length;w<O;w+=2)S.x=M[w+0],S.y=M[w+1],C.x=S.x,C.y=S.y,P.lineTo(S.x,S.y),w===0&&W===!0&&t1.copy(S);break;case"C":M=v(J);for(let w=0,O=M.length;w<O;w+=6)P.bezierCurveTo(M[w+0],M[w+1],M[w+2],M[w+3],M[w+4],M[w+5]),C.x=M[w+2],C.y=M[w+3],S.x=M[w+4],S.y=M[w+5],w===0&&W===!0&&t1.copy(S);break;case"S":M=v(J);for(let w=0,O=M.length;w<O;w+=4)P.bezierCurveTo(d(S.x,C.x),d(S.y,C.y),M[w+0],M[w+1],M[w+2],M[w+3]),C.x=M[w+0],C.y=M[w+1],S.x=M[w+2],S.y=M[w+3],w===0&&W===!0&&t1.copy(S);break;case"Q":M=v(J);for(let w=0,O=M.length;w<O;w+=4)P.quadraticCurveTo(M[w+0],M[w+1],M[w+2],M[w+3]),C.x=M[w+0],C.y=M[w+1],S.x=M[w+2],S.y=M[w+3],w===0&&W===!0&&t1.copy(S);break;case"T":M=v(J);for(let w=0,O=M.length;w<O;w+=2){let m1=d(S.x,C.x),b1=d(S.y,C.y);P.quadraticCurveTo(m1,b1,M[w+0],M[w+1]),C.x=m1,C.y=b1,S.x=M[w+0],S.y=M[w+1],w===0&&W===!0&&t1.copy(S)}break;case"A":M=v(J,[3,4],7);for(let w=0,O=M.length;w<O;w+=7){if(M[w+5]==S.x&&M[w+6]==S.y)continue;let m1=S.clone();S.x=M[w+5],S.y=M[w+6],C.x=S.x,C.y=S.y,l(P,M[w],M[w+1],M[w+2],M[w+3],M[w+4],m1,S),w===0&&W===!0&&t1.copy(S)}break;case"m":M=v(J);for(let w=0,O=M.length;w<O;w+=2)S.x+=M[w+0],S.y+=M[w+1],C.x=S.x,C.y=S.y,w===0?P.moveTo(S.x,S.y):P.lineTo(S.x,S.y),w===0&&t1.copy(S);break;case"h":M=v(J);for(let w=0,O=M.length;w<O;w++)S.x+=M[w],C.x=S.x,C.y=S.y,P.lineTo(S.x,S.y),w===0&&W===!0&&t1.copy(S);break;case"v":M=v(J);for(let w=0,O=M.length;w<O;w++)S.y+=M[w],C.x=S.x,C.y=S.y,P.lineTo(S.x,S.y),w===0&&W===!0&&t1.copy(S);break;case"l":M=v(J);for(let w=0,O=M.length;w<O;w+=2)S.x+=M[w+0],S.y+=M[w+1],C.x=S.x,C.y=S.y,P.lineTo(S.x,S.y),w===0&&W===!0&&t1.copy(S);break;case"c":M=v(J);for(let w=0,O=M.length;w<O;w+=6)P.bezierCurveTo(S.x+M[w+0],S.y+M[w+1],S.x+M[w+2],S.y+M[w+3],S.x+M[w+4],S.y+M[w+5]),C.x=S.x+M[w+2],C.y=S.y+M[w+3],S.x+=M[w+4],S.y+=M[w+5],w===0&&W===!0&&t1.copy(S);break;case"s":M=v(J);for(let w=0,O=M.length;w<O;w+=4)P.bezierCurveTo(d(S.x,C.x),d(S.y,C.y),S.x+M[w+0],S.y+M[w+1],S.x+M[w+2],S.y+M[w+3]),C.x=S.x+M[w+0],C.y=S.y+M[w+1],S.x+=M[w+2],S.y+=M[w+3],w===0&&W===!0&&t1.copy(S);break;case"q":M=v(J);for(let w=0,O=M.length;w<O;w+=4)P.quadraticCurveTo(S.x+M[w+0],S.y+M[w+1],S.x+M[w+2],S.y+M[w+3]),C.x=S.x+M[w+0],C.y=S.y+M[w+1],S.x+=M[w+2],S.y+=M[w+3],w===0&&W===!0&&t1.copy(S);break;case"t":M=v(J);for(let w=0,O=M.length;w<O;w+=2){let m1=d(S.x,C.x),b1=d(S.y,C.y);P.quadraticCurveTo(m1,b1,S.x+M[w+0],S.y+M[w+1]),C.x=m1,C.y=b1,S.x=S.x+M[w+0],S.y=S.y+M[w+1],w===0&&W===!0&&t1.copy(S)}break;case"a":M=v(J,[3,4],7);for(let w=0,O=M.length;w<O;w+=7){if(M[w+5]==0&&M[w+6]==0)continue;let m1=S.clone();S.x+=M[w+5],S.y+=M[w+6],C.x=S.x,C.y=S.y,l(P,M[w],M[w+1],M[w+2],M[w+3],M[w+4],m1,S),w===0&&W===!0&&t1.copy(S)}break;case"Z":case"z":P.currentPath.autoClose=!0,P.currentPath.curves.length>0&&(S.copy(t1),P.currentPath.currentPoint.copy(S),a1=!0);break;default:console.warn(G)}W=!1}return P}function i(K){if(!(!K.sheet||!K.sheet.cssRules||!K.sheet.cssRules.length))for(let P=0;P<K.sheet.cssRules.length;P++){let S=K.sheet.cssRules[P];if(S.type!==1)continue;let C=S.selectorText.split(/,/gm).filter(Boolean).map(t1=>t1.trim());for(let t1=0;t1<C.length;t1++){let a1=Object.fromEntries(Object.entries(S.style).filter(([,W])=>W!==""));B[C[t1]]=Object.assign(B[C[t1]]||{},a1)}}}function l(K,P,S,C,t1,a1,W,u1){if(P==0||S==0){K.lineTo(u1.x,u1.y);return}C=C*Math.PI/180,P=Math.abs(P),S=Math.abs(S);let f1=(W.x-u1.x)/2,T=(W.y-u1.y)/2,N=Math.cos(C)*f1+Math.sin(C)*T,G=-Math.sin(C)*f1+Math.cos(C)*T,Q=P*P,J=S*S,M=N*N,w=G*G,O=M/Q+w/J;if(O>1){let w1=Math.sqrt(O);P=w1*P,S=w1*S,Q=P*P,J=S*S}let m1=Q*w+J*M,b1=(Q*J-m1)/m1,V=Math.sqrt(Math.max(0,b1));t1===a1&&(V=-V);let x=V*P*G/S,q=-V*S*N/P,s1=Math.cos(C)*x-Math.sin(C)*q+(W.x+u1.x)/2,v1=Math.sin(C)*x+Math.cos(C)*q+(W.y+u1.y)/2,r1=r(1,0,(N-x)/P,(G-q)/S),k1=r((N-x)/P,(G-q)/S,(-N-x)/P,(-G-q)/S)%(Math.PI*2);K.currentPath.absellipse(s1,v1,P,S,r1,r1+k1,a1===0,C)}function r(K,P,S,C){let t1=K*S+P*C,a1=Math.sqrt(K*K+P*P)*Math.sqrt(S*S+C*C),W=Math.acos(Math.max(-1,Math.min(1,t1/a1)));return K*C-P*S<0&&(W=-W),W}function n(K){let P=b(K.getAttribute("x")||0),S=b(K.getAttribute("y")||0),C=b(K.getAttribute("rx")||K.getAttribute("ry")||0),t1=b(K.getAttribute("ry")||K.getAttribute("rx")||0),a1=b(K.getAttribute("width")),W=b(K.getAttribute("height")),u1=1-.551915024494,f1=new w2;return f1.moveTo(P+C,S),f1.lineTo(P+a1-C,S),(C!==0||t1!==0)&&f1.bezierCurveTo(P+a1-C*u1,S,P+a1,S+t1*u1,P+a1,S+t1),f1.lineTo(P+a1,S+W-t1),(C!==0||t1!==0)&&f1.bezierCurveTo(P+a1,S+W-t1*u1,P+a1-C*u1,S+W,P+a1-C,S+W),f1.lineTo(P+C,S+W),(C!==0||t1!==0)&&f1.bezierCurveTo(P+C*u1,S+W,P,S+W-t1*u1,P,S+W-t1),f1.lineTo(P,S+t1),(C!==0||t1!==0)&&f1.bezierCurveTo(P,S+t1*u1,P+C*u1,S,P+C,S),f1}function h(K){function P(a1,W,u1){let f1=b(W),T=b(u1);t1===0?C.moveTo(f1,T):C.lineTo(f1,T),t1++}let S=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,C=new w2,t1=0;return K.getAttribute("points").replace(S,P),C.currentPath.autoClose=!0,C}function o(K){function P(a1,W,u1){let f1=b(W),T=b(u1);t1===0?C.moveTo(f1,T):C.lineTo(f1,T),t1++}let S=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,C=new w2,t1=0;return K.getAttribute("points").replace(S,P),C.currentPath.autoClose=!1,C}function u(K){let P=b(K.getAttribute("cx")||0),S=b(K.getAttribute("cy")||0),C=b(K.getAttribute("r")||0),t1=new V2;t1.absarc(P,S,C,0,Math.PI*2);let a1=new w2;return a1.subPaths.push(t1),a1}function m(K){let P=b(K.getAttribute("cx")||0),S=b(K.getAttribute("cy")||0),C=b(K.getAttribute("rx")||0),t1=b(K.getAttribute("ry")||0),a1=new V2;a1.absellipse(P,S,C,t1,0,Math.PI*2);let W=new w2;return W.subPaths.push(a1),W}function g(K){let P=b(K.getAttribute("x1")||0),S=b(K.getAttribute("y1")||0),C=b(K.getAttribute("x2")||0),t1=b(K.getAttribute("y2")||0),a1=new w2;return a1.moveTo(P,S),a1.lineTo(C,t1),a1.currentPath.autoClose=!1,a1}function f(K,P){P=Object.assign({},P);let S={};if(K.hasAttribute("class")){let W=K.getAttribute("class").split(/\s/).filter(Boolean).map(u1=>u1.trim());for(let u1=0;u1<W.length;u1++)S=Object.assign(S,B["."+W[u1]])}K.hasAttribute("id")&&(S=Object.assign(S,B["#"+K.getAttribute("id")]));function C(W,u1,f1){f1===void 0&&(f1=function(N){return N.startsWith("url")&&console.warn("SVGLoader: url access in attributes is not implemented."),N}),K.hasAttribute(W)&&(P[u1]=f1(K.getAttribute(W))),S[W]&&(P[u1]=f1(S[W])),K.style&&K.style[W]!==""&&(P[u1]=f1(K.style[W]))}function t1(W){return Math.max(0,Math.min(1,b(W)))}function a1(W){return Math.max(0,b(W))}return C("fill","fill"),C("fill-opacity","fillOpacity",t1),C("fill-rule","fillRule"),C("opacity","opacity",t1),C("stroke","stroke"),C("stroke-opacity","strokeOpacity",t1),C("stroke-width","strokeWidth",a1),C("stroke-linejoin","strokeLineJoin"),C("stroke-linecap","strokeLineCap"),C("stroke-miterlimit","strokeMiterLimit",a1),C("visibility","visibility"),P}function d(K,P){return K-(P-K)}function v(K,P,S){if(typeof K!="string")throw new TypeError("Invalid input: "+typeof K);let C={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},t1=0,a1=1,W=2,u1=3,f1=t1,T=!0,N="",G="",Q=[];function J(m1,b1,V){let x=new SyntaxError('Unexpected character "'+m1+'" at index '+b1+".");throw x.partial=V,x}function M(){N!==""&&(G===""?Q.push(Number(N)):Q.push(Number(N)*Math.pow(10,Number(G)))),N="",G=""}let w,O=K.length;for(let m1=0;m1<O;m1++){if(w=K[m1],Array.isArray(P)&&P.includes(Q.length%S)&&C.FLAGS.test(w)){f1=a1,N=w,M();continue}if(f1===t1){if(C.WHITESPACE.test(w))continue;if(C.DIGIT.test(w)||C.SIGN.test(w)){f1=a1,N=w;continue}if(C.POINT.test(w)){f1=W,N=w;continue}C.COMMA.test(w)&&(T&&J(w,m1,Q),T=!0)}if(f1===a1){if(C.DIGIT.test(w)){N+=w;continue}if(C.POINT.test(w)){N+=w,f1=W;continue}if(C.EXP.test(w)){f1=u1;continue}C.SIGN.test(w)&&N.length===1&&C.SIGN.test(N[0])&&J(w,m1,Q)}if(f1===W){if(C.DIGIT.test(w)){N+=w;continue}if(C.EXP.test(w)){f1=u1;continue}C.POINT.test(w)&&N[N.length-1]==="."&&J(w,m1,Q)}if(f1===u1){if(C.DIGIT.test(w)){G+=w;continue}if(C.SIGN.test(w)){if(G===""){G+=w;continue}G.length===1&&C.SIGN.test(G)&&J(w,m1,Q)}}C.WHITESPACE.test(w)?(M(),f1=t1,T=!1):C.COMMA.test(w)?(M(),f1=t1,T=!0):C.SIGN.test(w)?(M(),f1=a1,N=w):C.POINT.test(w)?(M(),f1=W,N=w):J(w,m1,Q)}return M(),Q}let p=["mm","cm","in","pt","pc","px"],y={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function b(K){let P="px";if(typeof K=="string"||K instanceof String)for(let C=0,t1=p.length;C<t1;C++){let a1=p[C];if(K.endsWith(a1)){P=a1,K=K.substring(0,K.length-a1.length);break}}let S;return P==="px"&&e.defaultUnit!=="px"?S=y.in[e.defaultUnit]/e.defaultDPI:(S=y[P][e.defaultUnit],S<0&&(S=y[P].in*e.defaultDPI)),S*parseFloat(K)}function z(K){if(!(K.hasAttribute("transform")||K.nodeName==="use"&&(K.hasAttribute("x")||K.hasAttribute("y"))))return null;let P=E(K);return I.length>0&&P.premultiply(I[I.length-1]),x1.copy(P),I.push(P),P}function E(K){let P=new X1,S=X;if(K.nodeName==="use"&&(K.hasAttribute("x")||K.hasAttribute("y"))){let C=b(K.getAttribute("x")),t1=b(K.getAttribute("y"));P.translate(C,t1)}if(K.hasAttribute("transform")){let C=K.getAttribute("transform").split(")");for(let t1=C.length-1;t1>=0;t1--){let a1=C[t1].trim();if(a1==="")continue;let W=a1.indexOf("("),u1=a1.length;if(W>0&&W<u1){let f1=a1.slice(0,W),T=v(a1.slice(W+1));switch(S.identity(),f1){case"translate":if(T.length>=1){let N=T[0],G=0;T.length>=2&&(G=T[1]),S.translate(N,G)}break;case"rotate":if(T.length>=1){let N=0,G=0,Q=0;N=T[0]*Math.PI/180,T.length>=3&&(G=T[1],Q=T[2]),Y.makeTranslation(-G,-Q),c1.makeRotation(N),R.multiplyMatrices(c1,Y),Y.makeTranslation(G,Q),S.multiplyMatrices(Y,R)}break;case"scale":if(T.length>=1){let N=T[0],G=N;T.length>=2&&(G=T[1]),S.scale(N,G)}break;case"skewX":T.length===1&&S.set(1,Math.tan(T[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":T.length===1&&S.set(1,0,0,Math.tan(T[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":T.length===6&&S.set(T[0],T[2],T[4],T[1],T[3],T[5],0,0,1);break}}P.premultiply(S)}}return P}function H(K,P){function S(W){g1.set(W.x,W.y,1).applyMatrix3(P),W.set(g1.x,g1.y)}function C(W){let u1=W.xRadius,f1=W.yRadius,T=Math.cos(W.aRotation),N=Math.sin(W.aRotation),G=new j(u1*T,u1*N,0),Q=new j(-f1*N,f1*T,0),J=G.applyMatrix3(P),M=Q.applyMatrix3(P),w=X.set(J.x,M.x,0,J.y,M.y,0,0,0,1),O=Y.copy(w).invert(),V=c1.copy(O).transpose().multiply(O).elements,x=D(V[0],V[1],V[4]),q=Math.sqrt(x.rt1),s1=Math.sqrt(x.rt2);if(W.xRadius=1/q,W.yRadius=1/s1,W.aRotation=Math.atan2(x.sn,x.cs),!((W.aEndAngle-W.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let r1=Y.set(q,0,0,0,s1,0,0,0,1),k1=c1.set(x.cs,x.sn,0,-x.sn,x.cs,0,0,0,1),w1=r1.multiply(k1).multiply(w),T1=F1=>{let{x:M1,y:h1}=new j(Math.cos(F1),Math.sin(F1),0).applyMatrix3(w1);return Math.atan2(h1,M1)};W.aStartAngle=T1(W.aStartAngle),W.aEndAngle=T1(W.aEndAngle),k(P)&&(W.aClockwise=!W.aClockwise)}}function t1(W){let u1=L(P),f1=A(P);W.xRadius*=u1,W.yRadius*=f1;let T=u1>Number.EPSILON?Math.atan2(P.elements[1],P.elements[0]):Math.atan2(-P.elements[3],P.elements[4]);W.aRotation+=T,k(P)&&(W.aStartAngle*=-1,W.aEndAngle*=-1,W.aClockwise=!W.aClockwise)}let a1=K.subPaths;for(let W=0,u1=a1.length;W<u1;W++){let T=a1[W].curves;for(let N=0;N<T.length;N++){let G=T[N];G.isLineCurve?(S(G.v1),S(G.v2)):G.isCubicBezierCurve?(S(G.v0),S(G.v1),S(G.v2),S(G.v3)):G.isQuadraticBezierCurve?(S(G.v0),S(G.v1),S(G.v2)):G.isEllipseCurve&&(o1.set(G.aX,G.aY),S(o1),G.aX=o1.x,G.aY=o1.y,Z(P)?C(G):t1(G))}}}function k(K){let P=K.elements;return P[0]*P[4]-P[1]*P[3]<0}function Z(K){let P=K.elements,S=P[0]*P[3]+P[1]*P[4];if(S===0)return!1;let C=L(K),t1=A(K);return Math.abs(S/(C*t1))>Number.EPSILON}function L(K){let P=K.elements;return Math.sqrt(P[0]*P[0]+P[1]*P[1])}function A(K){let P=K.elements;return Math.sqrt(P[3]*P[3]+P[4]*P[4])}function D(K,P,S){let C,t1,a1,W,u1,f1=K+S,T=K-S,N=Math.sqrt(T*T+4*P*P);return f1>0?(C=.5*(f1+N),u1=1/C,t1=K*u1*S-P*u1*P):f1<0?t1=.5*(f1-N):(C=.5*N,t1=-.5*N),T>0?a1=T+N:a1=T-N,Math.abs(a1)>2*Math.abs(P)?(u1=-2*P/a1,W=1/Math.sqrt(1+u1*u1),a1=u1*W):Math.abs(P)===0?(a1=1,W=0):(u1=-.5*a1/P,a1=1/Math.sqrt(1+u1*u1),W=u1*a1),T>0&&(u1=a1,a1=-W,W=u1),{rt1:C,rt2:t1,cs:a1,sn:W}}let F=[],B={},I=[],X=new X1,Y=new X1,c1=new X1,R=new X1,o1=new p1,g1=new j,x1=new X1,S1=new DOMParser().parseFromString(t,"image/svg+xml");return c(S1.documentElement,{fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:F,xml:S1.documentElement}}static createShapes(t){let c={ORIGIN:0,DESTINATION:1,BETWEEN:2,LEFT:3,RIGHT:4,BEHIND:5,BEYOND:6},s={loc:c.ORIGIN,t:0};function i(d,v,p,y){let b=d.x,z=v.x,E=p.x,H=y.x,k=d.y,Z=v.y,L=p.y,A=y.y,D=(H-E)*(k-L)-(A-L)*(b-E),F=(z-b)*(k-L)-(Z-k)*(b-E),B=(A-L)*(z-b)-(H-E)*(Z-k),I=D/B,X=F/B;if(B===0&&D!==0||I<=0||I>=1||X<0||X>1)return null;if(D===0&&B===0){for(let Y=0;Y<2;Y++)if(l(Y===0?p:y,d,v),s.loc==c.ORIGIN){let c1=Y===0?p:y;return{x:c1.x,y:c1.y,t:s.t}}else if(s.loc==c.BETWEEN){let c1=+(b+s.t*(z-b)).toPrecision(10),R=+(k+s.t*(Z-k)).toPrecision(10);return{x:c1,y:R,t:s.t}}return null}else{for(let R=0;R<2;R++)if(l(R===0?p:y,d,v),s.loc==c.ORIGIN){let o1=R===0?p:y;return{x:o1.x,y:o1.y,t:s.t}}let Y=+(b+I*(z-b)).toPrecision(10),c1=+(k+I*(Z-k)).toPrecision(10);return{x:Y,y:c1,t:I}}}function l(d,v,p){let y=p.x-v.x,b=p.y-v.y,z=d.x-v.x,E=d.y-v.y,H=y*E-z*b;if(d.x===v.x&&d.y===v.y){s.loc=c.ORIGIN,s.t=0;return}if(d.x===p.x&&d.y===p.y){s.loc=c.DESTINATION,s.t=1;return}if(H<-Number.EPSILON){s.loc=c.LEFT;return}if(H>Number.EPSILON){s.loc=c.RIGHT;return}if(y*z<0||b*E<0){s.loc=c.BEHIND;return}if(Math.sqrt(y*y+b*b)<Math.sqrt(z*z+E*E)){s.loc=c.BEYOND;return}let k;y!==0?k=z/y:k=E/b,s.loc=c.BETWEEN,s.t=k}function r(d,v){let p=[],y=[];for(let b=1;b<d.length;b++){let z=d[b-1],E=d[b];for(let H=1;H<v.length;H++){let k=v[H-1],Z=v[H],L=i(z,E,k,Z);L!==null&&p.find(A=>A.t<=L.t+Number.EPSILON&&A.t>=L.t-Number.EPSILON)===void 0&&(p.push(L),y.push(new p1(L.x,L.y)))}}return y}function n(d,v,p){let y=new p1;v.getCenter(y);let b=[];return p.forEach(z=>{z.boundingBox.containsPoint(y)&&r(d,z.points).forEach(H=>{b.push({identifier:z.identifier,isCW:z.isCW,point:H})})}),b.sort((z,E)=>z.point.x-E.point.x),b}function h(d,v,p,y,b){(b==null||b==="")&&(b="nonzero");let z=new p1;d.boundingBox.getCenter(z);let E=[new p1(p,z.y),new p1(y,z.y)],H=n(E,d.boundingBox,v);H.sort((F,B)=>F.point.x-B.point.x);let k=[],Z=[];H.forEach(F=>{F.identifier===d.identifier?k.push(F):Z.push(F)});let L=k[0].point.x,A=[],D=0;for(;D<Z.length&&Z[D].point.x<L;)A.length>0&&A[A.length-1]===Z[D].identifier?A.pop():A.push(Z[D].identifier),D++;if(A.push(d.identifier),b==="evenodd"){let F=A.length%2===0,B=A[A.length-2];return{identifier:d.identifier,isHole:F,for:B}}else if(b==="nonzero"){let F=!0,B=null,I=null;for(let X=0;X<A.length;X++){let Y=A[X];F?(I=v[Y].isCW,F=!1,B=Y):I!==v[Y].isCW&&(I=v[Y].isCW,F=!0)}return{identifier:d.identifier,isHole:F,for:B}}else console.warn('fill-rule: "'+b+'" is currently not implemented.')}let o=999999999,u=-999999999,m=t.subPaths.map(d=>{let v=d.getPoints(),p=-999999999,y=999999999,b=-999999999,z=999999999;for(let E=0;E<v.length;E++){let H=v[E];H.y>p&&(p=H.y),H.y<y&&(y=H.y),H.x>b&&(b=H.x),H.x<z&&(z=H.x)}return u<=b&&(u=b+1),o>=z&&(o=z-1),{curves:d.curves,points:v,isCW:c2.isClockWise(v),identifier:-1,boundingBox:new E5(new p1(z,y),new p1(b,p))}});m=m.filter(d=>d.points.length>1);for(let d=0;d<m.length;d++)m[d].identifier=d;let g=m.map(d=>h(d,m,o,u,t.userData?t.userData.style.fillRule:void 0)),f=[];return m.forEach(d=>{if(!g[d.identifier].isHole){let p=new p2;p.curves=d.curves,g.filter(b=>b.isHole&&b.for===d.identifier).forEach(b=>{let z=m[b.identifier],E=new V2;E.curves=z.curves,p.holes.push(E)}),f.push(p)}}),f}static getStrokeStyle(t,e,c,s,i){return t=t!==void 0?t:1,e=e!==void 0?e:"#000",c=c!==void 0?c:"miter",s=s!==void 0?s:"butt",i=i!==void 0?i:4,{strokeColor:e,strokeWidth:t,strokeLineJoin:c,strokeLineCap:s,strokeMiterLimit:i}}static pointsToStroke(t,e,c,s){let i=[],l=[],r=[];if(a.pointsToStrokeWithBuffers(t,e,c,s,i,l,r)===0)return null;let n=new E0;return n.setAttribute("position",new i0(i,3)),n.setAttribute("normal",new i0(l,3)),n.setAttribute("uv",new i0(r,2)),n}static pointsToStrokeWithBuffers(t,e,c,s,i,l,r,n){let h=new p1,o=new p1,u=new p1,m=new p1,g=new p1,f=new p1,d=new p1,v=new p1,p=new p1,y=new p1,b=new p1,z=new p1,E=new p1,H=new p1,k=new p1,Z=new p1,L=new p1;c=c!==void 0?c:12,s=s!==void 0?s:.001,n=n!==void 0?n:0,t=T(t);let A=t.length;if(A<2)return 0;let D=t[0].equals(t[A-1]),F,B=t[0],I,X=e.strokeWidth/2,Y=1/(A-1),c1=0,R,o1,g1,x1,S1=!1,G1=0,K=n*3,P=n*2;S(t[0],t[1],h).multiplyScalar(X),v.copy(t[0]).sub(h),p.copy(t[0]).add(h),y.copy(v),b.copy(p);for(let N=1;N<A;N++){F=t[N],N===A-1?D?I=t[1]:I=void 0:I=t[N+1];let G=h;if(S(B,F,G),u.copy(G).multiplyScalar(X),z.copy(F).sub(u),E.copy(F).add(u),R=c1+Y,o1=!1,I!==void 0){S(F,I,o),u.copy(o).multiplyScalar(X),H.copy(F).sub(u),k.copy(F).add(u),g1=!0,u.subVectors(I,B),G.dot(u)<0&&(g1=!1),N===1&&(S1=g1),u.subVectors(I,F),u.normalize();let Q=Math.abs(G.dot(u));if(Q>Number.EPSILON){let J=X/Q;u.multiplyScalar(-J),m.subVectors(F,B),g.copy(m).setLength(J).add(u),Z.copy(g).negate();let M=g.length(),w=m.length();m.divideScalar(w),f.subVectors(I,F);let O=f.length();switch(f.divideScalar(O),m.dot(Z)<w&&f.dot(Z)<O&&(o1=!0),L.copy(g).add(F),Z.add(F),x1=!1,o1?g1?(k.copy(Z),E.copy(Z)):(H.copy(Z),z.copy(Z)):a1(),e.strokeLineJoin){case"bevel":W(g1,o1,R);break;case"round":u1(g1,o1),g1?t1(F,z,H,R,0):t1(F,k,E,R,1);break;case"miter":case"miter-clip":default:let m1=X*e.strokeMiterLimit/M;if(m1<1)if(e.strokeLineJoin!=="miter-clip"){W(g1,o1,R);break}else u1(g1,o1),g1?(f.subVectors(L,z).multiplyScalar(m1).add(z),d.subVectors(L,H).multiplyScalar(m1).add(H),C(z,R,0),C(f,R,0),C(F,R,.5),C(F,R,.5),C(f,R,0),C(d,R,0),C(F,R,.5),C(d,R,0),C(H,R,0)):(f.subVectors(L,E).multiplyScalar(m1).add(E),d.subVectors(L,k).multiplyScalar(m1).add(k),C(E,R,1),C(f,R,1),C(F,R,.5),C(F,R,.5),C(f,R,1),C(d,R,1),C(F,R,.5),C(d,R,1),C(k,R,1));else o1?(g1?(C(p,c1,1),C(v,c1,0),C(L,R,0),C(p,c1,1),C(L,R,0),C(Z,R,1)):(C(p,c1,1),C(v,c1,0),C(L,R,1),C(v,c1,0),C(Z,R,0),C(L,R,1)),g1?H.copy(L):k.copy(L)):g1?(C(z,R,0),C(L,R,0),C(F,R,.5),C(F,R,.5),C(L,R,0),C(H,R,0)):(C(E,R,1),C(L,R,1),C(F,R,.5),C(F,R,.5),C(L,R,1),C(k,R,1)),x1=!0;break}}else a1()}else a1();!D&&N===A-1&&f1(t[0],y,b,g1,!0,c1),c1=R,B=F,v.copy(H),p.copy(k)}if(!D)f1(F,z,E,g1,!1,R);else if(o1&&i){let N=L,G=Z;S1!==g1&&(N=Z,G=L),g1?(x1||S1)&&(G.toArray(i,0),G.toArray(i,9),x1&&N.toArray(i,3)):(x1||!S1)&&(G.toArray(i,3),G.toArray(i,9),x1&&N.toArray(i,0))}return G1;function S(N,G,Q){return Q.subVectors(G,N),Q.set(-Q.y,Q.x).normalize()}function C(N,G,Q){i&&(i[K]=N.x,i[K+1]=N.y,i[K+2]=0,l&&(l[K]=0,l[K+1]=0,l[K+2]=1),K+=3,r&&(r[P]=G,r[P+1]=Q,P+=2)),G1+=3}function t1(N,G,Q,J,M){h.copy(G).sub(N).normalize(),o.copy(Q).sub(N).normalize();let w=Math.PI,O=h.dot(o);Math.abs(O)<1&&(w=Math.abs(Math.acos(O))),w/=c,u.copy(G);for(let m1=0,b1=c-1;m1<b1;m1++)m.copy(u).rotateAround(N,w),C(u,J,M),C(m,J,M),C(N,J,.5),u.copy(m);C(m,J,M),C(Q,J,M),C(N,J,.5)}function a1(){C(p,c1,1),C(v,c1,0),C(z,R,0),C(p,c1,1),C(z,R,0),C(E,R,1)}function W(N,G,Q){G?N?(C(p,c1,1),C(v,c1,0),C(z,R,0),C(p,c1,1),C(z,R,0),C(Z,R,1),C(z,Q,0),C(H,Q,0),C(Z,Q,.5)):(C(p,c1,1),C(v,c1,0),C(E,R,1),C(v,c1,0),C(Z,R,0),C(E,R,1),C(E,Q,1),C(Z,Q,0),C(k,Q,1)):N?(C(z,Q,0),C(H,Q,0),C(F,Q,.5)):(C(E,Q,1),C(k,Q,0),C(F,Q,.5))}function u1(N,G){G&&(N?(C(p,c1,1),C(v,c1,0),C(z,R,0),C(p,c1,1),C(z,R,0),C(Z,R,1),C(z,c1,0),C(F,R,.5),C(Z,R,1),C(F,R,.5),C(H,c1,0),C(Z,R,1)):(C(p,c1,1),C(v,c1,0),C(E,R,1),C(v,c1,0),C(Z,R,0),C(E,R,1),C(E,c1,1),C(Z,R,0),C(F,R,.5),C(F,R,.5),C(Z,R,0),C(k,c1,1)))}function f1(N,G,Q,J,M,w){switch(e.strokeLineCap){case"round":M?t1(N,Q,G,w,.5):t1(N,G,Q,w,.5);break;case"square":if(M)h.subVectors(G,N),o.set(h.y,-h.x),u.addVectors(h,o).add(N),m.subVectors(o,h).add(N),J?(u.toArray(i,3),m.toArray(i,0),m.toArray(i,9)):(u.toArray(i,3),r[7]===1?m.toArray(i,9):u.toArray(i,9),m.toArray(i,0));else{h.subVectors(Q,N),o.set(h.y,-h.x),u.addVectors(h,o).add(N),m.subVectors(o,h).add(N);let O=i.length;J?(u.toArray(i,O-3),m.toArray(i,O-6),m.toArray(i,O-12)):(m.toArray(i,O-6),u.toArray(i,O-3),m.toArray(i,O-12))}break;case"butt":default:break}}function T(N){let G=!1;for(let J=1,M=N.length-1;J<M;J++)if(N[J].distanceTo(N[J+1])<s){G=!0;break}if(!G)return N;let Q=[];Q.push(N[0]);for(let J=1,M=N.length-1;J<M;J++)N[J].distanceTo(N[J+1])>=s&&Q.push(N[J]);return Q.push(N[N.length-1]),Q}}};var H4='<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>',V4='</title><path d="',E4='"/></svg>';var ga={title:"Apple",slug:"apple",get svg(){return H4+"Apple"+V4+this.path+E4},path:"M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701",source:"https://www.apple.com",hex:"000000"};var va={title:"Fairphone",slug:"fairphone",get svg(){return H4+"Fairphone"+V4+this.path+E4},path:"M3.25 12.358c.124-.306.25-.612.38-.918.058.306.12.613.185.918H3.25zm.129-1.943a46.426 46.426 0 0 0-1.396 3.151h.649a.234.234 0 0 0 .216-.154c.05-.137.102-.273.155-.41h.957l.103.411a.2.2 0 0 0 .195.155h.667a38.402 38.402 0 0 1-.752-3.152l-.794-.001zm1.935 3.152h.784c.062-1.044.17-2.089.321-3.134h-.783a36.666 36.666 0 0 0-.322 3.134m3.23-2.018c-.029.25-.201.407-.467.407h-.388c.028-.273.06-.546.094-.819h.384c.262 0 .41.134.378.402v.009m.793-.04c0-.008.002-.016.003-.023.037-.318-.026-.56-.172-.734-.17-.206-.461-.318-.871-.318H6.882c-.035.234-.067.468-.096.703h.218c-.103.81-.178 1.62-.226 2.43h.78c.02-.323.043-.646.07-.97h.278c.128.285.26.57.394.856a.2.2 0 0 0 .183.115h.756a53.18 53.18 0 0 1-.542-1.137 1.11 1.11 0 0 0 .64-.922m2.093.062c-.031.264-.212.43-.487.43h-.274c.03-.293.062-.572.099-.865h.27c.283 0 .427.134.393.42l-.001.014m-.257-1.137H9.866c-.033.23-.066.473-.096.703h.217a36.478 36.478 0 0 0-.224 2.432h.78c.018-.303.04-.606.065-.909h.3c.669-.009 1.225-.367 1.31-1.12l.002-.017c.083-.703-.326-1.088-1.046-1.088m3.032 1.19h-.866c.044-.396.096-.793.154-1.19h-.784a36.105 36.105 0 0 0-.32 3.134h.784c.023-.403.053-.806.09-1.209h.867c-.037.403-.067.806-.09 1.21h.788a36.75 36.75 0 0 1 .321-3.135h-.789c-.058.397-.11.794-.154 1.19m6.068.386a52.412 52.412 0 0 1-.847-1.631l-.718.12a36.018 36.018 0 0 0-.312 3.07h.773c.031-.547.076-1.095.133-1.642.278.516.566 1.032.865 1.548a.188.188 0 0 0 .163.094h.59a36.75 36.75 0 0 1 .32-3.134h-.772c-.076.526-.142 1.051-.196 1.576M.941 11.713c.02-.185.042-.37.066-.556h1.427c.031-.24.064-.482.1-.724H.104c-.036.242-.069.483-.1.725h.218A35.93 35.93 0 0 0 0 13.568h.784c.023-.386.052-.773.087-1.16h.845a.247.247 0 0 0 .236-.221c.016-.158.032-.315.05-.473H.94zm21.461 1.147c.015-.18.03-.359.047-.538h.859a.247.247 0 0 0 .237-.221c.014-.149.03-.297.047-.446h-1.075c.02-.172.04-.343.062-.515h1.324c.03-.235.063-.471.097-.707h-2.317c-.035.236-.067.471-.097.707h.218a35.363 35.363 0 0 0-.225 2.427h2.119c.013-.236.03-.471.048-.707h-1.344zm-5.079-.795-.005.049c-.054.542-.293.782-.66.782-.36 0-.59-.332-.535-.874 0-.016.003-.033.005-.049.056-.542.349-.869.71-.869a.46.46 0 0 1 .408.225l-.11.106c.093.15.217.357.188.63m.414-1.202.108-.105c-.212-.243-.52-.383-.903-.383-.818 0-1.52.658-1.616 1.593l-.007.068c-.095.94.463 1.59 1.286 1.59.822 0 1.419-.572 1.513-1.508l.007-.067a1.545 1.545 0 0 0-.388-1.188",source:"https://www.fairphone.com",hex:"4495D1"};var da={title:"Google",slug:"google",get svg(){return H4+"Google"+V4+this.path+E4},path:"M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z",source:"https://partnermarketinghub.withgoogle.com",hex:"4285F4",guidelines:"https://about.google/brand-resource-center/brand-elements/"};var fa={title:"OnePlus",slug:"oneplus",get svg(){return H4+"OnePlus"+V4+this.path+E4},path:"M0 3.74V24h20.26V12.428h-2.256v9.317H2.254V5.995h9.318V3.742zM18.004 0v3.74h-3.758v2.256h3.758v3.758h2.255V5.996H24V3.74h-3.758V0zm-6.45 18.756V8.862H9.562c0 .682-.228 1.189-.577 1.504-.367.297-.91.437-1.556.437h-.245v1.625h2.133v6.31h2.237z",source:"https://www.oneplus.com/ca_en/brand/asset",hex:"F5010C"};var za={title:"Samsung",slug:"samsung",get svg(){return H4+"Samsung"+V4+this.path+E4},path:"M19.8166 10.2808l.0459 2.6934h-.023l-.7793-2.6934h-1.2837v3.3925h.8481l-.0458-2.785h.023l.8366 2.785h1.2264v-3.3925zm-16.149 0l-.6418 3.427h.9284l.4699-3.1175h.0229l.4585 3.1174h.9169l-.6304-3.4269zm5.1805 0l-.424 2.6132h-.023l-.424-2.6132H6.5788l-.0688 3.427h.8596l.023-3.0832h.0114l.573 3.0831h.8711l.5731-3.083h.023l.0228 3.083h.8596l-.0802-3.4269zm-7.2664 2.4527c.0343.0802.0229.1949.0114.2522-.0229.1146-.1031.2292-.3324.2292-.2177 0-.3438-.126-.3438-.3095v-.3323H0v.2636c0 .7679.6074.9971 1.2493.9971.6189 0 1.1346-.2178 1.2149-.7794.0458-.298.0114-.4928 0-.5616-.1605-.722-1.467-.9283-1.5588-1.3295-.0114-.0688-.0114-.1375 0-.1834.023-.1146.1032-.2292.3095-.2292.2063 0 .321.126.321.3095v.2063h.8595v-.2407c0-.745-.6762-.8596-1.1576-.8596-.6074 0-1.1117.2063-1.2034.7564-.023.149-.0344.2866.0114.4585.1376.7106 1.364.9169 1.5358 1.3524m11.152 0c.0343.0803.0228.1834.0114.2522-.023.1146-.1032.2292-.3324.2292-.2178 0-.3438-.126-.3438-.3095v-.3323h-.917v.2636c0 .7564.596.9857 1.2379.9857.6189 0 1.1232-.2063 1.2034-.7794.0459-.298.0115-.4814 0-.5616-.1375-.7106-1.4327-.9284-1.5243-1.318-.0115-.0688-.0115-.1376 0-.1835.0229-.1146.1031-.2292.3094-.2292.1948 0 .321.126.321.3095v.2063h.848v-.2407c0-.745-.6647-.8596-1.146-.8596-.6075 0-1.1004.1948-1.192.7564-.023.149-.023.2866.0114.4585.1376.7106 1.341.9054 1.513 1.3524m2.8882.4585c.2407 0 .3094-.1605.3323-.2522.0115-.0343.0115-.0917.0115-.126v-2.533h.871v2.4642c0 .0688 0 .1948-.0114.2292-.0573.6419-.5616.8482-1.192.8482-.6303 0-1.1346-.2063-1.192-.8482 0-.0344-.0114-.1604-.0114-.2292v-2.4642h.871v2.533c0 .0458 0 .0916.0115.126 0 .0917.0688.2522.3095.2522m7.1518-.0344c.2522 0 .3324-.1605.3553-.2522.0115-.0343.0115-.0917.0115-.126v-.4929h-.3553v-.5043H24v.917c0 .0687 0 .1145-.0115.2292-.0573.6303-.596.8481-1.2034.8481-.6075 0-1.1461-.2178-1.2034-.8481-.0115-.1147-.0115-.1605-.0115-.2293v-1.444c0-.0574.0115-.172.0115-.2293.0802-.6419.596-.8482 1.2034-.8482s1.1347.2063 1.2034.8482c.0115.1031.0115.2292.0115.2292v.1146h-.8596v-.1948s0-.0803-.0115-.1261c-.0114-.0802-.0802-.2521-.3438-.2521-.2521 0-.321.1604-.3438.2521-.0115.0458-.0115.1032-.0115.1605v1.5702c0 .0458 0 .0916.0115.126 0 .0917.0917.2522.3323.2522",source:"https://www.samsung.com/us/about-us/brand-identity/logo/",hex:"1428A0",guidelines:"https://www.samsung.com/us/about-us/brand-identity/logo/"};var ba={title:"Xiaomi",slug:"xiaomi",get svg(){return H4+"Xiaomi"+V4+this.path+E4},path:"M12 0C8.016 0 4.756.255 2.493 2.516.23 4.776 0 8.033 0 12.012c0 3.98.23 7.235 2.494 9.497C4.757 23.77 8.017 24 12 24c3.983 0 7.243-.23 9.506-2.491C23.77 19.247 24 15.99 24 12.012c0-3.984-.233-7.243-2.502-9.504C19.234.252 15.978 0 12 0zM4.906 7.405h5.624c1.47 0 3.007.068 3.764.827.746.746.827 2.233.83 3.676v4.54a.15.15 0 0 1-.152.147h-1.947a.15.15 0 0 1-.152-.148V11.83c-.002-.806-.048-1.634-.464-2.051-.358-.36-1.026-.441-1.72-.458H7.158a.15.15 0 0 0-.151.147v6.98a.15.15 0 0 1-.152.148H4.906a.15.15 0 0 1-.15-.148V7.554a.15.15 0 0 1 .15-.149zm12.131 0h1.949a.15.15 0 0 1 .15.15v8.892a.15.15 0 0 1-.15.148h-1.949a.15.15 0 0 1-.151-.148V7.554a.15.15 0 0 1 .151-.149zM8.92 10.948h2.046c.083 0 .15.066.15.147v5.352a.15.15 0 0 1-.15.148H8.92a.15.15 0 0 1-.152-.148v-5.352a.15.15 0 0 1 .152-.147Z",source:"https://www.mi.com/global",hex:"FF6900"};function t3(a,t,e,c=2,s=18){let i=Math.min(e*(1+(c-2)*.32),a/2,t/2),l=[],r=[[a/2-i,t/2-i,0],[-a/2+i,t/2-i,1],[-a/2+i,-t/2+i,2],[a/2-i,-t/2+i,3]],n=(h,o)=>Math.sign(h)*Math.abs(h)**o;for(let[h,o,u]of r)for(let m=0;m<=s;m++){let g=m/s*(Math.PI/2),f=Math.cos(g),d=Math.sin(g),v=n(f,2-2/c),p=n(d,2-2/c);f=n(f,2/c),d=n(d,2/c);for(let b=0;b<u;b++)[f,d]=[-d,f],[v,p]=[-p,v];let y=Math.hypot(v,p)||1;l.push({x:h+i*f,y:o+i*d,nx:v/y,ny:p/y})}return l}function Z2(a,t,e,c,s=6){let i=[];for(let l=0;l<=s;l++){let r=l/s*(Math.PI/2);i.push([a+(e-a)*(1-Math.cos(r)),t+(c-t)*Math.sin(r)])}return i}function T0(a,t,{cap:e,floor:c,w:s=1,h:i=1,from:l=0,to:r=1}={}){let n=[],h=[],o=[],u=[],m=a.length,g=l!==0||r!==1,f=Math.floor(l*m),d=Math.floor(r*m),v=g?Array.from({length:d-f+1},(z,E)=>a[(f+E)%m]):[...a,a[0]],p=(z,E,H,k,Z)=>{let L=z.x-z.nx*E,A=z.y-z.ny*E;n.push(L,A,H),h.push(z.nx*k,z.ny*k,Z),o.push(L/s+.5,A/i+.5)};for(let z of t){let E=n.length/3;z.forEach(([k,Z],L)=>{let A=z[Math.max(0,L-1)],D=z[Math.min(z.length-1,L+1)],F=D[0]-A[0],B=D[1]-A[1],I=Math.hypot(F,B)||1;for(let X of v)p(X,k,Z,B/I,F/I)});let H=v.length;for(let k=0;k<z.length-1;k++)for(let Z=0;Z<H-1;Z++){let L=E+k*H+Z;u.push(L,L+1,L+H,L+1,L+H+1,L+H)}}let y=(z,E,H)=>{let k=n.length/3;n.push(0,0,E),h.push(0,0,H),o.push(.5,.5);for(let Z of v)p(Z,z,E,0,H);for(let Z=1;Z<v.length;Z++)H>0?u.push(k,k+Z,k+Z+1):u.push(k,k+Z+1,k+Z)};e&&y(e[0],e[1],1),c&&y(c[0],c[1],-1);let b=new E0;return b.setAttribute("position",new i0(n,3)),b.setAttribute("normal",new i0(h,3)),b.setAttribute("uv",new i0(o,2)),b.setIndex(u),b}function C0(a,t,e,c,{n:s=2,soft:i=.3,seg:l=8}={}){let r=Math.min(i,c),n=t3(a,t,Math.max(e,.01),s,l);return T0(n,[[[0,0],[0,c-r]],Z2(0,c-r,r,c,5)],{cap:[r,c],w:a,h:t})}function I5(a,t,e,c=.25){let s=t3(a*2,a*2,a,2,16),i=a-t,l=Math.min(c,i/2);return T0(s,[[[0,0],[0,e-l]],Z2(0,e-l,l,e,5),[[l,e],[i-l*.5,e]],[[i-l*.5,e],[i,e-l*.5],[i,0]]])}function F9(a,t=0){let e=new x2(0,a,48,8),c=e.attributes.position,s=e.attributes.normal,i=new j;for(let l=0;l<c.count;l++)i.set(c.getX(l)/a*.5,c.getY(l)/a*.5,1).normalize(),s.setXYZ(l,i.x,i.y,i.z);return e.translate(0,0,t)}var J0=(a,t=0)=>new d5(a,48).translate(0,0,t);function H0(a,t,e,{srgb:c=!0}={}){let s=document.createElement("canvas");s.width=a,s.height=t,e(s.getContext("2d"),a,t);let i=new p5(s);return c&&(i.colorSpace=L0),i.anisotropy=8,i}var Z9=a=>a-3.4-(a-14)*.012,D9=a=>2.5+(a-6.2)*1.0742,ya={s25:{top:(a,t)=>[Z9(a),t+.7],mid:(a,t)=>[Z9(a),51.7+(t-51)*.869],bot:(a,t)=>[Z9(a)+.35,t-10],code:"S931",cell:"EB-BS931ABY",typical:"4000 mAh, 15.52 Wh",rated:"3885 mAh, 15.07 Wh"},s25plus:{top:(a,t)=>[D9(a),13.1+(t-12)*1.046],mid:(a,t)=>[D9(a),53.9+(t-51)*.982],bot:(a,t)=>[D9(a)+.7,t+1.5],code:"S936",cell:"EB-BS936ABY",typical:"4900 mAh, 19.02 Wh",rated:"4755 mAh, 18.45 Wh"}},J1,R1,e3=(a,t)=>t<51?J1.top(a,t):t>132.5?J1.bot(a,t):J1.mid(a,t),R9={};function rh(a){J1=ya[a],J1.any=e3,R1=R9[a]??(R9[a]=nh())}function Ca(a,t){J1=ya[a];let e=(h,o,u,m,g)=>{let[f,d]=J1[h](o,u);return{x:f,y:d,w:m,h:g}},c=t[1],s=c.r*2,[,i]=J1.mid(0,57),[,l]=J1.mid(0,131),[r]=J1.mid(7.6,0),[n]=J1.mid(71.2,0);return{camera:{x:c.x,y:c.y,w:s,h:t[2].y-t[0].y+s},soc:e("top",48.3,32.8,17,17),memory:e("top",36.7,39.7,6.2,8.4),modem:e("top",64.1,37,7,12),battery:{x:(r+n)/2,y:(i+l)/2,w:n-r,h:l-i},port:e("bot",38.2,152.3,9.4,6.4),speaker:e("bot",17.5,148,23.6,12.4),boards:[],subboard:e("bot",51,143.4,42,20.6)}}function o0(a,t,e){let c=J1[e],s=a.map(l=>[...c(l[0],l[1]),l[2]??t]),i=[];return s.forEach(([l,r,n],h)=>{let o=s[(h+s.length-1)%s.length],u=s[(h+1)%s.length],m=Math.hypot(o[0]-l,o[1]-r),g=Math.hypot(u[0]-l,u[1]-r),f=Math.min(n,m*.48,g*.48);if(f<.05){i.push([l,r]);return}let d=[l+(o[0]-l)/m*f,r+(o[1]-r)/m*f],v=[l+(u[0]-l)/g*f,r+(u[1]-r)/g*f];for(let p=0;p<=5;p++){let y=p/5,b=1-y;i.push([b*b*d[0]+2*b*y*l+y*y*v[0],b*b*d[1]+2*b*y*r+y*y*v[1]])}}),i}var k4=(a,t,e,c)=>[[a,t],[e,t],[e,c],[a,c]],Ma=(a,t,e,c,s)=>[[a+s,t],[e-s,t],[e,t+s],[e,c-s],[e-s,c],[a+s,c],[a,c-s],[a,t+s]];function xa(a,t){let e=i=>new k3(i.map(([l,r])=>new j(...e3(l,r),0)),!1,"centripetal").getPoints(i.length*7).map(l=>[l.x,l.y]),c=e(a),s=e(t);return Object.assign([...c,...[...s].reverse()],{L:c,R:s})}function wa(a,t){let e=new k3(a.map(([l,r])=>new j(...e3(l,r),0)),!1,"centripetal"),c=a.length*7,s=[],i=[];for(let l=0;l<=c;l++){let r=e.getPoint(l/c),n=e.getTangent(l/c);s.push([r.x-n.y*t/2,r.y+n.x*t/2]),i.push([r.x+n.y*t/2,r.y-n.x*t/2])}return[...s,...i.reverse()]}var nh=()=>({plastic:o0([[17,3.6],[34.6,3.5],[35.2,3],[43.6,3],[64.6,3.2],[65.2,4],[68,5],[69.4,7.6],[71,9],[71,15.4],[69.6,15.8],[70,16.9],[72,17.1],[72.2,29.4],[68.1,29.4],[67.8,24.1],[63.6,24],[63.2,22.7],[60.5,23.4],[58.6,22.8],[58,20.9],[50.7,20.8],[49,20.3],[37.2,20.3],[36.9,19.4],[35.3,19.6],[34.6,22.6],[32.9,23.9],[30.9,24.3],[30.3,27.1],[25.3,27.1],[24.9,19],[24.7,16],[23.9,9.4],[23.2,7.9],[19,7.6],[17.6,5.6]],.7,"top"),plate:o0([[46.2,7.4],[47.3,6.8],[48.6,5.6],[52.2,5.6],[53.5,6.6],[59,6.9],[63.6,6.8],[63.9,9.6],[65.4,11],[65.4,14.6],[65.1,17.7],[57,17.1],[47,17.1],[47,10.5],[46.2,10.2]],.45,"top"),sensor:o0(k4(27.1,8.8,33.4,15.3),1.6,"top"),flash:o0([[29.2,17.5],[33,17.5],[33.2,18.6],[31.7,22.3],[30.9,22.7],[28.9,22.7],[27.6,21.7],[27.6,19.2]],.25,"top"),ultra:o0([[10.5,7.3],[13,6.6],[17.2,6.6],[18.8,7.7],[21.9,8.2],[22.1,8.7],[23.6,8.8],[23.5,14.5],[21.9,14.8],[20.4,16.2],[18,17.5,1.5],[15,17.4,1.5],[12.4,16,1.2],[10.4,15]],.45,"top"),bridge:o0([[9,15.5],[11.6,15.4],[14,17],[17,17.8],[20.6,15.6],[22.8,15.9],[23,18.8],[24,19.3],[24.4,34.6],[23,35.6],[8.6,36],[8.4,22.4],[8.9,20.4]],.5,"top"),main:o0(k4(9.3,21,23.3,35.1),.9,"top"),tele:o0([[7.8,36.7],[21.4,36.4],[21.7,39],[22,40.5],[22.8,41.8],[22.9,45],[25.3,46],[25.4,48.8],[21.5,49.6],[20.6,50.8],[10,51],[9.3,46],[9.3,40.2],[7.7,40],[7.1,37.8]],.45,"top"),teleBox:o0(k4(10,39.2,20.7,49.7),.8,"top"),board:o0([[24.6,8],[34,8],[36,20],[68.4,20.5],[68.6,29.4],[71.3,29.6],[71.3,34],[68,35],[67.8,42.6],[71.7,43.2],[71.7,48.2],[70.5,49.8],[48.6,49.9],[47.7,47.7],[46.1,46.8],[44.5,47.7],[43.7,49.9],[26.2,49.8],[25,45],[24.8,30]],.5,"top"),can:o0([[37.3,21.7],[50,21.7],[50.4,25],[51.2,25.9],[58.2,25.9],[59,27],[59.2,29.6],[60.3,30.4],[60.4,38],[59.3,40.3],[59,43.3],[58,44.3],[51.2,44.3],[50.6,44.7],[35,44.6],[34,43.8],[33.8,38],[32.9,36],[32.8,32],[33.6,31],[35,30.4],[35.6,26],[37,23.8]],.55,"top"),clip:o0([[67.9,35.2],[71.6,35],[71.6,39.2],[70.2,39.2],[70,37.4],[67.8,37.2]],.3,"top"),fold:o0([[44.2,45.5],[48.6,45.5],[49,49.8],[48,49.8],[47.4,47.6],[46.1,47],[44.9,47.6],[44.2,49.8],[43.2,49.8]],.5,"top"),battery:o0(k4(6.9,51.6,71.9,131.9),1.6,"mid"),subboard:o0([[35.3,133.2],[60.5,133.2],[62.8,134],[63,136],[64.5,137.5],[66.5,137.3],[67,136.6],[71.2,136.5],[71.9,139],[71.9,145.3],[68,145.3],[67.4,147],[67.8,149.5],[66.5,150.7],[61,151.5],[60,153.9],[48.8,153.9],[47.7,152.6],[43.2,152],[33.4,152],[32,152.6],[30,151],[29.6,145],[30.5,143.5],[34,143],[35.6,142.8]],.7,"bot"),panelBoard:o0([[10.2,134],[25.4,134],[25.4,146],[8.2,146],[8.2,141.5],[10,139.6]],.7,"bot"),film:o0([[25.6,137],[29.9,137],[29.8,140],[27.4,142.6],[26.6,146],[25.6,146]],.6,"bot"),bracket:o0([[63,133.1],[68.4,133],[71.2,135.2],[71.1,136.4],[66.9,136.5],[66.2,137.2],[64.5,137.4],[63.2,136]],.4,"bot"),usb:o0(k4(33.7,149,42.6,155.8),.9,"bot"),box:o0([[5.6,143],[7,141.6],[28,141.6],[29.4,143],[29.3,153],[27.8,154.3],[9.4,154.3],[5.6,150.4]],.9,"bot"),boxPlate:o0([[8.6,142.4],[22.6,142.4],[23.2,144.2],[27,144.2],[27,147.4],[24.4,148],[23.6,151],[21,153.4],[10.6,153.4],[8.6,151.4]],.7,"bot"),flexA:xa([[31,45],[31,48],[31,53],[29,56.5],[25,60],[23,64.5],[22.6,71],[22.5,87],[20.5,98],[16,110],[13.6,118],[13,126],[13,141]],[[42.5,45],[42.5,48],[42.5,55.5],[41.4,61],[38,64.5],[34.8,67.4],[33.9,72],[33.8,85],[32,95],[28,106],[25.2,116],[24.6,126],[24.8,141]]),flexB:xa([[50.5,46.4],[50.5,54.5],[48.6,58],[48,63],[47.7,84],[46,92],[41.6,103],[39,112],[38.7,120],[39.5,124.5],[40.6,128],[40.5,138.2]],[[64,46.4],[64,58],[63.8,72],[63.6,85],[62.4,92],[58.8,101],[55.6,109],[54.8,118],[54.6,128],[54.6,138.2]]),flexC:wa([[66.3,44.4],[66.4,50],[67.6,58],[68,72],[67.8,86],[66,97],[62.2,108],[59.4,118],[58.2,128],[58,139]],2.9),orange:wa([[28.4,35],[27.6,38],[27,41.4],[26.8,45],[25.4,48.6],[22.6,50.9],[18.6,52.4],[14,53.4],[9.4,54]],2.9),tape:o0([[25.4,35.5],[29.2,33.2],[29.8,33.5],[29.7,36],[28.8,37.6],[25.5,38.4]],.3,"top"),orangeR1:o0([[60,24.7],[62.8,24.5],[63.9,25.6],[67.6,25.7],[67.6,28.2],[63.9,28.2],[62.8,28.7],[59.8,28.5]],.4,"top"),orangeR2:o0([[63.6,30.1],[69.7,30.3],[69.6,33.7],[66.8,33.7],[66.5,34.2],[63.4,34.2]],.3,"top")}),T4=(a,t,e,c,s,i=.4)=>o0(k4(a,t,e,c),i,s),Aa=[[27.7,29,30,33.8,"top"],[28.2,37.8,32.6,40,"top"],[65.3,43.8,67.2,48,"top"],[31.2,45.9,42.6,48.2,"top"],[50.7,46.1,61.9,48.3,"top"],[41.6,135.6,53.8,137.9,"bot"],[56.8,135,59.2,139.6,"bot"],[11.5,137.8,23.7,140.5,"bot"]],hh=[[31.6,25.4,34.7,28.7,"top","#24262a",.7],[59.6,39.7,62.4,41.9,"top","#a7a5a4",.7],[51.3,21.9,53,24.1,"top","#c3a58c",.7],[54,22.5,55,23.9,"top","#8fb4e0",.6],[60.8,36.2,62,38.1,"top","#e4e2dc",.7],[30,42.1,31.6,43.1,"top","#2a2c30",.6],[56.9,24.4,58.3,25.4,"top","#c8b49c",.5],[60.9,30.4,62,31.8,"top","#26282c",.5],[60.9,32.4,62,34,"top","#26282c",.5],[53,143.3,55.8,146.3,"bot","#1f2125",.8],[44.5,147.7,47.1,151.4,"bot","#d9b14f",.9],[30.9,147.7,32.2,149.4,"bot","#25272b",.6],[50,149.4,51.2,151,"bot","#25272b",.6],[56,148.4,57.6,150.2,"bot","#25272b",.6],[61.6,147,62.9,148.8,"bot","#25272b",.6],[66.2,140,67.8,141.2,"bot","#25272b",.6],[48.9,152.2,52,153.8,"bot","#c9c4bb",1.4],[52.8,152.2,56,153.8,"bot","#c9c4bb",1.4],[56.3,152.2,59.3,153.8,"bot","#c9c4bb",1.4],[63.4,149.8,66.4,151.2,"bot","#c9c4bb",1.4]],N5=["#cdb9a0","#a98d6c"],W7=["#c4b097","#2a2c30","#d9d6cf","#8a6a4c"],M3=["#dcdad4","#c9c6bf"],U0=["#9dbde6","#dcdad4"],oh=[[32.4,24.7,34.6,24.8,5,1,"top",.6,M3],[35.1,24,35.3,29.2,1,9,"top",.6,W7],[31,29.4,34.4,29.9,4,2,"top",.7,W7],[55.4,22.3,58,24.4,5,4,"top",.62,U0],[51.8,25,55.4,25,5,1,"top",.6,M3],[25.4,28,26.8,34,3,9,"top",.6,N5],[30.8,33.4,32.2,36.8,2,5,"top",.6,U0],[28.4,41,29.4,47,2,9,"top",.6,M3],[32.4,43.4,33.3,44.4,2,1,"top",1,N5],[62.8,30.2,63,34,1,5,"top",.6,U0],[62.4,34.7,64.8,37.2,4,5,"top",.6,U0],[63.7,38,65,42.6,3,9,"top",.55,M3],[59.8,42.8,62.5,45.5,6,6,"top",.42,M3],[65.9,36.6,66.6,37.4,1,1,"top",1.3,N5],[33,45.2,39.6,45.2,11,1,"top",.6,W7],[41,45.1,42.6,45.5,3,2,"top",.5,M3],[50.2,45.3,57.6,45.3,12,1,"top",.55,M3],[31.2,48.8,38.4,49.3,11,2,"top",.55,W7],[54,48.9,60.6,48.9,9,1,"top",.6,M3],[63,46.4,63.2,48,1,4,"top",.5,U0],[37.9,138,37.9,138.8,1,1,"bot",1,["#6d4a34"]],[40,140.2,43.4,140.4,3,1,"bot",.9,["#6d4a34"]],[38,141.2,41.8,142.6,3,1,"bot",1.9,["#e8d9c0"]],[34.4,144.6,40,144.8,2,1,"bot",1.8,["#e8d9c0"]],[49.4,139.2,50.9,142.2,4,5,"bot",.5,N5],[53.4,141.6,55.8,142.7,5,2,"bot",.7,N5],[51.2,145,51.3,146.4,1,1,"bot",1.7,["#d8c6b4"]],[49.2,143.8,49.4,147.2,1,5,"bot",.6,U0],[56.6,144,56.9,146,1,4,"bot",.6,U0],[51.6,143,52,144.4,1,3,"bot",.6,U0],[65.4,138.8,65.6,139.8,1,1,"bot",1.7,["#d8b29c"]],[63.4,138.6,64.4,139.8,2,3,"bot",.5,U0],[67.4,138.4,68.6,141.6,2,5,"bot",.55,U0],[52,149.4,52.5,151,1,4,"bot",.55,U0],[58.3,148.4,58.4,150,1,3,"bot",.55,U0],[60.7,146.8,60.9,148.8,1,4,"bot",.55,U0],[63.5,146.6,63.7,148.8,1,4,"bot",.55,U0],[32.9,147.8,33,149.2,1,3,"bot",.6,U0]],uh=[[20.3,6,"top",2.75,1],[46.1,4.8,"top",2.75,1],[66.7,6.3,"top",2.75,1],[35.7,14.1,"top",2.75,1],[44.3,14.1,"top",2.75,1],[60.4,20.7,"top",2.75,0],[26.8,24.2,"top",2.75,0],[10.1,17,"top",2.35,1],[8.8,38.3,"top",1.75,1],[23.8,38.1,"top",1.4,0],[23.6,47.4,"top",1.75,0],[46.1,48.8,"top",.9,0],[68.7,36,"top",1.6,1],[69.3,41.3,"top",.5,0],[31.4,145.4,"bot",.75,1],[44.8,145.4,"bot",.75,1],[6,135.7,"bot",.4,0],[32.9,135.2,"bot",.4,0],[64.1,134.1,"bot",1.1,1],[66.4,134.1,"bot",1.1,1],[69.7,147.6,"bot",.5,0],[30,153.1,"bot",.5,0],[7.4,143.7,"bot",2.7,1],[27.6,152.5,"bot",2.7,1]],j7=a=>()=>(a=a*16807%2147483647)/2147483647,mh='"Geist Variable", sans-serif';function ph(a,t){let e=s=>{a.beginPath(),s.forEach(([i,l],r)=>r?a.lineTo(i,l):a.moveTo(i,l)),a.closePath()},c={g:a,path:e,fill(s,i){e(s),a.fillStyle=i,a.fill()},line(s,i,l){e(s),a.strokeStyle=i,a.lineWidth=l,a.stroke()},clip(s,i){a.save(),e(s),a.clip(),i(),a.restore()},box(s,i,l,r,n,h,o=0){c.fill(T4(s,i,l,r,n,o),h)},dot(s,i,l,r,n){let[h,o]=J1[r](s,i);a.beginPath(),a.arc(h,o,l,0,7),a.fillStyle=n,a.fill()},ring(s,i,l,r,n,h){let[o,u]=J1[r](s,i);a.beginPath(),a.arc(o,u,l,0,7),a.strokeStyle=n,a.lineWidth=h,a.stroke()},text(s,i,l,r,n,h,{rot:o=0,weight:u=500,align:m="center",max:g}={}){let[f,d]=J1[n](i,l);a.save(),a.translate(f,d),a.rotate(o),a.scale(1/t,1/t),a.font=`${u} ${r*t}px ${mh}`,a.textAlign=m,a.textBaseline="middle",a.fillStyle=h,a.fillText(s,0,0,g?g*t:void 0),a.restore()},grad(s,i,l,r,n){let h=a.createLinearGradient(s,i,l,r);return n.forEach(([o,u])=>h.addColorStop(o,u)),h},brush(s,i,l,r,n=5){let h=j7(n);c.clip(s,()=>{for(let o=i;o<l;o+=.09)a.fillStyle=h()>.5?`rgba(255,255,255,${h()*r})`:`rgba(60,45,25,${h()*r})`,a.fillRect(o,0,.09,150)})},matrix(s,i,l,r,n,h,o){let u=j7(o),[m,g]=J1[r](s,i),f=l/n;a.fillStyle=h;for(let d=0;d<n;d++)for(let v=0;v<n;v++)(d===0||v===n-1||(d===n-1||v===0)&&(d+v)%2||d&&v&&d<n-1&&v<n-1&&u()>.5)&&a.fillRect(m+d*f,g+v*f,f*1.03,f*1.03)}};return c}var gh="#b7ab9c";function vh(a,t){let{g:e}=a,c=j7(23);e.fillStyle="#3f4349",e.fillRect(0,0,80,150),a.fill(o0([[6.6,14],[9,5],[16,3],[35,2.9],[65,2.9],[71.4,7],[72.4,15],[72.4,51],[6.6,51]],1.2,"top"),"#1a1c1f");{let[l,r]=J1.mid(6.5,51),[n]=J1.mid(72.4,51);e.fillStyle="#16181b",e.fillRect(l,r-1,n-l,72)}a.fill(o0([[5,133],[72,133],[72.2,149],[67,151.4],[61,153.6],[43,153.4],[30,154.4],[27,149],[10,149.6],[5,146]],1.2,"bot"),"#15171a");for(let[l,r]of[[25.2,26.6],[27.2,33.8],[34.1,35.7],[40,44.9]])a.box(6.5,l,7.7,r,"top","#8f8f8d",.2);a.box(6.6,46.2,7.7,48.8,"top","#d8792a",.3),a.fill(R1.board,"#17598e");let s=(l,r,n,h,o,u,m,g,f)=>a.clip(l,()=>{e.lineWidth=.09,e.lineCap="round";for(let d=0;d<f;d++){let[v,p]=J1[u](r+Math.round(c()*(h-r)*2)/2,n+Math.round(c()*(o-n)*2)/2),y=1+Math.floor(c()*3),b=Math.floor(c()*4)*(Math.PI/2);for(let z=0;z<y;z++){e.strokeStyle=c()>.4?m:g,e.beginPath(),e.moveTo(v+z*.22,p+z*.22);let E=1+c()*3,H=1+c()*4,k=[v+Math.cos(b)*E+z*.22,p+Math.sin(b)*E+z*.22];e.lineTo(...k),e.lineTo(k[0]+Math.cos(b+Math.PI/4)*H,k[1]+Math.sin(b+Math.PI/4)*H),e.stroke()}c()>.55&&(e.fillStyle=c()>.5?"rgba(206,170,96,.85)":m,e.beginPath(),e.arc(v,p,.13,0,7),e.fill())}});s(R1.board,24,20,72,50,"top","rgba(74,146,196,.55)","rgba(8,40,72,.6)",240),a.clip(R1.board,()=>a.box(68.6,43,72,50,"top","#0e5558",.4));for(let[l,r]of[[41,49.2],[41.8,49.2],[42.5,49.2],[50.6,45.3],[51.3,45.3],[59.6,49.2]])a.dot(l,r,.27,"top","#c9a04b");a.box(26.6,28.2,28,28.6,"top","#c9a04b"),a.box(30.8,31,31.1,32.8,"top","#c9a04b"),a.box(66,39.3,67.3,42.4,"top","#b98f3c",.3),a.box(25,28.4,25.9,29.6,"top","#d1ab69",.1),a.text("BE",66.4,29,.6,"top","#c9a04b"),a.text("B2",66.4,29.7,.6,"top","#c9a04b"),a.fill(R1.fold,"#c0933a"),a.line(R1.fold,"rgba(255,228,160,.8)",.12),a.fill(R1.can,"#b5ab9a"),a.brush(R1.can,25,60,.13),a.line(R1.can,"rgba(255,252,240,.85)",.5),a.line(R1.can,"rgba(88,74,54,.55)",.16),a.box(33.7,35.6,39.7,43.7,"top","#d5b106",.15),a.box(50.7,26.3,52.8,28.4,"top","#cfae0c",.1),a.dot(51.8,27.3,.37,"top","#15130d");for(let[l,r]of[[46.7,22.7],[46.9,24.6],[48.9,30.2]])a.dot(l,r,.37,"top","#15130d");for(let[l,r,n]of[[47.7,23.7,0],[48.3,28.6,0],[42.5,31.9,1.5],[37.9,33.2,1.5],[35.5,34,0]]){let[h,o]=J1.top(l,r);e.beginPath(),e.arc(h,o,.36,n,n+Math.PI),e.fillStyle="#15130d",e.fill()}a.fill(R1.ultra,gh),a.line(R1.ultra,"rgba(255,250,240,.6)",.22),a.brush(R1.ultra,5,21,.06),a.fill(R1.bridge,"#ada294"),a.line(R1.bridge,"rgba(255,250,240,.55)",.22),a.brush(R1.bridge,5,22,.06);for(let[l,r]of[[12.3,17.4],[20,17.4]])a.dot(l,r,.55,"top","#4d463d");for(let l of[13.4,14.6,17.6,18.8]){let[r,n]=J1.top(l,18.2);e.fillStyle="rgba(70,60,48,.35)",e.fillRect(r,n,.13,2.4)}let i=(l,r)=>{a.fill(l,a.grad(0,0,24,50,[[0,"#c6c6c4"],[1,"#a8a8a7"]])),a.line(l,"rgba(255,255,255,.8)",.3),a.fill(r,"#0b0c0e"),a.line(r,"rgba(60,60,60,.9)",.3)};i(R1.main,o0(Ma(10.5,22.3,21.5,33.5,2.1),.5,"top"));for(let[l,r]of[[10.6,21.9],[21.7,21.9],[10.6,34.2],[21.7,34.2]])a.dot(l,r,.3,"top","#8d8d8b"),a.ring(l,r,.36,"top","rgba(255,255,255,.7)",.08);a.fill(R1.tele,"#a59e95"),a.line(R1.tele,"rgba(255,250,240,.55)",.2),a.brush(R1.tele,3,23,.05);for(let[l,r]of[[11.8,37.8],[20.4,37.7]])a.dot(l,r,.5,"top","#5a534a"),a.dot(l,r,.24,"top","#8c847a");i(R1.teleBox,o0(Ma(11.6,40.7,19.4,48.3,1.5),.4,"top"));for(let[l,r]of[[11,40.4],[11,48.2]])a.dot(l,r,.28,"top","#8d8d8b");a.box(22.4,37,25.2,39.3,"top","#d6d6d6",.3),a.fill(R1.battery,"#e3e6ec"),a.clip(R1.battery,()=>{let[l,r]=J1.mid(6.9,51.6),[n,h]=J1.mid(71.9,131.9);e.fillStyle=a.grad(l,0,n,0,[[0,"rgba(120,130,150,.5)"],[.025,"rgba(255,255,255,.65)"],[.07,"rgba(255,255,255,0)"],[.94,"rgba(255,255,255,0)"],[.98,"rgba(255,255,255,.6)"],[1,"rgba(110,120,140,.5)"]]),e.fillRect(l,r,n-l,h-r);let o="rgba(118,126,140,.17)";a.fill(o0([[14,51],[22,51],[23,68],[33,71],[60,71],[63,67],[63,51],[59,51],[59,66],[27,66],[26,51]],2,"mid"),o),a.fill(o0([[20,71],[62,71],[62,116],[20,116]],2,"mid"),o),a.fill(o0([[12,132],[12,118],[17,114],[62,114],[67,118],[67,132],[63,132],[63,121],[16,121],[16,132]],2,"mid"),o),e.fillStyle=a.grad(0,r,0,r+5.2,[[0,"#0f1114"],[.55,"rgba(24,26,30,.95)"],[.93,"rgba(60,64,72,.55)"],[1,"rgba(60,64,72,0)"]]),e.fillRect(l,r,n-l,5.2),e.fillStyle=a.grad(0,h-1.5,0,h,[[0,"rgba(20,22,26,0)"],[.6,"rgba(20,22,26,.8)"],[1,"#0d0f12"]]),e.fillRect(l,h-1.5,n-l,1.5);let u="#1b1d21",m=(y,b,z,E,H)=>a.text(y,b,z,E,"mid",u,H);a.box(40.4,64,49.6,66.8,"mid","#191b1f"),a.box(34.3,117.4,44,120,"mid","#191b1f"),m("EPR 0931 4000 25",49.3,68.1,1.7,{weight:400,max:30}),a.matrix(38.3,69.7,6,"mid",18,u,91),m("2025.01",54,71,1.5,{weight:400}),m("AA1JS",52.4,73,1.4,{weight:400}),m("SAMSUNG",19.3,81,3.7,{weight:800,align:"left",max:19});let g={align:"left",weight:500};m("Samsung SDI Vietnam Co., Ltd.",18,84,1.3,g),m("ASSEMBLED IN VIETNAM / ASSEMBLÉ AU VIETNAM",18,86,1.2,g);for(let y of[87.3,87.9])a.box(18,y,50,y+.22,"mid",u);m(`Nom. Voltage: 3.88 V   Typical Capacity: ${J1.typical}`,18,89.2,1.15,g),m(`Rated Capacity: ${J1.rated}`,18,91,1.15,g);let[f,d]=J1.mid(31,99.3);e.strokeStyle=u,e.lineWidth=.34,e.beginPath(),e.moveTo(f-3.3,d-4.4),e.lineTo(f+3.3,d-4.4),e.moveTo(f-3,d-4.2),e.lineTo(f-2.2,d+4.4),e.lineTo(f+1.7,d+4.4),e.lineTo(f+3,d-4.2),e.moveTo(f-6.2,d-5.6),e.lineTo(f+6.2,d+5.8),e.moveTo(f+6.2,d-5.6),e.lineTo(f-6.2,d+5.8),e.stroke(),e.beginPath(),e.arc(f+2.2,d+4,1,0,7),e.stroke(),m("IEC 62133-2",47.5,93.6,1.4),m("Li-ion",55.6,96.9,2),m(J1.cell,44.8,107.6,1.5),m("Model:",37.5,107.6,1.3);let[v,p]=J1.mid(43,111.6);e.lineWidth=.5,e.beginPath(),e.arc(v,p,2.1,.9,5.4),e.stroke(),e.beginPath(),e.arc(v+5,p,2.1,.9,5.4),e.moveTo(v+3,p),e.lineTo(v+5.6,p),e.stroke();for(let[y,b,z]of[[52.6,111.5,"CCC"],[58.3,105,"5"],[52.8,99.6,"PSE"]])a.ring(y,b,2.1,"mid",u,.24),m(z,y,b,z.length>1?1.2:2.4,{weight:600});m("Do not disassemble, crush, puncture, heat, burn or reuse.",17.5,114,1.15,g),m("Authorized Service Provider Only.",17.5,115.8,1.15,g);for(let[y,b,z]of[[20.7,63.4,-2.3],[28.2,64,-.8],[61.3,64,-2.3],[19.6,74,2.4],[59.7,74.8,.8],[18.8,110.9,-2.4],[60.4,111.4,-.8],[17,120.4,.8],[60.8,120,2.4]]){a.dot(y,b,1.15,"mid",u);let[E,H]=J1.mid(y,b);e.save(),e.translate(E,H),e.rotate(z),e.strokeStyle="#fff",e.lineWidth=.24,e.beginPath(),e.moveTo(-.6,0),e.lineTo(.55,0),e.moveTo(.1,-.45),e.lineTo(.6,0),e.lineTo(.1,.45),e.stroke(),e.restore()}}),a.fill(R1.panelBoard,"#17120e"),a.line(R1.panelBoard,"#8f5f22",.18),a.text("AMB616FM01",18.6,135.2,.85,"bot","#e8e4dc"),a.text("REV0.0",17.2,136.2,.85,"bot","#e8e4dc"),a.text("2",13,137,.8,"bot","#e8e4dc"),a.text("60",21.8,137,.8,"bot","#e8e4dc"),a.fill(R1.film,a.grad(0,126,0,136,[[0,"#6b7fd0"],[1,"#22307f"]])),a.fill(R1.subboard,"#167a8c"),s(R1.subboard,30,133,72,153,"bot","rgba(70,170,184,.5)","rgba(6,66,82,.55)",170),a.dot(46.6,141.4,1.9,"bot","#101316"),a.ring(46.6,141.4,1.9,"bot","#8fa6a8",.14),a.box(45.4,138.5,48.8,139,"bot","#c9a04b"),a.box(36.2,133.6,36.4,137.2,"bot","#c9a04b"),a.box(36.2,137,37.6,137.2,"bot","#c9a04b"),a.box(40,135,40.4,137.2,"bot","#c9a04b"),a.box(57.6,140.3,59.8,140.7,"bot","#c9a04b"),["B","U","O","N/R"].forEach((l,r)=>{a.box(60.4,133.5+r*.86,60.9,133.8+r*.86,"bot",r===1?"#e9f1f0":"#c9a04b"),a.text(l,61.8,133.7+r*.86,.72,"bot","#c9a04b")}),a.text(`${J1.code}_07D`,38.4,147.9,1.25,"bot","#c8a35b",{weight:400}),a.text("Q",37.3,143.3,1.2,"bot","#c8a35b",{weight:400});for(let[l,r,n,h]of[[33.1,147.6,1,1.5],[32.6,150.7,.9,1.8],[43.2,147.5,.9,1.6],[43.6,150.6,.8,1.8],[34.5,147.6,.7,1],[41.8,146.8,.7,1],[48.2,149.4,.8,1.6],[59.5,149.4,.7,1.6]])a.box(l-n/2,r-h/2,l+n/2,r+h/2,"bot","#d6dcdc",n/2);a.fill(R1.bracket,"#a7abaf"),a.line(R1.bracket,"rgba(255,255,255,.55)",.18),a.fill(R1.usb,a.grad(30,0,40,0,[[0,"#8f8a82"],[.2,"#d8d2c7"],[.8,"#cbc5ba"],[1,"#8f8a82"]])),a.line(R1.usb,"rgba(255,255,255,.7)",.2),a.text("USB",38.2,151.2,1.5,"bot","#4a4640",{weight:700})}function dh(a){let{g:t}=a;a.fill(R1.plastic,"#212327"),a.line(R1.plastic,"rgba(255,255,255,.12)",.22);let e=(l,r=.14)=>{t.beginPath(),l.forEach(([n,h],o)=>t[o?"lineTo":"moveTo"](...J1.top(n,h))),t.lineWidth=r,t.strokeStyle="rgba(0,0,0,.6)",t.stroke(),t.translate(.1,.12),t.strokeStyle="rgba(255,255,255,.1)",t.stroke(),t.translate(-.1,-.12)};e([[23,3.8],[25.4,7.4],[26.4,7.8],[33.8,7.8],[34.2,9],[34.2,15.6],[33.4,16.6],[25.6,16.6]]),e([[38.8,20],[38.8,16.4],[39.6,15.6],[41.6,15.6]]),e([[65.6,8.4],[69.6,11.6],[69.8,15.4]]),e([[24.9,18],[27,17.2],[34.4,17.2],[34.8,19]]),e([[49,18.8],[58,18.8],[62.4,18.8],[63.6,20.2],[67.8,20.2]]),e([[68.4,17.4],[68.4,29]]),a.text(">PC-GF30<",36.2,6.4,1,"top","rgba(255,255,255,.14)"),a.text(J1.code,36.6,7.8,.9,"top","rgba(255,255,255,.14)"),a.matrix(37.9,9.5,3.8,"top",16,"#b9b3a8",37),a.text("A5A07 AV1",39.8,14.1,1.05,"top","#cfcac1",{max:3.9}),a.box(28.3,4.2,31.4,5.4,"top","#b7aa98",.15),a.dot(30.7,4.8,.14,"top","#1a1a1a"),a.box(47.5,18.3,49.1,19.7,"top","#cfcfcc",.25);for(let[l,r]of[[25.4,17],[67,16],[66.7,13.4],[24.8,13.4]])a.ring(l,r,.6,"top","rgba(0,0,0,.55)",.2);a.fill(R1.plate,a.grad(42,6,62,18,[[0,"#b2b2b3"],[.5,"#a5a5a7"],[1,"#b7b7b8"]])),a.line(R1.plate,"rgba(255,255,255,.55)",.2);{let[l,r]=J1.top(47,10.55),[n]=J1.top(58.2,10.55);t.fillStyle="#45474a",t.fillRect(l,r,n-l,.16)}a.box(54.3,9.5,55.4,12.5,"top","#0d0e10",.5),a.box(53.8,10.2,55.9,10.9,"top","#0d0e10",.2),a.ring(60.6,10.4,2.25,"top","rgba(255,255,255,.75)",.3),a.ring(60.6,10.4,1.95,"top","#6e7073",.25),a.dot(60.6,10.4,1.75,"top","#0c0d0f"),a.dot(60.6,10.4,1.2,"top","#27b6d2"),a.ring(60.6,10.4,.7,"top","rgba(200,250,255,.35)",.2),a.fill(R1.sensor,"#a2a4a9"),a.line(R1.sensor,"rgba(255,255,255,.6)",.2),a.box(28.5,10.4,32.2,13.9,"top","#111215",1),a.dot(30.3,12.2,.42,"top","#000"),a.fill(R1.flash,"#f3f2ec");{let[l,r]=J1.top(30,20),n=t.createRadialGradient(l,r,.1,l,r,1.9);n.addColorStop(0,"#f4c85a"),n.addColorStop(.45,"#f8e6b4"),n.addColorStop(1,"#f6f4ee"),t.fillStyle=n,t.beginPath(),t.arc(l,r,1.9,0,7),t.fill(),a.ring(30,20,1.95,"top","rgba(150,140,110,.4)",.1)}for(let[l,r,n]of[[R1.flexA,9,42],[R1.flexB,34,62]])a.fill(l,"#212225"),a.clip(l,()=>{t.fillStyle=a.grad(r,0,n,0,[[0,"rgba(255,255,255,.05)"],[.5,"rgba(255,255,255,0)"],[1,"rgba(255,255,255,.06)"]]),t.fillRect(0,0,80,150)}),a.line(l,"rgba(255,255,255,.13)",.12);for(let{L:l,R:r}of[R1.flexA,R1.flexB]){t.lineWidth=.05,t.strokeStyle="rgba(255,255,255,.085)";for(let n=1;n<24;n++){t.beginPath();for(let h=0;h<=60;h++){let o=l[Math.round(h/60*(l.length-1))],u=r[Math.round(h/60*(r.length-1))],m=n/24;t[h?"lineTo":"moveTo"](o[0]+(u[0]-o[0])*m,o[1]+(u[1]-o[1])*m)}t.stroke()}}let c="#eceae4",s=(l,r,n,h,o,u)=>{let[m,g]=e3(l,r);t.fillStyle=c,t.beginPath(),t.moveTo(m,g),t.lineTo(m+n/2,g+h),t.lineTo(m+o/2,g+h),t.lineTo(m+o/2,g+u),t.lineTo(m-o/2,g+u),t.lineTo(m-o/2,g+h),t.lineTo(m-n/2,g+h),t.fill()};s(35,54.4,5,3.6,2,6.8),s(55.7,63,7.7,6,3,13);let i=(l,r,n,h,o)=>a.text(l,r,n,h,"any",c,o);i("MAIN",28.6,67,1.8,{weight:600}),i("MAIN",57,60.6,2.4,{weight:600}),i("SUB",46.4,128.2,2.5,{weight:600}),i("UB",18.9,119.8,1.8,{weight:600});for(let[l,r,n]of[["1",24.3,66.4],["2",24.3,67.4],["59",32.6,66.3],["60",32.6,67.4],["60",52.9,58.5],["59",52.9,62.3],["2",60.9,58.5],["1",60.9,62.3],["2",15.2,119.4],["1",15.2,120.4],["60",42.6,126.3],["59",42.8,130.2]])i(l,r,n,.95,{weight:500});a.box(61,70.4,63,72.6,"any",c),a.box(61,73.6,63,75.6,"any",c);for(let[l,r]of[[33.3,50.3],[57.4,51.2],[50.9,128.5]]){let[n,h]=e3(l,r);t.fillStyle=c,t.fillRect(n-.75,h-.22,1.5,.44),t.fillRect(n-.22,h-.75,.44,1.5)}i(`SM-${J1.code}B`,21,105.5,2.1,{weight:600,rot:-Math.PI/2+.16}),i("UB CTC REV0.5",25,101.5,1.9,{weight:600,rot:-Math.PI/2+.2}),i(`SM-${J1.code}B IF CTC PBA`,54.6,101,2,{weight:600,rot:Math.PI/2+.36}),i("HF DS IF 503",51,94,1.5,{weight:500,rot:Math.PI/2+.3}),a.fill(R1.flexC,"#1d78bd"),a.line(R1.flexC,"rgba(180,225,255,.4)",.14),a.clip(R1.flexC,()=>{for(let[l,r]of[[43,48.4],[135.4,140]]){let[n,h]=e3(60,l),[,o]=e3(60,r);t.fillStyle="#157a83",t.fillRect(n-9,h,20,o-h)}for(let[l,r]of[[48.4,53.4],[130.4,135.4]]){let[n,h]=e3(60,l),[,o]=e3(60,r);t.fillStyle="#a1742c",t.fillRect(n-9,h,20,o-h)}}),a.text("MAIN",66.3,46.2,1,"any","#d9f0ee",{rot:Math.PI/2}),a.text("SUB",58.1,137.6,1.1,"any","#d9f0ee",{rot:Math.PI/2}),a.text("DR 548IN",68,76,1.05,"any","#cfe7fa",{rot:Math.PI/2});for(let l of["orange","orangeR1","orangeR2"])a.fill(R1[l],"#e4812c"),a.line(R1[l],"rgba(120,56,8,.7)",.16);a.clip(R1.orange,()=>{t.strokeStyle="rgba(255,214,160,.65)",t.lineWidth=.1;let l=R1.orange.length/2;t.beginPath();for(let r=0;r<l;r++){let n=R1.orange[r],h=R1.orange[R1.orange.length-1-r];t[r?"lineTo":"moveTo"]((n[0]+h[0])/2,(n[1]+h[1])/2)}t.stroke()}),a.text("8T   PA2",14,53,.85,"any","#fff2e2",{rot:-.18}),a.text("013  V7.2",14,54.4,.8,"any","#fff2e2",{rot:-.18});{let[l,r]=J1.top(60.4,25.2);t.strokeStyle="rgba(96,44,6,.75)",t.lineWidth=.12;for(let n=0;n<3;n++)t.beginPath(),t.moveTo(l+.2+n*.4,r+1+n*.4),t.lineTo(l+1.2+n*.3,r+2.4),t.lineTo(l+6.6,r+2.4-n*.45),t.stroke();a.dot(60.5,25.1,.34,"top","#23140a")}a.box(63.6,30.3,66.5,34,"top","#efb184",.2),a.text("PCB",68.1,32,1,"top","#fff",{rot:-Math.PI/2,weight:700}),a.text("PA3 mmW",64.3,32.1,.62,"top","#8a4a18",{rot:-Math.PI/2}),a.text("V2 R0.5",65.5,32.1,.62,"top","#8a4a18",{rot:-Math.PI/2}),a.fill(R1.tape,"#9b9da0"),a.line(R1.tape,"rgba(255,255,255,.4)",.14),a.fill(R1.clip,"#aaa59d"),a.line(R1.clip,"rgba(255,255,255,.5)",.16),a.fill(R1.box,"#1f2125"),a.line(R1.box,"rgba(255,255,255,.13)",.22),a.fill(R1.boxPlate,a.grad(5,132,22,144,[[0,"#8d8f93"],[.5,"#a3a5a9"],[1,"#85878b"]])),a.line(R1.boxPlate,"rgba(255,255,255,.55)",.18),a.line(T4(13.6,145.6,21.4,149.8,"bot",1),"rgba(255,255,255,.8)",.3),a.line(T4(14,146,21,149.4,"bot",.8),"rgba(40,42,46,.7)",.2),a.box(9.8,143,21.4,143.5,"bot","#6f7175",.2),a.dot(25.6,145.8,.55,"bot","#33353a"),a.ring(25.6,145.8,.75,"bot","rgba(255,255,255,.6)",.14);for(let[l,r,n,h,o]of La)a.box(l,r,n,h,o,"#6c675f",.3),a.line(T4(l,r,n,h,o,.3),"rgba(255,255,255,.45)",.18)}var La=[[30.8,44.8,42.7,48.2,"top"],[50.3,46,64.2,49,"top"],[12.4,137.6,24.9,141.2,"bot"],[40.4,135,54.7,138.4,"bot"]];function fh(a){let{g:t}=a;for(let[e,c,s,i,l]of Aa){let[r,n]=J1[l](e,c),[h,o]=J1[l](s,i),u=h-r,m=o-n,g=m>u;t.fillStyle="#e3dccd",t.fillRect(r,n,u,m),t.fillStyle="#b98a37",t.fillRect(r+.12,n+.12,u-.24,m-.24),t.fillStyle="#17181b",g?t.fillRect(r+u*.34,n+.9,u*.32,m-1.8):t.fillRect(r+.9,n+m*.34,u-1.8,m*.32),t.fillStyle="#f0d391";let f=Math.floor((g?m:u)/.36);for(let d=2;d<f-1;d++){let v=d*.36;g?(t.fillRect(r+.2,n+v,u*.24,.17),t.fillRect(r+u-.2-u*.24,n+v,u*.24,.17)):(t.fillRect(r+v,n+.2,.17,m*.24),t.fillRect(r+v,n+m-.2-m*.24,.17,m*.24))}}}var D2={};function zh(a,t,e){var l,r,n,h;let c=((r=(l=document.fonts)==null?void 0:l.check)==null?void 0:r.call(l,'500 20px "Geist Variable"'))??!0;if(D2.kind===a&&D2.ready===c)return D2;let s=15,i=o=>{let u=H0(Math.round(t*s),Math.round(e*s),m=>{m.scale(s,s),o(ph(m,s),s)});return u.userData.keep=!0,u};return(n=D2.base)==null||n.dispose(),(h=D2.top)==null||h.dispose(),Object.assign(D2,{kind:a,ready:c,base:i((o,u)=>{vh(o,u),fh(o)}),top:i(dh)}),D2.lens??(D2.lens=Object.assign(H0(256,256,(o,u)=>{let m=u/2,g=(d,v)=>{o.beginPath(),o.arc(m,m,d*m,0,7),o.fillStyle=v,o.fill()};g(1,"#1a1b1e");for(let d=.98;d>.62;d-=.06)g(d,"#0a0b0d"),g(d-.02,"#222429");let f=o.createRadialGradient(m*.92,m*.9,4,m,m,m*.62);f.addColorStop(0,"#4a6fb8"),f.addColorStop(.3,"#25356f"),f.addColorStop(.65,"#1a1730"),f.addColorStop(1,"#050507"),g(.6,f),g(.2,"#040408"),o.fillStyle="rgba(210,235,255,.85)",o.beginPath(),o.ellipse(m*.86,m*.72,10,6,-.5,0,7),o.fill(),o.fillStyle="rgba(120,200,255,.5)",o.beginPath(),o.ellipse(m*1.14,m*1.24,13,6,-.5,0,7),o.fill()}),{userData:{keep:!0}})),D2}function Sa({kind:a,lenses:t,W:e,H:c,T:s,group:i,inside:l,tray:r}){rh(a);let{base:n,top:h,lens:o}=zh(a,e,c),u=-s/2+1.5,m=F=>F-e/2,g=F=>c/2-F,f=F=>{let B=F.attributes.position,I=F.attributes.uv;for(let X=0;X<B.count;X++)I.setXY(X,B.getX(X)/e+.5,B.getY(X)/c+.5);return F},d=(F,B,I,X,Y=.12)=>{let c1=new p2(F.map(([x1,S1])=>new p1(m(x1),g(S1))).reverse()),R=Math.min(Y,(I-B)/2),o1=new C5(c1,{depth:Math.max(.01,I-B-R),bevelEnabled:R>0,bevelThickness:R,bevelSize:R,bevelOffset:-R,bevelSegments:2,curveSegments:1});o1.translate(0,0,B);let g1=new c0(f(o1),X);return i.add(g1),g1},v={tray:l({map:n,metalness:.25,roughness:.6}),print:l({map:n,metalness:.15,roughness:.42}),metal:l({map:n,metalness:.62,roughness:.38}),cell:l({map:n,metalness:.08,roughness:.36}),cap:l({map:h,metalness:.05,roughness:.58}),steel:l({map:h,metalness:.62,roughness:.36}),flex:l({map:h,metalness:.1,roughness:.4}),white:l({map:h,metalness:0,roughness:.4}),barrel:l({color:"#0d0e10",metalness:.4,roughness:.35}),lens:new k2({map:o,roughness:.18,clearcoat:1,clearcoatRoughness:.02}),smd:l({color:"#ffffff",metalness:.1,roughness:.5}),tin:l({color:"#d7d9da",metalness:.75,roughness:.35}),screw:l({color:"#c3c5c8",metalness:.95,roughness:.28}),slot:l({color:"#3a3c40",metalness:.6,roughness:.5})};r(v.tray,u);let p=R1,y=.35;d(p.board,u,y,v.print),d(p.can,y,y+1.15,v.metal,.32),d(p.fold,y,y+.2,v.metal,.05),d(p.battery,u,1.95,v.cell,.55),d(p.subboard,u,.1,v.print),d(p.panelBoard,u,-.2,v.print),d(p.film,u,-.35,v.cell,.03),d(p.bracket,u,.95,v.metal),d(p.usb,u,1.5,v.metal,.5);for(let[F,B,I,X,Y]of Aa)d(T4(F,B,I,X,Y,.12),Y==="top"?y:B>137.5&&F<20?-.2:.1,Y==="top"?y+.55:B>137.5&&F<20?.35:.65,v.print,.06);d(p.ultra,u,1.9,v.metal),d(p.bridge,u,1.5,v.metal),d(p.tele,u,.9,v.metal),d(p.main,u,2.7,v.metal,.35),d(p.teleBox,u,2.3,v.metal,.3);let b=(F,B,I,X,Y,c1)=>{let R=new K2(I*.93,I,Y,48).rotateX(Math.PI/2),o1=new c0(R,v.barrel);o1.position.set(m(F),g(B),X+Y/2),i.add(o1);let g1=new c0(J0(c1),v.lens);g1.position.set(m(F),g(B),X+Y+.02),i.add(g1)};[[4,1.8,1.7,3.5],[4.9,2.6,1.2,4.3],[3.3,2.2,1.1,2.9]].forEach((F,B)=>b(t[B].x,t[B].y,...F)),d(p.plastic,u,2.55,v.cap),d(p.plate,2.5,2.8,v.steel,.08),d(p.sensor,2.5,2.95,v.steel,.1),d(p.flash,1,2.95,v.white,.12),d(p.box,u,2.5,v.cap,.3),d(p.boxPlate,2.45,2.75,v.steel,.08),d(p.flexA,2.02,2.16,v.flex,.03),d(p.flexB,2.02,2.18,v.flex,.03),d(p.flexC,2,2.12,v.flex,.03),d(p.orange,2.04,2.22,v.flex,.04),d(p.tape,1.2,2.3,v.steel,.05),d(p.orangeR1,y,1.1,v.flex,.05),d(p.orangeR2,y,1.1,v.flex,.05),d(p.clip,y,1.45,v.steel,.08);for(let[F,B,I,X,Y]of La)d(T4(F,B,I,X,Y,.3),1.4,2.34,v.steel,.12);for(let[F,B,I,X,Y,c1,R]of hh){let[o1,g1]=J1[Y](F,B),[x1,S1]=J1[Y](I,X),G1=/c9c4bb|d9b14f/.test(c1),K=new Y0(x1-o1,S1-g1,R),P=new c0(K,l({color:c1,metalness:G1?.8:.1,roughness:G1?.35:.45}));P.position.set(m((o1+x1)/2),g((g1+S1)/2),(Y==="top"?y:.1)+R/2),i.add(P)}let z=[],E=j7(77);for(let[F,B,I,X,Y,c1,R,o1,g1]of oh)for(let x1=0;x1<Y;x1++)for(let S1=0;S1<c1;S1++){let[G1,K]=J1[R](Y>1?F+(I-F)*x1/(Y-1):(F+I)/2,c1>1?B+(X-B)*S1/(c1-1):(B+X)/2);z.push([G1,K,o1,Y>c1?1:0,g1[Math.floor(E()*g1.length)],R==="top"?y:.1])}for(let F=0;F<9;F++){let[B,I]=J1.bot(10.9+F*1.62,141.1);z.push([B,I,.9,1,"#c9b79c",-.2])}let H=new v3(new Y0(1,1,1),v.smd,z.length),k=new v3(new Y0(1,1,1),v.tin,z.length*2),Z=new h0,L=new K1;z.forEach(([F,B,I,X,Y,c1],R)=>{let o1=I*.56,g1=I*.5;H.setMatrixAt(R,Z.makeScale(X?o1:I*.62,X?I*.62:o1,g1).setPosition(m(F),g(B),c1+g1/2)),H.setColorAt(R,L.set(Y));for(let x1 of[-1,1])k.setMatrixAt(R*2+(x1>0?1:0),Z.makeScale(X?o1:I*.2,X?I*.2:o1,g1*1.02).setPosition(m(F)+(X?0:x1*I*.4),g(B)+(X?x1*I*.4:0),c1+g1/2))}),i.add(H,k);let A=new Y0(1.05,.2,.04),D=new Y0(.2,1.05,.04);for(let[F,B,I,X,Y]of uh){let[c1,R]=J1[I](F,B),o1=(g1,x1,S1)=>{let G1=new c0(g1,x1);G1.position.set(m(c1),g(R),X+S1),G1.rotation.z=F,i.add(G1)};Y?(o1(new K2(1.02,1.1,.24,28).rotateX(Math.PI/2),v.screw,.1),o1(A.clone(),v.slot,.22),o1(D.clone(),v.slot,.22)):(o1(new x2(.48,.95,28),v.screw,.02),o1(J0(.5),v.slot,.01))}}var bh={apple:ga,google:da,samsung:za,oneplus:fa,xiaomi:ba,fairphone:va},a3=a=>new K1(a),Mh=a=>{let t=a3(a);return .3*t.r+.59*t.g+.11*t.b};function xh(a){let[t,e]=a.size;if(a.inside)return{...Ca(a.inside,a.lenses),display:{x:t/2,y:e*.5,w:t-5,h:e-6}};let c=a.lenses,s={x0:Math.min(...c.map(h=>h.x-h.r)),x1:Math.max(...c.map(h=>h.x+h.r)),y0:Math.min(...c.map(h=>h.y-h.r)),y1:Math.max(...c.map(h=>h.y+h.r))},i=(h,o,u,m)=>({x:(h+u)/2,y:(o+m)/2,w:u-h,h:m-o}),l=4.2,r={camera:i(s.x0,s.y0,s.x1,s.y1)},n=e-25;if(r.speaker=i(t*.6,e-20.5,t-l-2,e-7),r.port=i(t/2-5.6,e-11.6,t/2+5.6,e-3.2),r.motor=i(l+2,e-20.5,t*.36,e-8),a.layout==="side"){let h=t*.585,o=Math.max(s.y1+4,e*.3);r.boards=[i(h,l+1,t-l,e*.6),i(s.x1+1,l+1,h+2,Math.min(s.y1,26))],s.x1>h-2&&(r.boards=[i(h,s.y1+1.5,t-l,e*.62),i(s.x1+1.5,l+1,t-l,s.y1+3)]);let u=Math.max(e*.34,s.y1+10),m=(h+t-l)/2;r.soc={x:m,y:u,w:14,h:14},r.memory={x:m,y:u+17.5,w:13,h:12},r.modem={x:m,y:Math.min(u+32,e*.6-6),w:10,h:9},r.battery=i(l+.5,o,h-1.6,n-1),r.battery2=i(h-4,e*.645,t-l-.5,n-1)}else if(a.layout==="bar"){let h=s.y1+2.5,o=h+24;r.boards=[i(l,h,t-l,o),i(t*.3,l,t-l,Math.max(s.y0-2,l+5))],r.soc={x:t*.62,y:h+12,w:15,h:15},r.memory={x:t*.37,y:h+11.4,w:13,h:13},r.modem={x:t*.86,y:h+11,w:10,h:11},r.battery=i(l+2,o+2,t-l-2,n-1)}else{let h=s.x1+1.6,o=t-l-h,u=Math.max(e*.335,s.y1+1.5);if(r.boards=[i(h,l+1,t-l,u)],o>34)r.soc={x:h+o*.58,y:u-10.4,w:15,h:15},r.memory={x:h+o*.58,y:u-26.8,w:14,h:12},r.modem={x:t-l-7.4,y:l+7.6,w:11,h:9};else{let m=h+o/2;r.boards.push(i(l,u-.5,t-l,u+13)),r.modem={x:m,y:l+8,w:Math.min(11,o-4),h:8},r.memory={x:m,y:l+21,w:Math.min(13,o-3),h:12},r.soc={x:m,y:l+37,w:Math.min(15,o-2),h:15}}r.battery=i(l+2,(o>34?u:u+13)+2,t-l-2,n-1)}return r.subboard=i(l,n+.5,t-l,e-l),r.display={x:t/2,y:e*.5,w:t-5,h:e-6},r}function P9(a,t,e=1){return a.onBeforeCompile=c=>{if(Object.assign(c.uniforms,t),c.uniforms.uAmount={value:e},c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
        totalEmissiveRadiance += heat * (0.12 + 0.3 * lit) * glow;`}`)},a.customProgramCacheKey=()=>`heat-${a.type}-${a.userData.outside?"o":"i"}`,a}var O5;function wh(){if(O5)return O5;let a=H0(256,256,(o,u)=>{let m=u/2,g=(v,p)=>{o.beginPath(),o.arc(m,m,v*m,0,7),o.fillStyle=p,o.fill()};g(1,"#050608"),g(.86,"#0d0f13"),g(.82,"#060709");for(let v=.8;v>.56;v-=.035)o.beginPath(),o.arc(m,m,v*m,0,7),o.lineWidth=.8,o.strokeStyle="rgba(120,130,145,.22)",o.stroke();g(.55,"#101318");let f=o.createRadialGradient(m*.86,m*.8,2,m,m,m*.52);f.addColorStop(0,"#31558f"),f.addColorStop(.35,"#1b2b5c"),f.addColorStop(.7,"#251741"),f.addColorStop(1,"#07070c"),g(.5,f),g(.2,"#020203");let d=(v,p,y,b)=>{let z=o.createRadialGradient(v,p,0,v,p,y);z.addColorStop(0,b),z.addColorStop(1,"transparent"),o.fillStyle=z,o.fillRect(0,0,u,u)};d(m*.78,m*.72,17,"rgba(190,225,255,.95)"),d(m*1.26,m*1.3,24,"rgba(90,220,190,.42)"),d(m*1.1,m*.72,30,"rgba(180,90,255,.32)")}),t=H0(512,512,(o,u)=>{o.fillStyle="#123a37",o.fillRect(0,0,u,u);let m=7,g=()=>(m=m*16807%2147483647)/2147483647;o.lineWidth=2,o.lineCap="round";for(let f=0;f<150;f++){let d=Math.round(g()*32)*16,v=Math.round(g()*32)*16;o.strokeStyle=g()>.5?"rgba(66,140,124,.55)":"rgba(8,30,28,.6)",o.beginPath(),o.moveTo(d,v);for(let p=0;p<4;p++){let y=16+g()*60,b=Math.floor(g()*8)*Math.PI/4;d+=Math.cos(b)*y,v+=Math.sin(b)*y,o.lineTo(d,v)}o.stroke(),o.fillStyle="rgba(214,176,98,.85)",o.beginPath(),o.arc(d,v,2.6,0,7),o.fill()}});t.wrapS=t.wrapT=r4;let e=H0(64,128,(o,u,m)=>{let g=o.createLinearGradient(0,0,u,m);g.addColorStop(0,"#ffffff"),g.addColorStop(.42,"#f1f1f1"),g.addColorStop(.62,"#dcdcdc"),g.addColorStop(1,"#c4c4c4"),o.fillStyle=g,o.fillRect(0,0,u,m)}),c=H0(64,128,(o,u,m)=>{let g=o.createLinearGradient(u*.15,0,u*.75,m);g.addColorStop(0,"#ffffff"),g.addColorStop(.3,"#dadada"),g.addColorStop(.62,"#a6a6a8"),g.addColorStop(1,"#7c7c82"),o.fillStyle=g,o.fillRect(0,0,u,m)}),s=(o,u)=>H0(256,256,(m,g)=>{m.fillStyle="#17191d",m.fillRect(0,0,g,g),m.strokeStyle="rgba(255,255,255,.12)",m.lineWidth=3,m.strokeRect(14,14,g-28,g-28),m.fillStyle="rgba(255,255,255,.72)",m.textAlign="center",m.font='600 50px "Geist Variable", sans-serif',m.fillText(o,g/2,g/2+8),m.font='500 24px "Geist Variable", sans-serif',m.fillStyle="rgba(255,255,255,.42)",m.fillText(u,g/2,g/2+46),m.beginPath(),m.arc(38,38,8,0,7),m.fill()}),i=H0(128,64,(o,u,m)=>{o.fillStyle="#24262a",o.fillRect(0,0,u,m),o.fillStyle="#08090a";for(let g=6;g<m;g+=9)for(let f=6+(g/9%2|0)*4;f<u;f+=9)o.beginPath(),o.arc(f,g,2.6,0,7),o.fill()}),l=H0(128,128,(o,u)=>{let m=o.createRadialGradient(u/2,u/2,u*.27,u/2,u/2,u/2);m.addColorStop(0,"rgba(0,4,16,.34)"),m.addColorStop(.3,"rgba(0,4,16,.13)"),m.addColorStop(.65,"rgba(0,4,16,.035)"),m.addColorStop(1,"rgba(0,4,16,0)"),o.fillStyle=m,o.fillRect(0,0,u,u)}),r=H0(64,64,(o,u)=>{let m=o.createRadialGradient(u/2,u/2,2,u/2,u/2,u/2);m.addColorStop(0,"#fbeec6"),m.addColorStop(.5,"#f1e4c8"),m.addColorStop(.8,"#efe9dd"),m.addColorStop(1,"#d6d1c6"),o.fillStyle=m,o.fillRect(0,0,u,u),o.strokeStyle="rgba(160,140,90,.35)";for(let g=6;g<32;g+=5)o.beginPath(),o.arc(u/2,u/2,g,0,7),o.stroke()}),n=(o,u,m)=>H0(512,512,(g,f)=>{let d=f/2,v=(E,H,k=0,Z=0)=>{g.beginPath(),g.arc(d+k*d,d+Z*d,E*d,0,7),g.fillStyle=H,g.fill()},p=(E,H,k)=>{g.beginPath(),g.arc(d,d,E*d,0,7),g.strokeStyle=H,g.lineWidth=k,g.stroke()};v(1,"#070708"),p(.985,"rgba(255,255,255,.1)",3);let y=g.createLinearGradient(d*(1-o),d*(1-o),d*(1+o),d*(1+o));y.addColorStop(0,"#060607"),y.addColorStop(.6,"#17181b"),y.addColorStop(1,"#34363b"),v(o,y),v(o*.9,"#0c0d0f",-.012,-.012),p(o,"rgba(255,255,255,.1)",2);for(let E=o*.86;E>u*1.1;E-=.028)p(E,"rgba(150,156,170,.1)",1.5);v(u*1.12,"#030304");let b=g.createRadialGradient(d*(1-.1),d*(1-.12),2,d,d,d*u);b.addColorStop(0,"#5d79e8"),b.addColorStop(.32,"#2b2f86"),b.addColorStop(.66,"#20143c"),b.addColorStop(1,"#08070d"),v(u,b),v(u*.42,"rgba(3,3,8,.85)"),p(u*.72,"rgba(150,160,255,.22)",3);let z=(E,H,k,Z,L,A)=>{g.save(),g.translate(d+E*d,d+H*d),g.rotate(L),g.beginPath(),g.ellipse(0,0,k*d,Z*d,0,0,7),g.fillStyle=A,g.fill(),g.restore()};z(-u*.42,-u*.48,u*.26,u*.16,m,"rgba(226,240,255,.95)"),z(u*.36,u*.44,u*.3,u*.13,m+.2,"rgba(96,214,232,.7)"),z(u*.1,u*.66,u*.16,u*.07,.1,"rgba(214,150,255,.55)")}),h=H0(256,256,(o,u)=>{let m=o.createConicGradient(-2.2,u/2,u/2);[[0,"#fff"],[.05,"#a9a9ab"],[.2,"#55565a"],[.4,"#46474b"],[.5,"#dedee0"],[.545,"#8b8b8e"],[.7,"#5a5b5f"],[.93,"#66676b"],[1,"#fff"]].forEach(([g,f])=>m.addColorStop(g,f)),o.fillStyle=m,o.fillRect(0,0,u,u)});return O5={eyes:{wide:n(.62,.3,-.6),main:n(.68,.33,-.4),tele:n(.5,.27,-.8)},lathe:h,lensTex:a,pcb:t,sheen:e,sheenDeep:c,soc:s("SoC","processor"),ram:s("RAM","opslag"),rf:s("5G","modem"),holes:i,lamp:r,soft:l}}function yh(a,t){return H0(Math.round(a*9),Math.round(t*9),(c,s,i)=>{c.fillStyle="#1d1f23",c.fillRect(0,0,s,i),c.fillStyle="#26292e",c.fillRect(0,0,s,45),c.strokeStyle="rgba(255,255,255,.13)",c.lineWidth=2,c.strokeRect(12,55,s-24,i-45-22),c.save(),c.translate(s/2,i/2),s<i*.62&&c.rotate(-Math.PI/2),c.textAlign="center",c.textBaseline="middle",c.fillStyle="rgba(255,255,255,.8)",c.font=`600 ${Math.min(s,i)*.155}px "Geist Variable", sans-serif`,c.fillText("Li-ion",0,0),c.restore()})}function Ch(a,t,e,c){a.scale(12*(t-3)/67.5,12*(e-3)/143.9);let s=70.5,i=146.9;a.translate(-1.5,-1.5);let l=(d,v,p,y,b)=>{let z=a.createLinearGradient(d,v,p,y);return b.forEach(([E,H])=>z.addColorStop(E,H)),z},r=(d,v,p,y)=>{let b=a.createRadialGradient(d,v,0,d,v,p);b.addColorStop(0,y),b.addColorStop(1,y.replace(/[\d.]+\)$/,"0)")),a.fillStyle=b,a.fillRect(0,0,s,i)};a.fillStyle=l(0,0,0,i,[[0,"#dcd6e4"],[.1,"#cdd0ee"],[.24,"#a9bcf6"],[.42,"#8ba8f7"],[.62,"#7f9ff7"],[.76,"#a3b3f6"],[.85,"#dcdcf3"],[.93,"#fbeee4"],[1,"#eadfe2"]]),a.fillRect(0,0,s,i),r(0,74,34,"rgba(112,152,246,1)"),r(3,86,24,"rgba(110,151,245,1)"),r(3,86,20,"rgba(110,151,245,1)"),r(6,62,24,"rgba(118,157,247,.9)"),r(s*.55,4,34,"rgba(238,222,218,.95)"),r(s*.5,134,40,"rgba(255,241,226,.85)"),r(s*.86,62,42,"rgba(156,166,239,.95)"),r(s,102,34,"rgba(178,170,242,.6)"),a.save(),a.beginPath(),a.rect(0,0,s,i),a.moveTo(106.45,73.6),a.arc(35.25,73.6,71.2,0,Math.PI*2,!0),a.clip("evenodd"),a.fillStyle="rgba(255,255,255,.26)",a.fillRect(0,0,s,i),a.restore();let[n,h,o]=[35,46.3,20.3],[u,m,g]=[35.4,95.5,25.6],f=d=>{d?a.moveTo(n+o*Math.cos(Math.PI*.78),h+o*Math.sin(Math.PI*.78)):a.lineTo(n+o*Math.cos(Math.PI*.78),h+o*Math.sin(Math.PI*.78)),a.bezierCurveTo(24.4,64.4,30.2,66.8,35.2,68.4),a.bezierCurveTo(39.4,69.6,43.6,70.4,u+g*Math.cos(-Math.PI*.27),m+g*Math.sin(-Math.PI*.27))};a.beginPath(),a.arc(n,h,o,0,7),a.fillStyle=l(0,26,0,67,[[0,"#5b86e6"],[.3,"#7c98ec"],[.62,"#98a6ee"],[.88,"rgba(152,166,238,0)"],[1,"rgba(152,166,238,0)"]]),a.fill(),a.beginPath(),f(!0),a.arc(u,m,g,-Math.PI*.27,Math.PI*1.1),a.bezierCurveTo(8,84.6,4,81,0,77.6),a.lineTo(0,52),a.bezierCurveTo(6,54,12,56,n+o*Math.cos(Math.PI*.78),h+o*Math.sin(Math.PI*.78)),a.fillStyle=l(0,50,0,121,[[0,"rgba(116,155,247,0)"],[.06,"rgba(116,155,247,.12)"],[.26,"#739af6"],[.62,"#6c93f4"],[1,"#5a82ea"]]),a.fill(),r(u,m+15,15,"rgba(150,170,214,.55)"),a.lineWidth=.22,a.strokeStyle="rgba(255,255,255,.55)",a.strokeStyle=l(n+6,0,n+20,0,[[0,"rgba(255,255,255,.55)"],[1,"rgba(255,255,255,.12)"]]),a.beginPath(),a.arc(n,h,o,Math.PI*.78,Math.PI*1.95),a.stroke(),a.strokeStyle="rgba(255,255,255,.5)",a.beginPath(),f(!0),a.arc(u,m,g,-Math.PI*.27,Math.PI*.86),a.stroke(),a.strokeStyle="rgba(255,255,255,.2)",a.beginPath(),a.moveTo(s,57.4),a.bezierCurveTo(64,53.4,58,51,55,49.8),a.moveTo(0,77.6),a.bezierCurveTo(4,81,8,84.6,20,88.6),a.stroke(),a.beginPath(),a.arc(35.25,73.6,71.2,0,7),a.stroke(),a.fillStyle="rgba(22,34,78,.86)",a.translate(1.5,1.5),c(a,s-3,12.6,20.6,8.2)}function Ah(a,t){let[e,c]=a.size,s=9,i=(l,r,n,h,o)=>{let u=new Date;l.textAlign="center",l.font=`500 ${r*.05}px "Geist Variable", sans-serif`,l.fillText(u.toLocaleDateString("nl-NL",{weekday:"long",day:"numeric",month:"long"}),r/2,n),l.font=`600 ${o}px "Geist Variable", sans-serif`,l.fillText(u.toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"}),r/2,h)};return a.wall==="s25"?H0(Math.round((e-3)*12),Math.round((c-3)*12),l=>Ch(l,e,c,i)):H0(Math.round((e-3)*s),Math.round((c-3)*s),(l,r,n)=>{let h=new K1(t.back),o={};h.getHSL(o);let u=o.s<.06?.55:o.h,m=o.s<.06?.3:Math.max(.35,Math.min(.7,o.s+.15)),g=(d,v,p)=>`hsl(${(u+d+1)%1*360} ${v*100}% ${p*100}%)`,f=l.createLinearGradient(0,0,r*.4,n);f.addColorStop(0,g(.03,m,.2)),f.addColorStop(1,g(-.05,m,.42)),l.fillStyle=f,l.fillRect(0,0,r,n),[[.62,.52],[.74,.62],[.86,.73],[1,.84]].forEach(([d,v],p)=>{let y=l.createLinearGradient(0,n*(d-.2),r,n*d);y.addColorStop(0,g(p*.022,m,v)),y.addColorStop(1,g(-.05+p*.02,m,v-.16)),l.fillStyle=y,l.beginPath(),l.moveTo(0,n*(d-.05)),l.bezierCurveTo(r*.3,n*(d-.24),r*.62,n*(d+.05),r,n*(d-.15)),l.lineTo(r,n),l.lineTo(0,n),l.fill()}),l.fillStyle="rgba(255,255,255,.95)",i(l,r,n*.135,n*.235,r*.25),l.fillStyle="rgba(255,255,255,.85)",l.beginPath(),l.roundRect(r*.32,n-24,r*.36,9,5),l.fill()})}var B9={};function Lh(a,t){if(a.text){let c=H0(512,96,(i,l,r)=>{i.fillStyle="#fff",i.font='600 74px "Geist Variable", sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText(a.text,l/2,r/2,l-10)}),s=t.clone();return s.alphaMap=null,s.map=c,s.transparent=!0,s.userData={...t.userData,seeThrough:!0},s.onBeforeCompile=t.onBeforeCompile,s.customProgramCacheKey=t.customProgramCacheKey,new c0(new g2(a.w,a.w*96/512),s)}if(!B9[a.icon]){let{path:c}=bh[a.icon],s=new B5().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${c}"/></svg>`),i=new A5(s.paths.flatMap(h=>B5.createShapes(h)),16);i.computeBoundingBox();let l=i.boundingBox;i.translate(-(l.min.x+l.max.x)/2,-(l.min.y+l.max.y)/2,0);let r=1/(l.max.x-l.min.x);i.scale(r,-r,1);let n=i.index.array;for(let h=0;h<n.length;h+=3)[n[h],n[h+1]]=[n[h+1],n[h]];i.computeVertexNormals(),B9[a.icon]=i}let e=new c0(B9[a.icon],t);return e.scale.set(a.w,a.w,1),e.userData.keepGeo=!0,e}function _a(a,t,e){var J;let[c,s,i]=a.size,l=i/2,r=l,n=wh(),h=new R0,o=new R0,u=new R0,m=new R0;h.add(o,u,m);let g=M=>M-c/2,f=M=>s/2-M,d=(M,w=1,O=!1)=>{let m1=new(O?k2:E2)(M);return m1.userData.outside=!0,P9(m1,e,w)},v=(M,w=1)=>P9(new E2(M),e,w),p=(M,w,O,m1=0,b1=0,V=0)=>{let x=new c0(w,O);return x.position.set(m1,b1,V),M.add(x),x},y=Mh(t.back)<.12,b=a.finish==="gloss",z={frame:d({color:t.frame,metalness:.92,roughness:a.polish?.13:.34}),back:d({color:t.top??t.back,map:t.top?n.sheenDeep:n.sheen,metalness:a.unibody?.75:.05,roughness:b?.24:a.unibody?.42:.46,clearcoat:b?1:.25,clearcoatRoughness:b?.04:.45},1,!0),island:d({color:t.back,metalness:a.unibody?.75:.05,roughness:b?.24:.42,clearcoat:b?1:.25,clearcoatRoughness:.3},1,!0),islandGloss:d({color:t.back,metalness:.05,roughness:.2,clearcoat:1,clearcoatRoughness:.03},1,!0),glass:d({color:"#07080a",metalness:.1,roughness:.12,clearcoat:1,clearcoatRoughness:.02},.85,!0),antenna:d({color:a3(t.frame).multiplyScalar(a.antennas?y?1.15:.82:y?1.7:.72),metalness:a.antennas?.45:.1,roughness:.55}),seam:d({color:a3(t.back).multiplyScalar(.22),metalness:.2,roughness:.6},.5),lensSide:d({color:t.frame,metalness:1,roughness:.16},.8),lensTop:d({color:"#b4b5ba",map:n.lathe,metalness:.72,roughness:.3},.5),lensGap:d({color:"#08090b",metalness:.2,roughness:.6},.5),logo:(J=a.logo)!=null&&J.mirror?d({color:a3(t.back).multiplyScalar(y?.9:.66),metalness:1,roughness:.14},.8):d({color:y?a3(t.back).lerp(a3("#ffffff"),.42):a3(t.back).multiplyScalar(.42),metalness:.65,roughness:.25},.8),black:d({color:"#0b0c0e",metalness:.2,roughness:.45},.7),optic:M=>new k2({map:M,roughness:.3,specularIntensity:.3,clearcoat:.32,clearcoatRoughness:.02}),lensRing:new E2({color:t.frame,metalness:1,roughness:.2}),lensBlack:new E2({color:"#4a4c52",metalness:1,roughness:.22}),lens:new k2({map:n.lensTex,roughness:.22,metalness:0,specularIntensity:.3,clearcoat:.32,clearcoatRoughness:.01}),lamp:new E2({map:n.lamp,roughness:.4,emissive:"#fff1c8",emissiveIntensity:.12})},E=t3(c,s,a.r,a.n,22),H=Math.min(a.edge,l-.6),k=Math.min(a.edgeB??a.edge,l-.6),Z=.35,L=(M=0)=>[Z2(H,-l,0,-l+H,7).map((w,O,m1)=>{let b1=O/(m1.length-1)*(Math.PI/2);return[H*(1-Math.sin(b1))-M,-l+H*(1-Math.cos(b1))]}),[[-M,-l+H],[-M,l-k]],Z2(-M,l-k,k-M,l+M,7)];o.add(new c0(T0(E,[...L(),[[k,l],[k+.5,l-Z]],[[k+.5,l-Z],[1.9,l-Z]],[[1.9,l-Z],[1.9,-l+1.6]]]),z.frame)),a.seam&&u.add(new c0(T0(E,[[[k-.04,l+.012],[k+a.seam+.3,l+.012]]]),z.seam));let A=a.antennas??{left:[a.r+9,s-a.r-9],right:[a.r+9,s-a.r-9],top:[a.r+5,c-a.r-5],bottom:[a.r+5,c-a.r-5]},D=a.antennas?.42:.55,F=(M,w,O,m1)=>o.add(new c0(T0([{x:M[0],y:M[1],nx:O,ny:m1},{x:w[0],y:w[1],nx:O,ny:m1}],L(.012),{from:0,to:.5}),z.antenna));for(let M of A.left)F([-c/2,f(M-D)],[-c/2,f(M+D)],-1,0);for(let M of A.right)F([c/2,f(M+D)],[c/2,f(M-D)],1,0);for(let M of A.top)F([g(M+D),s/2],[g(M-D),s/2],0,1);for(let M of A.bottom)F([g(M-D),-s/2],[g(M+D),-s/2],0,-1);for(let M of a.buttons){let w=M.side==="right"?-1:1,O=M.flush?.12:.55,m1=M.w??Math.min(2.7,i-2.6),b1=M.z??0,V=C0(m1+.26,M.len+.26,m1/2+.13,.02,{soft:.01,seg:8});V.rotateY(w*Math.PI/2),p(o,V,z.seam,w*(c/2-.005),f(M.y*s),b1);let x=C0(m1,M.len,m1/2,O+.3,{soft:.3,seg:8});if(x.rotateY(w*Math.PI/2),p(o,x,z.frame,w*(c/2-.3),f(M.y*s),b1),a.keyIsland&&M===a.buttons[0]){let q=C0(i-2.2,42,2.6,.75,{soft:.7,seg:8});q.rotateY(w*Math.PI/2),p(o,q,z.frame,w*(c/2-.35),f(s*.31),0)}}let B=(M,w,O)=>{M.rotateX(Math.PI/2),p(o,M,w,O,-s/2-.02,0)},I=(M=0)=>{B(I5(4.6,4.3,.05).scale(1,.36,1),z.frame,M),B(C0(9,3,1.5,.06),z.black,M),B(C0(6.6,.8,.4,.1),z.frame,M)};if(a.ports){for(let[M,w,O=w]of a.ports.bottom){let m1=g((w+O)/2),b1=O-w;if(M==="usb"&&I(m1),M==="slot"&&(B(C0(b1+.3,1.6,.8,.03),z.antenna,m1),B(C0(b1,1.3,.65,.06),z.black,m1)),M==="hole"&&B(J0(.5,.04),z.black,m1),M==="sim"){let V=T0(t3(b1,3,1.5,2,10),[[[0,.03],[.1,.03]]]);B(V,z.seam,m1),B(J0(.48,.05),z.black,g(O-1.5))}}for(let M of a.ports.top){let w=J0(.45,.04);w.rotateX(-Math.PI/2),p(o,w,z.black,g(M),s/2,0)}}else{I();for(let M=0;M<6;M++)B(C0(1.3,1.3,.65,.05),z.black,-c*.17-M*2.4);for(let M=0;M<(a.brand==="Apple"?4:1);M++)B(C0(1.3,1.3,.65,.05),z.black,c*.17+M*2.4)}let X=new R0;X.rotation.y=Math.PI,o.add(X);let Y=H+.02,c1=t3(c,s,a.r,a.n,22);X.add(new c0(T0(c1,[Z2(Y,l-.25,Y+.55,l+.12,5)],{cap:[Y+.55,l+.12]}),z.glass));let R=Math.max(a.bezel,Y+.6),o1=Ah(a,t),g1=P9(new i2({map:o1,toneMapped:!1}),e),x1=new c0(T0(c1,[],{cap:[R,l+.15],w:c-3,h:s-3}),g1);X.add(x1);let S1=a.hole,G1=l+.17,K=new k2({color:"#020203",roughness:.15,clearcoat:1});if(S1.kind==="island")p(X,C0(S1.w,S1.h,S1.h/2,.03,{soft:.02,seg:14}),K,0,f(R+S1.y-1.4),G1);else if(S1.kind==="notch"){let M=Y+.6,w=R+S1.h;p(X,C0(S1.w,w-M,2.4,.03,{soft:.02}),K,0,f((M+w)/2),G1)}else S1.kind==="drop"?(p(X,J0(S1.r+.7),K,0,f(R+1.9),G1),p(X,C0(6.4,2,.4,.02),K,0,f(R+.2),G1)):p(X,J0(S1.r),K,0,f(S1.y),G1);p(X,J0(S1.kind==="island"?1.5:1.05),z.lens,S1.kind==="island"?6.2:0,S1.kind==="island"?f(R+S1.y-1.4):f(S1.kind==="notch"?R+2:S1.kind==="drop"?R+1.9:S1.y),G1+.05),p(X,C0(11,.5,.25,.03),z.black,0,s/2-Y-.75,l+.12);let P=k+(a.seam??.04),S=a.unibody?T0(E,[Z2(P-.05,r-.3,P+.2,r,5)],{cap:[P+.2,r],w:c,h:s}):T0(E,[Z2(P,r-.3,P+.6,r+.12,6)],{cap:[P+.6,r+.12],w:c,h:s});if(u.add(new c0(S,z.back)),t.window&&a.window){let M=a.window,w=d({color:t.window,metalness:.05,roughness:.42,clearcoat:.35,clearcoatRoughness:.4},1,!0);p(u,C0(M.w,M.h,M.r,.16,{n:2.6,soft:.14,seg:16}),w,0,f(M.y*s),r-.02)}let C=r+(a.unibody?.16:.12);for(let M of a.islands){let w=M.mat==="glass"?z.glass:M.mat==="frame"?z.frame:M.gloss?z.islandGloss:z.island;p(u,C0(M.w,M.h,M.r,M.up,{n:M.r*2>=Math.min(M.w,M.h)-.1?2:a.n,soft:M.soft??Math.min(.55,M.up*.6),seg:22}),w,M.center?0:g(M.x),f(M.y),r+.06)}if(a.glyph){let M=d({color:"#ffffff",emissive:"#ffffff",emissiveIntensity:.35,roughness:.5});for(let[O,m1]of[[.35,1.15],[2.45,.9],[4.35,.55]])p(u,new x2(a.glyph.r-.75,a.glyph.r+.75,40,1,O,m1),M,g(a.glyph.x),f(a.glyph.y),C+.03);let w=d({color:a3(t.back).multiplyScalar(y?1.35:.93),roughness:.4,metalness:.2});p(u,C0(c*.4,s*.26,3,.05,{seg:6}),w,-c*.22,-s*.17,C),p(u,C0(c*.34,s*.4,3,.05,{seg:6}),w,c*.24,-s*.16,C),p(u,C0(c*.8,9,3,.05,{seg:6}),w,0,-s*.42,C);for(let[O,m1]of[[-.4,.12],[.4,.12],[-.4,-.36],[.4,-.36]])p(u,J0(1.1),z.frame,O*c,m1*s,C+.06)}if(a.screws)for(let M of[-1,1])p(u,J0(1.3),z.logo,M*(c/2-6),-s/2+6,C+.02);if(a.logo){let M=Lh(a.logo,z.logo);M.position.set((a.logo.x?a.logo.x-.5:0)*c,f(a.logo.y*s),C+(a.glyph?.12:.03)),u.add(M)}if(a.marks){let M=H0(640,280,O=>{let m1=(x,q)=>{O.lineWidth=q,O.globalCompositeOperation="source-over",O.stroke(x),O.lineWidth=q-7,O.globalCompositeOperation="destination-out",O.stroke(x),O.globalCompositeOperation="source-over"};O.strokeStyle="#000";let b1=new Path2D;b1.arc(125,128,88,.95,5.33),m1(b1,32);let V=new Path2D;V.arc(318,128,88,.95,5.33),V.moveTo(234,128),V.lineTo(318,128),m1(V,32),O.lineWidth=4,O.beginPath(),O.moveTo(462,48),O.lineTo(478,196),O.lineTo(560,196),O.lineTo(580,48),O.closePath(),O.moveTo(448,48),O.lineTo(594,48),O.moveTo(430,14),O.lineTo(612,208),O.moveTo(612,14),O.lineTo(430,208),O.rect(440,226,168,34),O.moveTo(572,196),O.arc(556,196,16,0,7),O.stroke()}),w=d({color:a3(t.back).multiplyScalar(y?.35:.5),alphaMap:null,map:M,transparent:!0,roughness:.5});w.userData.seeThrough=!0,w.map=M,p(u,new g2(14.6,6.4),w,.6,f(a.logo.y*s+13.7),C+.02)}let t1=new R0;o.add(t1);for(let M of a.lenses.filter(w=>w.ring==="float")){let w=g(M.x),O=f(M.y),m1=r+.12,b1=.5,V=1.5,x=t3(M.r*2,M.r*2,M.r,2,24),q=M.r*.242,s1=(r1,k1)=>p(u,r1,k1,w,O,m1);s1(new K2(M.r-.62,M.r-.62,b1+.1,64,1,!0).rotateX(Math.PI/2).translate(0,0,b1/2),z.lensGap),s1(T0(x,[[[1.4,b1],[.1,b1]],[[.1,b1],[0,b1+.1]],[[0,b1+.1],[0,b1+V-.16]],Z2(0,b1+V-.16,.16,b1+V,4)]),z.lensSide),s1(T0(x,[[[.16,b1+V],[.3,b1+V-.02]],[[.3,b1+V-.02],[q-.12,b1+V+.1]],Z2(q-.12,b1+V+.1,q,b1+V-.02,3).map(([r1],k1)=>[r1,b1+V+.1-.04*k1]),[[q,b1+V-.02],[q,b1+V-.4]]],{w:M.r*2,h:M.r*2}),z.lensTop),s1(F9(M.r-q+.02,b1+V-.12),z.optic(n.eyes[M.eye]??n.eyes.main));let v1=new c0(new g2(M.r*3.1,M.r*3.1),new i2({map:n.soft,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8}));v1.material.userData.seeThrough=!0,v1.position.set(w+.6,O-.8,m1+.02),v1.renderOrder=1,u.add(v1)}for(let M of a.lenses.filter(w=>w.ring!=="float")){let w=!a.islands.length&&M.up>0,O=g(M.x),m1=f(M.y),b1=w?r+.05:r+M.up+.05,V=w?M.up+.4:M.up>1.4?.9:1.35;p(t1,I5(M.r,M.r-(M.ring==="black"?.55:.8),V,.3),M.ring==="black"?z.lensBlack:z.lensRing,O,m1,b1),p(t1,F9(M.r-.5),M.eye?z.optic(n.eyes[M.eye]):z.lens,O,m1,b1+V-.3),p(m,C0(M.r*2.05,M.r*2.05,1.6,1,{soft:.3}),v({color:"#2b2e34",metalness:.7,roughness:.4}),O,m1,-l+2.4).scale.z=i-2.6,p(m,new K2(M.r*.96,M.r*.96,M.up+.6,40).rotateX(Math.PI/2),z.lensBlack,O,m1,r-.3+M.up/2)}for(let M of a.dots){let w=r+(M.up||0)+.2,O=M.kind==="flash"?z.lamp:M.kind==="lidar"?z.lens:z.black;p(u,J0(M.r),O,g(M.x),f(M.y),w),M.up&&!a.islands.length?p(u,I5(M.r+.12,M.r-.4,M.up+.35,.2),a.lenses.some(m1=>m1.ring==="black")?z.lensBlack:z.lensRing,g(M.x),f(M.y),r+.05):M.r>1&&p(u,I5(M.r+.22,M.r-.05,.12,.05),z.frame,g(M.x),f(M.y),w-.05)}let a1=xh(a),W=-l+1.9,u1=r-.5-W,f1={tray:v({color:"#3b3f46",metalness:.75,roughness:.46}),pcb:v({map:n.pcb,metalness:.15,roughness:.55}),can:v({color:"#b9bdc4",metalness:.9,roughness:.32}),plastic:v({color:"#202226",roughness:.6}),copper:v({color:"#d98d55",metalness:.95,roughness:.3},.55),gold:v({color:"#e2b765",metalness:1,roughness:.3},.5),flex:v({color:"#c4722f",roughness:.45,metalness:.2},.8),smd:v({color:"#8a8175",metalness:.4,roughness:.5})};a.inside?Sa({kind:a.inside,lenses:a.lenses,W:c,H:s,T:i,group:m,inside:v,tray:(M,w)=>m.add(new c0(T0(E,[],{cap:[1.8,w],w:c,h:s}),M))}):T();function T(){m.add(new c0(T0(E,[],{cap:[1.8,W]}),f1.tray));let M=(h1,H1,y1,{z:z1=W,rad:N1=1,soft:U=.25,n:C1=2}={})=>p(m,C0(h1.w,h1.h,N1,H1,{soft:U,n:C1}),y1,g(h1.x),f(h1.y),z1),w=u1*.42,O=W+w;a1.boards.forEach(h1=>{if(h1.w<3||h1.h<3)return;let y1=M(h1,w,f1.pcb,{rad:1.6}).geometry.attributes.uv;for(let z1=0;z1<y1.count;z1++)y1.setXY(z1,y1.getX(z1)*h1.w/34,y1.getY(z1)*h1.h/34)});let m1=[a1.soc,a1.memory,a1.modem],b1=(h1,H1,y1)=>m1.some(z1=>Math.abs(h1-z1.x)<z1.w/2+y1&&Math.abs(H1-z1.y)<z1.h/2+y1),V=[],x=11,q=()=>(x=x*16807%2147483647)/2147483647;for(let h1 of a1.boards){let H1=Math.min(160,Math.round(h1.w*h1.h/5));for(let y1=0;y1<H1;y1++){let z1=h1.x-h1.w/2+1.6+Math.round(q()*(h1.w-3.2)/1.5)*1.5,N1=h1.y-h1.h/2+1.6+Math.round(q()*(h1.h-3.2)/1.5)*1.5;b1(z1,N1,1.5)||V.push([z1,N1,.5+q()*.7,q()>.5])}}let s1=new v3(new Y0(1,1,1),f1.smd,V.length),v1=new h0,r1=new K1;V.forEach(([h1,H1,y1,z1],N1)=>{v1.makeScale(z1?y1:y1*1.8,z1?y1*1.8:y1,.5+y1*.4).setPosition(g(h1),f(H1),O+.25),s1.setMatrixAt(N1,v1),s1.setColorAt(N1,r1.set(["#b0a390","#3a3c40","#d8d2c6","#6d5a45"][N1%4]))}),m.add(s1);let k1=Math.min(1.5,u1-w-.3),w1=(h1,H1)=>{M({...h1,w:h1.w+2.2,h:h1.h+2.2},k1*.45,f1.can,{z:O,rad:.8}),M(h1,k1,v({map:H1,roughness:.38,metalness:.25}),{z:O,rad:.7,soft:.15})};w1(a1.soc,n.soc),w1(a1.memory,n.ram),w1(a1.modem,n.rf);let T1=u1*.84;for(let h1 of[a1.battery,a1.battery2]){if(!h1)continue;let H1=h1===a1.battery;M(h1,T1,v({map:H1?yh(h1.w,h1.h):null,color:H1?"#ffffff":"#1d1f23",roughness:.5,metalness:.15}),{rad:1.8,soft:.5}),H1&&M({x:h1.x,y:h1.y-h1.h/2+2.6,w:h1.w-3,h:3.6},.12,f1.gold,{z:W+T1,rad:.5,soft:.05})}if(a.wireless&&a.layout!=="side"){let h1=f(a1.battery.y),H1=W+T1+.16,y1=Math.min(21.5,a1.battery.w/2-6,a1.battery.h/2-7);for(let z1=y1-7.6;z1<=y1;z1+=.95)p(m,new x2(z1,z1+.68,72),f1.copper,0,h1,H1);if(a.magsafe){let z1=f1.can,N1=y1+4.2;for(let U=0;U<18;U++)p(m,new x2(N1-1.5,N1+1.3,6,1,U/18*Math.PI*2,.31),z1,0,h1,H1)}}{let H1=M(a1.subboard,w,f1.pcb,{rad:a.r-3}).geometry.attributes.uv;for(let y1=0;y1<H1.count;y1++)H1.setXY(y1,H1.getX(y1)*2,H1.getY(y1)*.6+.3)}M(a1.port,u1*.72,f1.can,{rad:1.4,soft:.6}),M({...a1.port,y:a1.port.y-5.6,w:9,h:1.8},u1*.6,f1.gold,{rad:.3}),M(a1.speaker,u1*.8,f1.plastic,{rad:1.6,soft:.5}),p(m,C0(a1.speaker.w-5,a1.speaker.h-6,1,.12),v({map:n.holes,roughness:.6}),g(a1.speaker.x),f(a1.speaker.y),W+u1*.8),M(a1.motor,u1*.78,f1.can,{rad:1.6,soft:.5});let F1=(h1,H1,y1,z1,N1,U)=>{M({x:h1,y:(H1+y1)/2,w:z1,h:y1-H1},.14,U,{z:N1,rad:.4,soft:.05});for(let C1 of[H1+1,y1-1])M({x:h1,y:C1,w:z1+2.4,h:2.8},.5,f1.plastic,{z:N1-.05,rad:.4,soft:.1})},M1=a1.battery;a.layout==="side"?F1(c*.61,s*.585,s-21,2.6,W+T1+.05,f1.flex):(F1(c*.14,M1.y-M1.h/2-4,s-21,3,W+T1+.05,f1.flex),F1(c*.86,M1.y-M1.h/2-4,s-21,1.8,W+T1+.05,f1.plastic));for(let h1 of[...a1.boards,a1.subboard])for(let[H1,y1]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let z1=h1.x+H1*(h1.w/2-2),N1=h1.y+y1*(h1.h/2-2);b1(z1,N1,1.2)||p(m,J0(.95),f1.can,g(z1),f(N1),O+.75)}}let N={},G=[],Q=new i2({visible:!1});for(let M of["battery","soc","memory","modem","camera","port","speaker"]){let w=a1[M];N[M]={x:g(w.x),y:f(w.y),z:r-.3,w:w.w,h:w.h};let O=p(m,new g2(Math.max(w.w,11),Math.max(w.h,11)),Q,g(w.x),f(w.y),M==="battery"?r:r+.6);O.userData.part=M,G.push(O)}{let M=[...a.lenses].sort((w,O)=>w.x-O.x||O.y-w.y)[0];N.camera.tip={x:g(M.x),y:f(M.y),w:M.r*2}}return N.display={x:0,y:s*.18,z:-l-.2,w:c-4,h:s-4},x1.userData.part="display",G.push(x1),{root:h,shell:o,exterior:u,internals:m,lay:a1,anchors:N,targets:G,screen:x1,size:{W:c,H:s,T:i},dispose(){let M=new Set([...Object.values(O5),...Object.values(O5.eyes)]);h.traverse(w=>{w.isMesh&&(w.userData.keepGeo||w.geometry.dispose(),w.material.map&&!M.has(w.material.map)&&!w.material.map.userData.keep&&w.material.map.dispose(),w.material.dispose(),w.isInstancedMesh&&w.dispose())})}}}var U3=[{id:"battery",name:"Batterij",cool:18,warm:38,hot:44,what:"Slijt het snelst van warmte. Onder de 38° blijft hij het langst goed."},{id:"soc",name:"Processor",cool:22,warm:58,hot:75,what:"Rekent alles uit en maakt de meeste warmte. Bij te veel hitte gaat hij vanzelf langzamer werken."},{id:"memory",name:"Geheugen",cool:22,warm:52,hot:68,what:"Zit tegen de processor aan en warmt daardoor mee op."},{id:"modem",name:"Modem",cool:22,warm:50,hot:65,what:"Regelt 4G, 5G en wifi. Wordt warm bij slecht bereik of als je een hotspot deelt."},{id:"camera",name:"Camera’s",cool:20,warm:44,hot:55,what:"Worden warm bij lang filmen, vooral in 4K."},{id:"display",name:"Scherm",cool:20,warm:40,hot:47,what:"Geeft warmte af als de helderheid hoog staat. Dit is de kant die je voelt."},{id:"port",name:"Laadpoort",cool:20,warm:42,hot:52,what:"Warmt op tijdens snelladen. Haal de kabel los als hij echt heet wordt."},{id:"speaker",name:"Luidspreker",cool:20,warm:42,hot:52,what:"Blijft meestal koel en volgt de temperatuur van de behuizing."}],Ha=a=>U3.find(t=>t.id===a),X7=[{id:"cool",name:"Koel"},{id:"fine",name:"Prettig"},{id:"warm",name:"Warm"},{id:"hot",name:"Te heet"}],U5=(a,t,e)=>a+(t-a)*e,$0=(a,t=0,e=1)=>Math.min(e,Math.max(t,a));function Sh(a,t){let{cool:e,warm:c,hot:s}=a;return t<=e?$0(U5(.2,0,(e-t)/15)):t<=c?U5(.2,.6,(t-e)/(c-e)):t<=s?U5(.6,.85,(t-c)/(s-c)):$0(U5(.85,1,(t-s)/12))}function _h(a){return a<.2?X7[0]:a<.6?X7[1]:a<.85?X7[2]:X7[3]}var Y7=[[0,43,86,245],[.2,31,155,242],[.38,24,196,192],[.5,111,214,156],[.6,255,194,61],[.72,255,134,34],[.85,247,56,36],[1,201,15,58]];function I9(a){let t=$0(a),e=1;for(;e<Y7.length-1&&t>Y7[e][0];)e++;let c=Y7[e-1],s=Y7[e],i=$0((t-c[0])/(s[0]-c[0]));return[1,2,3].map(l=>Math.round(U5(c[l],s[l],i)))}var F4=a=>`rgb(${I9(a).join(" ")})`;function Va(a){let t=Number(a);return Number.isFinite(t)?(Math.abs(t)>=1e3?t/=1e3:Math.abs(t)>=200&&(t/=10),t>5&&t<130?t:null):null}var Hh={0:"soc",1:"soc",2:"battery",4:"port",5:"modem",9:"soc",10:"soc",11:"display",12:"modem",13:"soc",14:"modem",15:"camera",17:"speaker"};function Vh(a){let t={};if(!a)return t;let e=a.indexOf("Current temperatures from HAL"),c=s=>{let i={};for(let l of s.matchAll(/\bTemperature\{mValue=(-?[\d.]+),\s*mType=(\d+)/g)){let r=Hh[l[2]],n=Va(l[1]);r&&n!==null&&(i[r]=Math.max(i[r]??-1/0,n))}return i};return Object.assign(t,c(e>=0?a.slice(0,e):a)),e>=0&&Object.assign(t,c(a.slice(e))),t}var Eh=[[/batt|^bms/i,"battery"],[/usb|conn[-_]?therm|charg|chg/i,"port"],[/cam[-_]|camera|flash/i,"camera"],[/modem|mdm|[-_]?pa[-_]?therm|rf[-_]?pa|wifi|wlan|^mtktspa|^mtktswmt/i,"modem"],[/cpu|gpu|soc|^tsens|^big|^little|^mid$|^g3d|apc|npu|tpu/i,"soc"],[/disp|lcd|panel/i,"display"],[/ddr|dram|ufs|nand/i,"memory"],[/spk|speaker/i,"speaker"]];function kh(a){var e;let t={};for(let{type:c,temp:s}of a||[]){let i=(e=Eh.find(([r])=>r.test(c)))==null?void 0:e[1],l=Va(s);i&&l!==null&&(t[i]=Math.max(t[i]??-1/0,l))}return t}function N9(a){let t=(a||[]).filter(e=>e.max>e.min&&e.cur>0);return t.length?t.reduce((e,c)=>e+$0((c.cur-c.min)/(c.max-c.min)),0)/t.length:null}function Ea(a){let t=(a==null?void 0:a.battery)||{},e={...kh(a==null?void 0:a.zones),...Vh(a==null?void 0:a.thermal)};if(Number.isFinite(t.temp)&&t.temp>-40&&t.temp<110&&(e.battery=t.temp),e.battery===void 0)return null;let c=e.battery,s=a.load??N9(a.cores)??.25,i=Number.isFinite(a.headroom)?$0((a.headroom-.6)/.4,0,1.5):0,l=t.charging?$0(Math.abs(t.current||1500)/1e3,.3,6):0,r=$0(a.brightness??.4),n=e.soc??c+3+14*s+9*i,h=Math.max(0,n-c),o={battery:c,soc:n,memory:c+h*.68,modem:c+1.2+h*.34,camera:c-.6+h*.2,display:c-2.2+r*3.6+h*.08,port:c-1.4+(t.wireless?.6:l*1.5),speaker:c-1.8};return U3.map(u=>{let m=e[u.id]!==void 0,g=m?e[u.id]:o[u.id],f=Sh(u,g);return{...u,temp:g,measured:m,level:f,state:_h(f)}})}var ka=a=>a.reduce((t,e)=>e.level>t.level?e:t),Th=new Intl.NumberFormat("nl-NL",{minimumFractionDigits:1,maximumFractionDigits:1}),G5=(a,t=!0)=>t?Th.format(a):String(Math.round(a));var Z4={yaw:-.34,pitch:.1},q5=48,K7=96,J7=class{constructor(t,{onFrame:e,onPick:c,onSlow:s,reducedMotion:i=!1}={}){this.canvas=t,this.onFrame=e,this.onPick=c,this.onSlow=s,this.slow=0,this.settled=1/0,this.calm=i,this.renderer=new U7({canvas:t,antialias:!0,alpha:!0,powerPreference:"low-power"}),this.renderer.toneMapping=e7,this.renderer.toneMappingExposure=1.02,this.scene=new p4,this.camera=new D0(20,1,50,2e3),this.scene.environment=this.studio();let l=new z4("#fffaf2",1.5);l.position.set(-120,160,260);let r=new z4("#e4efff",.7);r.position.set(180,40,120),this.scene.add(l,r),this.pivot=new R0,this.scene.add(this.pivot);let n=new Uint8Array(q5*K7*4).fill(255);this.heatTex=new g4(n,q5,K7,K0),this.heatTex.colorSpace=L0,this.heatTex.magFilter=this.heatTex.minFilter=s2,this.shared={uHeat:{value:this.heatTex},uInside:{value:1},uOutside:{value:0},uToPhone:{value:new h0},uSize:{value:new p1(72,150)}},this.now={yaw:Z4.yaw,pitch:Z4.pitch,open:0,heat:0,zoom:1},this.to={...this.now},this.levels={},this.shown={},this.selected=null,this.marker=null,this.controls(),new ResizeObserver(()=>this.resize()).observe(t.parentElement),this.resize()}studio(){let t=new p4,e=(i,l,r,n,h,o,u="#ffffff")=>{let m=new c0(new g2(i,l),new i2({color:new K1(u).multiplyScalar(o),side:n2}));m.position.set(r,n,h),m.lookAt(0,0,0),t.add(m)};t.add(new c0(new L5(50,32,16),new i2({color:new K1("#8b9298").multiplyScalar(.62),side:k0}))),e(12,34,-26,6,12,5.5),e(5,36,27,0,8,6.5),e(34,12,0,30,8,4.5),e(12,26,26,6,-20,4),e(12,26,-24,0,-24,4),e(40,10,0,-30,4,.9,"#cfd6dc"),e(3,26,-9,8,34,2.4);let c=new S4(this.renderer),s=c.fromScene(t,.012).texture;return c.dispose(),s}setPhone(t,e,{keepPose:c=!0}={}){this.phone&&(this.pivot.remove(this.phone.root),this.phone.dispose(),this.marker=null),this.phone=_a(t,e,this.shared),this.slow=0,this.settled=performance.now()+3500,this.pivot.add(this.phone.root);let{W:s,H:i}=this.phone.size;this.shared.uSize.value.set(s,i),c||(Object.assign(this.now,Z4),Object.assign(this.to,Z4)),this.fade=[];let l=new Set;this.phone.exterior.traverse(h=>{h.isMesh&&!l.has(h.material)&&(l.add(h.material),this.fade.push(h))});let r=new Set;this.phone.shell.traverse(h=>h.isMesh&&r.add(h.material));let n=new Map;this.phone.exterior.traverse(h=>{if(!(!h.isMesh||!r.has(h.material))){if(!n.has(h.material)){let o=h.material,u=o.clone();u.onBeforeCompile=o.onBeforeCompile,u.customProgramCacheKey=o.customProgramCacheKey,n.set(o,u)}h.material=n.get(h.material)}}),this.fadeMats=new Set,this.phone.exterior.traverse(h=>h.isMesh&&this.fadeMats.add(h.material)),this.resize(),this.paintHeat(),this.mark()}setView(t,e=!1){this.view=t,this.to.open=t==="inside"?1:0,this.to.heat=t==="heat"?1:0,t==="inside"&&!this.facingBack()&&this.face("back"),(e||this.calm)&&Object.assign(this.now,{open:this.to.open,heat:this.to.heat}),this.kick()}facingBack(){return Math.cos(this.to.yaw)>0}face(t){let e=Math.round(this.to.yaw/(Math.PI*2))*Math.PI*2;this.to.yaw=e+(t==="front"?Math.PI+.34:Z4.yaw),this.to.pitch=Z4.pitch,this.calm&&Object.assign(this.now,{yaw:this.to.yaw,pitch:this.to.pitch}),this.kick()}flip(){return this.face(this.facingBack()?"front":"back"),this.facingBack()}setHeat(t){for(let e of t)this.levels[e.id]=e.level;(this.calm||!Object.keys(this.shown).length)&&(Object.assign(this.shown,this.levels),this.paintHeat()),this.kick()}paintHeat(){if(!this.phone||!Object.keys(this.shown).length)return;let{W:t,H:e}=this.phone.size,c=this.phone.lay,s=this.heatTex.image.data,i=[],l=(h,o,u,m=1)=>h&&o!==void 0&&i.push([h.x,h.y,h.w/2,h.h/2,o,2*u*u,m]),r=this.shown;l(c.battery,r.battery,9),l(c.battery2,r.battery,6),l(c.soc,r.soc,7.5,1.7),l(c.memory,r.memory,6,1.2),l(c.modem,r.modem,6,1.1),l(c.camera,r.camera,6),l(c.port,r.port,3.4,1.1),l(c.speaker,r.speaker,5),l(c.motor,r.speaker,5);let n=Math.max(0,(r.battery??.3)-.09);for(let h=0;h<K7;h++)for(let o=0;o<q5;o++){let u=(o+.5)/q5*t,m=(1-(h+.5)/K7)*e,g=n*.09,f=.09;for(let[p,y,b,z,E,H,k]of i){let Z=Math.max(0,Math.abs(u-p)-b),L=Math.max(0,Math.abs(m-y)-z),A=Math.exp(-(Z*Z+L*L)/H)*k;g+=E*A,f+=A}let d=I9(g/f),v=(h*q5+o)*4;s[v]=d[0],s[v+1]=d[1],s[v+2]=d[2],s[v+3]=$0(g/f)*255}this.heatTex.needsUpdate=!0}select(t){this.selected=t,this.mark(),this.kick()}mark(){if(!this.phone)return;this.marker&&(this.marker.removeFromParent(),this.marker.geometry.dispose(),this.marker.material.dispose(),this.marker=null);let t=this.phone.anchors[this.selected];if(!t||this.selected==="display")return;let e=t3(t.w+3.4,t.h+3.4,2.6,2,8),c=T0(e,[[[0,0],[.75,0]]]);this.marker=new c0(c,new i2({color:"#ffffff",side:n2,transparent:!0,depthTest:!1,toneMapped:!1})),this.marker.position.set(t.x,t.y,t.z+1.2),this.marker.renderOrder=10,this.phone.root.add(this.marker)}controls(){let t=this.canvas,e=t.parentElement,c=null,s=0,i=null;e.addEventListener("pointerdown",r=>{c||(c=[r.clientX,r.clientY],s=0,i=r.pointerId)}),e.addEventListener("pointermove",r=>{if(!c||r.pointerId!==i)return;s>=7&&!e.hasPointerCapture(i)&&e.setPointerCapture(i);let n=r.clientX-c[0],h=r.clientY-c[1];c=[r.clientX,r.clientY],s+=Math.abs(n)+Math.abs(h),this.to.yaw+=n*.0095,this.to.pitch=$0(this.to.pitch+h*.005,-.6,.6),this.kick()});let l=r=>{r.pointerId===i&&(c&&s<7&&r.type==="pointerup"&&r.target===t&&this.pick(r),c=null)};e.addEventListener("pointerup",l),e.addEventListener("pointercancel",l),e.addEventListener("pointerleave",l),t.addEventListener("keydown",r=>{let n={ArrowLeft:[-.25,0],ArrowRight:[.25,0],ArrowUp:[0,-.12],ArrowDown:[0,.12]}[r.key];n&&(r.preventDefault(),this.to.yaw+=n[0],this.to.pitch=$0(this.to.pitch+n[1],-.6,.6),this.kick())})}pick(t){var l;if(!this.phone||this.view==="outside")return;let e=this.canvas.getBoundingClientRect(),c=new V5;c.setFromCamera(new p1((t.clientX-e.left)/e.width*2-1,1-(t.clientY-e.top)/e.height*2),this.camera);let s=Math.cos(this.now.yaw)>0,i=c.intersectObjects(this.phone.targets.filter(r=>r.userData.part==="display"!==s),!1)[0];(l=this.onPick)==null||l.call(this,i?i.object.userData.part:null)}resize(){var o;let t=this.canvas.parentElement,e=t.clientWidth,c=t.clientHeight;if(!e||!c)return;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2.5)),this.renderer.setSize(e,c,!1),this.camera.aspect=e/c;let{W:s,H:i}=((o=this.phone)==null?void 0:o.size)||{W:74,H:158},l=Math.tan(this.camera.fov*Math.PI/360),r=this.margin??{top:0,bottom:0,left:0,right:0},n=Math.max(.2,(c-r.top-r.bottom)/c),h=Math.max(.2,(e-r.left-r.right)/e);this.dist=Math.max(i*1.045/2/l/n,s*1.16/2/l/this.camera.aspect/h)+8,this.camera.position.set(0,0,this.dist),this.camera.setViewOffset(e,c,(r.right-r.left)/2,(r.bottom-r.top)/2,e,c),this.camera.updateProjectionMatrix(),this.kick(!0)}scale(){var e;let t=this.canvas.parentElement.clientHeight;return(((e=this.phone)==null?void 0:e.size.H)??150)/(2*Math.tan(this.camera.fov*Math.PI/360)*this.dist)*t}kick(t=!1){if(t&&this.draw(),this.raf)return;let e=performance.now(),c=s=>{let i=s-e,l=Math.min(.05,i/1e3);e=s,s>this.settled&&(this.slow=i>40&&i<400?this.slow+i:Math.max(0,this.slow-20)),this.slow>900&&this.onSlow&&(this.onSlow(),this.onSlow=null);let r=this.tick(l);this.draw(),this.raf=r?requestAnimationFrame(c):0};this.raf=requestAnimationFrame(c)}tick(t){let e=!1,c=(i,l)=>{let r=this.to[i]-this.now[i];if(Math.abs(r)<6e-4){this.now[i]=this.to[i];return}this.now[i]+=r*(1-Math.exp(-t*l)),e=!0};c("yaw",9),c("pitch",9),c("open",4.2),c("heat",5);let s=!1;for(let i in this.levels){let l=this.levels[i]-(this.shown[i]??0);Math.abs(l)<.003||(this.shown[i]+=l*(1-Math.exp(-t*3)),s=e=!0)}return s&&this.paintHeat(),e}draw(){var r;let t=this.phone;if(!t)return;let{yaw:e,pitch:c,open:s,heat:i}=this.now;this.pivot.rotation.set(c,e,0),t.exterior.position.z=s*s*46;let l=$0(1-s*1.25);t.exterior.visible=l>.01;for(let n of this.fadeMats){let h=l<.995||!!n.userData.seeThrough;n.transparent!==h&&(n.transparent=h,n.needsUpdate=!0),n.opacity=l,n.depthWrite=!n.polygonOffset&&(!h||l>.5)}t.internals.visible=s>.002,this.shared.uInside.value=$0(s*1.6-.6),this.shared.uOutside.value=Math.max(i,0),this.marker&&(this.marker.visible=Math.max(s,i)>.6&&Math.cos(e)>.15),this.scene.updateMatrixWorld(!0),this.shared.uToPhone.value.copy(t.root.matrixWorld).invert(),this.renderer.render(this.scene,this.camera),(r=this.onFrame)==null||r.call(this)}where(t){var n;let e=(n=this.phone)==null?void 0:n.anchors[t];if(!e)return null;let c=new j(e.x,e.y,e.z),{W:s,H:i,T:l}=this.phone.size;t==="display"&&c.set(Math.cos(this.now.yaw)>0?s/2:0,Math.cos(this.now.yaw)>0?-i*.06:0,-l/2),c.applyMatrix4(this.phone.root.matrixWorld).project(this.camera);let r=this.canvas.parentElement;return{x:(c.x*.5+.5)*r.clientWidth,y:(.5-c.y*.5)*r.clientHeight}}get backness(){return Math.cos(this.now.yaw)}snapshot(t="image/webp",e=.9){return this.draw(),this.canvas.toDataURL(t,e)}};var I1=(a,t,e,c=0,s="metal")=>({x:a,y:t,r:e,up:c,ring:s}),e0=(a,t,e,c="flash",s=0)=>({x:a,y:t,r:e,kind:c,up:s}),n1=(a,t,e,c={})=>({name:a,back:t,frame:e,...c}),h2={n:2.3,edge:.7,bezel:1.6,finish:"matte",layout:"left",wireless:!0,hole:{kind:"punch",r:1.8,y:4.6},islands:[],lenses:[],dots:[],buttons:[{side:"right",y:.255,len:20},{side:"right",y:.375,len:11}]},Oa={icon:"samsung",w:19,y:.86},j9={...h2,brand:"Samsung",size:[70.5,146.9,7.2],r:9,n:2,edge:.6,edgeB:.95,seam:.17,bezel:2.2,logo:{icon:"samsung",w:24,y:.7895,mirror:!0},marks:!0,wall:"s25",inside:"s25",lenses:[["wide",12.45],["main",28.55],["tele",44.6]].map(([a,t])=>({...I1(12.55,t,7.28,0,"float"),eye:a})),dots:[e0(26.7,20.6,2.25)],hole:{kind:"punch",r:1.75,y:5.7},buttons:[{side:"right",y:.25,len:20.3,w:2.54,z:-.25},{side:"right",y:.4203,len:11.3,w:2.54,z:-.25}],antennas:{left:[12.6,134.3],right:[12.6,134.3],top:[44.4],bottom:[10,60.6]},ports:{bottom:[["slot",13.4,24],["usb",35.25],["hole",42],["sim",44.7,59.2]],top:[20,23.1]}},W5={...j9,size:[75.8,158.4,7.3],inside:"s25plus",logo:{icon:"samsung",w:23.7,y:.804,mirror:!0},lenses:[["wide",13.1],["main",30],["tele",47]].map(([a,t])=>({...I1(13.05,t,7.65,0,"float"),eye:a})),dots:[e0(27.8,21.4,2.25)],buttons:[{side:"right",y:.2424,len:20.2,w:2.54,z:-.25},{side:"right",y:.3997,len:11.2,w:2.54,z:-.25}],antennas:{left:[12.9,145.3],right:[12.9,145.3],top:[47],bottom:[12.7,63.1]},ports:{bottom:[["slot",16,26.6],["usb",37.9],["hole",44.7],["sim",47.4,61.9]],top:[21.6,24.7]}},Ta={...h2,brand:"Samsung",logo:Oa,size:[71.7,149.6,7.2],r:10.4,islands:[{x:12.9,y:29.4,w:18,h:50.4,r:9,up:1.1,mat:"body"}],lenses:[I1(12.9,13.4,6.4,1.1),I1(12.9,29.4,6.4,1.1),I1(12.9,45.4,6.4,1.1)],dots:[e0(27,21.3,2.3)]},Q7=(a,t,e,c,...s)=>s.map((i,l)=>({...I1(a,i,t,e,c),eye:["wide","main","tele"][l]})),t8=(a,t,e,c)=>[{side:"right",y:a,len:t,w:2.5,z:-.2},{side:"right",y:e,len:c,w:2.5,z:-.2}],O9={...j9,size:[70.6,147,7.6],wall:null,inside:null,marks:!1,seam:0,lenses:Q7(12.5,6.83,1.5,"metal",12.7,28.6,44.8),dots:[e0(26.2,20.7,2.2)],hole:{kind:"punch",r:1.7,y:5.8},buttons:t8(.249,19.2,.42,10.6),antennas:{left:[12.7,134.3],right:[12.7,134.3],top:[44.4],bottom:[12.5,60.9]}},q9={...h2,brand:"Samsung",size:[77.6,162.8,8.2],r:7.2,n:2,bezel:2,edge:.6,edgeB:.95,logo:{icon:"samsung",w:23.6,y:.8097,mirror:!0},hole:{kind:"punch",r:1.7,y:6},lenses:[...Q7(14.2,8.2,0,"float",14.3,32.6,50.8),{...I1(30.9,32.4,4.9,1.1,"black"),eye:"tele"}],dots:[e0(30.9,14.3,4.9,"sensor",1.1),e0(30.9,23.4,1.65)],buttons:t8(.256,20.6,.4145,11.3),antennas:{left:[14.2,148.5],right:[14.2,148.5],top:[48],bottom:[12.3,64]}},Fa={...q9,size:[79,162.3,8.6],r:2.2,edge:1.3,edgeB:1.3,bezel:3.2,logo:{icon:"samsung",w:23.8,y:.809,mirror:!0},hole:{kind:"punch",r:1.7,y:6.2},lenses:[...Q7(14.9,7.8,1.5,"metal",13.9,32.1,50.4),{...I1(31.7,32.1,4.75,1.1),eye:"tele"}],dots:[e0(31.7,13.9,4.75,"sensor",1.1),e0(31.7,23.1,2)],buttons:t8(.255,20.3,.413,10.8),antennas:{left:[13.9,148.5],right:[13.9,148.5],top:[48],bottom:[13.8,62]}},U9={...h2,brand:"Samsung",logo:Oa,wireless:!1,bezel:2.2,r:10,finish:"gloss",keyIsland:!0},X9={icon:"google",w:10.5,y:.5},Y9=[{side:"right",y:.3,len:10},{side:"right",y:.425,len:20}],X5=(a,t,e)=>({layout:"bar",islands:[{x:0,y:27,w:a,h:25,r:12.5,up:2.2,mat:"frame",center:!0},{x:0,y:27,w:a-3.4,h:21.6,r:10.8,up:2.6,mat:"glass",center:!0}],lenses:t.map(([c,s])=>I1(c,27,s,2.6,"black")),dots:e.map(([c,s,i,l])=>e0(c,s,i,l,2.6))}),j5={...h2,brand:"Google",size:[72,152.8,8.6],r:11.6,logo:X9,buttons:Y9,polish:!0,bezel:1.4,...X5(63,[[15.6,6.6],[30.6,6.6],[44,5]],[[55,23,2.2,"flash"],[55,31,2,"sensor"]])},Ua={...j5,polish:!1,finish:"gloss",bezel:1.7,...X5(63,[[15.6,6.6],[30.6,6.2],[43.6,4.6]],[[54.6,27,2.3,"flash"]])},Fh={...Ua,size:[72,152.8,8.5],...X5(63,[[17,6.6],[36,6.6]],[[53,27,2.3,"flash"]])},Za={...h2,brand:"Google",size:[70.8,150.5,8.9],r:12.6,edge:1.9,logo:X9,buttons:Y9,finish:"gloss",layout:"bar",bezel:2,islands:[{x:0,y:27,w:70.4,h:24,r:2.4,up:1.8,mat:"frame",center:!0},{x:24.5,y:27,w:36,h:17.6,r:8.8,up:2.1,mat:"glass"}],lenses:[I1(15.6,27,6,2.1,"black"),I1(33.4,27,6,2.1,"black")],dots:[e0(52,27,2.6,"flash",1.8)]},Zh={...h2,brand:"Google",size:[73.3,154.7,8.9],r:11.8,logo:X9,buttons:Y9,bezel:2.4,layout:"bar",islands:[{x:22.5,y:18.6,w:34,h:15.4,r:7.7,up:.5,mat:"glass"}],lenses:[I1(14.2,18.6,5.6,.5,"black"),I1(30.6,18.6,5.2,.5,"black")],dots:[e0(46,18.6,2.3)]},Ga={icon:"apple",w:12.6,y:.5},K9=[{side:"left",y:.31,len:9},{side:"left",y:.4,len:9},{side:"left",y:.225,len:5.4},{side:"right",y:.34,len:17},{side:"right",y:.585,len:15,flush:!0}],Y5={...h2,brand:"Apple",n:2.7,edge:1.1,logo:Ga,buttons:K9,finish:"matte",hole:{kind:"island",w:19.6,h:5.6,y:6.2},bezel:1.5,layout:"side",magsafe:!0},qa=a=>({islands:[{x:21.4*a,y:21.4*a,w:38.6*a,h:38.6*a,r:10.6*a,up:1.6,mat:"body",gloss:!0}],lenses:[I1(12.6*a,12.6*a,7.8*a,1.6),I1(12.6*a,30.4*a,7.8*a,1.6),I1(30.8*a,21.5*a,7.8*a,1.6)],dots:[e0(31*a,8.6*a,2.6*a,"flash",1.6),e0(31*a,34.6*a,2.6*a,"lidar",1.6),e0(21.6*a,21.5*a,.6,"mic",1.6)]}),Da={...Y5,size:[71.9,150,8.75],r:13.4,edge:1.9,layout:"left",unibody:!0,bezel:1.3,logo:{...Ga,y:.615},window:{x:0,y:.625,w:59,h:97,r:10,center:!0},islands:[{x:0,y:22.4,w:69.6,h:41,r:12.6,up:3,mat:"body",center:!0,soft:1.9}],lenses:[I1(13.8,13,8,3),I1(13.8,31.6,8,3),I1(31.8,22.3,8,3)],dots:[e0(60,12.4,2.7,"flash",3),e0(60,32.4,2.7,"lidar",3),e0(60,22.4,.7,"mic",3)]},Ra={...Y5,size:[71.6,147.6,7.8],r:12.6,islands:[{x:13.4,y:22.6,w:18.4,h:37.6,r:9.2,up:1.5,mat:"body",gloss:!0}],lenses:[I1(13.4,13.4,7.4,1.5),I1(13.4,31.8,7.4,1.5)],dots:[e0(28.6,22.6,2.5),e0(13.4,22.6,.5,"mic",1.5)]},Pa={...Y5,size:[71.6,147.6,7.8],r:12.2,buttons:K9.slice(0,4),islands:[{x:18.8,y:18.8,w:32,h:32,r:9.2,up:1.3,mat:"body",gloss:!0}],lenses:[I1(11.8,11.8,6.7,1.3),I1(25.8,25.8,6.7,1.3)],dots:[e0(25.8,11.8,2.4,"flash",1.3),e0(11.8,25.8,.5,"mic",1.3)]},Dh={hole:{kind:"notch",w:26,h:5.4,y:0},bezel:2.1},W9={...Y5,size:[71.5,149.6,8.25],r:13.2,bezel:1.2,...qa(1)},Rh={...W9,size:[70.6,146.6,8.25],r:12.6,bezel:1.5,buttons:K9.slice(0,4),...qa(.97)},Ba={...h2,brand:"OnePlus",size:[76.5,162.9,8.5],r:9.6,logo:{icon:"oneplus",w:8.6,y:.5},buttons:[{side:"right",y:.38,len:11},{side:"right",y:.26,len:20},{side:"left",y:.24,len:7}],islands:[{x:27.4,y:29,w:45,h:45,r:22.5,up:1.6,mat:"frame"},{x:27.4,y:29,w:41.4,h:41.4,r:20.7,up:2,mat:"glass"}],lenses:[I1(18.6,20.4,6.4,2,"black"),I1(36.2,20.4,6.4,2,"black"),I1(18.6,37.8,6.4,2,"black")],dots:[e0(36.2,37.8,2.8,"flash",2)]},Ia={...h2,brand:"Xiaomi",size:[71.2,152.3,8.1],r:11.4,logo:{icon:"xiaomi",w:7.6,y:.88,x:.15},finish:"matte",islands:[{x:23.4,y:23.4,w:39.6,h:39.6,r:10.6,up:1.9,mat:"frame"},{x:23.4,y:23.4,w:37.4,h:37.4,r:9.6,up:2.2,mat:"glass"}],lenses:[I1(14.4,14.4,6.2,2.2,"black"),I1(32.4,14.4,6.2,2.2,"black"),I1(14.4,32.4,6.2,2.2,"black")],dots:[e0(32.4,32.4,2.8,"flash",2.2)]},Ph={...h2,brand:"Nothing",size:[77.5,163.5,8.35],r:11.6,finish:"gloss",wireless:!1,layout:"bar",bezel:1.9,logo:{text:"NOTHING",w:12,y:.93,x:.17},glyph:{x:38.75,y:31,r:27},clear:!0,buttons:[{side:"right",y:.31,len:12},{side:"left",y:.27,len:9},{side:"left",y:.345,len:9}],islands:[{x:0,y:31,w:46.5,h:46.5,r:23.2,up:.7,mat:"body",center:!0},{x:0,y:31,w:43,h:15,r:7.5,up:1.7,mat:"glass",center:!0}],lenses:[I1(24.6,31,5.6,1.7,"black"),I1(38.7,31,5.6,1.7,"black"),I1(52.9,31,5.6,1.7,"black")],dots:[e0(51.5,18.5,2.2,"flash",.7)]},Wa={...h2,brand:"Fairphone",size:[73.3,156.5,9.6],r:9.6,wireless:!1,bezel:2.6,logo:{icon:"fairphone",w:24,y:.5},screws:!0,lenses:[I1(13.6,14.4,7,0),I1(13.6,33,7,0)],dots:[e0(13.6,46.4,2.8)]},Bh={...Wa,size:[75.8,161.6,9.6],r:10.6,bezel:2.4,islands:[{x:21.6,y:22.6,w:36,h:38,r:11,up:1.4,mat:"body"}],lenses:[I1(13.4,13.6,6,1.4),I1(13.4,31.6,6,1.4),I1(29.6,22.6,6,1.4)],dots:[e0(30,9.8,1.9,"flash",1.4)]},G9=[n1("Cobalt Violet","#6f6c93","#8b88ab"),n1("Sky Blue","#b9cfdf","#c6d7e3"),n1("Black","#25262a","#3a3b40"),n1("White","#eceeed","#d9dbdb")],Na=[n1("Navy","#2b4377","#41598f",{top:"#3d5b98"}),n1("Icyblue","#cdd6e6","#cdd7e8"),n1("Mint","#d2e4d8","#d3e3da"),n1("Silver Shadow","#a2a3a7","#b9babe",{top:"#c6c7cb"}),n1("Pinkgold","#ead8ca","#ecd6c4"),n1("Coralred","#f4767b","#ee747a"),n1("Blueblack","#333743","#434854",{top:"#464b59"})],B0={obsidian:n1("Obsidian","#2b2d30","#3a3c40"),porcelain:n1("Porcelain","#ece9e1","#d6d1c6")},Q1=(a,t,e,c)=>({...e,id:a,name:t,...c}),D4=[Q1("s26-ultra","Galaxy S26 Ultra",q9,{codes:["SM-S948"],size:[78.1,163.6,7.9],r:10.6,n:2.3,colors:G9,islands:[{x:13.8,y:33,w:20.4,h:57.2,r:10.2,up:1.3,mat:"body"}],lenses:[I1(13.8,14.6,7.3,1.3),I1(13.8,33,7.3,1.3),I1(13.8,51.4,7.3,1.3),I1(31.4,42.4,4.3)],dots:[e0(31.4,17.5,1.7,"sensor"),e0(31.4,27,2.3)]}),Q1("s26-plus","Galaxy S26+",Ta,{codes:["SM-S947"],size:[75.8,158.4,7.3],r:10.8,colors:G9}),Q1("s26","Galaxy S26",Ta,{codes:["SM-S942"],colors:G9}),Q1("s25-ultra","Galaxy S25 Ultra",q9,{codes:["SM-S938"],colors:[n1("Titanium Silverblue","#8f97ad","#c3cad8",{top:"#d6dcec"}),n1("Titanium Black","#2d2e31","#47484b"),n1("Titanium Gray","#a19e99","#b3afa8"),n1("Titanium Whitesilver","#dfe1e2","#d3d5d6")]}),Q1("s25-plus","Galaxy S25+",W5,{codes:["SM-S936"],colors:Na}),Q1("s25","Galaxy S25",j9,{codes:["SM-S931"],colors:Na}),Q1("s24-ultra","Galaxy S24 Ultra",Fa,{codes:["SM-S928"],colors:[n1("Titanium Gray","#98958f","#aaa59c"),n1("Titanium Black","#36373a","#4c4d50"),n1("Titanium Violet","#5d5870","#7b768b"),n1("Titanium Yellow","#e4d9b4","#d3c7a2")]}),Q1("s24-plus","Galaxy S24+",O9,{codes:["SM-S926"],size:[75.9,158.5,7.7],logo:W5.logo,dots:W5.dots,antennas:W5.antennas,ports:W5.ports,lenses:Q7(13.05,7.1,1.5,"metal",13.1,30,47),buttons:t8(.2424,20.2,.3997,11.2),colors:[n1("Cobalt Violet","#57536c","#6f6b83"),n1("Onyx Black","#2c2d30","#43444a"),n1("Marble Gray","#c9cacb","#cfd0d1"),n1("Amber Yellow","#f0dfae","#e3d3a5")]}),Q1("s24","Galaxy S24",O9,{codes:["SM-S921"],colors:[n1("Cobalt Violet","#57536c","#6f6b83"),n1("Onyx Black","#2c2d30","#43444a"),n1("Marble Gray","#c9cacb","#cfd0d1"),n1("Amber Yellow","#f0dfae","#e3d3a5")]}),Q1("s23-ultra","Galaxy S23 Ultra",Fa,{codes:["SM-S918"],size:[78.1,163.4,8.9],r:2.4,edge:2.4,edgeB:2.4,polish:!0,colors:[n1("Phantom Black","#2a2b2c","#3c3d3e"),n1("Cream","#ece4d8","#d9cdbb"),n1("Green","#4d5a50","#6b776d"),n1("Lavender","#dcd2dc","#d9ced9")]}),Q1("s23","Galaxy S23",O9,{codes:["SM-S911"],kin:{"SM-S916":"Galaxy S23+"},size:[70.9,146.3,7.6],edge:1.9,edgeB:1.9,polish:!0,colors:[n1("Phantom Black","#2a2b2c","#3c3d3e"),n1("Cream","#ece4d8","#d9cdbb"),n1("Green","#4d5a50","#6b776d"),n1("Lavender","#dcd2dc","#d9ced9")]}),Q1("a56","Galaxy A56",U9,{codes:["SM-A566"],kin:{"SM-A366":"Galaxy A36"},size:[77.5,162.2,7.4],islands:[{x:13.4,y:30,w:17.6,h:50,r:8.8,up:1,mat:"glass"}],lenses:[I1(13.4,14,6,1,"black"),I1(13.4,30,6,1,"black"),I1(13.4,45.4,4.6,1,"black")],dots:[e0(28,21.6,2.3)],colors:[n1("Graphite","#4a4b4e","#6a6b6e"),n1("Lightgray","#d9dadb","#cfd0d1"),n1("Olive","#6d7363","#82887a"),n1("Pink","#ecd0cd","#e2c8c5")]}),Q1("a55","Galaxy A55",U9,{codes:["SM-A556"],kin:{"SM-A546":"Galaxy A54"},size:[77.4,161.1,8.2],lenses:[I1(13,14,6.4),I1(13,30.4,6.4),I1(13,46.4,5.4)],dots:[e0(27.4,22,2.3)],colors:[n1("Navy","#2f3547","#4b5163"),n1("Iceblue","#cfe0ec","#c8d8e3"),n1("Lilac","#ddd2ea","#d3c9df"),n1("Lemon","#f1edc0","#dfdbb2")]}),Q1("a16","Galaxy A16",U9,{codes:["SM-A165","SM-A166"],kin:{"SM-A155":"Galaxy A15","SM-A156":"Galaxy A15","SM-A256":"Galaxy A25","SM-A266":"Galaxy A26"},size:[77.9,164.4,7.9],bezel:2.9,hole:{kind:"drop",r:2.2,y:3.4},lenses:[I1(13,14,6.2),I1(13,30,6.2),I1(13,45.4,5)],dots:[e0(27,22,2.3)],colors:[n1("Blue Black","#2c313b","#3d434f"),n1("Light Green","#c9dccb","#bdd0c0"),n1("Gray","#b9bcc0","#b4b7bb")]}),Q1("pixel-10-pro-xl","Pixel 10 Pro XL",j5,{names:["Pixel 10 Pro XL"],size:[76.6,162.8,8.5],r:12,...X5(67,[[16.4,6.8],[32,6.8],[46.4,5.2]],[[58.6,23,2.2,"flash"],[58.6,31,2,"sensor"]]),colors:[n1("Moonstone","#7d8793","#9aa3ad"),n1("Jade","#ccd0b4","#d8c8a0"),B0.porcelain,B0.obsidian]}),Q1("pixel-10-pro","Pixel 10 Pro",j5,{names:["Pixel 10 Pro"],colors:[n1("Moonstone","#7d8793","#9aa3ad"),n1("Jade","#ccd0b4","#d8c8a0"),B0.porcelain,B0.obsidian]}),Q1("pixel-10","Pixel 10",Ua,{names:["Pixel 10"],colors:[n1("Indigo","#5670b8","#4a63a8"),n1("Frost","#c5cfe6","#b4bfd8"),n1("Lemongrass","#e6eba4","#d3d893"),B0.obsidian]}),Q1("pixel-9-pro-xl","Pixel 9 Pro XL",j5,{names:["Pixel 9 Pro XL"],size:[76.6,162.8,8.5],r:12,...X5(67,[[16.4,6.8],[32,6.8],[46.4,5.2]],[[58.6,23,2.2,"flash"],[58.6,31,2,"sensor"]]),colors:[n1("Hazel","#8d938a","#a3a89e"),n1("Rose Quartz","#e6cfcc","#dcc0b8"),B0.porcelain,B0.obsidian]}),Q1("pixel-9-pro","Pixel 9 Pro",j5,{names:["Pixel 9 Pro"],size:[72,152.8,8.5],colors:[n1("Hazel","#8d938a","#a3a89e"),n1("Rose Quartz","#e6cfcc","#dcc0b8"),B0.porcelain,B0.obsidian]}),Q1("pixel-9","Pixel 9",Fh,{names:["Pixel 9"],colors:[n1("Peony","#f08a9e","#e27d91"),n1("Wintergreen","#cfe0cd","#bcd0bb"),B0.porcelain,B0.obsidian]}),Q1("pixel-9a","Pixel 9a",Zh,{names:["Pixel 9a"],kin:{"Pixel 10a":"Pixel 10a"},colors:[n1("Iris","#a9b0ea","#9aa1dc"),n1("Peony","#f3a0ae","#e592a0"),B0.porcelain,B0.obsidian]}),Q1("pixel-8-pro","Pixel 8 Pro",Za,{names:["Pixel 8 Pro"],size:[76.5,162.6,8.8],finish:"matte",polish:!0,islands:[{x:0,y:28,w:76,h:24,r:2.4,up:1.8,mat:"frame",center:!0},{x:32.5,y:28,w:51,h:17.6,r:8.8,up:2.1,mat:"glass"}],lenses:[I1(15.8,28,6.2,2.1,"black"),I1(31.4,28,6.2,2.1,"black"),I1(47.6,28,6.2,2.1,"black")],dots:[e0(65.4,23.6,2.2,"flash",1.8),e0(65.4,32.4,2,"sensor",1.8)],colors:[n1("Bay","#a5cbe8","#a8c6dd"),B0.porcelain,B0.obsidian]}),Q1("pixel-8","Pixel 8",Za,{names:["Pixel 8"],kin:{"Pixel 8a":"Pixel 8a","Pixel 7":"Pixel 7","Pixel 7a":"Pixel 7a"},colors:[n1("Hazel","#8b8f88","#9da197"),n1("Rose","#edccc3","#dfbcae"),B0.obsidian]}),Q1("iphone-17-pro-max","iPhone 17 Pro Max",Da,{size:[78,163.4,8.75],r:14,window:{x:0,y:.625,w:64.6,h:109,r:11,center:!0},islands:[{x:0,y:22.8,w:75.6,h:41.6,r:12.9,up:3,mat:"body",center:!0,soft:1.9}],dots:[e0(66,12.6,2.7,"flash",3),e0(66,33,2.7,"lidar",3),e0(66,22.8,.7,"mic",3)],colors:[n1("Cosmic Orange","#e2793f","#e07a43",{window:"#dd8656"}),n1("Deep Blue","#35425c","#3b4966",{window:"#3e4b66"}),n1("Silver","#dfe0e1","#d9dadb",{window:"#ebecec"})]}),Q1("iphone-17-pro","iPhone 17 Pro",Da,{colors:[n1("Cosmic Orange","#e2793f","#e07a43",{window:"#dd8656"}),n1("Deep Blue","#35425c","#3b4966",{window:"#3e4b66"}),n1("Silver","#dfe0e1","#d9dadb",{window:"#ebecec"})]}),Q1("iphone-air","iPhone Air",Y5,{size:[74.7,156.2,5.64],r:13.4,edge:1.3,polish:!0,layout:"left",bezel:1.3,islands:[{x:0,y:16,w:69.4,h:24,r:12,up:4,mat:"body",center:!0,soft:2.4,gloss:!0}],lenses:[I1(15.4,16,8.4,4)],dots:[e0(57.6,16,2.7,"flash",4),e0(50,16,.6,"mic",4)],colors:[n1("Sky Blue","#dbe7ef","#c9dae5"),n1("Light Gold","#f1e8d8","#e4d2b2"),n1("Cloud White","#f1f1ef","#dcdcda"),n1("Space Black","#26272a","#34353a")]}),Q1("iphone-17","iPhone 17",Ra,{size:[71.5,149.6,7.95],r:13.2,bezel:1.3,colors:[n1("Lavender","#ddd3ea","#cdc2dc"),n1("Mist Blue","#a9bdd6","#9db1ca"),n1("Sage","#b4c09b","#a5b18d"),n1("White","#f3f3f1","#dededc"),n1("Black","#2e3033","#3b3d41")]}),Q1("iphone-16-pro-max","iPhone 16 Pro Max",W9,{size:[77.6,163,8.25],r:13.8,colors:[n1("Desert Titanium","#c9b29b","#bfa58c"),n1("Natural Titanium","#c2bcb2","#aea79c"),n1("White Titanium","#f0efec","#d6d5d1"),n1("Black Titanium","#3b3b3d","#4a4a4c")]}),Q1("iphone-16-pro","iPhone 16 Pro",W9,{colors:[n1("Desert Titanium","#c9b29b","#bfa58c"),n1("Natural Titanium","#c2bcb2","#aea79c"),n1("White Titanium","#f0efec","#d6d5d1"),n1("Black Titanium","#3b3b3d","#4a4a4c")]}),Q1("iphone-16","iPhone 16",Ra,{colors:[n1("Ultramarine","#97a9f0","#8093e6"),n1("Teal","#a5d0cf","#8bbcbb"),n1("Pink","#f3b1da","#e698c8"),n1("White","#f5f5f3","#dfdfdd"),n1("Black","#3a3d40","#46494d")]}),Q1("iphone-15-pro","iPhone 15 Pro",Rh,{colors:[n1("Natural Titanium","#a9a297","#9c958a"),n1("Blue Titanium","#3c4656","#4b5463"),n1("White Titanium","#eceae5","#d3d1cb"),n1("Black Titanium","#343536","#444546")]}),Q1("iphone-15","iPhone 15",Pa,{colors:[n1("Pink","#f3d9d9","#e8c8c8"),n1("Yellow","#f0ebc9","#e4deb6"),n1("Green","#d6e2d0","#c8d6c2"),n1("Blue","#d3e0e8","#c3d2dc"),n1("Black","#3a3d40","#484b4e")]}),Q1("iphone-14","iPhone 14",Pa,{size:[71.5,146.7,7.8],edge:.6,finish:"gloss",...Dh,colors:[n1("Blue","#a5bccf","#9ab0c3"),n1("Purple","#e2dbe8","#d5cddc"),n1("Midnight","#26303a","#36404b"),n1("Starlight","#f5f0e7","#e4ddd0"),n1("Red","#c8263a","#b72237")]}),Q1("oneplus-13","OnePlus 13",Ba,{codes:["CPH2649","CPH2653","CPH2655","PJZ110"],colors:[n1("Midnight Ocean","#27344f","#5d6677"),n1("Black Eclipse","#26262a","#3d3d42"),n1("Arctic Dawn","#e8ecef","#d2d7db")]}),Q1("oneplus-12","OnePlus 12",Ba,{codes:["CPH2573","CPH2581","CPH2583","PJD110"],size:[75.8,164.3,9.2],edge:2.4,polish:!0,islands:[{x:25.4,y:29,w:49,h:49,r:24.5,up:1.8,mat:"frame"},{x:25.4,y:29,w:44,h:44,r:22,up:2.2,mat:"glass"}],lenses:[I1(16.4,20.2,6.6,2.2,"black"),I1(34.6,20.2,6.6,2.2,"black"),I1(16.4,38,6.6,2.2,"black")],dots:[e0(34.6,38,3,"flash",2.2)],colors:[n1("Flowy Emerald","#3f6a5b","#6b8579"),n1("Silky Black","#2b2b2e","#46464a")]}),Q1("xiaomi-15","Xiaomi 15",Ia,{codes:["24129PN74"],colors:[n1("Black","#29292b","#414144"),n1("White","#ededeb","#d5d5d3"),n1("Green","#b9c9b5","#aebda9")]}),Q1("xiaomi-14","Xiaomi 14",Ia,{codes:["23127PN0C"],size:[71.5,152.8,8.2],colors:[n1("Jade Green","#a9bfb0","#a0b3a6"),n1("Black","#29292b","#414144"),n1("White","#ededeb","#d5d5d3")]}),Q1("nothing-3a","Nothing Phone (3a)",Ph,{codes:["A059"],colors:[n1("White","#e4e6e7","#cfd1d3"),n1("Black","#2a2b2d","#3b3c3f"),n1("Blue","#8fa6bd","#8399ae")]}),Q1("fairphone-6","Fairphone (Gen. 6)",Wa,{names:["Fairphone (Gen. 6)","FP6"],colors:[n1("Forest Green","#4d5f50","#5b6c5e"),n1("Cloud White","#e9eae6","#d5d6d2"),n1("Horizon Black","#2c2e31","#3f4246")]}),Q1("fairphone-5","Fairphone 5",Bh,{names:["FP5","Fairphone 5"],colors:[n1("Sky Blue","#a9c9dc","#a5b7c2"),n1("Matte Black","#2b2c2e","#4a4b4d")]}),Q1("standaard","Standaardtelefoon",h2,{brand:"Standaard",size:[74,158,8],r:11,finish:"matte",bezel:1.8,islands:[{x:21,y:23,w:34,h:38,r:10,up:1.3,mat:"body",gloss:!0}],lenses:[I1(13,14,6.4,1.3),I1(13,32,6.4,1.3),I1(29.4,23,6.4,1.3)],dots:[e0(30,9.6,2,"flash",1.3)],colors:[n1("Leisteen","#5b6670","#76818b"),n1("Zand","#dfd6c6","#cfc5b3"),n1("Klei","#c9785c","#bd7159"),n1("Inkt","#26292e","#3a3e45")]})],G3="standaard",J9=a=>D4.find(t=>t.id===a)||D4.find(t=>t.id===G3),$7=a=>String(a||"").toLowerCase().replace(/^(samsung|google|apple|xiaomi|oneplus|nothing|fairphone)\s+/,"").replace(/\s+5g$/,"").trim();function ja(a){if(!a)return null;let t=String(a.model||"").trim(),e=t.toUpperCase(),c=D4.filter(i=>i.id!==G3),s=c.find(i=>{var l;return(l=i.codes)==null?void 0:l.some(r=>e.startsWith(r))});if(s)return{phone:s,name:s.name,exact:!0};for(let i of[t,a.marketName,a.deviceName]){let l=$7(i);if(!l)continue;let r=c.find(n=>[n.name,...n.names||[]].some(h=>$7(h)===l));if(r)return{phone:r,name:r.name,exact:!0}}for(let i of c)for(let[l,r]of Object.entries(i.kin||{}))if(e.startsWith("SM-")?e.startsWith(l):$7(t)===$7(l))return{phone:i,name:r,exact:!1};return null}var $9=(a,t)=>{try{return JSON.parse(a)??t}catch{return t}};function Xa(a){return{live:!0,device:()=>$9(a.device(),{}),sample:()=>$9(a.sample(),null),history:()=>$9(a.history(),[]),copy:t=>(a.copy(t),Promise.resolve())}}var e8=[{id:"rest",name:"In rust",battery:{temp:28.6,level:78,charging:!1},load:.12,brightness:.35,headroom:.42,thermalStatus:0},{id:"game",name:"Gamen",battery:{temp:39.4,level:54,charging:!1},load:.94,brightness:.9,headroom:.96,thermalStatus:1},{id:"charge",name:"Snelladen",battery:{temp:37.2,level:41,charging:!0,current:5200,volt:4.2},load:.22,brightness:.3,headroom:.66,thermalStatus:0},{id:"sun",name:"In de zon",battery:{temp:45.3,level:66,charging:!1},load:.6,brightness:1,headroom:1.12,thermalStatus:3}];function Ya(){let a=e8[0],t=[],e=Date.now()/1e3;for(let c=e-7*86400;c<=e;c+=c>e-3600?60:900){let s=new Date(c*1e3),i=s.getHours()+s.getMinutes()/60,l=s.getDate(),r=(h,o,u)=>u*Math.exp(-((i-h)**2)/o),n=Math.sin(c/1700)*.5+Math.sin(c/610+l)*.35;t.push([Math.round(c),26.4+r(8.3,.7,4.5)+r(13,2.5,3)+r(20.4,2.2,7+l%3*2.4)+r(23.4,.5,5)+n])}return{live:!1,device:()=>({}),set scene(c){a=e8.find(s=>s.id===c)||a},get scene(){return a.id},sample(){let c=Date.now()/1e3;return{...a,battery:{...a.battery,temp:a.battery.temp+Math.sin(c/7)*.15},load:Math.min(1,Math.max(.03,a.load+Math.sin(c/3)*.05))}},history:()=>t,copy:c=>navigator.clipboard.writeText(c)}}var Ka=new Intl.NumberFormat("nl-NL",{minimumFractionDigits:1,maximumFractionDigits:1}),a8=a=>new Date(a*1e3).toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"}),Ja=a=>new Date(a*1e3).toLocaleDateString("nl-NL",{weekday:"short"});function Ih(a,t,e,c){let s=(e-t)/c,i=[];for(let[l,r]of a){if(l<t||l>e||!Number.isFinite(r))continue;let n=Math.min(c-1,Math.floor((l-t)/s)),h=i[i.length-1];h&&h.i===n?(h.sum+=r,h.n++,h.t+=(l-h.t)/h.n):i.push({i:n,t:l,sum:r,n:1})}return i.map(l=>({t:l.t,v:l.sum/l.n}))}function $a(a,t){let e=a.filter(([l,r])=>l>=t&&Number.isFinite(r));if(!e.length)return null;let c=0,s=0;e.forEach(([l,r],n)=>{var o;let h=Math.min(1800,Math.max(1,(((o=e[n+1])==null?void 0:o[0])??l+60)-l));c+=r*h,s+=h});let i=e.map(l=>l[1]);return{min:Math.min(...i),max:Math.max(...i),avg:c/s,count:e.length}}function Qa(a,t,e,c){let s=Date.now()/1e3,i=s-e*3600,l=Ih(t,i,s,e===1?60:e===24?96:168);if(l.length<2){a.innerHTML='<p class="empty">Nog te weinig metingen voor deze periode. Graadje meet elk kwartier, ook als de app dicht is.</p>';return}let r=a.clientWidth,n=a.clientHeight,h=34,o=8,u=14,m=26,g=Math.floor((Math.min(...l.map(F=>F.v))-1.5)/5)*5,f=Math.ceil((Math.max(...l.map(F=>F.v))+1.5)/5)*5;f-g<10&&(f=g+10);let d=F=>h+(F-i)/(s-i)*(r-h-o),v=F=>u+(1-(F-g)/(f-g))*(n-u-m),p=Math.max(e*3600/24,2700),y="";l.forEach((F,B)=>{y+=`${B&&F.t-l[B-1].t<p?"L":"M"}${d(F.t).toFixed(1)} ${v(F.v).toFixed(1)}`});let b="";for(let F=g;F<=f;F+=f-g>20?10:5)b+=`<line class="grid" x1="${h}" x2="${r-o}" y1="${v(F)}" y2="${v(F)}"/><text x="0" y="${v(F)+4.5}">${F}°</text>`;for(let[F,B]of c)F>g&&F<f&&(b+=`<line class="limit" x1="${h}" x2="${r-o}" y1="${v(F)}" y2="${v(F)}"/><text x="${h+4}" y="${v(F)-5}">${B}</text>`);let z=[];if(e===168){let F=new Date(i*1e3);for(F.setHours(12,0,0,0);F/1e3<s;F.setDate(F.getDate()+1))F/1e3>i&&z.push([F/1e3,Ja(F/1e3)])}else{let F=e===1?900:21600,B=new Date(i*1e3);B.setMinutes(0,0,0),e===24&&B.setHours(0);for(let I=B/1e3;I<s;I+=F)I>i&&z.push([I,a8(I)])}let E=z.filter(([F])=>d(F)>h+16&&d(F)<r-o-14).map(([F,B])=>`<text x="${d(F)}" y="${n-4}" text-anchor="middle">${B}</text>`).join(""),H=l[l.length-1];a.innerHTML=`<svg role="img" aria-label="Batterijtemperatuur, nu ${Ka.format(H.v)} graden">${b}${E}<path class="data" d="${y}"/><circle class="dot" r="5" cx="${d(H.t)}" cy="${v(H.v)}"/><g class="hover" visibility="hidden"><line class="cross" y1="${u}" y2="${n-m}"/><circle class="dot" r="5"/></g></svg><div class="tip" hidden></div>`;let k=a.querySelector(".tip"),Z=a.querySelector(".hover"),[L,A]=Z.children,D=F=>{let B=F.clientX-a.getBoundingClientRect().left,I=l.reduce((X,Y)=>Math.abs(d(Y.t)-B)<Math.abs(d(X.t)-B)?Y:X);L.setAttribute("x1",d(I.t)),L.setAttribute("x2",d(I.t)),A.setAttribute("cx",d(I.t)),A.setAttribute("cy",v(I.v)),Z.setAttribute("visibility","visible"),k.hidden=!1,k.textContent=`${Ka.format(I.v)}° om ${e===168?`${Ja(I.t)} `:""}${a8(I.t)}`,k.style.transform=`translateX(${Math.min(r-k.offsetWidth,Math.max(0,d(I.t)-k.offsetWidth/2))}px)`};a.onpointermove=a.onpointerdown=D,a.onpointerleave=()=>{Z.setAttribute("visibility","hidden"),k.hidden=!0}}function tc(a,t){let e=Date.now()/1e3,c=t===1?600:t===24?7200:86400,s=new Map;for(let[i,l]of a){if(i<e-t*3600||!Number.isFinite(l))continue;let r=new Date(i*1e3);t===168?r.setHours(0,0,0,0):t===24?r.setHours(r.getHours()-r.getHours()%2,0,0,0):r.setMinutes(r.getMinutes()-r.getMinutes()%10,0,0);let n=r/1e3;s.has(n)||s.set(n,[]),s.get(n).push(l)}return[...s].reverse().map(([i,l])=>[t===168?new Date(i*1e3).toLocaleDateString("nl-NL",{weekday:"long",day:"numeric",month:"short"}):`${a8(i)} tot ${a8(i+c)}`,Math.min(...l),l.reduce((r,n)=>r+n)/l.length,Math.max(...l)])}var Q9="http://www.w3.org/2000/svg",c8,ec,Nh=/Chrom(e|ium)\/\d/.test(navigator.userAgent)&&((ec=(c8=window.CSS)==null?void 0:c8.supports)==null?void 0:ec.call(c8,"backdrop-filter","url(#x)"))&&!matchMedia("(prefers-reduced-transparency: reduce)").matches,R4=new Map,P4=null,Oh=0;function Uh(a,t,e,c){let s=`${a}x${t}r${e}b${c}`;if(R4.has(s))return R4.get(s);let i=Object.assign(document.createElement("canvas"),{width:a,height:t}),l=i.getContext("2d"),r=l.createImageData(a,t),n=r.data;for(let o=0;o<t;o++)for(let u=0;u<a;u++){let m=u+.5-a/2,g=o+.5-t/2,f=Math.sign(m),d=Math.sign(g),v=Math.abs(m)-(a/2-e),p=Math.abs(g)-(t/2-e),y,b=0,z=0;if(v>0&&p>0){let Z=Math.hypot(v,p)||1;y=e-Z,b=v/Z*f,z=p/Z*d}else v>p?(y=e-v,b=f):(y=e-p,z=d);let E=Math.min(1,Math.max(0,y/c)),H=(1-E)**2.2,k=(o*a+u)*4;n[k]=128-b*H*127,n[k+1]=128-z*H*127,n[k+2]=128,n[k+3]=255}l.putImageData(r,0,0);let h=i.toDataURL();return R4.size>60&&R4.delete(R4.keys().next().value),R4.set(s,h),h}function x3(a,{bezel:t=14,bend:e=16,blur:c=2}={}){if(a.classList.add("glass"),!Nh)return;P4||(P4=document.createElementNS(Q9,"svg"),P4.setAttribute("aria-hidden","true"),P4.style.cssText="position:absolute;width:0;height:0",document.body.prepend(P4));let s=`glas${++Oh}`,i=document.createElementNS(Q9,"filter"),l=(o,u)=>{let m=document.createElementNS(Q9,o);for(let g in u)m.setAttribute(g,u[g]);return i.append(m),m};i.id=s;for(let[o,u]of Object.entries({x:0,y:0,width:"100%",height:"100%","color-interpolation-filters":"sRGB"}))i.setAttribute(o,u);l("feGaussianBlur",{in:"SourceGraphic",stdDeviation:c,result:"soft"});let r=l("feImage",{x:0,y:0,preserveAspectRatio:"none",result:"map"});l("feDisplacementMap",{in:"soft",in2:"map",scale:e*2,xChannelSelector:"R",yChannelSelector:"G"}),P4.append(i);let n="",h=()=>{let o=Math.round(a.offsetWidth),u=Math.round(a.offsetHeight);if(o<4||u<4||n===`${o}x${u}`)return;n=`${o}x${u}`;let m=Math.min(parseFloat(getComputedStyle(a).borderTopLeftRadius)||0,o/2,u/2);r.setAttribute("width",o),r.setAttribute("height",u),r.setAttribute("href",Uh(o,u,m,Math.min(t,o/2,u/2))),a.style.backdropFilter=`url(#${s}) saturate(1.35)`};new ResizeObserver(h).observe(a,{box:"border-box"}),h()}var O1=a=>document.getElementById(a),U1=(a,t={},...e)=>{let c=Object.assign(document.createElement(a),t);return c.append(...e),c},uc=matchMedia("(prefers-reduced-motion: reduce)").matches,ac=window.GraadjeNative,Gh=O1("flip"),G0=ac?Xa(ac):Ya(),mc="graadje",d0={phone:null,color:{},view:"inside",range:24};try{d0={...d0,...JSON.parse(localStorage.getItem(mc))}}catch{}var N4=()=>{try{localStorage.setItem(mc,JSON.stringify(d0))}catch{}},q3=G0.device(),A2=ja(q3),pc=()=>{if(A2)return A2.name;if(q3.marketName)return q3.marketName;let a=q3.manufacturer?q3.manufacturer[0].toUpperCase()+q3.manufacturer.slice(1):"",t=q3.model||"";return t.toLowerCase().startsWith(a.toLowerCase())?t:`${a} ${t}`.trim()};function et(){if(d0.phone){let e=J9(d0.phone);return{phone:e,name:e.name,note:""}}if(A2)return{phone:A2.phone,name:A2.name,note:A2.exact?"":`Getoond als ${A2.phone.name}`};let a=pc(),t=J9(a||G0.live?G3:"s25");return{phone:t,name:a||t.name,note:a?"Getoond als standaardtelefoon":""}}var l0=null,c3=null,R2=null,cc=O1("stage"),st=matchMedia("(min-width: 900px) and (min-height: 521px)"),gc=matchMedia("(max-height: 520px) and (min-width: 560px)");try{l0=new J7(O1("phone"),{reducedMotion:uc,onFrame:lt,onSlow:()=>document.body.classList.add("plain"),onPick:a=>U4(a===R2?null:a)})}catch{O1("phone").replaceWith(U1("img",{id:"photo",alt:""}))}var it={};for(let a of U3){let t=document.createElementNS("http://www.w3.org/2000/svg","g");t.innerHTML='<path class="under"/><path/><circle r="4.2"/>',O1("lines").append(t);let e=document.createTextNode("–"),c=U1("small"),s=U1("button",{className:"drop off",onclick:()=>U4(R2===a.id?null:a.id)},U1("b",{},U1("i"),e),U1("span",{textContent:a.name}),c);O1("drops").append(s),x3(s,{bezel:15,bend:15,blur:2.2}),it[a.id]={g:t,lines:t.querySelectorAll("path"),dot:t.lastChild,b:s,value:e,state:c}}x3(O1("views"),{bezel:22,bend:26,blur:2.6});x3(O1("open-sheet"),{bezel:22,bend:26,blur:2.6});x3(O1("flip"),{bezel:18,bend:20,blur:2});x3(O1("colors"),{bezel:18,bend:20,blur:2.6});x3(O1("sheet"),{bezel:26,bend:34,blur:16});var qh={soc:[4,-10],memory:[-6,30],modem:[30,26],camera:[-6,6],port:[0,4],speaker:[-10,0]},at=!1;function lt(){if(!at||!(l0!=null&&l0.phone))return;let a=cc.clientWidth,t=cc.clientHeight,e=l0.margin,c=l0.backness>.12,s=l0.backness<-.12,i=d0.view!=="outside",l=l0.scale()/520,r=[];for(let o of U3){let u=it[o.id],m=i&&(o.id==="display"?c||s:c);if(u.b.classList.toggle("off",!m),u.b.tabIndex=m?0:-1,!m){u.g.classList.add("off");continue}let g=l0.where(o.id),[f,d]=qh[o.id]||[0,0],v=o.id==="display"&&c,p=u.b.offsetWidth,y=u.b.offsetHeight;r.push({D:u,at:g,w:p,h:y,x:g.x+f*l+(v?p*.34:0),y:g.y+d*l,firm:o.id===R2?6:1})}let n=5,h=o=>{o.x=Math.min(a-e.right-8-o.w/2,Math.max(e.left+8+o.w/2,o.x)),o.y=Math.min(t-e.bottom+4-o.h/2,Math.max(e.top+o.h/2,o.y))};for(let o=0;o<40;o++){let u=!0;for(let m=0;m<r.length;m++)for(let g=m+1;g<r.length;g++){let f=r[m],d=r[g],v=d.x-f.x,p=d.y-f.y,y=(f.w+d.w)/2+n-Math.abs(v),b=(f.h+d.h)/2+n-Math.abs(p);if(y<=0||b<=0)continue;u=!1;let z=d.firm/(f.firm+d.firm);if(b<=y*1.15){let E=(p<0?-1:1)*b;f.y-=E*z,d.y+=E*(1-z)}else{let E=(v<0?-1:1)*y;f.x-=E*z,d.x+=E*(1-z)}}if(r.forEach(h),u)break}for(let{D:o,at:u,w:m,h:g,x:f,y:d}of r){o.b.style.transform=`translate(${(f-m/2).toFixed(1)}px, ${(d-g/2).toFixed(1)}px)`;let v=Math.min(f+m/2,Math.max(f-m/2,u.x)),p=Math.min(d+g/2,Math.max(d-g/2,u.y)),y=Math.hypot(u.x-v,u.y-p)>7;if(o.g.classList.toggle("off",!y),!!y){for(let b of o.lines)b.setAttribute("d",`M${v.toFixed(1)} ${p.toFixed(1)}L${u.x.toFixed(1)} ${u.y.toFixed(1)}`);o.dot.setAttribute("cx",u.x),o.dot.setAttribute("cy",u.y)}}}function O4(){if(!l0)return;let a=O1("top").getBoundingClientRect(),t=O1("dock").getBoundingClientRect(),e=gc.matches;l0.margin=e?{top:6,bottom:12,left:0,right:0}:{top:a.bottom+8,bottom:innerHeight-t.bottom+64+(d0.view==="outside"?76:14),left:0,right:st.matches?O1("sheet").offsetWidth+20:0},l0.resize();let{left:c,right:s}=l0.margin,i=l0.scale(),l=O1("pool").style;l.left=`${(c+innerWidth-s)/2+i*.03}px`,l.top=`${(l0.margin.top+innerHeight-l0.margin.bottom)/2+i*.05}px`,l.transform=`translate(-50%, -50%) scale(${(i*.09).toFixed(2)}, ${(i*.125).toFixed(2)})`}function rt(){let{phone:a,name:t}=et();O1("model-name").textContent=t;let e=Math.min(d0.color[a.id]||0,a.colors.length-1),c=a.colors[e];l0?(l0.setPhone(a,c),O1("pool").style.setProperty("--pool",c.back)):O1("photo").src=`thumbs/${a.id}.webp`,O1("colors").replaceChildren(...a.colors.map((s,i)=>{let l=U1("button",{title:s.name,onclick:()=>{d0.color[a.id]=i,N4(),rt(),O1("colors").children[i].focus({preventScroll:!0})}},U1("i"));return l.setAttribute("role","radio"),l.setAttribute("aria-label",s.name),l.setAttribute("aria-checked",i===e),l.firstChild.style.background=s.top??s.back,l}))}function B4(a){let t=O1("views").querySelector(".lens");[...O1("views").querySelectorAll("button")].forEach((e,c)=>{let s=e.dataset.view===d0.view;e.setAttribute("aria-checked",s),s&&t.dataset.at!==String(c)&&(t.style.setProperty("--at",c),t.dataset.at&&(t.classList.remove("go"),t.offsetWidth,t.classList.add("go")),t.dataset.at=c)}),O1("colors").hidden=d0.view!=="outside"||!l0,O4(),l0&&l0.setView(d0.view,a),nt()}var nt=()=>O1("flip").setAttribute("aria-label",!l0||l0.facingBack()?"Voorkant tonen":"Achterkant tonen"),vc={};for(let a of U3){let t=U1("small"),e=U1("em"),c=U1("i"),s=U1("button",{onclick:()=>U4(R2===a.id?null:a.id)},U1("span",{},U1("b",{textContent:a.name}),t),e,U1("span",{className:"track"},c),U1("p",{textContent:`${a.what} Warm vanaf ${a.warm}°, te heet vanaf ${a.hot}°.`}));s.setAttribute("aria-pressed","false"),O1("parts").append(U1("li",{},s)),vc[a.id]={b:s,how:t,temp:e,bar:c}}var s8=a=>a.measured?`${G5(a.temp)}°`:`±${G5(a.temp,!1)}°`;function ht(){if(!c3){O1("status").textContent="Geen batterijtemperatuur beschikbaar";return}let a=ka(c3),t=a.id==="camera"?"zijn":"is";O1("status").textContent=a.level<.2?"Alles is koel":a.level<.6?"Niets is te warm":`${a.name} ${t} ${a.state.name.toLowerCase()}`,O1("status-dot").style.setProperty("--heat",F4(a.level)),O1("status-dot").style.background=F4(a.level);for(let e of c3){let c=it[e.id],s=vc[e.id];c.value.data!==s8(e)&&(c.value.data=s8(e)),c.state.textContent=`${e.state.name}, ${e.measured?"gemeten":"geschat"}`,c.b.dataset.state=e.state.id,c.b.style.setProperty("--heat",F4(e.level)),c.dot.setAttribute("fill",F4(e.level)),c.b.setAttribute("aria-label",`${e.name}, ${s8(e)}, ${e.state.name}`),c.b.setAttribute("aria-pressed",e.id===R2),c.b.classList.toggle("on",e.id===R2),s.how.textContent=e.measured?"gemeten":"geschat",s.temp.replaceChildren(U1("small",{textContent:e.state.name}),s8(e)),s.bar.style.width=`${Math.max(3,e.level*100)}%`,s.bar.style.backgroundColor=F4(e.level),s.b.setAttribute("aria-pressed",e.id===R2)}}function U4(a){R2=a,l0&&(a&&d0.view==="outside"&&(d0.view="inside",N4(),B4()),a&&a!=="display"&&!l0.facingBack()&&l0.face("back"),l0.select(a),nt()),ht(),lt()}var Wh=["Geen beperking","Licht afgeremd","Matig afgeremd","Sterk afgeremd","Kritiek","Noodstand","Schakelt uit"];function jh(a){let t=(a==null?void 0:a.load)??N9(a==null?void 0:a.cores),e=(a==null?void 0:a.battery)||{},c=e.charging&&e.current&&e.volt?Math.abs(e.current/1e3)*e.volt:null,s=[["Batterij",e.level>=0?`${e.level}%${e.charging?", laadt op":""}`:"Onbekend"],["Laadvermogen",e.charging?c?`${Math.round(c)} watt`:"Onbekend":"Niet aan de lader"],["Drukte processor",t==null?"Afgeschermd":`${Math.round(t*100)}%`],["Ingreep door Android",(a==null?void 0:a.thermalStatus)>=0?Wh[a.thermalStatus]:"Onbekend"]];O1("facts").replaceChildren(...s.map(([i,l])=>U1("div",{},U1("dt",{textContent:i}),U1("dd",{textContent:l}))))}function I4(){let a=G0.history(),t=d0.range;for(let i of O1("ranges").children)i.setAttribute("aria-checked",+i.dataset.range===t);let e=$a(a,Date.now()/1e3-t*3600),c=Ha("battery");O1("stats").replaceChildren(...[["Laagst",e==null?void 0:e.min],["Gemiddeld",e==null?void 0:e.avg],["Hoogst",e==null?void 0:e.max]].map(([i,l])=>U1("div",{},U1("dt",{textContent:i}),U1("dd",{textContent:l===void 0?"–":`${G5(l)}°`})))),Qa(O1("chart"),a,t,[[c.warm,"warm"],[c.hot,"te heet"]]);let s=U1("tr");for(let i of["Periode","Laagst","Gemiddeld","Hoogst"])s.append(U1("th",{textContent:i}));O1("table").replaceChildren(U1("thead",{},s),U1("tbody",{},...tc(a,t).map(i=>U1("tr",{},...i.map((l,r)=>U1("td",{textContent:r?`${G5(l)}°`:l}))))))}var sc="adb shell pm grant nl.graadje.app android.permission.DUMP",ic="";function Xh(a){let t=(c3==null?void 0:c3.filter(l=>l.measured).length)??0,e=`${t}${a==null?void 0:a.precise}${et().phone.id}`;if(e===ic)return;ic=e;let{phone:c,note:s}=et(),i=[U1("h2",{textContent:G0.live?`${t} van de ${U3.length} onderdelen gemeten`:"Gemeten of geschat"})];if(i.push(U1("p",{textContent:"Android geeft elke app de echte temperatuur van de batterij. De rest houden de meeste fabrikanten afgeschermd. Die onderdelen schat Graadje uit de batterij, de drukte van de processor, het laden en de helderheid. Een schatting herken je aan ±."})),G0.live&&!(a!=null&&a.precise)){let l=U1("button",{textContent:"Kopieer",onclick:()=>G0.copy(sc).then(()=>{l.textContent="Gekopieerd",setTimeout(()=>{l.textContent="Kopieer"},1800)}).catch(()=>{})});i.push(U1("p",{textContent:"Wil je meer echte metingen? Geef Graadje dan eenmalig toegang vanaf een computer. Zet USB-foutopsporing aan, sluit je telefoon aan en voer dit uit:"}),U1("div",{className:"code"},U1("code",{textContent:sc}),l),U1("p",{textContent:"Open Graadje daarna opnieuw. Welke onderdelen erbij komen, verschilt per fabrikant."}))}G0.live&&(a!=null&&a.precise)&&i.push(U1("p",{textContent:"Uitgebreid meten staat aan. Graadje toont alle sensoren die jouw fabrikant doorgeeft."})),G0.live||i.push(U1("p",{textContent:"In de browser zie je voorbeeldwaarden, want een website mag de sensoren van je telefoon niet lezen. De Android-app doet dat wel. Een iPhone geeft geen enkele app temperaturen in graden. Je kunt iPhones hier wel bekijken, maar niet meten."})),i.push(U1("p",{textContent:c.inside?`De buitenkant van de ${c.name} is nagemeten op productfoto’s. Het binnenwerk is nagetekend van foto’s van een opengemaakte S25+${c.inside==="s25"?" en op maat gemaakt voor de S25":""}. Waar het geheugen en het modem precies onder de afschermkap zitten, is een inschatting.`:"Van dit model is de plek van de onderdelen binnenin bij benadering getekend."})),s&&i.push(U1("p",{textContent:`${s}.`})),O1("how").replaceChildren(...i)}var P2=O1("picker"),lc=a=>U1("img",{src:`thumbs/${a}.webp`,alt:"",loading:"lazy",width:78,height:120});function tt(a){d0.phone=a,N4(),P2.close(),rt(),B4(!0),i8()}function dc(){let a=O1("search").value.trim().toLowerCase(),t=[];if(G0.live&&!a){let c=U1("button",{className:"mine",onclick:()=>tt(null)},lc((A2==null?void 0:A2.phone.id)||G3),U1("span",{},U1("b",{textContent:pc()||"Deze telefoon"}),U1("small",{textContent:A2?"Automatisch herkend":"Staat nog niet in de lijst, dus getoond als standaardtelefoon"})));c.setAttribute("aria-pressed",!d0.phone),t.push(c)}let e=[...new Set(D4.map(c=>c.brand))];for(let c of e){let s=D4.filter(i=>i.brand===c&&`${i.brand} ${i.name}`.toLowerCase().includes(a));s.length&&t.push(U1("h3",{textContent:c==="Standaard"?"Staat je telefoon er niet bij?":c}),U1("div",{className:"grid"},...s.map(i=>{let l=U1("button",{onclick:()=>tt(i.id)},lc(i.id),U1("span",{textContent:i.name}));return l.setAttribute("aria-pressed",d0.phone?d0.phone===i.id:!G0.live&&i.id===G3),l})))}t.length||t.push(U1("p",{className:"none"},"Niets gevonden. ",U1("button",{textContent:"Gebruik de standaardtelefoon",style:"text-decoration:underline;min-height:44px",onclick:()=>tt(G3)}))),O1("phones").replaceChildren(...t)}O1("open-picker").onclick=()=>{O1("search").value="",dc(),P2.showModal(),P2.scrollTop=0};O1("close-picker").onclick=()=>P2.close();P2.addEventListener("click",a=>a.target===P2&&P2.close());O1("search").oninput=dc;window.graadjeBack=()=>P2.open?(P2.close(),!0):ot()?(G4(!1),!0):R2?(U4(null),!0):!1;O1("views").onclick=a=>{var e;let t=(e=a.target.closest("button"))==null?void 0:e.dataset.view;t&&t!==d0.view&&(d0.view=t,N4(),t==="outside"&&U4(null),B4(),ht())};O1("ranges").onclick=a=>{var e;let t=(e=a.target.dataset)==null?void 0:e.range;t&&(d0.range=+t,N4(),I4())};O1("flip").onclick=()=>{l0&&(l0.facingBack()&&d0.view==="inside"&&(d0.view="heat",N4(),B4()),l0.flip(),nt())};var ot=()=>!st.matches&&document.body.classList.contains("sheet-open");function G4(a){document.body.classList.toggle("sheet-open",a),O1("open-sheet").setAttribute("aria-expanded",a),a?(I4(),O1("tabs").querySelector("[aria-selected=true]").focus({preventScroll:!0})):O1("open-sheet").focus({preventScroll:!0})}O1("open-sheet").onclick=()=>G4(!0);O1("close-sheet").onclick=()=>G4(!1);var nc;(nc=O1("phone"))==null||nc.addEventListener("pointerdown",()=>ot()&&G4(!1));{let a=null,t=O1("close-sheet"),e=O1("sheet").style;t.addEventListener("pointerdown",s=>{a=s.clientY,t.setPointerCapture(s.pointerId),e.transition="none"}),t.addEventListener("pointermove",s=>{a!==null&&(e.transform=`translateY(${Math.max(0,s.clientY-a)}px)`)});let c=s=>{if(a===null)return;let i=s.clientY-a>70;a=null,e.transition=e.transform="",i&&G4(!1)};t.addEventListener("pointerup",c),t.addEventListener("pointercancel",c)}addEventListener("keydown",a=>{a.key==="Escape"&&!P2.open&&(ot()?G4(!1):R2&&U4(null))});function fc(a){for(let t of O1("tabs").children){let e=t.id===`tab-${a}`;t.setAttribute("aria-selected",e),t.tabIndex=e?0:-1,O1(t.getAttribute("aria-controls")).hidden=!e}document.querySelector(".pages").scrollTop=0,a==="history"&&I4()}O1("tabs").onclick=a=>{let t=a.target.closest("[role=tab]");t&&fc(t.id.slice(4))};fc("parts");for(let a of document.querySelectorAll("[role=radiogroup], [role=tablist]"))a.addEventListener("keydown",t=>{let e={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[t.key];if(!e)return;let c=[...a.querySelectorAll("button")],s=c[(c.indexOf(document.activeElement)+e+c.length)%c.length];t.preventDefault(),s.focus(),s.click()});if(!G0.live){document.body.classList.add("is-demo"),G0.scene="game";let a=U1("select",{onchange:()=>{G0.scene=a.value,i8()}},...e8.map(c=>U1("option",{value:c.id,textContent:c.name,selected:c.id===G0.scene}))),t=U1("div",{className:"demo"},U1("label",{},U1("span",{textContent:"Voorbeeld"}),a));t.insertAdjacentHTML("beforeend",'<svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 8 5 5 5-5"/></svg>');let e=U1("div",{className:"tools"});O1("flip").replaceWith(e),x3(t,{bezel:14,bend:16,blur:2}),e.append(t,Gh)}var rc=0,Yh=0;function i8(){let a=G0.sample();c3=Ea(a),c3&&l0&&l0.setHeat(c3),ht(),jh(a),Xh(a),lt()}function ct(){clearInterval(rc),!document.hidden&&(i8(),I4(),rc=setInterval(()=>{i8(),++Yh%20===0&&I4()},3e3))}document.addEventListener("visibilitychange",ct);new ResizeObserver(()=>I4()).observe(O1("chart"));var hc,oc,Kh=Promise.race([Promise.all([(hc=document.fonts)==null?void 0:hc.load('500 20px "Geist Variable"'),(oc=document.fonts)==null?void 0:oc.load('700 20px "Geist Variable"')]).catch(()=>{}),new Promise(a=>setTimeout(a,700))]);Kh.then(()=>{rt(),l0&&!uc&&d0.view==="inside"?(B4(!0),l0.setView("outside",!0),ct(),setTimeout(()=>{at=!0,l0.setView(d0.view)},900)):(at=!0,B4(!0),ct())});addEventListener("resize",O4);st.addEventListener("change",()=>{document.body.classList.remove("sheet-open"),O4()});gc.addEventListener("change",O4);new ResizeObserver(O4).observe(O1("dock"));new MutationObserver(O4).observe(document.documentElement,{attributes:!0,attributeFilter:["style"]});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
