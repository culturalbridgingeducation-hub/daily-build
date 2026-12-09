var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n)),l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),u=o(((e,t)=>{t.exports=l()}));function d(e){let t=e.field===``?`(file)`:e.field;return`${e.file}: ${t}: ${e.message} [${e.rule}]`}var f=class extends Error{constructor(e,t){super(t===void 0?e:`${e} at column ${t}`),this.name=`FormulaError`}},p=32;function m(e,t){return t.map((t,n)=>{if(typeof t!=`number`)throw new f(`${e}() argument ${n+1} must be a number`);return t})}var h={min:{minArgs:2,maxArgs:1/0,generateOnly:!1,impl:e=>Math.min(...m(`min`,e))},max:{minArgs:2,maxArgs:1/0,generateOnly:!1,impl:e=>Math.max(...m(`max`,e))},abs:{minArgs:1,maxArgs:1,generateOnly:!1,impl:e=>{let[t=0]=m(`abs`,e);return Math.abs(t)}},sqrt:{minArgs:1,maxArgs:1,generateOnly:!1,impl:e=>{let[t=0]=m(`sqrt`,e);if(t<0)throw new f(`sqrt() of a negative number`);return Math.sqrt(t)}},round:{minArgs:1,maxArgs:2,generateOnly:!1,impl:e=>{let[t=0,n=0]=m(`round`,e);if(!Number.isInteger(n)||n<0||n>12)throw new f(`round() digits must be a whole number from 0 to 12`);let r=10**n;return Math.round(t*r)/r}},e12Tray:{minArgs:1,maxArgs:1/0,generateOnly:!0},inRange:{minArgs:2,maxArgs:2,generateOnly:!0},trap:{minArgs:2,maxArgs:2,generateOnly:!0},trayBelow:{minArgs:1,maxArgs:1,generateOnly:!0},batteryFor:{minArgs:1,maxArgs:1,generateOnly:!0}},g=Object.keys(h);function _(e){return Object.hasOwn(h,e)?h[e]:void 0}function v(e){return e.maxArgs===1/0?`at least ${e.minArgs}`:e.minArgs===e.maxArgs?`exactly ${e.minArgs}`:`${e.minArgs} to ${e.maxArgs}`}var y=[`+`,`-`,`*`,`/`,`(`,`)`,`,`],b=/\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/y,ee=/[A-Za-z][A-Za-z0-9]*/y;function te(e){let t=[],n=0;for(;n<e.length;){let r=e.charAt(n);if(r===` `){n+=1;continue}b.lastIndex=n;let i=b.exec(e);if(i){t.push({type:`number`,value:Number(i[0]),column:n+1}),n+=i[0].length;continue}ee.lastIndex=n;let a=ee.exec(e);if(a){t.push({type:`name`,name:a[0],column:n+1}),n+=a[0].length;continue}let o=y.find(e=>e===r);if(o)t.push({type:`punct`,char:o,column:n+1}),n+=1;else throw new f(`unexpected character ${JSON.stringify(r)}`,n+1)}return t.push({type:`end`,column:e.length+1}),t}function x(e){switch(e.type){case`number`:return`the number ${e.value}`;case`name`:return`"${e.name}"`;case`punct`:return`"${e.char}"`;case`end`:return`the end of the formula`}}var ne=class{pos=0;tokens;constructor(e){this.tokens=e}parse(){let e=this.expr(0),t=this.peek();if(t.type!==`end`)throw new f(`unexpected ${x(t)}`,t.column);return e}peek(){return this.tokens[this.pos]??{type:`end`,column:0}}next(){let e=this.peek();return this.pos+=1,e}at(e){let t=this.peek();return t.type===`punct`&&t.char===e}expect(e){let t=this.next();if(t.type!==`punct`||t.char!==e)throw new f(`expected "${e}" but found ${x(t)}`,t.column)}expr(e){if(e>p)throw new f(`formula is nested too deeply`,this.peek().column);let t=this.term(e);for(;;){let n=this.peek();if(n.type!==`punct`||n.char!==`+`&&n.char!==`-`)return t;this.pos+=1,t={kind:`binary`,op:n.char,left:t,right:this.term(e)}}}term(e){let t=this.unary(e);for(;;){let n=this.peek();if(n.type!==`punct`||n.char!==`*`&&n.char!==`/`)return t;this.pos+=1,t={kind:`binary`,op:n.char,left:t,right:this.unary(e)}}}unary(e){if(this.at(`-`)){if(e>p)throw new f(`formula is nested too deeply`,this.peek().column);return this.pos+=1,{kind:`negate`,arg:this.unary(e+1)}}return this.primary(e)}primary(e){let t=this.next();if(t.type===`number`)return{kind:`number`,value:t.value};if(t.type===`name`){if(!this.at(`(`))return{kind:`name`,name:t.name};this.pos+=1;let n=[];if(!this.at(`)`))for(n.push(this.expr(e+1));this.at(`,`);)this.pos+=1,n.push(this.expr(e+1));return this.expect(`)`),{kind:`call`,fn:t.name,args:n}}if(t.type===`punct`&&t.char===`(`){let t=this.expr(e+1);return this.expect(`)`),t}throw new f(`expected a number, a name or "(" but found ${x(t)}`,t.column)}};function S(e){if(e.length>500)return{ok:!1,message:`formula is longer than 500 characters`};try{return{ok:!0,expr:new ne(te(e)).parse()}}catch(e){if(e instanceof f)return{ok:!1,message:e.message};throw e}}function C(e,t=new Set){switch(e.kind){case`number`:break;case`name`:t.add(e.name);break;case`negate`:C(e.arg,t);break;case`binary`:C(e.left,t),C(e.right,t);break;case`call`:for(let n of e.args)C(n,t)}return t}function w(e,t=[]){switch(e.kind){case`negate`:w(e.arg,t);break;case`binary`:w(e.left,t),w(e.right,t);break;case`call`:t.push({fn:e.fn,argCount:e.args.length});for(let n of e.args)w(n,t)}return t}function T(e){if(!Number.isFinite(e))throw new f(`result is not a finite number`);return e}function re(e,t,n){if(typeof t!=`number`||typeof n!=`number`)throw new f(`"${e}" needs two numbers`);switch(e){case`+`:return T(t+n);case`-`:return T(t-n);case`*`:return T(t*n);case`/`:if(n===0)throw new f(`division by zero`);return T(t/n)}}function E(e,t,n={}){switch(e.kind){case`number`:return e.value;case`name`:{let n=t(e.name);if(n===void 0)throw new f(`unknown name "${e.name}"`);return n}case`negate`:{let r=E(e.arg,t,n);if(typeof r!=`number`)throw new f(`"-" needs a number`);return r===0?0:-r}case`binary`:return re(e.op,E(e.left,t,n),E(e.right,t,n));case`call`:{let r=_(e.fn);if(!r)throw new f(`"${e.fn}" is not an allowed helper`);if(e.args.length<r.minArgs||e.args.length>r.maxArgs)throw new f(`${e.fn}() takes ${v(r)} arguments`);let i=n.generators?.get(e.fn)??r.impl;if(!i)throw new f(`${e.fn}() has no implementation in this build`);let a=i(e.args.map(e=>E(e,t,n)));return typeof a==`number`?T(a):a}}}var ie=/^[A-Za-z_$][A-Za-z0-9_$]*$/;function D(e,t){return typeof t==`number`?`${e}[${t}]`:ie.test(t)?e===``?t:`${e}.${t}`:`${e}[${JSON.stringify(t)}]`}function O(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function k(e,t){return Object.hasOwn(e,t)}function A(e){if(e===null)return`null`;if(Array.isArray(e))return`an array`;switch(typeof e){case`string`:return`the string ${JSON.stringify(e.length>40?`${e.slice(0,40)}…`:e)}`;case`number`:case`boolean`:return`${typeof e} ${String(e)}`;case`object`:return`an object`;default:return typeof e}}var ae=class{file;sink;constructor(e,t){this.file=e,this.sink=t}fail(e,t,n){this.sink.push({file:this.file,field:e,rule:t,message:n})}mark(){return this.sink.length}cleanSince(e){return this.sink.length===e}object(e,t,n,r=[]){if(t===void 0)return;if(!O(t)){this.fail(e,`type`,`must be an object, got ${A(t)}`);return}for(let r of n)k(t,r)||this.fail(D(e,r),`required`,`is required`);let i=[...n,...r];for(let n of Object.keys(t))i.includes(n)||this.fail(D(e,n),`unknown-field`,`is not a field here; allowed: ${i.join(`, `)}`);return t}record(e,t){if(t!==void 0){if(!O(t))this.fail(e,`type`,`must be an object, got ${A(t)}`);else return t}}string(e,t,n){if(t!==void 0){if(typeof t!=`string`)this.fail(e,`type`,`must be a string, got ${A(t)}`);else if(n&&!n.re.test(t))this.fail(e,`pattern`,`must be ${n.what}, got ${JSON.stringify(t)}`);else return t}}text(e,t){let n=this.string(e,t);if(n!==void 0&&n.trim()===``)this.fail(e,`empty`,`must not be empty`);else return n}number(e,t,n={}){if(t!==void 0){if(typeof t!=`number`||!Number.isFinite(t))this.fail(e,`type`,`must be a number, got ${A(t)}`);else if(n.integer&&!Number.isInteger(t))this.fail(e,`integer`,`must be a whole number, got ${t}`);else if(n.positive&&t<=0)this.fail(e,`range`,`must be greater than 0, got ${t}`);else if(n.min!==void 0&&t<n.min)this.fail(e,`range`,`must be at least ${n.min}, got ${t}`);else if(n.max!==void 0&&t>n.max)this.fail(e,`range`,`must be at most ${n.max}, got ${t}`);else return t}}boolean(e,t){if(t!==void 0){if(typeof t!=`boolean`)this.fail(e,`type`,`must be true or false, got ${A(t)}`);else return t}}oneOf(e,t,n){if(t===void 0)return;let r=n.find(e=>e===t);if(r===void 0){let r=n.map(e=>JSON.stringify(e)).join(`, `);this.fail(e,`enum`,`must be one of ${r}, got ${A(t)}`)}return r}array(e,t,n=0){if(t!==void 0){if(!Array.isArray(t))this.fail(e,`type`,`must be an array, got ${A(t)}`);else return t.length<n&&this.fail(e,`min-items`,`must have at least ${n} item${n===1?``:`s`}`),t}}stringList(e,t,n,r=0){let i=this.array(e,t,r);if(!i)return;let a=[];return i.forEach((t,r)=>{let i=this.string(D(e,r),t,n);i!==void 0&&(a.includes(i)&&this.fail(D(e,r),`duplicate`,`${JSON.stringify(i)} is listed twice`),a.push(i))}),a}nullable(e,t,n){return t===null?null:n(e,t)}},j={re:/^[a-z0-9]+(?:-[a-z0-9]+)*$/,what:`a lower-case kebab-case id, such as "elec-t3-led-014"`},M={re:/^[A-Z][A-Za-z0-9]*$/,what:`a part reference starting with a capital letter, such as "R1"`},N={re:/^[A-Za-z][A-Za-z0-9]*$/,what:`a value name of letters and digits starting with a letter, such as "minA"`},P={re:/^[A-Za-z0-9]+(?:[.-][A-Za-z0-9]+)*$/,what:`a text key such as "fb.high" or "concept.ohms-law.name"`},F={re:/^[a-z]{2,3}(?:-[A-Z]{2})?$/,what:`a language code such as "en"`},I={re:/^[A-Za-z0-9][A-Za-z0-9+-]*$/,what:`a board position with no spaces, such as "F12" or "rail-left"`},oe={re:/^layouts\/[a-z0-9]+(?:-[a-z0-9]+)*\.json$/,what:`a path such as "layouts/elec-t3-led-014.json"`},L=[1,2,3,4,5,6],R=[`build-test`,`diagnose`,`design-brief`],se=[...R,`hybrid`],ce=[`circuit-dc`],le=[`breadboard`,`schematic`,`both`],ue=[`target`,`uses`],de=[0,90,180,270],fe=[`open`,`closed`],z=[`voltage`,`current`,`power`,`batteryLife`],pe=[...z,`seriesResistance`],me=[`voltage`,`current`],he=[`open`,`short`,`value`],ge=[`worked`,`part-built`],_e=[1,2,3],ve=[`battery`,`resistor`,`led`,`bulb`,`switch`,`wire`,`gate-and`,`gate-or`,`gate-not`],ye=[`red`,`green`,`yellow`,`blue`,`white`],be=[`battery`,`resistor`,`led`,`bulb`,`switch`,`gate-and`,`gate-or`,`gate-not`],B=[1,2,3,4,5],xe=80,Se=2e3;function Ce(e,t){let n=e.mark(),r=e.object(``,t,[`schemaVersion`,`size`,`slots`]);if(!r)return;let i=e.object(`size`,r.size,[`width`,`height`]),a=i?e.number(`size.width`,i.width,{integer:!0,min:xe,max:Se}):void 0,o=i?e.number(`size.height`,i.height,{integer:!0,min:xe,max:Se}):void 0,s=new Set,c=new Set;return e.array(`slots`,r.slots,1)?.forEach((t,n)=>{let r=D(`slots`,n),i=e.object(r,t,[`id`,`x`,`y`,`rotation`],[`ref`,`kind`]);if(!i)return;let l=e.string(D(r,`id`),i.id,j);l!==void 0&&(s.has(l)&&e.fail(D(r,`id`),`duplicate`,`"${l}" is used by two slots`),s.add(l)),Object.hasOwn(i,`ref`)===Object.hasOwn(i,`kind`)&&e.fail(r,`slot-target`,`needs exactly one of "ref" (a start part) or "kind" (a place for a part the player adds)`);let u=e.string(D(r,`ref`),i.ref,M);u!==void 0&&(c.has(u)&&e.fail(D(r,`ref`),`duplicate`,`"${u}" has two slots`),c.add(u)),e.oneOf(D(r,`kind`),i.kind,be),e.oneOf(D(r,`rotation`),i.rotation,de);let d=e.number(D(r,`x`),i.x),f=e.number(D(r,`y`),i.y);d!==void 0&&a!==void 0&&(d<40||d>a-40)&&e.fail(D(r,`x`),`slot-bounds`,`is ${d}, but a symbol needs 40 units of room inside the drawing (40 to ${a-40})`),f!==void 0&&o!==void 0&&(f<40||f>o-40)&&e.fail(D(r,`y`),`slot-bounds`,`is ${f}, but a symbol needs 40 units of room inside the drawing (40 to ${o-40})`)}),e.cleanSince(n)?t:void 0}var we=[];function Te(e,t,n){if(!O(n)){e.fail(``,`type`,`must be a JSON object, got ${A(n)}`);return}let r=n.schemaVersion;if(r===void 0){e.fail(`schemaVersion`,`required`,`is required (current version: 1)`);return}if(typeof r!=`number`||!Number.isInteger(r)||r<1){e.fail(`schemaVersion`,`schema-version`,`must be a whole number from 1, got ${A(r)}`);return}if(r>1){e.fail(`schemaVersion`,`schema-version`,`is ${r}, newer than this build reads (1); update the app`);return}let i=n;for(let n=r;n<1;n+=1){let r=we[n-1];if(!r){e.fail(`schemaVersion`,`schema-version`,`has no migration from version ${n}`);return}i={...r(t,i),schemaVersion:n+1}}return i}var V={V:{dimension:`voltage`,factor:1,symbol:`V`},mV:{dimension:`voltage`,factor:.001,symbol:`mV`},A:{dimension:`current`,factor:1,symbol:`A`},mA:{dimension:`current`,factor:.001,symbol:`mA`},uA:{dimension:`current`,factor:1e-6,symbol:`µA`},ohm:{dimension:`resistance`,factor:1,symbol:`Ω`},kohm:{dimension:`resistance`,factor:1e3,symbol:`kΩ`},Mohm:{dimension:`resistance`,factor:1e6,symbol:`MΩ`},W:{dimension:`power`,factor:1,symbol:`W`},mW:{dimension:`power`,factor:.001,symbol:`mW`},mAh:{dimension:`charge`,factor:1,symbol:`mAh`},h:{dimension:`time`,factor:1,symbol:`h`}},Ee=Object.keys(V);function De(e){return Object.hasOwn(V,e)}var Oe={voltage:`V`,current:`A`,power:`W`,batteryLife:`h`,seriesResistance:`ohm`},ke=new Map;function Ae(e,t=`en`){let n=ke.get(t);return n||(n=new Intl.NumberFormat(t,{maximumSignificantDigits:3,useGrouping:!1}),ke.set(t,n)),n.format(e===0?0:e)}function H(e,t,n=`en`){let r=V[t];return`${Ae(e/r.factor,n)}\u00a0${r.symbol}`}var je=/^([A-Za-z][A-Za-z0-9]*)(?:\|([A-Za-z]+))?$/;function U(e){return{ok:!1,rule:`placeholder-syntax`,message:e}}function W(e){let t=[],n=``,r=()=>{n!==``&&t.push({kind:`literal`,text:n}),n=``},i=0;for(;i<e.length;){let a=e.charAt(i);if((a===`{`||a===`}`)&&e.charAt(i+1)===a){n+=a,i+=2;continue}if(a===`}`)return U(`lone "}" at column ${i+1}; write "}}" for a literal brace`);if(a!==`{`){n+=a,i+=1;continue}let o=e.indexOf(`}`,i+1);if(o===-1)return U(`"{" at column ${i+1} is never closed; write "{{" for a literal brace`);let s=e.slice(i+1,o),c=je.exec(s);if(!c)return U(/\s/.test(s)?`"{${s}}" has whitespace inside the braces; write {name} or {name|unit}`:`"{${s}}" is not a placeholder; write {name} or {name|unit}`);let l=null,u=c[2];if(u!==void 0){if(!De(u))return{ok:!1,rule:`placeholder-unit`,message:`"{${s}}" uses unknown unit "${u}"; known units: ${Ee.join(`, `)}`};l=u}r(),t.push({kind:`value`,name:c[1]??``,unit:l}),i=o+1}return r(),{ok:!0,parts:t}}function Me(e,t,n=`en`){let r=W(e);if(!r.ok)throw Error(r.message);return r.parts.map(e=>{if(e.kind===`literal`)return e.text;let r=Object.hasOwn(t,e.name)?t[e.name]:void 0;if(r===void 0)throw Error(`no value for placeholder "${e.name}"`);return e.unit===null?Ae(r,n):H(r,e.unit,n)}).join(``)}var Ne=`content/check/questions.json`;function G(e,t,n){let r=e.text(t,n);if(r===void 0)return;let i=W(r);i.ok?i.parts.some(e=>e.kind===`value`)&&e.fail(t,`placeholder-name`,`check text has no values to fill; write the number`):e.fail(t,i.rule,i.message)}function Pe(e,t,n){let r=e.object(t,n,[`question`,`options`,`why`]);if(!r)return;G(e,D(t,`question`),r.question),G(e,D(t,`why`),r.why);let i=e.array(D(t,`options`),r.options,3);i&&i.length>4&&e.fail(D(t,`options`),`max-items`,`must have at most 4 options`);let a=new Set;return i?.forEach((n,r)=>{G(e,D(D(t,`options`),r),n),typeof n==`string`&&(a.has(n)&&e.fail(D(D(t,`options`),r),`duplicate`,`is listed twice`),a.add(n))}),r}function Fe(e,t,n){let r=e.mark(),i=e.object(``,t,[`schemaVersion`,`questions`]);if(!i)return;e.oneOf(`schemaVersion`,i.schemaVersion,[1]);let a=new Map,o=[];return e.array(`questions`,i.questions,1)?.forEach((t,r)=>{let i=D(`questions`,r),s=e.object(i,t,[`id`,`concepts`,`target`,`text`,`answer`,`misconceptions`]);if(!s)return;let c=e.string(D(i,`id`),s.id,j);if(c!==void 0){let t=a.get(c);t===void 0?a.set(c,r):e.fail(D(i,`id`),`duplicate-id`,`"${c}" is already used by questions[${t}]`)}e.stringList(D(i,`concepts`),s.concepts,j,1)?.forEach((t,r)=>{n.concepts.has(t)||e.fail(D(D(i,`concepts`),r),`unknown-concept`,`no concept "${t}"`)});let l=e.record(D(i,`text`),s.text),u=new Set;if(l){Object.hasOwn(l,`en`)||e.fail(D(i,`text`),`required`,`needs "en" text`);for(let[t,r]of Object.entries(l)){let a=D(D(i,`text`),t);e.string(a,t,F),n.languages.has(t)||e.fail(a,`unknown-language`,`there is no content/text/${t}.json`);let o=Pe(e,a,r);o&&Array.isArray(o.options)&&u.add(o.options.length)}u.size>1&&e.fail(D(i,`text`),`option-count`,`every language needs the same number of options`)}let d=[...u][0],f=e.number(D(i,`answer`),s.answer,{integer:!0,min:0});f!==void 0&&d!==void 0&&f>=d&&e.fail(D(i,`answer`),`range`,`must be an option index below ${d}`);let p=D(i,`misconceptions`),m=e.array(p,s.misconceptions);m&&d!==void 0&&m.length!==d&&e.fail(p,`option-count`,`needs one entry per option (${d})`),m?.forEach((t,r)=>{let i=D(p,r);if(r===f){t!==null&&e.fail(i,`right-answer-tagged`,`the right answer has no misconception`);return}if(t===null){e.fail(i,`untagged-option`,`every wrong option names the misconception it shows`);return}let a=e.string(i,t,j);a!==void 0&&!n.misconceptions.has(a)&&e.fail(i,`unknown-misconception`,`no misconception "${a}"`)});let h=e.string(D(i,`target`),s.target,j);h!==void 0&&(n.misconceptions.has(h)?m&&!m.includes(h)&&e.fail(D(i,`target`),`target-unused`,`no wrong option shows the target`):e.fail(D(i,`target`),`unknown-misconception`,`no misconception "${h}"`)),o.push(s)}),e.cleanSince(r)?o:void 0}var Ie=`content/placement/questions.json`;function Le(e,t,n){let r=e.object(t,n,[`question`,`options`]);if(!r)return;let i=(t,n)=>{let r=e.text(t,n);if(r===void 0)return;let i=W(r);i.ok?i.parts.some(e=>e.kind===`value`)&&e.fail(t,`placeholder-name`,`placement text has no values to fill; write the number`):e.fail(t,i.rule,i.message)};i(D(t,`question`),r.question);let a=e.array(D(t,`options`),r.options,2);a&&a.length>4&&e.fail(D(t,`options`),`max-items`,`must have at most 4 options`);let o=new Set;return a?.forEach((n,r)=>{i(D(D(t,`options`),r),n),typeof n==`string`&&(o.has(n)&&e.fail(D(D(t,`options`),r),`duplicate`,`is listed twice`),o.add(n))}),r}function Re(e,t,n){let r=e.mark(),i=e.object(``,t,[`schemaVersion`,`questions`]);if(!i)return;e.oneOf(`schemaVersion`,i.schemaVersion,[1]);let a=new Map,o=[];e.array(`questions`,i.questions,1)?.forEach((t,r)=>{let i=D(`questions`,r),s=e.object(i,t,[`id`,`tier`,`text`,`answer`]);if(!s)return;let c=e.string(D(i,`id`),s.id,j);if(c!==void 0){let t=a.get(c);t===void 0?a.set(c,r):e.fail(D(i,`id`),`duplicate-id`,`"${c}" is already used by questions[${t}]`)}e.oneOf(D(i,`tier`),s.tier,B);let l=e.record(D(i,`text`),s.text),u=new Set;if(l){Object.hasOwn(l,`en`)||e.fail(D(i,`text`),`required`,`needs "en" text`);for(let[t,r]of Object.entries(l)){let a=D(D(i,`text`),t);e.string(a,t,F),n.has(t)||e.fail(a,`unknown-language`,`there is no content/text/${t}.json`);let o=Le(e,a,r);o&&Array.isArray(o.options)&&u.add(o.options.length)}u.size>1&&e.fail(D(i,`text`),`option-count`,`every language needs the same number of options`)}let d=e.number(D(i,`answer`),s.answer,{integer:!0,min:0}),f=[...u][0];d!==void 0&&f!==void 0&&d>=f&&e.fail(D(i,`answer`),`range`,`must be an option index below ${f}`),o.push(s)});for(let t of B)o.some(e=>e.tier===t)||e.fail(`questions`,`placement-coverage`,`needs at least one Tier ${t} question`);return e.cleanSince(r)?o:void 0}var ze=/^[A-Za-z][A-Za-z0-9]*(?:\[\d+\])*(?:\.[A-Za-z][A-Za-z0-9]*(?:\[\d+\])*)*$/,Be=/([A-Za-z][A-Za-z0-9]*)|\[(\d+)\]/g;function K(e){if(!ze.test(e))return;let t=[];for(let n of e.matchAll(Be))n[1]===void 0?t.push(Number(n[2])):t.push(n[1]);return t}function q(e){return e.map((e,t)=>typeof e==`number`?`[${e}]`:t===0?e:`.${e}`).join(``)}function Ve(e,t){let n=e;for(let e=0;e<t.length;e+=1){let r=t[e];if(typeof r==`number`){if(!Array.isArray(n)||r>=n.length)return{found:!1,missing:q(t.slice(0,e+1))};n=n[r]}else if(r!==void 0){if(!O(n)||!Object.hasOwn(n,r))return{found:!1,missing:q(t.slice(0,e+1))};n=n[r]}}return{found:!0,value:n}}var J=[`top-minus`,`top-plus`,`A`,`B`,`C`,`D`,`E`,`F`,`G`,`H`,`I`,`J`,`bottom-plus`,`bottom-minus`],He=`rail-left`,Ue=/^([A-J])([1-9][0-9]?)$/,We=/^(top|bottom)-(plus|minus)-([1-9][0-9]?)$/;function Y(e){let t=Ue.exec(e);if(t){let e=J.indexOf(t[1]),n=Number(t[2]);return n>=1&&n<=30?{row:e,col:n}:void 0}let n=We.exec(e);if(n){let e=J.indexOf(`${n[1]}-${n[2]}`),t=Number(n[3]);return t>=1&&t<=30?{row:e,col:t}:void 0}}function Ge(e,t){return e>=0&&e<J.length&&t>=1&&t<=30}function Ke(e){let t=J[e.row];if(t===void 0)throw RangeError(`no row ${e.row}`);return t.includes(`-`)?`${t}-${e.col}`:`${t}${e.col}`}function qe(e){let t=J[e.row];if(t===void 0)throw RangeError(`no row ${e.row}`);return t.includes(`-`)?`rail:${t}`:e.row<=J.indexOf(`E`)?`A-E:${e.col}`:`F-J:${e.col}`}function Je(e){return`rail:${e}`}function Ye(){let e=[];for(let t=0;t<J.length;t++)for(let n=1;n<=30;n++)e.push({row:t,col:n});return e}var Xe={led:1,bulb:2,switch:2,resistor:3},Ze={0:{dr:0,dc:1},90:{dr:1,dc:0},180:{dr:0,dc:-1},270:{dr:-1,dc:0}},Qe={led:[`anode`,`cathode`],resistor:[`a`,`b`],bulb:[`a`,`b`],switch:[`a`,`b`]};function $e(e,t){let n=J.indexOf(`E`),r=J.indexOf(`F`);if(t.row!==n)return{ok:!1,problem:`chip-row`};let i=e===`gate-not`?2:3;if(t.col+i-1>30)return{ok:!1,problem:`off-board`};let a=[];for(let e=0;e<i;e++)a.push({row:n,col:t.col+e},{row:r,col:t.col+e});return{ok:!0,footprint:{pins:e===`gate-not`?[{name:`in1`,hole:t},{name:`out`,hole:{row:r,col:t.col+1}}]:[{name:`in1`,hole:t},{name:`in2`,hole:{row:n,col:t.col+2}},{name:`out`,hole:{row:r,col:t.col+1}}],holes:a}}}function et(e,t,n){if(e===`battery`)return t===`rail-left`?{ok:!0,footprint:{pins:[],holes:[]}}:{ok:!1,problem:`position`};let r=Y(t);if(!r)return{ok:!1,problem:`position`};if(e===`gate-and`||e===`gate-or`||e===`gate-not`)return n===0?$e(e,r):{ok:!1,problem:`rotation`};if(e===`wire`)return{ok:!1,problem:`position`};let i=Xe[e],{dr:a,dc:o}=Ze[n],s={row:r.row+a*i,col:r.col+o*i};if(!Ge(s.row,s.col))return{ok:!1,problem:`off-board`};let[c,l]=Qe[e];return{ok:!0,footprint:{pins:[{name:c,hole:r},{name:l,hole:s}],holes:[r,s]}}}var tt={position:`is not a board position: a hole A1–J30, a rail hole such as top-plus-12, or rail-left for a battery`,"off-board":`puts part of it off the edge of the board`,rotation:`logic chips sit only at rotation 0`,"chip-row":"logic chips straddle the trench: put their `at` in row E"};function nt(e){return`${e.row}:${e.col}`}function rt(e,t){let n=[],r=new Map,i,a=(e,t,i)=>{let a=nt(e),o=r.get(a);o!==void 0&&o!==t?n.push({ref:t,field:i,rule:`board-overlap`,message:`${Ke(e)} is already taken by ${o}`}):r.set(a,t)};for(let t of e){let e=et(t.kind,t.at,t.rotation);if(!e.ok)n.push({ref:t.ref,field:`at`,rule:e.problem===`position`?`board-position`:`board-bounds`,message:`"${t.at}" ${tt[e.problem]}`});else if(t.kind===`battery`)i===void 0?i=t.ref:n.push({ref:t.ref,field:`at`,rule:`board-overlap`,message:`${He} already holds ${i}; the board has room for one battery`});else for(let n of e.footprint.holes)a(n,t.ref,`at`)}for(let e of t)for(let t of[`from`,`to`]){let r=Y(e[t]);r?a(r,e.ref,t):n.push({ref:e.ref,field:t,rule:`board-position`,message:`"${e[t]}" is not a hole: wires go from hole to hole, such as F12 or top-plus-12`})}return n}function it(e,t){let n={...e.params};if(!t)return{values:n,problems:[]};let r=[],i=new Set,a=new Set,o=e=>{if(Object.hasOwn(n,e))return n[e];if(Object.hasOwn(t.derived,e))return s(e);if(Object.hasOwn(t.generate,e))throw new f(`needs "${e}", a generate output; record its value in this puzzle's params`)},s=e=>{if(a.has(e))throw new f(`needs "${e}", which could not be computed`);if(i.has(e))throw new f(`"${e}" depends on itself`);let r=S(t.derived[e]??``);if(!r.ok)throw new f(r.message);i.add(e);try{let t=E(r.expr,o);if(typeof t!=`number`)throw new f(`must give a number`);return n[e]=t,t}finally{i.delete(e)}};for(let e of Object.keys(t.derived))if(!(Object.hasOwn(n,e)||a.has(e)))try{s(e)}catch(t){if(!(t instanceof f))throw t;a.add(e),r.push({name:e,message:t.message})}return{values:n,problems:r}}function at(e,t){return Math.abs(e-t)<=.001*Math.max(Math.abs(e),Math.abs(t))}var ot=[`schemaVersion`,`id`,`track`,`tier`,`concepts`,`template`,`variantOf`,`params`,`representation`,`text`,`stages`,`reviewed`];function st(e,t){let n=e.mark(),r=e.object(``,t,ot,[`opener`,`kit`]);if(!r)return!1;e.oneOf(`schemaVersion`,r.schemaVersion,[1]),e.string(`id`,r.id,j),e.string(`track`,r.track,j),e.oneOf(`tier`,r.tier,L),e.array(`concepts`,r.concepts,1)?.forEach((t,n)=>{let r=D(`concepts`,n),i=e.object(r,t,[`id`,`role`]);i&&(e.string(D(r,`id`),i.id,j),e.oneOf(D(r,`role`),i.role,ue))}),e.nullable(`template`,r.template,(t,n)=>e.string(t,n,j)),e.nullable(`variantOf`,r.variantOf,(t,n)=>e.string(t,n,j));for(let[t,n]of Object.entries(e.record(`params`,r.params)??{}))e.string(D(`params`,t),t,N),e.number(D(`params`,t),n);e.oneOf(`representation`,r.representation,le),k(r,`opener`)&&e.oneOf(`opener`,r.opener,ge);let i=e.record(`text`,r.text);if(i)for(let[t,n]of Object.entries(i))ct(e,D(`text`,t),n);return e.array(`stages`,r.stages,1)?.forEach((t,n)=>ut(e,D(`stages`,n),t)),k(r,`kit`)&&e.stringList(`kit`,r.kit,j,1),e.boolean(`reviewed`,r.reviewed),e.cleanSince(n)}function ct(e,t,n){let r=e.object(t,n,[`junior`,`standard`,`explain`,`hints`,`teach`,`strings`],[`steps`]);if(!r)return;for(let n of[`junior`,`standard`]){let i=e.object(D(t,n),r[n],[`prompt`]);i&&e.text(D(D(t,n),`prompt`),i.prompt)}e.text(D(t,`explain`),r.explain),e.array(D(t,`hints`),r.hints,1)?.forEach((n,r)=>{let i=D(D(t,`hints`),r),a=e.object(i,n,[`level`,`text`]);a&&(e.oneOf(D(i,`level`),a.level,_e),e.text(D(i,`text`),a.text))});let i=e.object(D(t,`teach`),r.teach,[`ask`,`adultNote`]);i&&(e.text(D(D(t,`teach`),`ask`),i.ask),e.text(D(D(t,`teach`),`adultNote`),i.adultNote));for(let[n,i]of Object.entries(e.record(D(t,`strings`),r.strings)??{}))e.string(D(D(t,`strings`),n),n,P),e.text(D(D(t,`strings`),n),i);k(r,`steps`)&&e.array(D(t,`steps`),r.steps,1)?.forEach((n,r)=>e.text(D(D(t,`steps`),r),n))}var lt={"build-test":{required:[`mechanic`,`model`,`start`,`tray`,`checks`,`par`,`accepted`,`diagnostics`],optional:[`prompt`,`predict`,`constraints`,`schematicLayout`]},"design-brief":{required:[`mechanic`,`model`,`start`,`tray`,`budget`,`checks`,`par`,`accepted`,`diagnostics`],optional:[`prompt`,`predict`,`constraints`,`schematicLayout`]},diagnose:{required:[`mechanic`,`model`,`start`,`symptom`,`fault`,`faultOptions`,`measurements`,`par`],optional:[`prompt`,`predict`,`diagnostics`,`schematicLayout`]}};function ut(e,t,n){if(!O(n)){e.fail(t,`type`,`must be an object`);return}if(!k(n,`mechanic`)){e.fail(D(t,`mechanic`),`required`,`is required: one of ${R.join(`, `)}`);return}let r=e.oneOf(D(t,`mechanic`),n.mechanic,R);if(!r)return;let i=lt[r],a=e.object(t,n,i.required,i.optional);if(!a)return;if(e.oneOf(D(t,`model`),a.model,ce),k(a,`prompt`)&&e.string(D(t,`prompt`),a.prompt,P),k(a,`schematicLayout`)&&e.string(D(t,`schematicLayout`),a.schematicLayout,oe),dt(e,D(t,`start`),a.start),k(a,`predict`)&&ft(e,D(t,`predict`),a.predict),r===`diagnose`){e.string(D(t,`symptom`),a.symptom,P);let n=e.object(D(t,`fault`),a.fault,[`option`,`ref`,`kind`],[`value`]);n&&(e.string(D(D(t,`fault`),`option`),n.option,j),e.string(D(D(t,`fault`),`ref`),n.ref,M),e.oneOf(D(D(t,`fault`),`kind`),n.kind,he),k(n,`value`)&&e.number(D(D(t,`fault`),`value`),n.value,{min:0})),e.array(D(t,`faultOptions`),a.faultOptions,2)?.forEach((n,r)=>{let i=D(D(t,`faultOptions`),r),a=e.object(i,n,[`id`,`text`,`misconception`]);a&&(e.string(D(i,`id`),a.id,j),e.string(D(i,`text`),a.text,P),e.nullable(D(i,`misconception`),a.misconception,(t,n)=>e.string(t,n,j)))}),e.array(D(t,`measurements`),a.measurements,1)?.forEach((n,r)=>{let i=D(D(t,`measurements`),r),a=e.object(i,n,[`measure`,`at`,`cost`]);a&&(e.oneOf(D(i,`measure`),a.measure,me),e.string(D(i,`at`),a.at,M),e.number(D(i,`cost`),a.cost,{integer:!0,min:0}))});let r=e.object(D(t,`par`),a.par,[`measurementCost`]);r&&e.number(D(D(t,`par`),`measurementCost`),r.measurementCost,{integer:!0,min:0}),k(a,`diagnostics`)&&_t(e,t,a.diagnostics,!0,0);return}if(e.stringList(D(t,`tray`),a.tray,j),e.array(D(t,`checks`),a.checks,1)?.forEach((n,r)=>ht(e,D(D(t,`checks`),r),n)),k(a,`constraints`)){let n=e.object(D(t,`constraints`),a.constraints,[],[`maxAddedParts`]);n&&k(n,`maxAddedParts`)&&e.number(D(D(t,`constraints`),`maxAddedParts`),n.maxAddedParts,{integer:!0,min:0})}let o={integer:!0,min:0};if(r===`build-test`){let n=e.object(D(t,`par`),a.par,[`addedParts`]);n&&e.number(D(D(t,`par`),`addedParts`),n.addedParts,o)}else{e.number(D(t,`budget`),a.budget,o);let n=e.object(D(t,`par`),a.par,[],[`cost`,`addedParts`]);n&&(!k(n,`cost`)&&!k(n,`addedParts`)&&e.fail(D(t,`par`),`required`,`needs cost, addedParts or both`),k(n,`cost`)&&e.number(D(D(t,`par`),`cost`),n.cost,o),k(n,`addedParts`)&&e.number(D(D(t,`par`),`addedParts`),n.addedParts,o))}e.array(D(t,`accepted`),a.accepted,1)?.forEach((n,r)=>gt(e,D(D(t,`accepted`),r),n)),_t(e,t,a.diagnostics,!1,1)}function dt(e,t,n){let r=e.object(t,n,[`placed`,`wires`,`locked`]);r&&(e.array(D(t,`placed`),r.placed)?.forEach((n,r)=>{let i=D(D(t,`placed`),r),a=e.object(i,n,[`ref`,`part`,`at`,`rotation`],[`state`]);a&&(e.string(D(i,`ref`),a.ref,M),e.string(D(i,`part`),a.part,j),e.string(D(i,`at`),a.at,I),e.oneOf(D(i,`rotation`),a.rotation,de),k(a,`state`)&&e.oneOf(D(i,`state`),a.state,fe))}),e.array(D(t,`wires`),r.wires)?.forEach((n,r)=>{let i=D(D(t,`wires`),r),a=e.object(i,n,[`ref`,`from`,`to`]);a&&(e.string(D(i,`ref`),a.ref,M),e.string(D(i,`from`),a.from,I),e.string(D(i,`to`),a.to,I))}),e.stringList(D(t,`locked`),r.locked,M))}function ft(e,t,n){let r=e.object(t,n,[`question`,`options`,`answer`]);r&&(e.string(D(t,`question`),r.question,P),e.array(D(t,`options`),r.options,2)?.forEach((n,r)=>{let i=D(D(t,`options`),r),a=e.object(i,n,[`text`,`misconception`]);a&&(e.string(D(i,`text`),a.text,P),e.nullable(D(i,`misconception`),a.misconception,(t,n)=>e.string(t,n,j)))}),e.number(D(t,`answer`),r.answer,{integer:!0,min:0}))}function pt(e,t,n,r){let i=k(n,`min`)?e.number(D(t,`min`),n.min):void 0,a=k(n,`max`)?e.number(D(t,`max`),n.max):void 0;!k(n,`min`)&&!k(n,`max`)&&e.fail(t,`required`,`needs min, max or both`),i!==void 0&&a!==void 0&&(r?i>=a:i>a)&&e.fail(t,`range`,`min ${i} must be ${r?`below`:`at most`} max ${a}`)}function mt(e,t,n,r){if(n===void 0||r===void 0)return;let i=Oe[n];r!==i&&e.fail(D(t,`unit`),`unit`,`must be "${i}" for ${n}: values are stored in base units (write 0.015, not 15 mA)`)}function ht(e,t,n){let r=e.object(t,n,[`measure`,`at`,`unit`],[`min`,`max`]);if(!r)return;let i=e.oneOf(D(t,`measure`),r.measure,z);e.string(D(t,`at`),r.at,M),pt(e,t,r,!1),mt(e,t,i,r.unit)}function gt(e,t,n){let r=e.object(t,n,[`measure`,`min`,`max`,`unit`],[`at`,`between`]);if(!r)return;let i=e.oneOf(D(t,`measure`),r.measure,pe);if(i===`seriesResistance`){k(r,`between`)||e.fail(D(t,`between`),`required`,`is required for seriesResistance`),k(r,`at`)&&e.fail(D(t,`at`),`measure-target`,`seriesResistance uses between, not at`);let n=e.stringList(D(t,`between`),r.between,M,2);n&&n.length!==2&&e.fail(D(t,`between`),`measure-target`,`must name exactly two parts`)}else i!==void 0&&(k(r,`at`)||e.fail(D(t,`at`),`required`,`is required for ${i}`),k(r,`between`)&&e.fail(D(t,`between`),`measure-target`,`${i} uses at, not between`),e.string(D(t,`at`),r.at,M));e.number(D(t,`min`),r.min),e.number(D(t,`max`),r.max),typeof r.min==`number`&&typeof r.max==`number`&&r.min>r.max&&e.fail(t,`range`,`min ${r.min} must be at most max ${r.max}`),mt(e,t,i,r.unit)}function _t(e,t,n,r,i){let a=D(t,`diagnostics`);e.array(a,n,i)?.forEach((t,n)=>{let i=D(a,n),o=e.object(i,t,[`when`,`misconception`,`feedback`]);if(!o)return;e.nullable(D(i,`misconception`),o.misconception,(t,n)=>e.string(t,n,j)),e.string(D(i,`feedback`),o.feedback,P);let s=D(i,`when`);if(O(o.when)&&k(o.when,`option`)){if(!r){e.fail(D(s,`option`),`when-option`,`option matches are only for diagnose stages`);return}let t=e.object(s,o.when,[`option`]);t&&e.string(D(s,`option`),t.option,j);return}let c=e.object(s,o.when,[`measure`,`at`],[`min`,`max`]);c&&(e.oneOf(D(s,`measure`),c.measure,z),e.string(D(s,`at`),c.at,M),pt(e,s,c,!0))})}function vt(e,t,n,r){t.id!==n&&e.fail(`id`,`filename`,`is "${t.id}" but the file is named "${n}.json"; they must match`);let i=new Set;t.concepts.forEach((n,a)=>{let o=D(D(`concepts`,a),`id`),s=r.concepts.get(n.id);i.has(n.id)&&e.fail(o,`duplicate`,`"${n.id}" is listed twice`),i.add(n.id),s?s.tracks.includes(t.track)||e.fail(o,`concept-track`,`"${n.id}" is not in the "${t.track}" track (its tracks: ${s.tracks.join(`, `)})`):e.fail(o,`unknown-concept`,`"${n.id}" is not in concepts.json`)}),t.concepts.some(e=>e.role===`target`)||e.fail(`concepts`,`no-target-concept`,`needs at least one concept with role "target"; only targets earn mastery`);let a=yt(e,t,r);t.kit?.forEach((t,n)=>{r.parts.has(t)||e.fail(D(`kit`,n),`unknown-part`,`"${t}" is not in parts.json`)});let o=[];t.stages.length>1&&t.stages.slice(1).forEach((t,n)=>{t.prompt===void 0&&e.fail(D(D(`stages`,n+1),`prompt`),`required`,`is required on a hybrid's later stages`)}),t.stages.forEach((t,n)=>xt(e,D(`stages`,n),t,r,o)),Tt(e,t,a,o,r,t.template===null||!r.brokenTemplates.has(t.template))}function yt(e,t,n){if(t.variantOf!==null){let r=n.puzzles.get(t.variantOf);t.variantOf===t.id?e.fail(`variantOf`,`variant-parent`,`a puzzle cannot be a variant of itself`):r?r.variantOf===null?r.template!==t.template&&e.fail(`variantOf`,`variant-parent`,`"${t.variantOf}" uses template ${String(r.template)}, not ${String(t.template)}`):e.fail(`variantOf`,`variant-parent`,`"${t.variantOf}" is itself a variant; point at the authored puzzle`):e.fail(`variantOf`,`unknown-puzzle`,`"${t.variantOf}" is not a puzzle in content/puzzles`),t.kit!==void 0&&e.fail(`kit`,`variant-kit`,`variants show no kit list; remove kit`),t.template===null&&e.fail(`template`,`required`,`a variant must name its template`)}if(t.template===null)return;let r=n.templates.get(t.template);if(!r){n.brokenTemplates.has(t.template)?e.fail(`template`,`template-invalid`,`content/templates/${t.template}.json has errors; fix it first`):e.fail(`template`,`unknown-template`,`"${t.template}" is not a template in content/templates`);return}let i=t.stages.length>1?`hybrid`:t.stages[0]?.mechanic??`hybrid`;r.mechanic!==i&&e.fail(`template`,`template-mechanic`,`template "${r.id}" is for ${r.mechanic}, but this puzzle is ${i}`);for(let[n,i]of Object.entries(r.params)){let a=D(`params`,n),o=k(t.params,n)?t.params[n]:void 0;o===void 0?e.fail(a,`required`,`is a param of template "${r.id}"`):i.choose.some(e=>at(e,o))||e.fail(a,`param-choice`,`${o} is not one of the template's choices: ${i.choose.join(`, `)}`)}for(let n of Object.keys(t.params))!k(r.params,n)&&!k(r.generate,n)&&e.fail(D(`params`,n),`unknown-param`,`is neither a param nor a generate output of template "${r.id}"`);let{values:a,problems:o}=it(t,r);for(let t of o)e.fail(`params`,`derived-value`,`template value "${t.name}" cannot be computed: ${t.message}`);return bt(e,t,r,a),r}function bt(e,t,n,r){let i=(t,n,i)=>{let a=S(i);if(!a.ok||![...C(a.expr)].every(e=>k(r,e)))return;let o;try{o=E(a.expr,e=>r[e])}catch(n){e.fail(t,`fill-value`,`template formula ${JSON.stringify(i)} fails: ${n.message}`);return}typeof o==`number`&&(typeof n==`number`?at(n,o)||e.fail(t,`fill-mismatch`,`is ${n}, but template formula ${JSON.stringify(i)} gives ${Number(o.toPrecision(6))} for these params`):e.fail(t,`fill-type`,`the template fills a number here (${JSON.stringify(i)}), but the puzzle has ${JSON.stringify(n)}`))};for(let[r,a]of Object.entries(n.fill)){let o=K(r);if(!o)continue;let s=Ve(t,o);if(!s.found)e.fail(`template`,`fill-path`,`template "${n.id}" fills ${r}, but this puzzle has no ${s.missing}`);else if(typeof a==`string`)i(r,s.value,a);else if(!O(s.value))e.fail(`template`,`fill-path`,`template "${n.id}" fills fields of ${r}, which is not an object here`);else for(let[t,o]of Object.entries(a))k(s.value,t)?i(D(r,t),s.value[t],o):e.fail(`template`,`fill-path`,`template "${n.id}" fills ${r}.${t}, but this puzzle has no ${t} there`)}}function xt(e,t,n,r,i){let a=(e,t)=>{i.push({field:e,key:t})},o=(t,n)=>{n!==null&&!r.misconceptions.has(n)&&e.fail(t,`unknown-misconception`,`"${n}" is not in misconceptions.json`)},s=new Map,c=new Set,l=(t,n)=>{c.has(n)&&e.fail(t,`duplicate-ref`,`"${n}" is used twice in this stage`),c.add(n)};n.start.placed.forEach((n,i)=>{let a=D(D(D(t,`start`),`placed`),i);l(D(a,`ref`),n.ref);let o=r.parts.get(n.part);o||e.fail(D(a,`part`),`unknown-part`,`"${n.part}" is not in parts.json`),n.state!==void 0&&o&&o.kind!==`switch`&&e.fail(D(a,`state`),`switch-state`,`only switches have a state; "${n.part}" is a ${o.kind}`),s.set(n.ref,o)}),n.start.wires.forEach((n,r)=>{let i=D(D(D(t,`start`),`wires`),r);l(D(i,`ref`),n.ref),n.from===n.to&&e.fail(i,`wire-ends`,`a wire must join two different positions`)});let u=[];n.start.placed.forEach(e=>{let t=s.get(e.ref);t&&u.push({ref:e.ref,kind:t.kind,at:e.at,rotation:e.rotation})});for(let r of rt(u,n.start.wires)){let i=n.start.placed.findIndex(e=>e.ref===r.ref),a=n.start.wires.findIndex(e=>e.ref===r.ref),o=D(i>=0?D(D(D(t,`start`),`placed`),i):D(D(D(t,`start`),`wires`),a),r.field);e.fail(o,r.rule,r.message)}n.start.locked.forEach((n,r)=>{c.has(n)||e.fail(D(D(D(t,`start`),`locked`),r),`unknown-ref`,`"${n}" is not a placed part or wire`)});let d=(t,n)=>(s.has(n)||e.fail(t,`unknown-ref`,`"${n}" is not a part placed in this stage's start`),s.get(n));n.schematicLayout!==void 0&&!r.layouts.has(n.schematicLayout)&&e.fail(D(t,`schematicLayout`),`unknown-layout`,`content/${n.schematicLayout} does not exist`);let f=n.schematicLayout===void 0?void 0:r.layoutData.get(n.schematicLayout);if(f&&n.schematicLayout!==void 0&&Et(e,D(t,`schematicLayout`),n,f,n.schematicLayout,s,r.parts),n.prompt!==void 0&&a(D(t,`prompt`),n.prompt),n.predict){let r=D(t,`predict`);a(D(r,`question`),n.predict.question),n.predict.options.forEach((e,t)=>{let n=D(D(r,`options`),t);a(D(n,`text`),e.text),o(D(n,`misconception`),e.misconception)});let i=n.predict.options[n.predict.answer];i?i.misconception!==null&&e.fail(D(r,`answer`),`predict-answer`,`the right option cannot carry a misconception`):e.fail(D(r,`answer`),`predict-answer`,`is ${n.predict.answer}, but there are only ${n.predict.options.length} options`)}let p=(r,i,s)=>{r.forEach((n,r)=>{let c=D(D(t,`diagnostics`),r);if(o(D(c,`misconception`),n.misconception),a(D(c,`feedback`),n.feedback),`option`in n.when){let t=D(D(c,`when`),`option`);i.has(n.when.option)?n.when.option===s&&e.fail(t,`when-option`,`diagnostics are for wrong answers; this is the correct fault`):e.fail(t,`when-option`,`"${n.when.option}" is not one of this stage's faultOptions`)}else d(D(D(c,`when`),`at`),n.when.at)}),St(e,t,`checks`in n?n.checks:void 0,r)};if(n.mechanic===`diagnose`){a(D(t,`symptom`),n.symptom);let r=new Set;n.faultOptions.forEach((n,i)=>{let s=D(D(t,`faultOptions`),i);r.has(n.id)&&e.fail(D(s,`id`),`duplicate`,`"${n.id}" is listed twice`),r.add(n.id),a(D(s,`text`),n.text),o(D(s,`misconception`),n.misconception)});let i=D(t,`fault`),l=n.faultOptions.find(e=>e.id===n.fault.option);if(l?l.misconception!==null&&e.fail(D(i,`option`),`fault-option`,`the correct fault option cannot carry a misconception`):e.fail(D(i,`option`),`fault-option`,`"${n.fault.option}" is not one of this stage's faultOptions`),!c.has(n.fault.ref))e.fail(D(i,`ref`),`unknown-ref`,`"${n.fault.ref}" is not a placed part or wire`);else{let t=s.get(n.fault.ref);n.fault.kind!==`open`&&!s.has(n.fault.ref)&&e.fail(D(i,`kind`),`fault-target`,`a ${n.fault.kind} fault needs a placed part, not a wire`),n.fault.kind===`value`&&t&&t.value===null&&e.fail(D(i,`kind`),`fault-target`,`a ${t.kind} has no value to change`)}n.fault.kind===`value`&&n.fault.value===void 0?e.fail(D(i,`value`),`fault-value`,`is required for a "value" fault`):n.fault.kind!==`value`&&n.fault.value!==void 0&&e.fail(D(i,`value`),`fault-value`,`is only for "value" faults, not "${n.fault.kind}"`);let u=new Set;n.measurements.forEach((n,r)=>{let i=D(D(t,`measurements`),r);d(D(i,`at`),n.at);let a=`${n.measure}@${n.at}`;u.has(a)&&e.fail(i,`duplicate`,`${n.measure} at ${n.at} is listed twice`),u.add(a)}),p(n.diagnostics??[],r,n.fault.option);return}n.tray.forEach((n,i)=>{r.parts.has(n)||e.fail(D(D(t,`tray`),i),`unknown-part`,`"${n}" is not in parts.json`)}),n.checks.forEach((n,r)=>{let i=d(D(D(D(t,`checks`),r),`at`),n.at);n.measure===`batteryLife`&&i&&i.kind!==`battery`&&e.fail(D(D(D(t,`checks`),r),`at`),`measure-target`,`batteryLife is measured at a battery, not a ${i.kind}`)}),n.accepted.forEach((e,n)=>{let r=D(D(t,`accepted`),n);e.at!==void 0&&d(D(r,`at`),e.at),e.between?.forEach((e,t)=>d(D(D(r,`between`),t),e))}),p(n.diagnostics,new Set,void 0);let m=n.constraints?.maxAddedParts;m!==void 0&&n.par.addedParts!==void 0&&n.par.addedParts>m&&e.fail(D(D(t,`par`),`addedParts`),`par-over-limit`,`is ${n.par.addedParts}, above constraints.maxAddedParts ${m}`),n.mechanic===`design-brief`&&n.par.cost!==void 0&&n.par.cost>n.budget&&e.fail(D(D(t,`par`),`cost`),`par-over-limit`,`is ${n.par.cost}, above the budget of ${n.budget}`)}function St(e,t,n,r){let i=n?.length===1?n[0]:void 0,a=new Map;r.forEach((n,o)=>{let s=D(D(D(t,`diagnostics`),o),`when`),c=n.when;if(`option`in c){let t=a.get(c.option);t===void 0?a.set(c.option,o):e.fail(s,`unreachable`,`is never reached: diagnostics[${t}] already matches option "${c.option}"`);return}let l=[];i&&i.measure===c.measure&&i.at===c.at&&l.push({lo:i.min??-1/0,hi:i.max??1/0,by:`the passing range of checks[0]`}),r.slice(0,o).forEach((e,t)=>{!(`option`in e.when)&&e.when.measure===c.measure&&e.when.at===c.at&&l.push({lo:e.when.min??-1/0,hi:e.when.max??1/0,by:`diagnostics[${t}]`})}),Ct(l,c.min??-1/0,c.max??1/0)&&e.fail(s,`unreachable`,`is never reached: its whole range is taken by ${l.map(e=>e.by).join(` and `)} (the first match wins)`)})}function Ct(e,t,n){let r=t,i=[...e].sort((e,t)=>e.lo<t.lo?-1:+(e.lo>t.lo));for(let e of i){if(e.lo>r)break;if(r=Math.max(r,e.hi),r>=n)return!0}return!1}function wt(e,t){let n=[[D(D(e,`junior`),`prompt`),t.junior.prompt],[D(D(e,`standard`),`prompt`),t.standard.prompt],[D(e,`explain`),t.explain],[D(D(e,`teach`),`ask`),t.teach.ask],[D(D(e,`teach`),`adultNote`),t.teach.adultNote]];t.hints.forEach((t,r)=>n.push([D(D(D(e,`hints`),r),`text`),t.text]));for(let[r,i]of Object.entries(t.strings))n.push([D(D(e,`strings`),r),i]);return t.steps?.forEach((t,r)=>n.push([D(D(e,`steps`),r),t])),n}function Tt(e,t,n,r,i,a){let o=new Set(Object.keys(t.params));for(let e of Object.keys(n?.derived??{}))o.add(e);let s=[...o].sort().join(`, `)||`none`;k(t.text,`en`)||e.fail(D(`text`,`en`),`required`,`English text is required in every puzzle`);for(let[c,l]of Object.entries(t.text)){let u=D(`text`,c);i.languages.has(c)||e.fail(u,`unknown-language`,`there is no content/text/${c}.json for this language`);for(let[t,r]of wt(u,l)){let i=W(r);if(!i.ok){e.fail(t,i.rule,i.message);continue}let c=new Set;for(let r of i.parts){if(r.kind!==`value`)continue;if(!o.has(r.name)){a&&!c.has(r.name)&&e.fail(t,`placeholder-name`,`{${r.name}} is not a param or derived value of this puzzle; known: ${s}`),c.add(r.name);continue}let i=n&&k(n.params,r.name)?n.params[r.name]:void 0;i&&r.unit&&V[i.unit].dimension!==V[r.unit].dimension&&e.fail(t,`placeholder-dimension`,`{${r.name}|${r.unit}} shows a ${V[i.unit].dimension} value (${i.unit}) as ${V[r.unit].dimension}`)}}let d=l.hints.map(e=>e.level).sort((e,t)=>e-t);d.join(`,`)!==`1,2,3`&&e.fail(D(u,`hints`),`hint-levels`,`must have exactly one hint at each level 1, 2 and 3; found ${d.join(`, `)}`);let f=new Set(Object.keys(l.strings)),p=new Set;for(let t of r)p.add(t.key),f.has(t.key)||e.fail(t.field,`unknown-text-key`,`text key "${t.key}" is missing from ${D(u,`strings`)}`);for(let t of f)p.has(t)||e.fail(D(D(u,`strings`),t),`unused-text-key`,`is not used by any stage; remove it or fix the key that should point to it`);t.opener===`worked`&&l.steps===void 0?e.fail(D(u,`steps`),`required`,`a worked opener explains its solution step by step`):t.opener!==`worked`&&l.steps!==void 0&&e.fail(D(u,`steps`),`steps-not-worked`,`steps are only for worked openers ("opener": "worked")`)}}function Et(e,t,n,r,i,a,o){let s=`content/${i}`,c=new Set;if(n.mechanic!==`diagnose`)for(let e of n.tray){let t=o.get(e)?.kind;t&&c.add(t)}let l=new Set;for(let n of r.slots)n.ref===void 0?n.kind!==void 0&&!c.has(n.kind)&&e.fail(t,`layout-slot-kind`,`${s}: slot "${n.id}" waits for a ${n.kind}, but nothing of that kind is in this stage's tray`):(l.add(n.ref),a.has(n.ref)||e.fail(t,`layout-slot-ref`,`${s}: slot "${n.id}" names "${n.ref}", which is not a part placed in this stage's start`));for(let[n,r]of a)r&&!l.has(n)&&e.fail(t,`layout-slot-missing`,`${s}: start part ${n} has no slot, so it would be missing from the drawing`)}function Dt(e){let t=new Map,n=[],r=[],i=a=>{t.set(a,`visiting`),n.push(a);for(let o of e.get(a)??[]){if(!e.has(o))continue;let a=t.get(o);a===`visiting`?r.push([...n.slice(n.indexOf(o)),o]):a===void 0&&i(o)}n.pop(),t.set(a,`done`)};for(let n of e.keys())t.has(n)||i(n);return r}function X(e,t,n,r){let i={items:new Map,index:new Map},a=e.object(``,t,[`schemaVersion`,n]);return a&&(e.oneOf(`schemaVersion`,a.schemaVersion,[1]),e.array(n,a[n],1)?.forEach((t,a)=>{let o=D(n,a),s=e.mark(),c=r(o,t);c!==void 0&&(i.index.has(c)?e.fail(D(o,`id`),`duplicate-id`,`"${c}" is already used by ${n}[${i.index.get(c)}]`):(i.index.set(c,a),e.cleanSince(s)&&i.items.set(c,t)))})),i}function Ot(e,t){return X(e,t,`concepts`,(t,n)=>{let r=e.object(t,n,[`id`,`name`,`bigIdea`,`tier`,`gateway`,`prerequisites`,`tracks`],[`connections`]);if(r)return e.string(D(t,`name`),r.name,P),e.string(D(t,`bigIdea`),r.bigIdea,P),e.oneOf(D(t,`tier`),r.tier,L),e.boolean(D(t,`gateway`),r.gateway),e.stringList(D(t,`prerequisites`),r.prerequisites,j),e.stringList(D(t,`tracks`),r.tracks,j,1),k(r,`connections`)&&e.array(D(t,`connections`),r.connections),e.string(D(t,`id`),r.id,j)})}function kt(e,t){let n=new Map;for(let[r,i]of t.items){let a=D(`concepts`,t.index.get(r)??0);i.prerequisites.forEach((n,o)=>{let s=D(D(a,`prerequisites`),o),c=t.items.get(n);n===r?e.fail(s,`prerequisite-self`,`a concept cannot be its own prerequisite`):t.index.has(n)?c&&c.tier>i.tier&&e.fail(s,`prerequisite-tier`,`"${n}" is Tier ${c.tier}, above this Tier ${i.tier} concept`):e.fail(s,`unknown-concept`,`"${n}" is not in concepts.json`)}),n.set(r,[...i.prerequisites])}for(let r of Dt(n)){let n=r[0]??``;e.fail(D(D(`concepts`,t.index.get(n)??0),`prerequisites`),`prerequisite-cycle`,`prerequisites loop back on themselves: ${r.join(` → `)}`)}}function At(e,t){return X(e,t,`misconceptions`,(t,n)=>{let r=e.object(t,n,[`id`,`statement`,`correction`]);if(r)return e.string(D(t,`statement`),r.statement,P),e.string(D(t,`correction`),r.correction,P),e.string(D(t,`id`),r.id,j)})}var jt={battery:{unit:`V`,required:[`capacity`],optional:[`internalResistance`]},resistor:{unit:`ohm`,required:[],optional:[`maxPower`]},led:{unit:null,required:[`forwardDrop`,`maxCurrent`],optional:[]},bulb:{unit:`ohm`,required:[],optional:[`maxCurrent`]},switch:{unit:null,required:[],optional:[]},wire:{unit:null,required:[],optional:[]},"gate-and":{unit:null,required:[],optional:[]},"gate-or":{unit:null,required:[],optional:[]},"gate-not":{unit:null,required:[],optional:[]}};function Mt(e,t){return X(e,t,`parts`,(t,n)=>{let r=e.object(t,n,[`id`,`kind`,`value`,`unit`,`cost`,`limits`],[`color`]);if(!r)return;let i=e.oneOf(D(t,`kind`),r.kind,ve);if(e.number(D(t,`cost`),r.cost,{integer:!0,min:0}),i){let n=jt[i];if(n.unit===null)r.value!==null&&e.fail(D(t,`value`),`part-value`,`must be null for a ${i}`),r.unit!==null&&e.fail(D(t,`unit`),`part-value`,`must be null for a ${i}`);else{let a=e.number(D(t,`value`),r.value,{positive:!0});r.unit!==n.unit&&e.fail(D(t,`unit`),`unit`,`must be "${n.unit}" for a ${i} (values are in base units)`),i===`battery`&&a!==void 0&&a>9&&e.fail(D(t,`value`),`battery-voltage`,`is ${a} V; batteries must be 9 V or below (real-kit safety)`)}let a=e.object(D(t,`limits`),r.limits,n.required,n.optional);for(let[n,r]of Object.entries(a??{}))e.number(D(D(t,`limits`),n),r,n===`internalResistance`?{min:0}:{positive:!0});i===`led`?k(r,`color`)?e.oneOf(D(t,`color`),r.color,ye):e.fail(D(t,`color`),`required`,`is required for an LED`):k(r,`color`)&&e.fail(D(t,`color`),`unknown-field`,`is only allowed on LEDs`)}return e.string(D(t,`id`),r.id,j)})}function Nt(e,t,n){let r=e.mark(),i=e.object(``,t,[`schemaVersion`,`language`,`strings`]);if(!i)return;e.oneOf(`schemaVersion`,i.schemaVersion,[1]);let a=e.string(`language`,i.language,F);a!==void 0&&a!==n&&e.fail(`language`,`filename`,`is "${a}" but the file is named "${n}.json"; they must match`);let o=new Map;for(let[t,n]of Object.entries(e.record(`strings`,i.strings)??{})){let r=D(`strings`,t);e.string(r,t,P);let i=e.text(r,n);if(i===void 0)continue;let a=W(i);a.ok?a.parts.some(e=>e.kind===`value`)&&e.fail(r,`placeholder-name`,`registry text has no values to fill; write {{ and }} for literal braces`):e.fail(r,a.rule,a.message),o.set(t,i)}return e.cleanSince(r)?o:void 0}function Pt(e){return`partKind.${e}`}function Ft(e,t,n){let r=e.mark(),i=e.object(``,t,[`schemaVersion`,`id`,`mechanic`,`params`],[`derived`,`generate`,`fill`]);if(!i)return;e.oneOf(`schemaVersion`,i.schemaVersion,[1]);let a=e.string(`id`,i.id,j);a!==void 0&&a!==n&&e.fail(`id`,`filename`,`is "${a}" but the file is named "${n}.json"; they must match`),e.oneOf(`mechanic`,i.mechanic,se);let o=e.record(`params`,i.params);for(let[t,n]of Object.entries(o??{})){let r=D(`params`,t);e.string(r,t,N);let i=e.object(r,n,[`choose`,`unit`]);if(!i)continue;let a=e.array(D(r,`choose`),i.choose,1)??[],o=[];a.forEach((t,n)=>{let i=e.number(D(D(r,`choose`),n),t);i!==void 0&&(o.includes(i)&&e.fail(D(D(r,`choose`),n),`duplicate`,`${i} is listed twice`),o.push(i))});let s=e.string(D(r,`unit`),i.unit);s!==void 0&&!De(s)&&e.fail(D(r,`unit`),`unknown-unit`,`"${s}" is not a known unit; known: ${Ee.join(`, `)}`)}for(let t of[`derived`,`generate`]){let n=e.record(t,i[t]);for(let[r,i]of Object.entries(n??{}))e.string(D(t,r),r,N),e.text(D(t,r),i)}let s=e.record(`fill`,i.fill);for(let[t,n]of Object.entries(s??{})){let r=D(`fill`,t);if(typeof n==`string`)e.text(r,n);else if(O(n))for(let[t,i]of Object.entries(n))e.text(D(r,t),i);else e.fail(r,`type`,`must be a formula string or an object of field: formula`)}if(!e.cleanSince(r))return;let c={...i,derived:i.derived??{},generate:i.generate??{},fill:i.fill??{}};return It(e,c),e.cleanSince(r)?c:void 0}function It(e,t){let n=new Map,r=(t,r)=>{let i=D(t,r),a=n.get(r);a?e.fail(i,`duplicate-name`,`"${r}" is already defined in ${a}; names must be unique`):_(r)&&e.fail(i,`reserved-name`,`"${r}" is a helper function name; choose another name`),a||n.set(r,t)};for(let e of Object.keys(t.params))r(`params`,e);for(let e of Object.keys(t.derived))r(`derived`,e);for(let e of Object.keys(t.generate))r(`generate`,e);let i=(t,r,i)=>{let a=S(r);if(!a.ok)return e.fail(t,`formula-syntax`,`${JSON.stringify(r)}: ${a.message}`),[];for(let n of w(a.expr)){let r=_(n.fn);r?n.argCount<r.minArgs||n.argCount>r.maxArgs?e.fail(t,`formula-arity`,`${n.fn}() takes ${v(r)} arguments, got ${n.argCount}`):r.generateOnly&&!i&&e.fail(t,`formula-generate-only`,`${n.fn}() is a generator helper; call it in "generate" only`):e.fail(t,`formula-function`,`calls "${n.fn}", which is not an allowed helper; allowed: ${g.join(`, `)}`)}let o=[...C(a.expr)];for(let r of o)n.has(r)||e.fail(t,`formula-name`,`uses "${r}", which is not a param, derived or generate value of this template`);return o},a=new Map;for(let[e,n]of Object.entries(t.derived))a.set(e,i(D(`derived`,e),n,!1));for(let[e,n]of Object.entries(t.generate))a.set(e,i(D(`generate`,e),n,!0));for(let t of Dt(a)){let r=t[0]??``;e.fail(D(n.get(r)??`derived`,r),`formula-cycle`,`depends on itself: ${t.join(` → `)}`)}for(let[n,r]of Object.entries(t.fill)){let t=D(`fill`,n),a=K(n);if(a?(a[0]!==`stages`||typeof a[1]!=`number`)&&e.fail(t,`fill-path`,`must start with stages[n]; fill rewrites stage fields only`):e.fail(t,`fill-path`,`${JSON.stringify(n)} is not a path such as stages[0].checks[0].min`),typeof r==`string`)i(t,r,!1);else for(let[e,n]of Object.entries(r))i(D(t,e),n,!1)}}var Lt=[`content/registries/concepts.json`,`content/registries/misconceptions.json`,`content/registries/parts.json`,`content/text/en.json`,Ie,Ne],Rt=/^content\/(registries|text|templates|puzzles|layouts|placement|check)\/([^/]+)\.json$/;function zt(e){let t=Rt.exec(e),n=t?.[1],r=t?.[2];if(n!==void 0&&r!==void 0)switch(n){case`registries`:return r===`concepts`||r===`misconceptions`||r===`parts`?{kind:r,stem:r}:void 0;case`text`:return{kind:`text`,stem:r};case`templates`:return{kind:`template`,stem:r};case`puzzles`:return{kind:`puzzle`,stem:r};case`placement`:return r===`questions`?{kind:`placement`,stem:r}:void 0;case`check`:return r===`questions`?{kind:`check`,stem:r}:void 0;default:return{kind:`layout`,stem:r}}}function Bt(e){let t=[],n=e=>new ae(e,t),r=[],i=new Set;for(let t of[...e].sort((e,t)=>e.path<t.path?-1:+(e.path>t.path))){let e=n(t.path),a=zt(t.path);if(!a){e.fail(``,`unknown-file`,`is not a content location: registries/{concepts,misconceptions,parts}.json, text/, templates/, puzzles/, layouts/, placement/questions.json or check/questions.json`);continue}i.add(t.path);let o;try{o=JSON.parse(t.text)}catch(t){e.fail(``,`json-syntax`,t instanceof Error?t.message:String(t));continue}let s=Te(e,a.kind,o);s&&r.push({path:t.path,...a,data:s})}for(let e of Lt)i.has(e)||t.push({file:e,field:``,rule:`missing-file`,message:`is required`});let a=e=>r.filter(t=>t.kind===e),o=(e,t)=>{let r=a(e)[0];return r?t(n(r.path),r.data):{items:new Map,index:new Map}},s=o(`concepts`,Ot),c=o(`misconceptions`,At),l=o(`parts`,Mt),u=a(`concepts`)[0];u&&kt(n(u.path),s);let d=new Map;for(let e of a(`text`)){let t=Nt(n(e.path),e.data,e.stem);t&&d.set(e.stem,t)}Vt(t,s,c,l,d);let f=a(`placement`)[0],p=f?Re(n(f.path),f.data,new Set(d.keys())):[],m=a(`check`)[0],h=m?Fe(n(m.path),m.data,{languages:new Set(d.keys()),concepts:new Set(s.items.keys()),misconceptions:new Set(c.items.keys())}):[],g=new Map;for(let e of a(`layout`)){let t=Ce(n(e.path),e.data);t&&g.set(`layouts/${e.stem}.json`,t)}let _=new Map;for(let e of a(`template`)){let t=Ft(n(e.path),e.data,e.stem);t&&_.set(t.id,t)}let v=[];for(let e of a(`puzzle`))st(n(e.path),e.data)&&v.push({file:e,puzzle:e.data});let y=new Map(v.map(({puzzle:e})=>[e.id,e])),b={concepts:s.items,misconceptions:c.items,parts:l.items,languages:new Set(d.keys()),layouts:new Set(a(`layout`).map(e=>`layouts/${e.stem}.json`)),layoutData:g,templates:_,brokenTemplates:new Set(a(`template`).map(e=>e.stem).filter(e=>!_.has(e))),puzzles:y};for(let{file:e,puzzle:t}of v)vt(n(e.path),t,e.stem,b);for(let e of a(`template`)){let t=_.get(e.stem);t&&(a(`puzzle`).some(e=>e.data.template===t.id&&e.data.variantOf===null)||n(e.path).fail(``,`template-unused`,`no authored puzzle uses this template; variants need one to start from`))}return t.length>0?{ok:!1,errors:t}:{ok:!0,content:{concepts:s.items,misconceptions:c.items,parts:l.items,text:d,templates:_,puzzles:y,layouts:g,placement:p??[],check:h??[]}}}function Vt(e,t,n,r,i){let a=(t,n,r)=>{for(let[a,o]of i)o.has(r)||e.push({file:t,field:n,rule:`unknown-text-key`,message:`text key "${r}" is missing from content/text/${a}.json`})};for(let[e,n]of t.items){let r=D(`concepts`,t.index.get(e)??0);a(`content/registries/concepts.json`,D(r,`name`),n.name),a(`content/registries/concepts.json`,D(r,`bigIdea`),n.bigIdea)}for(let[e,t]of n.items){let r=D(`misconceptions`,n.index.get(e)??0);a(`content/registries/misconceptions.json`,D(r,`statement`),t.statement),a(`content/registries/misconceptions.json`,D(r,`correction`),t.correction)}let o=new Map;for(let[e,t]of r.items)o.has(t.kind)||o.set(t.kind,D(D(`parts`,r.index.get(e)??0),`kind`));for(let[e,t]of o)a(`content/registries/parts.json`,t,Pt(e))}function Ht(e,t){let n=O(e)&&typeof e.id==`string`?e.id:`unnamed`,r=[],i=new ae(`generated/${n}`,r);return O(e)?(st(i,e)&&vt(i,e,n,{concepts:t.concepts,misconceptions:t.misconceptions,parts:t.parts,languages:new Set(t.text.keys()),layouts:new Set(t.layouts.keys()),layoutData:t.layouts,templates:t.templates,brokenTemplates:new Set,puzzles:t.puzzles}),r):(i.fail(``,`type`,`a puzzle must be an object`),r)}var Ut=Object.entries(Object.assign({"../../../content/check/questions.json":`{
  "schemaVersion": 1,
  "questions": [
    {
      "id": "check-series-current",
      "concepts": ["series-and-parallel"],
      "target": "current-used-up",
      "text": {
        "en": {
          "question": "A battery, a bulb and a resistor are joined in one loop, one after the other. A meter in the wire leaving the battery's + side shows 30 mA. What does a meter in the wire going back into the battery's − side show?",
          "options": [
            "30 mA",
            "Less than 30 mA",
            "0 mA",
            "It depends whether the bulb or the resistor comes first"
          ],
          "why": "The same current flows all the way round a series loop: the bulb and resistor transfer energy, but no current is used up, and the order of the parts makes no difference."
        }
      },
      "answer": 0,
      "misconceptions": [null, "current-used-up", "current-used-up", "order-matters"]
    },
    {
      "id": "check-dark-branch",
      "concepts": ["parallel-branches"],
      "target": "one-dark-bulb-means-flat-battery",
      "text": {
        "en": {
          "question": "Three bulbs are each joined straight across the same battery, in parallel. One bulb goes dark. The other two stay as bright as before. What is wrong?",
          "options": [
            "There is a break in the dark bulb's own branch",
            "The battery has gone flat",
            "The two bright bulbs are taking all the current"
          ],
          "why": "Each parallel branch gets the full battery voltage on its own. A flat battery would dim all three bulbs, and the bright bulbs take no current from the dark one, so the fault must be in the dark bulb's own branch."
        }
      },
      "answer": 0,
      "misconceptions": [null, "one-dark-bulb-means-flat-battery", "parallel-branches-compete"]
    },
    {
      "id": "check-second-resistor",
      "concepts": ["series-resistance", "ohms-law"],
      "target": "bigger-resistor-brighter",
      "text": {
        "en": {
          "question": "A 6 V battery drives 6 mA through a 1 kΩ (1000 Ω) resistor. A second 1 kΩ resistor is added in series, one after the other in the same loop. What current flows now?",
          "options": ["3 mA", "12 mA", "6 mA"],
          "why": "Resistances in series add up to 2 kΩ, so the current is 6 V ÷ 2000 Ω = 3 mA. 12 mA treats more resistance as letting more current through; 6 mA treats each resistor as if it had the whole 6 V across it."
        }
      },
      "answer": 0,
      "misconceptions": [null, "bigger-resistor-brighter", "whole-voltage-on-one-part"]
    },
    {
      "id": "check-led-current",
      "concepts": ["series-voltage-sharing", "ohms-law"],
      "target": "whole-voltage-on-one-part",
      "text": {
        "en": {
          "question": "A red LED and a 400 Ω resistor are in series on a 6 V battery. The lit LED has 2 V across it. What current flows?",
          "options": [
            "10 mA",
            "15 mA",
            "It depends whether the resistor is before or after the LED"
          ],
          "why": "The LED and resistor share the 6 V, so the resistor gets 6 V − 2 V = 4 V, and 4 V ÷ 400 Ω = 10 mA. 15 mA puts the whole 6 V across the resistor. The order of series parts changes nothing."
        }
      },
      "answer": 0,
      "misconceptions": [null, "whole-voltage-on-one-part", "order-matters"]
    },
    {
      "id": "check-lamp-power",
      "concepts": ["power"],
      "target": "power-is-current",
      "text": {
        "en": {
          "question": "Lamp A runs on 1.5 V and takes 1 A. Lamp B runs on 9 V and takes 0.2 A. Lamp C runs on 4.5 V and takes 0.5 A. Which lamp takes the most power (transfers energy fastest)?",
          "options": ["Lamp C", "Lamp A", "Lamp B"],
          "why": "Power is P = V × I, so both matter: A takes 1.5 W, B 1.8 W and C 2.25 W. Choosing A judges power by the current alone; choosing B makes the same mistake with the voltage."
        }
      },
      "answer": 0,
      "misconceptions": [null, "power-is-current", "power-is-current"]
    },
    {
      "id": "check-broken-bulb",
      "concepts": ["open-and-short-faults", "voltage-measurement"],
      "target": "open-has-no-voltage",
      "text": {
        "en": {
          "question": "A 9 V battery, a resistor and a bulb are in series. The bulb's filament snaps and it goes dark. A voltmeter is put across the broken bulb. What does it show?",
          "options": ["9 V", "0 V", "Less than 9 V, but more than 0 V"],
          "why": "With the loop broken no current flows, so the resistor drops 0 V and the whole 9 V appears across the gap in the bulb. A reading between 0 V and 9 V still gives the resistor a share it can only take when current flows."
        }
      },
      "answer": 0,
      "misconceptions": [null, "open-has-no-voltage", "open-has-no-voltage"]
    }
  ]
}
`,"../../../content/layouts/elec-t1-led-way-001.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 400,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 100,
      "rotation": 90
    },
    {
      "id": "light",
      "ref": "D1",
      "x": 160,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "limit",
      "ref": "R1",
      "x": 280,
      "y": 100,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t1-led-way-002.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 440,
    "height": 220
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 110,
      "rotation": 90
    },
    {
      "id": "light-one",
      "ref": "D1",
      "x": 150,
      "y": 50,
      "rotation": 0
    },
    {
      "id": "limit-one",
      "ref": "R1",
      "x": 290,
      "y": 50,
      "rotation": 0
    },
    {
      "id": "light-two",
      "ref": "D2",
      "x": 290,
      "y": 170,
      "rotation": 180
    },
    {
      "id": "limit-two",
      "ref": "R2",
      "x": 150,
      "y": 170,
      "rotation": 180
    }
  ]
}
`,"../../../content/layouts/elec-t1-loop-001.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 320,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 100,
      "rotation": 90
    },
    {
      "id": "lamp",
      "ref": "L1",
      "x": 160,
      "y": 40,
      "rotation": 0
    }
  ]
}
`,"../../../content/layouts/elec-t1-loop-worked-001.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 400,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 100,
      "rotation": 90
    },
    {
      "id": "switch",
      "ref": "S1",
      "x": 160,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "lamp",
      "ref": "L1",
      "x": 280,
      "y": 100,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t1-strips-001.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 320,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 100,
      "rotation": 90
    },
    {
      "id": "lamp",
      "kind": "bulb",
      "x": 180,
      "y": 100,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t1-strips-002.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 400,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 100,
      "rotation": 90
    },
    {
      "id": "limit",
      "ref": "R1",
      "x": 160,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "light",
      "kind": "led",
      "x": 280,
      "y": 100,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t2-nightlight-brief-001.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 480,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 110,
      "rotation": 90
    },
    {
      "id": "lamp-one",
      "ref": "L1",
      "x": 150,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "limit",
      "kind": "resistor",
      "x": 270,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "lamp-two",
      "ref": "L2",
      "x": 380,
      "y": 110,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t2-parallel-001.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 440,
    "height": 180
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 100,
      "rotation": 90
    },
    {
      "id": "lamp-one",
      "ref": "L1",
      "x": 170,
      "y": 100,
      "rotation": 90
    },
    {
      "id": "lamp-two",
      "ref": "L2",
      "x": 300,
      "y": 100,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t2-parallel-002.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 440,
    "height": 180
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 100,
      "rotation": 90
    },
    {
      "id": "lamp-one",
      "ref": "L1",
      "x": 170,
      "y": 100,
      "rotation": 90
    },
    {
      "id": "lamp-two",
      "kind": "bulb",
      "x": 300,
      "y": 100,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t2-series-001.json":`{
  "schemaVersion": 1,
  "size": { "width": 400, "height": 200 },
  "slots": [
    { "id": "supply", "ref": "B1", "x": 40, "y": 100, "rotation": 90 },
    { "id": "lamp-one", "ref": "L1", "x": 160, "y": 40, "rotation": 0 },
    { "id": "lamp-two", "ref": "L2", "x": 280, "y": 100, "rotation": 90 }
  ]
}
`,"../../../content/layouts/elec-t2-series-worked-001.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 480,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 110,
      "rotation": 90
    },
    {
      "id": "switch",
      "ref": "S1",
      "x": 150,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "lamp-one",
      "ref": "L1",
      "x": 270,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "lamp-two",
      "ref": "L2",
      "x": 380,
      "y": 110,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t2-switch-001.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 400,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 100,
      "rotation": 90
    },
    {
      "id": "lamp",
      "ref": "L1",
      "x": 160,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "switch",
      "ref": "S1",
      "x": 280,
      "y": 100,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t3-broken-resistor-001.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 400,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 100,
      "rotation": 90
    },
    {
      "id": "limit",
      "ref": "R1",
      "x": 160,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "lamp",
      "ref": "D1",
      "x": 280,
      "y": 100,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t3-budget-led-001.json":`{
  "schemaVersion": 1,
  "size": { "width": 440, "height": 200 },
  "slots": [
    { "id": "supply", "ref": "B1", "x": 40, "y": 100, "rotation": 90 },
    { "id": "limit-one", "kind": "resistor", "x": 130, "y": 40, "rotation": 0 },
    { "id": "limit-two", "kind": "resistor", "x": 230, "y": 40, "rotation": 0 },
    { "id": "lamp", "ref": "D1", "x": 330, "y": 100, "rotation": 90 }
  ]
}
`,"../../../content/layouts/elec-t3-bulb-r-diag.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 400,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 100,
      "rotation": 90
    },
    {
      "id": "limit",
      "ref": "R1",
      "x": 160,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "lamp",
      "ref": "L1",
      "x": 280,
      "y": 100,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t3-bulb-two-r.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 440,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 100,
      "rotation": 90
    },
    {
      "id": "limit-one",
      "kind": "resistor",
      "x": 130,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "limit-two",
      "kind": "resistor",
      "x": 230,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "lamp",
      "ref": "L1",
      "x": 330,
      "y": 100,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t3-lamp-001.json":`{
  "schemaVersion": 1,
  "size": { "width": 400, "height": 200 },
  "slots": [
    { "id": "supply", "ref": "B1", "x": 40, "y": 100, "rotation": 90 },
    { "id": "limit", "kind": "resistor", "x": 160, "y": 40, "rotation": 0 },
    { "id": "lamp", "ref": "L1", "x": 280, "y": 100, "rotation": 90 }
  ]
}
`,"../../../content/layouts/elec-t3-led-014.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 400,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 100,
      "rotation": 90
    },
    {
      "id": "limit",
      "kind": "resistor",
      "x": 160,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "lamp",
      "ref": "D1",
      "x": 280,
      "y": 100,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t3-led-plus-r.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 480,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 100,
      "rotation": 90
    },
    {
      "id": "limit",
      "kind": "resistor",
      "x": 150,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "lamp",
      "ref": "D1",
      "x": 270,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "fixed",
      "ref": "R1",
      "x": 380,
      "y": 100,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t3-ohms-worked-001.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 480,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 110,
      "rotation": 90
    },
    {
      "id": "switch",
      "ref": "S1",
      "x": 140,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "limit",
      "ref": "R1",
      "x": 260,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "lamp",
      "ref": "D1",
      "x": 380,
      "y": 110,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t3-parallel-led-diag.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 560,
    "height": 220
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 110,
      "rotation": 90
    },
    {
      "id": "limit-one",
      "ref": "R1",
      "x": 160,
      "y": 50,
      "rotation": 0
    },
    {
      "id": "lamp-one",
      "ref": "D1",
      "x": 280,
      "y": 50,
      "rotation": 0
    },
    {
      "id": "limit-two",
      "ref": "R2",
      "x": 160,
      "y": 170,
      "rotation": 0
    },
    {
      "id": "lamp-two",
      "ref": "D2",
      "x": 280,
      "y": 170,
      "rotation": 0
    }
  ]
}
`,"../../../content/layouts/elec-t3-parallel-leds.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 560,
    "height": 220
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 110,
      "rotation": 90
    },
    {
      "id": "limit-one",
      "ref": "R1",
      "x": 160,
      "y": 50,
      "rotation": 0
    },
    {
      "id": "lamp-one",
      "ref": "D1",
      "x": 280,
      "y": 50,
      "rotation": 0
    },
    {
      "id": "limit-two",
      "kind": "resistor",
      "x": 160,
      "y": 170,
      "rotation": 0
    },
    {
      "id": "lamp-two",
      "ref": "D2",
      "x": 280,
      "y": 170,
      "rotation": 0
    }
  ]
}
`,"../../../content/layouts/elec-t3-replace-led-two.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 480,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 100,
      "rotation": 90
    },
    {
      "id": "limit",
      "ref": "R1",
      "x": 150,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "lamp-one",
      "kind": "led",
      "x": 270,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "lamp-two",
      "ref": "D2",
      "x": 380,
      "y": 100,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t3-replace-led.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 400,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 100,
      "rotation": 90
    },
    {
      "id": "limit",
      "ref": "R1",
      "x": 160,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "lamp",
      "kind": "led",
      "x": 280,
      "y": 100,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t3-share-worked-001.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 560,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 110,
      "rotation": 90
    },
    {
      "id": "switch",
      "ref": "S1",
      "x": 140,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "limit",
      "ref": "R1",
      "x": 250,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "lamp-one",
      "ref": "D1",
      "x": 360,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "lamp-two",
      "ref": "D2",
      "x": 460,
      "y": 110,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t3-three-leds-gap.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 560,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 100,
      "rotation": 90
    },
    {
      "id": "limit",
      "kind": "resistor",
      "x": 140,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "lamp-one",
      "ref": "D1",
      "x": 250,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "lamp-two",
      "ref": "D2",
      "x": 360,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "lamp-three",
      "ref": "D3",
      "x": 460,
      "y": 100,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t3-two-led-diag.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 480,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 100,
      "rotation": 90
    },
    {
      "id": "limit",
      "ref": "R1",
      "x": 150,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "lamp-one",
      "ref": "D1",
      "x": 270,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "lamp-two",
      "ref": "D2",
      "x": 380,
      "y": 100,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t3-two-leds-brief.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 480,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 100,
      "rotation": 90
    },
    {
      "id": "limit",
      "kind": "resistor",
      "x": 150,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "lamp-one",
      "ref": "D1",
      "x": 270,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "lamp-two",
      "ref": "D2",
      "x": 380,
      "y": 100,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t3-two-leds-gap.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 480,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 100,
      "rotation": 90
    },
    {
      "id": "limit",
      "kind": "resistor",
      "x": 150,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "lamp-one",
      "ref": "D1",
      "x": 270,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "lamp-two",
      "ref": "D2",
      "x": 380,
      "y": 100,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t3-two-r-diag.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 480,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 100,
      "rotation": 90
    },
    {
      "id": "limit-one",
      "ref": "R1",
      "x": 150,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "limit-two",
      "ref": "R2",
      "x": 270,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "lamp",
      "ref": "D1",
      "x": 380,
      "y": 100,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t3-weak-battery-001.json":`{
  "schemaVersion": 1,
  "size": { "width": 400, "height": 200 },
  "slots": [
    { "id": "supply", "kind": "battery", "x": 40, "y": 100, "rotation": 90 },
    { "id": "limit", "ref": "R1", "x": 160, "y": 40, "rotation": 0 },
    { "id": "lamp", "ref": "D1", "x": 280, "y": 100, "rotation": 90 }
  ]
}
`,"../../../content/layouts/elec-t4-and-gate-001.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 680,
    "height": 280
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 160,
      "rotation": 90
    },
    {
      "id": "switch-a",
      "ref": "S1",
      "x": 140,
      "y": 50,
      "rotation": 0
    },
    {
      "id": "switch-b",
      "ref": "S2",
      "x": 140,
      "y": 170,
      "rotation": 0
    },
    {
      "id": "pull-a",
      "ref": "R1",
      "x": 240,
      "y": 90,
      "rotation": 90
    },
    {
      "id": "pull-b",
      "ref": "R2",
      "x": 280,
      "y": 210,
      "rotation": 90
    },
    {
      "id": "gate",
      "ref": "U1",
      "x": 360,
      "y": 120,
      "rotation": 0
    },
    {
      "id": "limit",
      "kind": "resistor",
      "x": 480,
      "y": 120,
      "rotation": 0
    },
    {
      "id": "lamp",
      "ref": "D1",
      "x": 560,
      "y": 200,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t4-divider-001.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 400,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 100,
      "rotation": 90
    },
    {
      "id": "top",
      "kind": "resistor",
      "x": 160,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "bottom",
      "ref": "R2",
      "x": 280,
      "y": 100,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t4-divider-002.json":`{
  "schemaVersion": 1,
  "size": { "width": 440, "height": 200 },
  "slots": [
    { "id": "supply", "ref": "B1", "x": 40, "y": 100, "rotation": 90 },
    { "id": "top-one", "kind": "resistor", "x": 130, "y": 40, "rotation": 0 },
    { "id": "top-two", "kind": "resistor", "x": 230, "y": 40, "rotation": 0 },
    { "id": "bottom", "ref": "R2", "x": 330, "y": 100, "rotation": 90 }
  ]
}
`,"../../../content/layouts/elec-t4-divider-diag.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 400,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 100,
      "rotation": 90
    },
    {
      "id": "top",
      "ref": "R1",
      "x": 160,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "bottom",
      "ref": "R2",
      "x": 280,
      "y": 100,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t4-divider-worked-001.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 480,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 110,
      "rotation": 90
    },
    {
      "id": "switch",
      "ref": "S1",
      "x": 140,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "top",
      "ref": "R1",
      "x": 260,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "bottom",
      "ref": "R2",
      "x": 380,
      "y": 110,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t4-logic-brief.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 680,
    "height": 280
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 160,
      "rotation": 90
    },
    {
      "id": "switch-a",
      "ref": "S1",
      "x": 140,
      "y": 50,
      "rotation": 0
    },
    {
      "id": "switch-b",
      "ref": "S2",
      "x": 140,
      "y": 170,
      "rotation": 0
    },
    {
      "id": "pull-a",
      "ref": "R1",
      "x": 240,
      "y": 90,
      "rotation": 90
    },
    {
      "id": "pull-b",
      "ref": "R2",
      "x": 280,
      "y": 210,
      "rotation": 90
    },
    {
      "id": "gate",
      "kind": "gate-or",
      "x": 360,
      "y": 120,
      "rotation": 0
    },
    {
      "id": "limit",
      "ref": "R3",
      "x": 480,
      "y": 120,
      "rotation": 0
    },
    {
      "id": "lamp",
      "ref": "D1",
      "x": 560,
      "y": 200,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t4-logic-done.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 680,
    "height": 280
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 160,
      "rotation": 90
    },
    {
      "id": "switch-a",
      "ref": "S1",
      "x": 140,
      "y": 50,
      "rotation": 0
    },
    {
      "id": "switch-b",
      "ref": "S2",
      "x": 140,
      "y": 170,
      "rotation": 0
    },
    {
      "id": "pull-a",
      "ref": "R1",
      "x": 240,
      "y": 90,
      "rotation": 90
    },
    {
      "id": "pull-b",
      "ref": "R2",
      "x": 280,
      "y": 210,
      "rotation": 90
    },
    {
      "id": "gate",
      "ref": "U1",
      "x": 360,
      "y": 120,
      "rotation": 0
    },
    {
      "id": "limit",
      "ref": "R3",
      "x": 480,
      "y": 120,
      "rotation": 0
    },
    {
      "id": "lamp",
      "ref": "D1",
      "x": 560,
      "y": 200,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t4-logic-fix-b.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 680,
    "height": 280
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 160,
      "rotation": 90
    },
    {
      "id": "switch-a",
      "ref": "S1",
      "x": 140,
      "y": 50,
      "rotation": 0
    },
    {
      "id": "switch-b",
      "kind": "switch",
      "x": 140,
      "y": 170,
      "rotation": 0
    },
    {
      "id": "pull-a",
      "ref": "R1",
      "x": 240,
      "y": 90,
      "rotation": 90
    },
    {
      "id": "pull-b",
      "ref": "R2",
      "x": 280,
      "y": 210,
      "rotation": 90
    },
    {
      "id": "gate",
      "ref": "U1",
      "x": 360,
      "y": 120,
      "rotation": 0
    },
    {
      "id": "limit",
      "ref": "R3",
      "x": 480,
      "y": 120,
      "rotation": 0
    },
    {
      "id": "lamp",
      "ref": "D1",
      "x": 560,
      "y": 200,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t4-not-brief.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 680,
    "height": 280
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 160,
      "rotation": 90
    },
    {
      "id": "switch-a",
      "ref": "S1",
      "x": 140,
      "y": 60,
      "rotation": 0
    },
    {
      "id": "pull-a",
      "ref": "R1",
      "x": 240,
      "y": 160,
      "rotation": 90
    },
    {
      "id": "gate",
      "kind": "gate-not",
      "x": 360,
      "y": 120,
      "rotation": 0
    },
    {
      "id": "limit",
      "ref": "R3",
      "x": 480,
      "y": 120,
      "rotation": 0
    },
    {
      "id": "lamp",
      "ref": "D1",
      "x": 560,
      "y": 200,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t4-not-build.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 680,
    "height": 280
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 160,
      "rotation": 90
    },
    {
      "id": "switch-a",
      "ref": "S1",
      "x": 140,
      "y": 60,
      "rotation": 0
    },
    {
      "id": "pull-a",
      "ref": "R1",
      "x": 240,
      "y": 160,
      "rotation": 90
    },
    {
      "id": "gate",
      "ref": "U1",
      "x": 360,
      "y": 120,
      "rotation": 0
    },
    {
      "id": "limit",
      "kind": "resistor",
      "x": 480,
      "y": 120,
      "rotation": 0
    },
    {
      "id": "lamp",
      "ref": "D1",
      "x": 560,
      "y": 200,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t4-not-done.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 680,
    "height": 280
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 160,
      "rotation": 90
    },
    {
      "id": "switch-a",
      "ref": "S1",
      "x": 140,
      "y": 60,
      "rotation": 0
    },
    {
      "id": "pull-a",
      "ref": "R1",
      "x": 240,
      "y": 160,
      "rotation": 90
    },
    {
      "id": "gate",
      "ref": "U1",
      "x": 360,
      "y": 120,
      "rotation": 0
    },
    {
      "id": "limit",
      "ref": "R3",
      "x": 480,
      "y": 120,
      "rotation": 0
    },
    {
      "id": "lamp",
      "ref": "D1",
      "x": 560,
      "y": 200,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t4-not-fix.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 680,
    "height": 280
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 160,
      "rotation": 90
    },
    {
      "id": "switch-a",
      "kind": "switch",
      "x": 140,
      "y": 60,
      "rotation": 0
    },
    {
      "id": "pull-a",
      "ref": "R1",
      "x": 240,
      "y": 160,
      "rotation": 90
    },
    {
      "id": "gate",
      "ref": "U1",
      "x": 360,
      "y": 120,
      "rotation": 0
    },
    {
      "id": "limit",
      "ref": "R3",
      "x": 480,
      "y": 120,
      "rotation": 0
    },
    {
      "id": "lamp",
      "ref": "D1",
      "x": 560,
      "y": 200,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t4-parallel-r-diag.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 400,
    "height": 220
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 110,
      "rotation": 90
    },
    {
      "id": "limit-one",
      "ref": "R1",
      "x": 170,
      "y": 50,
      "rotation": 0
    },
    {
      "id": "limit-two",
      "ref": "R2",
      "x": 170,
      "y": 170,
      "rotation": 0
    },
    {
      "id": "lamp",
      "ref": "D1",
      "x": 300,
      "y": 110,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t4-parallel-r-fix.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 400,
    "height": 220
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 110,
      "rotation": 90
    },
    {
      "id": "limit-one",
      "ref": "R1",
      "x": 170,
      "y": 50,
      "rotation": 0
    },
    {
      "id": "limit-two",
      "kind": "resistor",
      "x": 170,
      "y": 170,
      "rotation": 0
    },
    {
      "id": "lamp",
      "ref": "D1",
      "x": 300,
      "y": 110,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t4-parallel-r.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 400,
    "height": 220
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 110,
      "rotation": 90
    },
    {
      "id": "limit-one",
      "kind": "resistor",
      "x": 170,
      "y": 50,
      "rotation": 0
    },
    {
      "id": "limit-two",
      "kind": "resistor",
      "x": 170,
      "y": 170,
      "rotation": 0
    },
    {
      "id": "lamp",
      "ref": "D1",
      "x": 300,
      "y": 110,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t4-power-part-001.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 320,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "kind": "battery",
      "x": 40,
      "y": 100,
      "rotation": 90
    },
    {
      "id": "lamp",
      "ref": "L1",
      "x": 180,
      "y": 100,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t5-bridge-gap.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 500,
    "height": 280
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 140,
      "rotation": 90
    },
    {
      "id": "left-top",
      "ref": "R1",
      "x": 180,
      "y": 80,
      "rotation": 90
    },
    {
      "id": "left-bottom",
      "ref": "R2",
      "x": 180,
      "y": 220,
      "rotation": 90
    },
    {
      "id": "right-top",
      "ref": "R3",
      "x": 380,
      "y": 80,
      "rotation": 90
    },
    {
      "id": "right-bottom",
      "kind": "resistor",
      "x": 380,
      "y": 220,
      "rotation": 90
    },
    {
      "id": "detector",
      "ref": "R5",
      "x": 280,
      "y": 150,
      "rotation": 0
    }
  ]
}
`,"../../../content/layouts/elec-t5-bridge.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 500,
    "height": 280
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 140,
      "rotation": 90
    },
    {
      "id": "left-top",
      "ref": "R1",
      "x": 180,
      "y": 80,
      "rotation": 90
    },
    {
      "id": "left-bottom",
      "ref": "R2",
      "x": 180,
      "y": 220,
      "rotation": 90
    },
    {
      "id": "right-top",
      "ref": "R3",
      "x": 380,
      "y": 80,
      "rotation": 90
    },
    {
      "id": "right-bottom",
      "ref": "R4",
      "x": 380,
      "y": 220,
      "rotation": 90
    },
    {
      "id": "detector",
      "ref": "R5",
      "x": 280,
      "y": 150,
      "rotation": 0
    }
  ]
}
`,"../../../content/layouts/elec-t5-junction-worked.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 560,
    "height": 220
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 130,
      "rotation": 90
    },
    {
      "id": "first",
      "ref": "R1",
      "x": 170,
      "y": 130,
      "rotation": 90
    },
    {
      "id": "second",
      "ref": "R2",
      "x": 290,
      "y": 130,
      "rotation": 90
    },
    {
      "id": "switch",
      "ref": "S1",
      "x": 410,
      "y": 50,
      "rotation": 0
    },
    {
      "id": "third",
      "ref": "R3",
      "x": 430,
      "y": 160,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t5-led-gap.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 400,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 110,
      "rotation": 90
    },
    {
      "id": "limit",
      "kind": "resistor",
      "x": 170,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "lamp",
      "ref": "D1",
      "x": 300,
      "y": 110,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t5-load-battery-gap.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 400,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "kind": "battery",
      "x": 40,
      "y": 110,
      "rotation": 90
    },
    {
      "id": "switch",
      "ref": "S1",
      "x": 160,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "load",
      "ref": "R1",
      "x": 300,
      "y": 110,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t5-load-gap.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 400,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 110,
      "rotation": 90
    },
    {
      "id": "switch",
      "ref": "S1",
      "x": 160,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "load",
      "kind": "resistor",
      "x": 300,
      "y": 110,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t5-load-pair-gap.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 420,
    "height": 260
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 130,
      "rotation": 90
    },
    {
      "id": "switch",
      "ref": "S1",
      "x": 160,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "load-one",
      "kind": "resistor",
      "x": 290,
      "y": 150,
      "rotation": 90
    },
    {
      "id": "load-two",
      "kind": "resistor",
      "x": 380,
      "y": 150,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t5-load.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 400,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 110,
      "rotation": 90
    },
    {
      "id": "switch",
      "ref": "S1",
      "x": 160,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "load",
      "ref": "R1",
      "x": 300,
      "y": 110,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t5-sensor-loop-gap.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 480,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 110,
      "rotation": 90
    },
    {
      "id": "top",
      "kind": "resistor",
      "x": 160,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "sensor",
      "ref": "R2",
      "x": 300,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "lamp",
      "ref": "D1",
      "x": 420,
      "y": 110,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t5-split-gap.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 540,
    "height": 280
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 150,
      "rotation": 90
    },
    {
      "id": "feed",
      "ref": "R1",
      "x": 160,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "first-limit",
      "ref": "R2",
      "x": 290,
      "y": 110,
      "rotation": 90
    },
    {
      "id": "first-lamp",
      "ref": "D1",
      "x": 290,
      "y": 230,
      "rotation": 90
    },
    {
      "id": "second-limit",
      "kind": "resistor",
      "x": 420,
      "y": 110,
      "rotation": 90
    },
    {
      "id": "second-lamp",
      "ref": "D2",
      "x": 420,
      "y": 230,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t5-split.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 540,
    "height": 280
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 150,
      "rotation": 90
    },
    {
      "id": "feed",
      "ref": "R1",
      "x": 160,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "first-limit",
      "ref": "R2",
      "x": 290,
      "y": 110,
      "rotation": 90
    },
    {
      "id": "first-lamp",
      "ref": "D1",
      "x": 290,
      "y": 230,
      "rotation": 90
    },
    {
      "id": "second-limit",
      "ref": "R3",
      "x": 420,
      "y": 110,
      "rotation": 90
    },
    {
      "id": "second-lamp",
      "ref": "D2",
      "x": 420,
      "y": 230,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t5-switched-loop.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 580,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 110,
      "rotation": 90
    },
    {
      "id": "switch",
      "ref": "S1",
      "x": 140,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "first",
      "ref": "R1",
      "x": 270,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "second",
      "ref": "R2",
      "x": 400,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "lamp",
      "ref": "D1",
      "x": 500,
      "y": 110,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t5-three-branches-gap.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 520,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 110,
      "rotation": 90
    },
    {
      "id": "first",
      "ref": "R1",
      "x": 180,
      "y": 110,
      "rotation": 90
    },
    {
      "id": "second",
      "ref": "R2",
      "x": 300,
      "y": 110,
      "rotation": 90
    },
    {
      "id": "third",
      "kind": "resistor",
      "x": 420,
      "y": 110,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t5-three-branches.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 520,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 110,
      "rotation": 90
    },
    {
      "id": "first",
      "ref": "R1",
      "x": 180,
      "y": 110,
      "rotation": 90
    },
    {
      "id": "second",
      "ref": "R2",
      "x": 300,
      "y": 110,
      "rotation": 90
    },
    {
      "id": "third",
      "ref": "R3",
      "x": 420,
      "y": 110,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t5-three-led-branches-gap.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 550,
    "height": 260
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 130,
      "rotation": 90
    },
    {
      "id": "limit-1",
      "kind": "resistor",
      "x": 170,
      "y": 70,
      "rotation": 90
    },
    {
      "id": "lamp-1",
      "ref": "D1",
      "x": 170,
      "y": 190,
      "rotation": 90
    },
    {
      "id": "limit-2",
      "kind": "resistor",
      "x": 300,
      "y": 70,
      "rotation": 90
    },
    {
      "id": "lamp-2",
      "ref": "D2",
      "x": 300,
      "y": 190,
      "rotation": 90
    },
    {
      "id": "limit-3",
      "kind": "resistor",
      "x": 430,
      "y": 70,
      "rotation": 90
    },
    {
      "id": "lamp-3",
      "ref": "D3",
      "x": 430,
      "y": 190,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t5-three-r-loop.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 480,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 110,
      "rotation": 90
    },
    {
      "id": "first",
      "ref": "R1",
      "x": 160,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "second",
      "ref": "R2",
      "x": 300,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "third",
      "ref": "R3",
      "x": 420,
      "y": 110,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t5-two-branches.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 400,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 110,
      "rotation": 90
    },
    {
      "id": "first",
      "ref": "R1",
      "x": 180,
      "y": 110,
      "rotation": 90
    },
    {
      "id": "second",
      "ref": "R2",
      "x": 300,
      "y": 110,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t5-two-led-branches-gap.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 420,
    "height": 260
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 130,
      "rotation": 90
    },
    {
      "id": "limit-1",
      "kind": "resistor",
      "x": 170,
      "y": 70,
      "rotation": 90
    },
    {
      "id": "lamp-1",
      "ref": "D1",
      "x": 170,
      "y": 190,
      "rotation": 90
    },
    {
      "id": "limit-2",
      "kind": "resistor",
      "x": 300,
      "y": 70,
      "rotation": 90
    },
    {
      "id": "lamp-2",
      "ref": "D2",
      "x": 300,
      "y": 190,
      "rotation": 90
    }
  ]
}
`,"../../../content/layouts/elec-t5-two-led-string-gap.json":`{
  "schemaVersion": 1,
  "size": {
    "width": 480,
    "height": 200
  },
  "slots": [
    {
      "id": "supply",
      "ref": "B1",
      "x": 40,
      "y": 110,
      "rotation": 90
    },
    {
      "id": "limit",
      "kind": "resistor",
      "x": 160,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "first",
      "ref": "D1",
      "x": 300,
      "y": 40,
      "rotation": 0
    },
    {
      "id": "second",
      "ref": "D2",
      "x": 420,
      "y": 110,
      "rotation": 90
    }
  ]
}
`,"../../../content/placement/questions.json":`{
  "schemaVersion": 1,
  "questions": [
    {
      "id": "place-t1-001",
      "tier": 1,
      "text": {
        "en": {
          "question": "A bulb, a battery and two wires are joined in one unbroken loop. What does the bulb do?",
          "options": ["It lights up", "It stays dark", "It lights only if you shake it"]
        }
      },
      "answer": 0
    },
    {
      "id": "place-t1-002",
      "tier": 1,
      "text": {
        "en": {
          "question": "A bulb is lit by a battery. Then one wire is unhooked from the battery, leaving a gap in the loop. What happens to the bulb?",
          "options": ["It goes out", "It gets brighter", "It stays the same"]
        }
      },
      "answer": 0
    },
    {
      "id": "place-t1-003",
      "tier": 1,
      "text": {
        "en": {
          "question": "You have a battery, a bulb and some wires. Which of these lights the bulb?",
          "options": [
            "A wire from + to the bulb, and a wire from the bulb back to −",
            "One wire from + to the bulb",
            "Two wires, both from + to the bulb"
          ]
        }
      },
      "answer": 0
    },
    {
      "id": "place-t1-004",
      "tier": 1,
      "text": {
        "en": {
          "question": "An LED is lit in a circuit. You take it out, turn it round, and put it back in the same holes. What happens?",
          "options": ["It goes dark", "It lights just the same", "It lights more brightly"]
        }
      },
      "answer": 0
    },
    {
      "id": "place-t1-005",
      "tier": 1,
      "text": {
        "en": {
          "question": "In the main part of a breadboard (not the long rails at the edges), which holes are joined together?",
          "options": [
            "The five holes A to E in one column",
            "All the holes along one row",
            "None: every hole is separate"
          ]
        }
      },
      "answer": 0
    },
    {
      "id": "place-t1-006",
      "tier": 1,
      "text": {
        "en": {
          "question": "A bulb has a wire on each leg, but both wires go to the battery's + side. What does the bulb do?",
          "options": ["It stays dark", "It lights up", "It lights at half brightness"]
        }
      },
      "answer": 0
    },
    {
      "id": "place-t2-001",
      "tier": 2,
      "text": {
        "en": {
          "question": "Two identical bulbs are in series with a battery, one after the other in a single loop. One bulb is taken out of its holder. What happens to the other bulb?",
          "options": ["It goes out", "It gets brighter", "It stays the same"]
        }
      },
      "answer": 0
    },
    {
      "id": "place-t2-002",
      "tier": 2,
      "text": {
        "en": {
          "question": "Two identical bulbs are in parallel: each one is connected straight across the same battery. Compared with one bulb on its own, how bright is each bulb?",
          "options": ["About the same", "About half as bright", "About twice as bright"]
        }
      },
      "answer": 0
    },
    {
      "id": "place-t2-003",
      "tier": 2,
      "text": {
        "en": {
          "question": "A switch is added to a loop with a battery and one bulb. Where can it go so that it turns the bulb off?",
          "options": [
            "Anywhere in the loop",
            "Only between + and the bulb",
            "Only between the bulb and −"
          ]
        }
      },
      "answer": 0
    },
    {
      "id": "place-t2-004",
      "tier": 2,
      "text": {
        "en": {
          "question": "Two identical bulbs are in series. Someone joins a wire from one leg of bulb 2 to its other leg. What happens?",
          "options": [
            "Bulb 2 goes dark and bulb 1 gets brighter",
            "Both bulbs go dark",
            "Nothing changes",
            "Bulb 1 goes dark and bulb 2 gets brighter"
          ]
        }
      },
      "answer": 0
    },
    {
      "id": "place-t3-001",
      "tier": 3,
      "text": {
        "en": {
          "question": "A 6 V battery is connected across a 300 Ω resistor. What current flows?",
          "options": ["20 mA", "2 mA", "50 mA", "1800 mA"]
        }
      },
      "answer": 0
    },
    {
      "id": "place-t3-002",
      "tier": 3,
      "text": {
        "en": {
          "question": "A 9 V battery lights a red LED through a resistor in series. The LED drops 2 V. What is the voltage across the resistor?",
          "options": ["7 V", "9 V", "11 V", "2 V"]
        }
      },
      "answer": 0
    },
    {
      "id": "place-t3-003",
      "tier": 3,
      "text": {
        "en": {
          "question": "Two resistors, 220 Ω and 330 Ω, are joined one after the other in series. What is their total resistance?",
          "options": ["550 Ω", "132 Ω", "110 Ω", "330 Ω"]
        }
      },
      "answer": 0
    },
    {
      "id": "place-t3-004",
      "tier": 3,
      "text": {
        "en": {
          "question": "A battery runs a small lamp for 100 hours. If the lamp drew twice the current, about how long would the same battery last?",
          "options": ["50 hours", "100 hours", "200 hours", "25 hours"]
        }
      },
      "answer": 0
    },
    {
      "id": "place-t4-001",
      "tier": 4,
      "text": {
        "en": {
          "question": "A 6 V battery drives 0.5 A through a lamp. What power does the lamp take?",
          "options": ["3 W", "12 W", "6.5 W", "0.083 W"]
        }
      },
      "answer": 0
    },
    {
      "id": "place-t4-002",
      "tier": 4,
      "text": {
        "en": {
          "question": "A 1 kΩ resistor and a 2 kΩ resistor are in series across a 9 V battery. What is the voltage across the 2 kΩ resistor?",
          "options": ["6 V", "3 V", "4.5 V", "9 V"]
        }
      },
      "answer": 0
    },
    {
      "id": "place-t4-003",
      "tier": 4,
      "text": {
        "en": {
          "question": "Two 1 kΩ resistors are joined side by side, in parallel. What is their total resistance?",
          "options": ["500 Ω", "2 kΩ", "1 kΩ", "250 Ω"]
        }
      },
      "answer": 0
    },
    {
      "id": "place-t4-004",
      "tier": 4,
      "text": {
        "en": {
          "question": "An AND gate has two inputs. One input is high and the other is low. What is its output?",
          "options": ["Low", "High", "Half way between", "It depends which input is high"]
        }
      },
      "answer": 0
    },
    {
      "id": "place-t5-001",
      "tier": 5,
      "text": {
        "en": {
          "question": "A battery has an EMF of 6 V and an internal resistance of 1 Ω. It drives a 5 Ω resistor. What is the voltage across the battery's terminals?",
          "options": ["5 V", "6 V", "1 V", "1.2 V"]
        }
      },
      "answer": 0
    },
    {
      "id": "place-t5-002",
      "tier": 5,
      "text": {
        "en": {
          "question": "Three wires meet at a junction. 0.5 A flows in along the first and 0.2 A flows out along the second. What flows in the third wire?",
          "options": [
            "0.3 A out of the junction",
            "0.3 A into the junction",
            "0.7 A out of the junction",
            "0.7 A into the junction"
          ]
        }
      },
      "answer": 0
    },
    {
      "id": "place-t5-003",
      "tier": 5,
      "text": {
        "en": {
          "question": "A 9 V battery reads 9 V with nothing connected, and 7.5 V while it supplies 30 mA. What is its internal resistance?",
          "options": ["50 Ω", "250 Ω", "300 Ω", "0.05 Ω"]
        }
      },
      "answer": 0
    },
    {
      "id": "place-t5-004",
      "tier": 5,
      "text": {
        "en": {
          "question": "A 9 V battery drives one loop of three resistors in series. Two of them have 2 V and 3 V across them. What is across the third?",
          "options": ["4 V", "5 V", "9 V", "1 V"]
        }
      },
      "answer": 0
    },
    {
      "id": "place-t5-005",
      "tier": 5,
      "text": {
        "en": {
          "question": "A battery has an internal resistance of 4 Ω. Which load resistor takes the most power from it?",
          "options": ["4 Ω", "1 Ω", "40 Ω", "Any of them: the power is the same"]
        }
      },
      "answer": 0
    },
    {
      "id": "place-t5-006",
      "tier": 5,
      "text": {
        "en": {
          "question": "A 6 V battery with an internal resistance of 2 Ω drives a 10 Ω resistor. What current flows?",
          "options": ["0.5 A", "0.6 A", "3 A", "0.75 A"]
        }
      },
      "answer": 0
    }
  ]
}
`,"../../../content/puzzles/elec-t1-gap-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t1-gap-001",
  "track": "electronics",
  "tier": 1,
  "concepts": [
    {
      "id": "complete-circuit",
      "role": "target"
    },
    {
      "id": "breadboard-strips",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "bulbA": 0.3,
    "minA": 0.25
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The bulb is a long way from the battery. Find the gap and close it with one wire."
      },
      "standard": {
        "prompt": "Find the gap in this long loop and bridge it, so that at least {minA|A} flows through the bulb."
      },
      "explain": "Follow the path from +: the rail, a wire into column 4, a wire across to column 9, and then nothing. Column 9 is not joined to the bulb's column, 15. One wire from column 9 to column 15 (any holes from A to E) closes the loop, and {bulbA|A} flows. A long path makes no difference you could see: jumper wires have almost no resistance.",
      "hints": [
        {
          "level": 1,
          "text": "Put your finger on the + rail and follow each wire. Where does the path stop?"
        },
        {
          "level": 2,
          "text": "The holes A to E in one column are joined. Is column 9 joined to the bulb's column?"
        },
        {
          "level": 3,
          "text": "Add a wire from column 9 (any hole from A to E) to column 15 (any hole from A to E)."
        }
      ],
      "teach": {
        "ask": "Does a longer loop make the bulb dimmer?",
        "adultNote": "Jumper wires have so little resistance that the bulb is just as bright however long the path is. What matters is that the path is unbroken."
      },
      "strings": {
        "fb.open": "No current flows: the path from + still stops before the bulb. Look for two columns that are not joined."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t1-loop-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "L1",
            "part": "bulb-small",
            "at": "E15",
            "rotation": 90
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-4",
            "to": "A4"
          },
          {
            "ref": "W2",
            "from": "C4",
            "to": "C9"
          },
          {
            "ref": "W3",
            "from": "J15",
            "to": "bottom-minus-15"
          }
        ],
        "locked": ["B1", "L1", "W1", "W2", "W3"]
      },
      "tray": [],
      "checks": [
        {
          "measure": "current",
          "at": "L1",
          "min": 0.25,
          "unit": "A"
        }
      ],
      "par": {
        "addedParts": 0
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "L1"],
          "min": 0,
          "max": 3,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "L1",
            "max": 0.25
          },
          "misconception": null,
          "feedback": "fb.open"
        }
      ]
    }
  ],
  "kit": ["battery-3xaa", "bulb-small", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t1-led-way-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t1-led-way-001",
  "track": "electronics",
  "tier": 1,
  "concepts": [
    {
      "id": "led-direction",
      "role": "target"
    },
    {
      "id": "complete-circuit",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "minA": 0.008,
    "ledA": 0.0114
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The LED and its resistor are on the board. Join them to the battery so the LED lights. Which end goes to +?"
      },
      "standard": {
        "prompt": "Wire the LED and its resistor to the {supply|V} battery so that at least {minA|mA} flows through the LED."
      },
      "explain": "The LED's long (+) leg is in column 12, so the current must go in there: from the + rail into column 12, through the LED into column 13, through R1 to column 16, and back to −. Then about {ledA|mA} flows. Wired the other way, the LED faces against the current and blocks it: the whole {supply|V} sits across the LED and nothing flows.",
      "hints": [
        {
          "level": 1,
          "text": "An LED is a one-way part. Which of its legs is +?"
        },
        {
          "level": 2,
          "text": "Current must go in at the LED's + leg. Find the strip that leg is in."
        },
        {
          "level": 3,
          "text": "Wire the + rail to J12, and J16 to the − rail."
        }
      ],
      "teach": {
        "ask": "A bulb lights whichever way round it goes. Does an LED?",
        "adultNote": "An LED is a kind of diode: a one-way valve for current. The resistor can go on either side of it; only the LED's direction matters."
      },
      "strings": {
        "predict.q": "Does it matter which end of this circuit you join to the + side?",
        "predict.right": "Yes: the LED lights only if the current goes in at its + leg",
        "predict.either": "No: current can flow either way through these parts",
        "fb.backwards": "The LED faces the wrong way: the current is trying to go in at its − leg, so it blocks it and stays dark. Swap the two wires over.",
        "fb.open": "No current flows through the LED. It must be in the loop: from +, through the LED and R1, and back to −."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t1-led-way-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "F12",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-220",
            "at": "I13",
            "rotation": 0
          }
        ],
        "wires": [],
        "locked": ["B1", "D1", "R1"]
      },
      "tray": [],
      "predict": {
        "question": "predict.q",
        "options": [
          {
            "text": "predict.right",
            "misconception": null
          },
          {
            "text": "predict.either",
            "misconception": "led-works-either-way"
          }
        ],
        "answer": 0
      },
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.008,
          "unit": "A"
        }
      ],
      "par": {
        "addedParts": 0
      },
      "accepted": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.0113,
          "max": 0.0114,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "voltage",
            "at": "D1",
            "max": -1
          },
          "misconception": "led-works-either-way",
          "feedback": "fb.backwards"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.008
          },
          "misconception": null,
          "feedback": "fb.open"
        }
      ]
    }
  ],
  "kit": ["battery-3xaa", "led-red", "resistor-220", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t1-led-way-002.json":`{
  "schemaVersion": 1,
  "id": "elec-t1-led-way-002",
  "track": "electronics",
  "tier": 1,
  "concepts": [
    {
      "id": "led-direction",
      "role": "target"
    },
    {
      "id": "complete-circuit",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "minA": 0.008,
    "ledA": 0.0114
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Two LEDs, facing opposite ways. Wire them both up so that both light."
      },
      "standard": {
        "prompt": "Two LED-and-resistor pairs face opposite ways. Wire both to the {supply|V} battery so that each LED carries at least {minA|mA}."
      },
      "explain": "Each LED needs the current to go in at its own + leg. D1's + leg is on its left, in column 6. D2 is turned round, so its + leg is on its right, in column 20. So columns 6 and 20 go to +, and the far ends of the resistors, columns 10 and 16, go to −. Each LED then carries about {ledA|mA}. Wiring D2 the same way as D1 would send the current against it.",
      "hints": [
        {
          "level": 1,
          "text": "Look at which way each LED points."
        },
        {
          "level": 2,
          "text": "An LED's long (+) leg is its first leg. Turned round, that leg is on the other side."
        },
        {
          "level": 3,
          "text": "Wire + to J6 and J20, and J10 and J16 to −."
        }
      ],
      "teach": {
        "ask": "If two LEDs face opposite ways, can they be wired the same way?",
        "adultNote": "This checks that the learner reads each part's direction instead of copying a pattern. On a real board, look for each LED's longer leg or the flat edge on its rim."
      },
      "strings": {
        "predict.q": "D2 faces the other way from D1. To light D2, which of its ends must join the + side?",
        "predict.right": "Its right-hand end, where its + leg is",
        "predict.same": "Its left-hand end, the same as D1",
        "predict.either": "Either end: an LED lights both ways round",
        "fb.back1": "D1 is wired backwards: its + leg, in column 6, is joined towards −. Swap D1's two wires over.",
        "fb.back2": "D2 is wired backwards. It is turned round, so its + leg is on its right, in column 20: that end must go to +.",
        "fb.open1": "D1 carries less than 8 mA. Give it a loop of its own: + into its + leg in column 6, and the far end of R1 back to −.",
        "fb.open2": "D2 carries less than 8 mA. Give it a loop of its own: + into its + leg in column 20, and the far end of R2 back to −."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t1-led-way-002.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "F6",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-220",
            "at": "I7",
            "rotation": 0
          },
          {
            "ref": "D2",
            "part": "led-red",
            "at": "F20",
            "rotation": 180
          },
          {
            "ref": "R2",
            "part": "resistor-220",
            "at": "I19",
            "rotation": 180
          }
        ],
        "wires": [],
        "locked": ["B1", "D1", "R1", "D2", "R2"]
      },
      "tray": [],
      "predict": {
        "question": "predict.q",
        "options": [
          {
            "text": "predict.right",
            "misconception": null
          },
          {
            "text": "predict.same",
            "misconception": null
          },
          {
            "text": "predict.either",
            "misconception": "led-works-either-way"
          }
        ],
        "answer": 0
      },
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.008,
          "unit": "A"
        },
        {
          "measure": "current",
          "at": "D2",
          "min": 0.008,
          "unit": "A"
        }
      ],
      "par": {
        "addedParts": 0
      },
      "accepted": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.0113,
          "max": 0.0114,
          "unit": "A"
        },
        {
          "measure": "current",
          "at": "D2",
          "min": 0.0113,
          "max": 0.0114,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "voltage",
            "at": "D1",
            "max": -1
          },
          "misconception": "led-works-either-way",
          "feedback": "fb.back1"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "D2",
            "max": -1
          },
          "misconception": "led-works-either-way",
          "feedback": "fb.back2"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.008
          },
          "misconception": null,
          "feedback": "fb.open1"
        },
        {
          "when": {
            "measure": "current",
            "at": "D2",
            "max": 0.008
          },
          "misconception": null,
          "feedback": "fb.open2"
        }
      ]
    }
  ],
  "kit": ["battery-3xaa", "led-red", "resistor-220", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t1-loop-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t1-loop-001",
  "track": "electronics",
  "tier": 1,
  "concepts": [{ "id": "complete-circuit", "role": "target" }],
  "template": null,
  "variantOf": null,
  "params": { "supply": 4.5, "bulbR": 15, "bulbA": 0.3, "minA": 0.25 },
  "representation": "both",
  "text": {
    "en": {
      "junior": { "prompt": "The bulb is dark. Add the missing wire so it lights up." },
      "standard": {
        "prompt": "Complete the loop so the bulb lights: at least {minA|A} must flow through it."
      },
      "explain": "Current flows only around a complete loop: out of the battery's + side, through the bulb, and back into its − side. With both wires in place, the {supply|V} battery drives {bulbA|A} through the {bulbR|ohm} bulb.",
      "hints": [
        { "level": 1, "text": "Follow the path from the battery's + side. Where does it stop?" },
        {
          "level": 2,
          "text": "Current needs a complete loop: out of +, through the bulb, and back into −."
        },
        {
          "level": 3,
          "text": "Add a wire from the bulb's lower column (any hole from F to J) to the − rail at the bottom."
        }
      ],
      "teach": {
        "ask": "Where does the current go after it passes through the bulb?",
        "adultNote": "Listen for 'into the bulb, where it gets used up'. Current flows round a loop and back to the battery, so one wire is never enough."
      },
      "strings": {
        "fb.open": "The bulb gets no current: the loop is still open. The current has to find its way back to the battery's − side."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t1-loop-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          { "ref": "B1", "part": "battery-3xaa", "at": "rail-left", "rotation": 0 },
          { "ref": "L1", "part": "bulb-small", "at": "E10", "rotation": 90 }
        ],
        "wires": [{ "ref": "W1", "from": "top-plus-10", "to": "A10" }],
        "locked": ["B1", "L1", "W1"]
      },
      "tray": [],
      "checks": [{ "measure": "current", "at": "L1", "min": 0.25, "unit": "A" }],
      "par": { "addedParts": 0 },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "L1"],
          "min": 0,
          "max": 3,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": { "measure": "current", "at": "L1", "max": 0.25 },
          "misconception": "one-wire-is-enough",
          "feedback": "fb.open"
        }
      ]
    }
  ],
  "kit": ["battery-3xaa", "bulb-small", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t1-loop-part-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t1-loop-part-001",
  "track": "electronics",
  "tier": 1,
  "concepts": [
    {
      "id": "complete-circuit",
      "role": "target"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "bulbA": 0.3,
    "minA": 0.25
  },
  "representation": "both",
  "opener": "part-built",
  "text": {
    "en": {
      "junior": {
        "prompt": "This circuit is nearly finished, but one wire is missing. Add it so the bulb lights."
      },
      "standard": {
        "prompt": "Finish the circuit: add the missing wire so that at least {minA|A} flows through the bulb."
      },
      "explain": "The bulb's lower leg was already joined back to the battery's − side. The missing piece was the path from the + side to the bulb's top leg. With it, the loop is complete and the {supply|V} battery drives {bulbA|A} through the bulb.",
      "hints": [
        {
          "level": 1,
          "text": "Follow the wire from the bulb's lower leg. Where does it go?"
        },
        {
          "level": 2,
          "text": "A loop needs both halves: out of the + side, and back into the − side. Which half is missing?"
        },
        {
          "level": 3,
          "text": "Add a wire from the + rail at the top to any hole from A to E in the bulb's column (column 14)."
        }
      ],
      "teach": {
        "ask": "Which side of the battery is the bulb joined to so far? Which side is missing?",
        "adultNote": "The aim is for the learner to see both halves of the loop: out of +, back into −. If they say 'it is joined to the battery already', point to the gap at the top."
      },
      "strings": {
        "fb.open": "The bulb gets no current yet. It is joined to the − side, but nothing brings the current from the + side."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t1-loop-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "L1",
            "part": "bulb-small",
            "at": "E14",
            "rotation": 90
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J14",
            "to": "bottom-minus-14"
          }
        ],
        "locked": ["B1", "L1", "W1"]
      },
      "tray": [],
      "checks": [
        {
          "measure": "current",
          "at": "L1",
          "min": 0.25,
          "unit": "A"
        }
      ],
      "par": {
        "addedParts": 0
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "L1"],
          "min": 0,
          "max": 3,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "L1",
            "max": 0.25
          },
          "misconception": "one-wire-is-enough",
          "feedback": "fb.open"
        }
      ]
    }
  ],
  "kit": ["battery-3xaa", "bulb-small", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t1-loop-worked-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t1-loop-worked-001",
  "track": "electronics",
  "tier": 1,
  "concepts": [
    {
      "id": "complete-circuit",
      "role": "target"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "bulbA": 0.3,
    "minA": 0.25
  },
  "representation": "both",
  "opener": "worked",
  "text": {
    "en": {
      "junior": {
        "prompt": "Here is a circuit that works. Read the steps, then press Run to see the bulb light."
      },
      "standard": {
        "prompt": "A worked example: follow the loop step by step, then press Run. At least {minA|A} must flow through the bulb."
      },
      "explain": "Current flows only round a complete loop: out of the battery's + side, through the switch and the bulb, and back into its − side. With the switch closed, the {supply|V} battery drives {bulbA|A} through the bulb. Opening the switch makes a gap, and a loop with a gap carries no current at all.",
      "hints": [
        {
          "level": 1,
          "text": "Trace the path with your finger, starting at the battery's + side."
        },
        {
          "level": 2,
          "text": "Current needs an unbroken loop from + back to −. Is the switch open or closed?"
        },
        {
          "level": 3,
          "text": "If the bulb is dark, flip the switch closed and press Run."
        }
      ],
      "teach": {
        "ask": "If you open the switch, where does the current stop?",
        "adultNote": "Listen for 'it stops at the switch, but the bulb still gets some'. With a gap anywhere in the loop, no current flows anywhere, not even up to the gap."
      },
      "strings": {
        "fb.open": "The bulb gets no current: there is a gap in the loop. Is the switch closed?"
      },
      "steps": [
        "Start at the battery's + side. The wire from the + rail takes the current to the switch.",
        "The switch is closed, so it joins its two sides like a wire. Open, it would leave a gap.",
        "Next the current goes through the bulb, and the bulb glows.",
        "The last wire takes the current back to the battery's − side. The loop is complete, so {bulbA|A} flows all the way round.",
        "Now press Run. Then flip the switch open and press Run again: with a gap anywhere in the loop, the bulb goes out."
      ]
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t1-loop-worked-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "C8",
            "rotation": 0,
            "state": "closed"
          },
          {
            "ref": "L1",
            "part": "bulb-small",
            "at": "E10",
            "rotation": 90
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-8",
            "to": "A8"
          },
          {
            "ref": "W2",
            "from": "J10",
            "to": "bottom-minus-10"
          }
        ],
        "locked": ["B1", "S1", "L1", "W1", "W2"]
      },
      "tray": [],
      "checks": [
        {
          "measure": "current",
          "at": "L1",
          "min": 0.25,
          "unit": "A"
        }
      ],
      "par": {
        "addedParts": 0
      },
      "accepted": [
        {
          "measure": "current",
          "at": "L1",
          "min": 0.3,
          "max": 0.3,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "L1",
            "max": 0.25
          },
          "misconception": null,
          "feedback": "fb.open"
        }
      ]
    }
  ],
  "kit": ["battery-3xaa", "switch-slide", "bulb-small", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t1-strips-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t1-strips-001",
  "track": "electronics",
  "tier": 1,
  "concepts": [
    {
      "id": "breadboard-strips",
      "role": "target"
    },
    {
      "id": "complete-circuit",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "bulbA": 0.3,
    "minA": 0.25
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The wires are already in place. Put the bulb on the board so that it lights up."
      },
      "standard": {
        "prompt": "Place a bulb so that it joins the strips the two wires reach, and the battery supplies at least {minA|A}."
      },
      "explain": "Each column's holes A to E are joined into one strip, and so are F to J; the gap in the middle keeps the two apart. W1 brings the + side to the top strip of column 10, and W2 takes the bottom strip of column 10 to −. A bulb standing across the gap in column 10, with one leg in each strip, completes the loop, and {bulbA|A} flows.",
      "hints": [
        {
          "level": 1,
          "text": "Where do the two wires end? Those are the strips the bulb's legs must reach."
        },
        {
          "level": 2,
          "text": "The five holes A to E in a column are joined. So are F to J. Holes side by side along a row are not."
        },
        {
          "level": 3,
          "text": "Point the bulb down and put its first leg in E10: its legs land in E10 and G10, one on each side of the gap."
        }
      ],
      "teach": {
        "ask": "Which holes on a breadboard are joined to each other?",
        "adultNote": "This is the most common snag with real breadboards: columns of five holes are joined, rows are not (apart from the long rails). If a real circuit does nothing, check that every leg is in the strip you think it is."
      },
      "strings": {
        "predict.q": "Wire W1 ends in hole A10. Which holes are joined to A10?",
        "predict.right": "B10, C10, D10 and E10: the rest of its column, down to the gap",
        "predict.row": "A9 and A11: the holes beside it along the row",
        "predict.all": "Every hole in column 10, from A to J",
        "fb.strips": "No current flows. Each leg of the bulb must sit in a strip that a wire reaches: one leg in column 10 between A and E, the other in column 10 between F and J."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t1-strips-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-10",
            "to": "A10"
          },
          {
            "ref": "W2",
            "from": "J10",
            "to": "bottom-minus-10"
          }
        ],
        "locked": ["B1", "W1", "W2"]
      },
      "tray": ["bulb-small"],
      "predict": {
        "question": "predict.q",
        "options": [
          {
            "text": "predict.right",
            "misconception": null
          },
          {
            "text": "predict.row",
            "misconception": "breadboard-rows-joined"
          },
          {
            "text": "predict.all",
            "misconception": null
          }
        ],
        "answer": 0
      },
      "checks": [
        {
          "measure": "current",
          "at": "B1",
          "min": 0.25,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 1
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "current",
          "at": "B1",
          "min": 0.3,
          "max": 0.3,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "B1",
            "max": 0.25
          },
          "misconception": null,
          "feedback": "fb.strips"
        }
      ]
    }
  ],
  "kit": ["battery-3xaa", "bulb-small", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t1-strips-002.json":`{
  "schemaVersion": 1,
  "id": "elec-t1-strips-002",
  "track": "electronics",
  "tier": 1,
  "concepts": [
    {
      "id": "led-direction",
      "role": "target"
    },
    {
      "id": "breadboard-strips",
      "role": "target"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "minA": 0.008,
    "ledA": 0.0114,
    "maxA": 0.015
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The resistor and wires are ready. Put the red LED in so that it lights. Careful: an LED only works one way round."
      },
      "standard": {
        "prompt": "Place the red LED so that it lights, with {minA|mA} to {maxA|mA} flowing from the {supply|V} battery."
      },
      "explain": "The current comes from +, through W1 into column 6, and down through resistor R1 to the bottom strip of column 6. R1 is there to keep the current small enough for the LED. The LED's + leg (its first leg, the long one on a real LED) must sit in that strip, and its − leg in column 7, which W2 takes back to −. The right way round, about {ledA|mA} flows. Turned round, the LED blocks the current and nothing flows at all.",
      "hints": [
        {
          "level": 1,
          "text": "Find the two strips the LED must join: the one after the resistor, and the one wired to −."
        },
        {
          "level": 2,
          "text": "An LED has a + leg and a − leg. Current must go in at the + leg."
        },
        {
          "level": 3,
          "text": "Point the LED right and put its first (+) leg in G6: its − leg lands in G7."
        }
      ],
      "teach": {
        "ask": "What do you think happens if the LED goes in backwards?",
        "adultNote": "A backwards LED is not harmed at these low voltages; it simply stays dark. On a real LED the longer leg is +, and a flat edge on the rim marks the − side."
      },
      "strings": {
        "predict.q": "Which way round must the LED go?",
        "predict.right": "With its + leg towards the resistor, which comes from the + side",
        "predict.either": "Either way: it lights whichever way round it is",
        "fb.dark": "No current flows. Check that the LED's + leg is in the strip below the resistor (column 6, F to J), that its − leg is in the strip wired to − (column 7, F to J), and that it faces the right way.",
        "fb.noLed": "Too much current: a wire takes the current from R1 back to − without going through the LED. Take that wire out: the LED must be the only path from column 6 to column 7."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t1-strips-002.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-220",
            "at": "E6",
            "rotation": 90
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-6",
            "to": "A6"
          },
          {
            "ref": "W2",
            "from": "J7",
            "to": "bottom-minus-7"
          }
        ],
        "locked": ["B1", "R1", "W1", "W2"]
      },
      "tray": ["led-red"],
      "predict": {
        "question": "predict.q",
        "options": [
          {
            "text": "predict.right",
            "misconception": null
          },
          {
            "text": "predict.either",
            "misconception": "led-works-either-way"
          }
        ],
        "answer": 0
      },
      "checks": [
        {
          "measure": "current",
          "at": "B1",
          "min": 0.008,
          "max": 0.015,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 1
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "current",
          "at": "B1",
          "min": 0.0113,
          "max": 0.0114,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "B1",
            "max": 0.008
          },
          "misconception": null,
          "feedback": "fb.dark"
        },
        {
          "when": {
            "measure": "current",
            "at": "B1",
            "min": 0.015
          },
          "misconception": null,
          "feedback": "fb.noLed"
        }
      ]
    }
  ],
  "kit": ["battery-3xaa", "resistor-220", "led-red", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t1-two-wires-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t1-two-wires-001",
  "track": "electronics",
  "tier": 1,
  "concepts": [
    {
      "id": "complete-circuit",
      "role": "target"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "bulbA": 0.3,
    "minA": 0.25
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Light the bulb. Add wires to join it to the battery."
      },
      "standard": {
        "prompt": "Wire bulb L1 to the {supply|V} battery so that at least {minA|A} flows through it."
      },
      "explain": "A bulb lights only when current can go out of the battery's + side, through the bulb, and back into the − side. That takes two wires, one on each leg of the bulb. With both in place, the battery drives {bulbA|A} through it.",
      "hints": [
        {
          "level": 1,
          "text": "Current has to go out and come back. How many paths does that need?"
        },
        {
          "level": 2,
          "text": "One wire takes the current to the bulb. What brings it back to the battery?"
        },
        {
          "level": 3,
          "text": "Add a wire from the + rail to the bulb's top half (A to E, column 20), and one from its bottom half (F to J) to the − rail."
        }
      ],
      "teach": {
        "ask": "Before you add any wires: how many will the bulb need, and why?",
        "adultNote": "Many children (and adults) expect one wire to be enough, as if the bulb uses up what arrives. Current goes round and back, so it needs two."
      },
      "strings": {
        "predict.q": "How many wires does the bulb need to light?",
        "predict.right": "Two: one from + to the bulb, and one from the bulb back to −",
        "predict.oneWire": "One: from + to the bulb",
        "predict.none": "None: it is already on the board",
        "fb.open": "The bulb gets no current. Current must go out of + and come back to −, so give the bulb a wire on each leg, one to each side of the battery."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t1-loop-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "L1",
            "part": "bulb-small",
            "at": "E20",
            "rotation": 90
          }
        ],
        "wires": [],
        "locked": ["B1", "L1"]
      },
      "tray": [],
      "predict": {
        "question": "predict.q",
        "options": [
          {
            "text": "predict.right",
            "misconception": null
          },
          {
            "text": "predict.oneWire",
            "misconception": "one-wire-is-enough"
          },
          {
            "text": "predict.none",
            "misconception": null
          }
        ],
        "answer": 0
      },
      "checks": [
        {
          "measure": "current",
          "at": "L1",
          "min": 0.25,
          "unit": "A"
        }
      ],
      "par": {
        "addedParts": 0
      },
      "accepted": [
        {
          "measure": "current",
          "at": "L1",
          "min": 0.3,
          "max": 0.3,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "L1",
            "max": 0.25
          },
          "misconception": "one-wire-is-enough",
          "feedback": "fb.open"
        }
      ]
    }
  ],
  "kit": ["battery-3xaa", "bulb-small", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t1-wrong-rail-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t1-wrong-rail-001",
  "track": "electronics",
  "tier": 1,
  "concepts": [
    {
      "id": "complete-circuit",
      "role": "target"
    },
    {
      "id": "breadboard-strips",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "bulbA": 0.3,
    "minA": 0.25
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The bulb has two wires but stays dark. Look at where they go, fix one, and make the bulb light."
      },
      "standard": {
        "prompt": "Bulb L1 has a wire on each leg, but it stays dark. Fix the wiring so that at least {minA|A} flows through it."
      },
      "explain": "Both + rails, at the top and at the bottom, are joined to the battery's + side. Wire W2 went from the bulb to the bottom + rail, so both of the bulb's legs were on the + side and nothing led back to −. With W2 moved to the − rail at the very bottom, the loop is complete and {bulbA|A} flows.",
      "hints": [
        {
          "level": 1,
          "text": "Read the label on each rail where the bulb's wires end."
        },
        {
          "level": 2,
          "text": "A loop must go from +, through the bulb, and back to −. Do the bulb's wires reach both sides of the battery?"
        },
        {
          "level": 3,
          "text": "Remove wire W2, then add a wire from the bulb's bottom half (F to J, column 10) to the − rail at the very bottom."
        }
      ],
      "teach": {
        "ask": "Which side of the battery does each of the bulb's wires lead to?",
        "adultNote": "A breadboard has a + rail and a − rail at both the top and the bottom, and it is easy to use the wrong one. Never fix it by adding a wire from + straight to −: that is a short circuit across the battery."
      },
      "strings": {
        "predict.q": "Look at where the bulb's two wires end. Will the bulb light?",
        "predict.right": "No: nothing takes the current back to −",
        "predict.twice": "Yes: it is joined to the battery twice",
        "fb.sameSide": "No current flows: both of the bulb's legs are joined to the + side, so nothing takes the current back to −."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t1-loop-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "L1",
            "part": "bulb-small",
            "at": "E10",
            "rotation": 90
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-10",
            "to": "A10"
          },
          {
            "ref": "W2",
            "from": "J10",
            "to": "bottom-plus-10"
          }
        ],
        "locked": ["B1", "L1", "W1"]
      },
      "tray": [],
      "predict": {
        "question": "predict.q",
        "options": [
          {
            "text": "predict.right",
            "misconception": null
          },
          {
            "text": "predict.twice",
            "misconception": "one-wire-is-enough"
          }
        ],
        "answer": 0
      },
      "checks": [
        {
          "measure": "current",
          "at": "L1",
          "min": 0.25,
          "unit": "A"
        }
      ],
      "par": {
        "addedParts": 0
      },
      "accepted": [
        {
          "measure": "current",
          "at": "L1",
          "min": 0.3,
          "max": 0.3,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "L1",
            "max": 0.25
          },
          "misconception": null,
          "feedback": "fb.sameSide"
        }
      ]
    }
  ],
  "kit": ["battery-3xaa", "bulb-small", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t2-dimmer-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t2-dimmer-001",
  "track": "electronics",
  "tier": 2,
  "concepts": [
    {
      "id": "resistance",
      "role": "target"
    },
    {
      "id": "complete-circuit",
      "role": "uses"
    }
  ],
  "template": "bulb-dimmer",
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "bulbR": 15,
    "minA": 0.02,
    "maxA": 0.05
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Joined straight to the battery, the bulb would be far too bright for a night light. Add a resistor so that it glows gently: between {minA|mA} and {maxA|mA}."
      },
      "standard": {
        "prompt": "Add a resistor in series with the {bulbR|ohm} bulb so that it carries {minA|mA} to {maxA|mA} from the {supply|V} battery."
      },
      "explain": "On its own the bulb would carry {fullA|mA}: very bright. A resistor in the same loop makes it harder for the current to flow, and the bigger the resistance, the smaller the current. Any resistance from {minR|ohm} to {maxR|ohm} gives a gentle glow between {minA|mA} and {maxA|mA}. Too small, and the bulb stays bright; too big, and it barely glows.",
      "hints": [
        {
          "level": 1,
          "text": "Try a resistor and press Run. Is the bulb too bright, too dim or just right?"
        },
        {
          "level": 2,
          "text": "A bigger resistor means a smaller current. Too dim? Go smaller. Too bright? Go bigger."
        },
        {
          "level": 3,
          "text": "Put the resistor in E12 pointing down, then add a wire from the + rail to column 12 (A to E). Start with the biggest resistor and work down."
        }
      ],
      "teach": {
        "ask": "What do you think a bigger resistor does to the bulb?",
        "adultNote": "Listen for 'a bigger resistor is stronger, so the bulb is brighter'. Resistance holds current back: bigger resistance, smaller current, dimmer bulb."
      },
      "strings": {
        "predict.q": "If you swap your resistor for a bigger one, the bulb will be…",
        "predict.right": "Dimmer: more resistance, less current",
        "predict.brighter": "Brighter: a bigger resistor lets more current through",
        "predict.same": "Just as bright: the battery decides how bright it is",
        "fb.none": "No current flows: the loop is not complete. Is the resistor joined to the + side and to the bulb?",
        "fb.dim": "The bulb only glows faintly: less than {minA|mA}. That resistance is too big, so try a smaller one.",
        "fb.bright": "The bulb is still too bright: more than {maxA|mA}. Use a bigger resistance."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t3-lamp-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "L1",
            "part": "bulb-small",
            "at": "F12",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J14",
            "to": "bottom-minus-14"
          }
        ],
        "locked": ["B1", "L1", "W1"]
      },
      "tray": ["resistor-47", "resistor-68", "resistor-100", "resistor-220"],
      "predict": {
        "question": "predict.q",
        "options": [
          {
            "text": "predict.right",
            "misconception": null
          },
          {
            "text": "predict.brighter",
            "misconception": "bigger-resistor-brighter"
          },
          {
            "text": "predict.same",
            "misconception": null
          }
        ],
        "answer": 0
      },
      "checks": [
        {
          "measure": "current",
          "at": "L1",
          "min": 0.02,
          "max": 0.05,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "L1"],
          "min": 75,
          "max": 210,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "L1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "current",
            "at": "L1",
            "max": 0.02
          },
          "misconception": null,
          "feedback": "fb.dim"
        },
        {
          "when": {
            "measure": "current",
            "at": "L1",
            "min": 0.05
          },
          "misconception": null,
          "feedback": "fb.bright"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t2-faults-part-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t2-faults-part-001",
  "track": "electronics",
  "tier": 2,
  "concepts": [
    {
      "id": "open-and-short-faults",
      "role": "target"
    },
    {
      "id": "series-and-parallel",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "minA": 0.14,
    "seriesA": 0.15,
    "shortA": 0.3
  },
  "representation": "both",
  "opener": "part-built",
  "text": {
    "en": {
      "junior": {
        "prompt": "Bulb L2 is dark and L1 is extra bright. Someone left a stray wire on the board. Take it off so that both bulbs glow."
      },
      "standard": {
        "prompt": "This series circuit has a fault: wire W4 joins both legs of L2. Remove the short so that both bulbs carry at least {minA|A}."
      },
      "explain": "W4 joined L2's two strips with a wire: an easy path with almost no resistance. The current took that path round L2, so L2 was bypassed (shorted) and dark, while L1 had the whole {supply|V} to itself and carried {shortA|A}. With W4 gone, the two bulbs share the battery again and carry {seriesA|A} each.",
      "hints": [
        {
          "level": 1,
          "text": "L1 is brighter than a bulb in series should be. What has happened to L2's share?"
        },
        {
          "level": 2,
          "text": "A wire across a part gives the current an easy way round it."
        },
        {
          "level": 3,
          "text": "Remove W4, the wire that joins L2's two legs."
        }
      ],
      "teach": {
        "ask": "Why does L1 get brighter when L2 is shorted?",
        "adultNote": "With L2 bypassed, L1 is the only part left in the loop, so it gets the whole battery voltage and more current. This is why a short can make other parts overheat."
      },
      "strings": {
        "fb.short": "L2 gets no current: a wire joins its two legs, so the current goes round it instead of through it. Remove the stray wire."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t2-series-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "L1",
            "part": "bulb-small",
            "at": "E10",
            "rotation": 90
          },
          {
            "ref": "L2",
            "part": "bulb-small",
            "at": "G16",
            "rotation": 270
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-10",
            "to": "A10"
          },
          {
            "ref": "W2",
            "from": "J10",
            "to": "J16"
          },
          {
            "ref": "W3",
            "from": "A16",
            "to": "top-minus-16"
          },
          {
            "ref": "W4",
            "from": "B16",
            "to": "H16"
          }
        ],
        "locked": ["B1", "L1", "L2", "W1", "W2", "W3"]
      },
      "tray": [],
      "checks": [
        {
          "measure": "current",
          "at": "L1",
          "min": 0.14,
          "unit": "A"
        },
        {
          "measure": "current",
          "at": "L2",
          "min": 0.14,
          "unit": "A"
        }
      ],
      "par": {
        "addedParts": 0
      },
      "accepted": [
        {
          "measure": "current",
          "at": "L2",
          "min": 0.15,
          "max": 0.15,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "L2",
            "max": 0.14
          },
          "misconception": "short-changes-nothing",
          "feedback": "fb.short"
        }
      ]
    }
  ],
  "kit": ["battery-3xaa", "bulb-small", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t2-faults-worked-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t2-faults-worked-001",
  "track": "electronics",
  "tier": 2,
  "concepts": [
    {
      "id": "open-and-short-faults",
      "role": "target"
    },
    {
      "id": "voltage-measurement",
      "role": "uses"
    },
    {
      "id": "series-and-parallel",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5
  },
  "representation": "both",
  "opener": "worked",
  "text": {
    "en": {
      "junior": {
        "prompt": "Both bulbs are dark. Follow the steps to find out which part is broken."
      },
      "standard": {
        "prompt": "A worked example: two bulbs in series on a {supply|V} battery are both dark. Follow the steps: one reading finds the break."
      },
      "explain": "With a break in a series loop no current flows, so the working bulb and wires have 0 V across them, and the whole {supply|V} appears across the break. L1 reads {supply|V}, so the break is inside L1: its thin filament has broken. A new bulb in place of L1 would light both bulbs again.",
      "hints": [
        {
          "level": 1,
          "text": "Both bulbs are dark. Is current flowing anywhere?"
        },
        {
          "level": 2,
          "text": "When a loop is broken, the battery's whole voltage appears across the break."
        },
        {
          "level": 3,
          "text": "Measure the voltage across L1."
        }
      ],
      "teach": {
        "ask": "In a broken loop, where would you expect to find the battery's whole voltage?",
        "adultNote": "This surprises most people: they expect a broken part to read 0 V. With no current, every working part drops nothing, so the full supply voltage appears across the break."
      },
      "strings": {
        "symptom": "Both bulbs are dark.",
        "fault.l1": "Bulb L1 is broken inside",
        "fault.l2": "Bulb L2 is broken inside",
        "fault.wire": "A wire has come loose",
        "fault.flat": "The battery is flat",
        "fb.l2": "If L2 were broken, the whole {supply|V} would sit across L2, not L1. The full voltage across a part that carries no current means the break is in that part.",
        "fb.wire": "A loose wire would leave 0 V across both bulbs, with the whole push across the gap in the wire. L1 has the full {supply|V} across it.",
        "fb.flat": "A flat battery could not put {supply|V} across L1."
      },
      "steps": [
        "Both bulbs are dark, so no current flows anywhere: the loop is broken somewhere.",
        "A meter across a part shows the push it gets. With no current flowing, a working bulb or wire has no push across it: 0 V.",
        "Across the break itself, though, the meter shows the battery's whole {supply|V}, because that is where the loop is cut.",
        "So measure across L1 first. If it reads {supply|V}, the break is inside L1; if it reads 0 V, measure across L2 next.",
        "Here L1 reads {supply|V}, so choose 'Bulb L1 is broken inside'."
      ]
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t2-series-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "L1",
            "part": "bulb-small",
            "at": "E10",
            "rotation": 90
          },
          {
            "ref": "L2",
            "part": "bulb-small",
            "at": "G16",
            "rotation": 270
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-10",
            "to": "A10"
          },
          {
            "ref": "W2",
            "from": "J10",
            "to": "J16"
          },
          {
            "ref": "W3",
            "from": "A16",
            "to": "top-minus-16"
          }
        ],
        "locked": ["B1", "L1", "L2", "W1", "W2", "W3"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "l1-open",
        "ref": "L1",
        "kind": "open"
      },
      "faultOptions": [
        {
          "id": "l1-open",
          "text": "fault.l1",
          "misconception": null
        },
        {
          "id": "l2-open",
          "text": "fault.l2",
          "misconception": "open-has-no-voltage"
        },
        {
          "id": "wire-loose",
          "text": "fault.wire",
          "misconception": null
        },
        {
          "id": "battery-flat",
          "text": "fault.flat",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "L1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "L2",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "L1",
          "cost": 2
        }
      ],
      "par": {
        "measurementCost": 1
      },
      "diagnostics": [
        {
          "when": {
            "option": "l2-open"
          },
          "misconception": "open-has-no-voltage",
          "feedback": "fb.l2"
        },
        {
          "when": {
            "option": "wire-loose"
          },
          "misconception": null,
          "feedback": "fb.wire"
        },
        {
          "when": {
            "option": "battery-flat"
          },
          "misconception": null,
          "feedback": "fb.flat"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t2-hybrid-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t2-hybrid-001",
  "track": "electronics",
  "tier": 2,
  "concepts": [
    {
      "id": "open-and-short-faults",
      "role": "target"
    },
    {
      "id": "parallel-branches",
      "role": "target"
    },
    {
      "id": "voltage-measurement",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "minA": 0.29,
    "eachA": 0.3
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Bulb L2 is dark, but L1 shines. Find out what is wrong with as few readings as you can, then fix it."
      },
      "standard": {
        "prompt": "Two bulbs in parallel on a {supply|V} battery: L1 is lit and L2 is dark. Find the fault, then repair the circuit so that L2 carries about {eachA|A}, as much as L1."
      },
      "explain": "L1 still shines, so the battery is fine, and each parallel branch has its own path, so L1 cannot take L2's share. The meter across L2 reads 0 V: L2 was not joined across the battery at all, so the fault was in its wiring, not in the bulb. (A broken bulb would still have both legs joined to the battery and would read the full {supply|V}.) A new wire from L2's bottom half to the − rail gives it back its own path, and it carries {eachA|A}, like L1.",
      "hints": [
        {
          "level": 1,
          "text": "L1 is still bright. What does that tell you about the battery?"
        },
        {
          "level": 2,
          "text": "Across a broken bulb the meter reads the full battery voltage. Across a bulb cut off from the battery it reads 0 V."
        },
        {
          "level": 3,
          "text": "Measure across L2. For the repair, wire L2's bottom half (F to J, column 20) to the − rail."
        }
      ],
      "teach": {
        "ask": "If a bulb is dark, how could a meter tell a broken bulb from a broken wire?",
        "adultNote": "This is the parallel-circuit version of the classic fault-finding rule: the full voltage across a dark part points to the part itself; 0 V points to its wiring."
      },
      "strings": {
        "symptom": "Bulb L1 is bright. Bulb L2 is dark.",
        "fault.wire": "One of L2's wires is broken",
        "fault.bulb": "Bulb L2 is broken inside",
        "fault.flat": "The battery is flat",
        "fault.hog": "L1 is taking all the current",
        "fb.bulb": "A broken bulb would still have both its legs joined to the battery, so the meter across it would read the full {supply|V}. 0 V means L2 is cut off from the battery: look at its wires.",
        "fb.flat": "A flat battery would dim L1 too, and L1 is still bright.",
        "fb.hog": "Each parallel branch is joined across the battery on its own, so L1 cannot take L2's share.",
        "stage2.prompt": "Found it: one of L2's wires was broken, and it has been taken away. Add a new wire so that L2 shines as brightly as L1, carrying about {eachA|A}.",
        "fb.stillDark": "L2 is still not getting the battery's full {supply|V}. It needs its own wire to the − side."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t2-parallel-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "L1",
            "part": "bulb-small",
            "at": "E10",
            "rotation": 90
          },
          {
            "ref": "L2",
            "part": "bulb-small",
            "at": "E20",
            "rotation": 90
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-10",
            "to": "A10"
          },
          {
            "ref": "W2",
            "from": "J10",
            "to": "bottom-minus-10"
          },
          {
            "ref": "W3",
            "from": "top-plus-20",
            "to": "A20"
          },
          {
            "ref": "W4",
            "from": "J20",
            "to": "bottom-minus-20"
          }
        ],
        "locked": ["B1", "L1", "L2", "W1", "W2", "W3", "W4"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "wire-broken",
        "ref": "W4",
        "kind": "open"
      },
      "faultOptions": [
        {
          "id": "wire-broken",
          "text": "fault.wire",
          "misconception": null
        },
        {
          "id": "bulb-broken",
          "text": "fault.bulb",
          "misconception": null
        },
        {
          "id": "battery-flat",
          "text": "fault.flat",
          "misconception": "one-dark-bulb-means-flat-battery"
        },
        {
          "id": "l1-hogs",
          "text": "fault.hog",
          "misconception": "parallel-branches-compete"
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "L2",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "L2",
          "cost": 2
        },
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "L1",
          "cost": 1
        }
      ],
      "par": {
        "measurementCost": 1
      },
      "diagnostics": [
        {
          "when": {
            "option": "bulb-broken"
          },
          "misconception": null,
          "feedback": "fb.bulb"
        },
        {
          "when": {
            "option": "battery-flat"
          },
          "misconception": "one-dark-bulb-means-flat-battery",
          "feedback": "fb.flat"
        },
        {
          "when": {
            "option": "l1-hogs"
          },
          "misconception": "parallel-branches-compete",
          "feedback": "fb.hog"
        }
      ]
    },
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t2-parallel-001.json",
      "model": "circuit-dc",
      "prompt": "stage2.prompt",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "L1",
            "part": "bulb-small",
            "at": "E10",
            "rotation": 90
          },
          {
            "ref": "L2",
            "part": "bulb-small",
            "at": "E20",
            "rotation": 90
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-10",
            "to": "A10"
          },
          {
            "ref": "W2",
            "from": "J10",
            "to": "bottom-minus-10"
          },
          {
            "ref": "W3",
            "from": "top-plus-20",
            "to": "A20"
          }
        ],
        "locked": ["B1", "L1", "L2", "W1", "W2", "W3"]
      },
      "tray": [],
      "checks": [
        {
          "measure": "current",
          "at": "L1",
          "min": 0.29,
          "unit": "A"
        },
        {
          "measure": "current",
          "at": "L2",
          "min": 0.29,
          "unit": "A"
        }
      ],
      "par": {
        "addedParts": 0
      },
      "accepted": [
        {
          "measure": "current",
          "at": "L2",
          "min": 0.3,
          "max": 0.3,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "L2",
            "max": 0.29
          },
          "misconception": null,
          "feedback": "fb.stillDark"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t2-nightlight-brief-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t2-nightlight-brief-001",
  "track": "electronics",
  "tier": 2,
  "concepts": [
    {
      "id": "series-and-parallel",
      "role": "target"
    },
    {
      "id": "resistance",
      "role": "target"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "minA": 0.05,
    "maxA": 0.1,
    "budget": 1,
    "fullA": 0.3,
    "seriesA": 0.15,
    "goodR": 47,
    "goodA": 0.0584
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Make a night light with both bulbs glowing gently, not brightly: {minA|mA} to {maxA|mA} each. You have {budget} coin to spend."
      },
      "standard": {
        "prompt": "Design brief: both bulbs must glow gently, each carrying {minA|mA} to {maxA|mA} from the {supply|V} pack. Budget: {budget} coin. Wires are free."
      },
      "explain": "Each bulb straight across the {supply|V} pack would carry {fullA|mA}, far too bright, and giving each bulb its own resistor would cost 2 coins. Put the two bulbs in series instead: they share the push, which brings the current down to {seriesA|mA}. One {goodR|ohm} resistor in the same loop brings it down to {goodA|mA}, inside the range, for 1 coin.",
      "hints": [
        {
          "level": 1,
          "text": "Each bulb on its own path would be very bright. How could the two bulbs make each other dimmer?"
        },
        {
          "level": 2,
          "text": "Bulbs in series share the battery's push. A resistor in the same loop holds the current back even more."
        },
        {
          "level": 3,
          "text": "Join the bulbs in series and put one resistor in the same loop. Try the smallest resistor first."
        }
      ],
      "teach": {
        "ask": "Can two bulbs be cheaper to dim than one?",
        "adultNote": "This joins two ideas: parts in series share the push, and resistance holds current back. Wiring the bulbs in series does half the dimming for free."
      },
      "strings": {
        "fb.bright": "L1 is too bright: more than {maxA|mA}. Sharing the push in series helps, and a resistor in the loop holds the current back more.",
        "fb.bright2": "L2 is too bright: more than {maxA|mA}. Is it on its own path with nothing to hold its current back?",
        "fb.dim1": "L1 is too dim or dark: less than {minA|mA}. Is it in the loop, and is the resistance too big?",
        "fb.dim2": "L2 is too dim or dark: less than {minA|mA}. Is it in the loop?"
      }
    }
  },
  "stages": [
    {
      "mechanic": "design-brief",
      "schematicLayout": "layouts/elec-t2-nightlight-brief-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "L1",
            "part": "bulb-small",
            "at": "E8",
            "rotation": 90
          },
          {
            "ref": "L2",
            "part": "bulb-small",
            "at": "E16",
            "rotation": 90
          }
        ],
        "wires": [],
        "locked": ["B1", "L1", "L2"]
      },
      "tray": ["resistor-47", "resistor-68", "resistor-220", "resistor-1000"],
      "budget": 1,
      "checks": [
        {
          "measure": "current",
          "at": "L1",
          "min": 0.05,
          "max": 0.1,
          "unit": "A"
        },
        {
          "measure": "current",
          "at": "L2",
          "min": 0.05,
          "max": 0.1,
          "unit": "A"
        }
      ],
      "par": {
        "cost": 1
      },
      "accepted": [
        {
          "measure": "current",
          "at": "L1",
          "min": 0.0584,
          "max": 0.0585,
          "unit": "A"
        },
        {
          "measure": "current",
          "at": "L2",
          "min": 0.0584,
          "max": 0.0585,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "L1",
            "min": 0.1
          },
          "misconception": null,
          "feedback": "fb.bright"
        },
        {
          "when": {
            "measure": "current",
            "at": "L2",
            "min": 0.1
          },
          "misconception": null,
          "feedback": "fb.bright2"
        },
        {
          "when": {
            "measure": "current",
            "at": "L1",
            "max": 0.05
          },
          "misconception": null,
          "feedback": "fb.dim1"
        },
        {
          "when": {
            "measure": "current",
            "at": "L2",
            "max": 0.05
          },
          "misconception": null,
          "feedback": "fb.dim2"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t2-parallel-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t2-parallel-001",
  "track": "electronics",
  "tier": 2,
  "concepts": [
    { "id": "series-and-parallel", "role": "target" },
    { "id": "parallel-branches", "role": "target" },
    { "id": "complete-circuit", "role": "uses" }
  ],
  "template": null,
  "variantOf": null,
  "params": { "supply": 4.5, "bulbR": 15, "eachA": 0.3, "minA": 0.29, "seriesA": 0.15 },
  "representation": "both",
  "text": {
    "en": {
      "junior": { "prompt": "Make both bulbs shine as brightly as one bulb does on its own." },
      "standard": {
        "prompt": "Wire bulbs L1 and L2 to the {supply|V} battery so that each carries at least {minA|A}."
      },
      "explain": "Give each bulb its own path from + to −: that is a parallel circuit. Each branch then gets the full {supply|V}, so each {bulbR|ohm} bulb carries {eachA|A}, just as it would alone. Joined one after the other (in series), the two bulbs share the {supply|V} and each carries only {seriesA|A}.",
      "hints": [
        {
          "level": 1,
          "text": "How bright is one bulb on its own? You want that for both of them."
        },
        {
          "level": 2,
          "text": "In series the bulbs share the battery's voltage. In parallel each one gets all of it."
        },
        {
          "level": 3,
          "text": "Give each bulb its own two wires: one from the + rail at the top, one to the − rail at the bottom."
        }
      ],
      "teach": {
        "ask": "If you add a second bulb in parallel, does the first one get dimmer?",
        "adultNote": "Listen for 'they have to share the battery'. Each parallel branch gets the full battery voltage; the battery simply supplies more current in total."
      },
      "strings": {
        "predict.q": "Once each bulb has its own path to the battery, each bulb will be…",
        "predict.right": "As bright as one bulb on its own",
        "predict.compete": "Half as bright, because the two bulbs share the battery",
        "predict.usedUp": "Bright for the first bulb, dimmer for the second",
        "fb.series": "Each bulb carries only about {seriesA|A}: they are joined one after the other (in series), so they share the {supply|V}. Give each bulb its own path from + to −.",
        "fb.l1": "Bulb L1 is dark: no current goes through it. Give it its own complete path from + to −.",
        "fb.l2": "Bulb L2 is not getting the full {supply|V}. Give it its own path from + to −."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t2-parallel-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          { "ref": "B1", "part": "battery-3xaa", "at": "rail-left", "rotation": 0 },
          { "ref": "L1", "part": "bulb-small", "at": "E8", "rotation": 90 },
          { "ref": "L2", "part": "bulb-small", "at": "E16", "rotation": 90 }
        ],
        "wires": [],
        "locked": ["B1", "L1", "L2"]
      },
      "tray": [],
      "predict": {
        "question": "predict.q",
        "options": [
          { "text": "predict.right", "misconception": null },
          { "text": "predict.compete", "misconception": "parallel-branches-compete" },
          { "text": "predict.usedUp", "misconception": "current-used-up" }
        ],
        "answer": 0
      },
      "checks": [
        { "measure": "current", "at": "L1", "min": 0.29, "unit": "A" },
        { "measure": "current", "at": "L2", "min": 0.29, "unit": "A" }
      ],
      "par": { "addedParts": 0 },
      "accepted": [
        { "measure": "current", "at": "L1", "min": 0.3, "max": 0.3, "unit": "A" },
        { "measure": "current", "at": "L2", "min": 0.3, "max": 0.3, "unit": "A" }
      ],
      "diagnostics": [
        {
          "when": { "measure": "current", "at": "L1", "min": 0.1, "max": 0.29 },
          "misconception": "whole-voltage-on-one-part",
          "feedback": "fb.series"
        },
        {
          "when": { "measure": "current", "at": "L1", "max": 0.1 },
          "misconception": null,
          "feedback": "fb.l1"
        },
        {
          "when": { "measure": "current", "at": "L2", "max": 0.29 },
          "misconception": null,
          "feedback": "fb.l2"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t2-parallel-002.json":`{
  "schemaVersion": 1,
  "id": "elec-t2-parallel-002",
  "track": "electronics",
  "tier": 2,
  "concepts": [
    {
      "id": "parallel-branches",
      "role": "target"
    },
    {
      "id": "series-and-parallel",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "oneA": 0.3,
    "minA": 0.29,
    "totalA": 0.6,
    "minTotalA": 0.58,
    "bulbCost": 2,
    "budget": 2
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Add a second bulb so that both bulbs shine as brightly as one does on its own. A bulb costs {bulbCost} coins, and you have {budget}."
      },
      "standard": {
        "prompt": "Design brief: add a second bulb so that L1 still carries at least {minA|A} and the battery supplies enough for two bright bulbs: at least {minTotalA|A}. Budget: {budget} coins."
      },
      "explain": "Give the new bulb its own path from + to −, beside L1: that is a parallel circuit. Each branch gets the battery's whole {supply|V}, so each bulb carries {oneA|A}, just as it would alone, and the battery supplies both currents added together: {totalA|A}. Because it supplies more current, the battery runs down sooner.",
      "hints": [
        {
          "level": 1,
          "text": "L1 already has its own path from + to −. Can the new bulb have one too?"
        },
        {
          "level": 2,
          "text": "In parallel, each branch gets the full battery voltage, and the battery's current is the branches' currents added together."
        },
        {
          "level": 3,
          "text": "Stand the new bulb across the gap in another column, then wire its top half to the + rail and its bottom half to the − rail."
        }
      ],
      "teach": {
        "ask": "If both bulbs are as bright as one, where does the extra current come from?",
        "adultNote": "Listen for 'they share the battery'. Each branch draws its own current, so the battery supplies more in total and runs down sooner. What the branches share is the battery's voltage, not its current."
      },
      "strings": {
        "predict.q": "With both bulbs shining fully, the current from the battery will be…",
        "predict.right": "Twice as much as for one bulb",
        "predict.same": "The same as for one bulb: the two bulbs share it",
        "predict.half": "Half as much as for one bulb",
        "fb.one": "The battery is only supplying enough for one bulb. The new bulb needs its own complete path from + to −."
      }
    }
  },
  "stages": [
    {
      "mechanic": "design-brief",
      "schematicLayout": "layouts/elec-t2-parallel-002.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "L1",
            "part": "bulb-small",
            "at": "E8",
            "rotation": 90
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-8",
            "to": "A8"
          },
          {
            "ref": "W2",
            "from": "J8",
            "to": "bottom-minus-8"
          }
        ],
        "locked": ["B1", "L1", "W1", "W2"]
      },
      "tray": ["bulb-small"],
      "predict": {
        "question": "predict.q",
        "options": [
          {
            "text": "predict.right",
            "misconception": null
          },
          {
            "text": "predict.same",
            "misconception": "parallel-branches-compete"
          },
          {
            "text": "predict.half",
            "misconception": null
          }
        ],
        "answer": 0
      },
      "budget": 2,
      "checks": [
        {
          "measure": "current",
          "at": "L1",
          "min": 0.29,
          "unit": "A"
        },
        {
          "measure": "current",
          "at": "B1",
          "min": 0.58,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 1
      },
      "par": {
        "cost": 2,
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "current",
          "at": "B1",
          "min": 0.6,
          "max": 0.6,
          "unit": "A"
        },
        {
          "measure": "current",
          "at": "L1",
          "min": 0.3,
          "max": 0.3,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "B1",
            "max": 0.58
          },
          "misconception": null,
          "feedback": "fb.one"
        }
      ]
    }
  ],
  "kit": ["battery-3xaa", "bulb-small", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t2-parallel-open-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t2-parallel-open-001",
  "track": "electronics",
  "tier": 2,
  "concepts": [
    { "id": "open-and-short-faults", "role": "target" },
    { "id": "parallel-branches", "role": "target" },
    { "id": "voltage-measurement", "role": "uses" }
  ],
  "template": null,
  "variantOf": null,
  "params": { "supply": 4.5 },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Bulb L1 is shining but bulb L2 is dark. Take as few readings as you can, then say what is wrong."
      },
      "standard": {
        "prompt": "Two bulbs in parallel on a {supply|V} battery: L1 is lit, L2 is dark. Choose your measurements, then name the fault."
      },
      "explain": "Each parallel branch gets the full {supply|V} on its own, so bulb L1 staying bright tells you the battery is fine. The meter across bulb L2 reads the full {supply|V}: both of L2's legs still reach the battery, yet no current flows through it. So the break is inside bulb L2 itself. If a wire to L2 had come loose, the meter across L2 would read 0 V instead.",
      "hints": [
        {
          "level": 1,
          "text": "Bulb L1 is still bright. What does that tell you about the battery?"
        },
        {
          "level": 2,
          "text": "Each parallel branch connects straight across the battery. A voltmeter across a part shows the push it gets."
        },
        {
          "level": 3,
          "text": "Measure the voltage across bulb L2. The full {supply|V} with no current means the break is inside L2; 0 V means the break is in L2's wiring."
        }
      ],
      "teach": {
        "ask": "Is the battery flat? How can you tell without measuring anything?",
        "adultNote": "Bulb L1 is still bright, so the battery is fine. Listen for 'bulb L1 is taking all the electricity': parallel branches do not compete for current."
      },
      "strings": {
        "symptom": "Bulb L1 is bright. Bulb L2 is dark.",
        "fault.bOpen": "Bulb L2 is broken inside (its filament is open)",
        "fault.wireLoose": "A wire to bulb L2 has come loose",
        "fault.flat": "The battery is flat",
        "fault.hog": "Bulb L1 is taking all the current",
        "fb.wireLoose": "A loose wire would leave bulb L2 with 0 V across it. The meter shows the full {supply|V} across L2, so its wires are fine.",
        "fb.flat": "A flat battery would dim bulb L1 too, and bulb L1 is still bright.",
        "fb.hog": "Each branch is connected across the battery on its own, so bulb L1 cannot take bulb L2's share."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t2-parallel-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          { "ref": "B1", "part": "battery-3xaa", "at": "rail-left", "rotation": 0 },
          { "ref": "L1", "part": "bulb-small", "at": "E10", "rotation": 90 },
          { "ref": "L2", "part": "bulb-small", "at": "E20", "rotation": 90 }
        ],
        "wires": [
          { "ref": "W1", "from": "top-plus-10", "to": "A10" },
          { "ref": "W2", "from": "J10", "to": "bottom-minus-10" },
          { "ref": "W3", "from": "top-plus-20", "to": "A20" },
          { "ref": "W4", "from": "J20", "to": "bottom-minus-20" }
        ],
        "locked": ["B1", "L1", "L2", "W1", "W2", "W3", "W4"]
      },
      "symptom": "symptom",
      "fault": { "option": "bulb-b-open", "ref": "L2", "kind": "open" },
      "faultOptions": [
        { "id": "bulb-b-open", "text": "fault.bOpen", "misconception": null },
        { "id": "wire-b-loose", "text": "fault.wireLoose", "misconception": null },
        {
          "id": "battery-flat",
          "text": "fault.flat",
          "misconception": "one-dark-bulb-means-flat-battery"
        },
        {
          "id": "a-hogs-current",
          "text": "fault.hog",
          "misconception": "parallel-branches-compete"
        }
      ],
      "measurements": [
        { "measure": "voltage", "at": "L2", "cost": 1 },
        { "measure": "current", "at": "L2", "cost": 2 },
        { "measure": "voltage", "at": "B1", "cost": 1 },
        { "measure": "voltage", "at": "L1", "cost": 1 }
      ],
      "par": { "measurementCost": 1 },
      "diagnostics": [
        { "when": { "option": "wire-b-loose" }, "misconception": null, "feedback": "fb.wireLoose" },
        {
          "when": { "option": "battery-flat" },
          "misconception": "one-dark-bulb-means-flat-battery",
          "feedback": "fb.flat"
        },
        {
          "when": { "option": "a-hogs-current" },
          "misconception": "parallel-branches-compete",
          "feedback": "fb.hog"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t2-series-open-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t2-series-open-001",
  "track": "electronics",
  "tier": 2,
  "concepts": [
    { "id": "open-and-short-faults", "role": "target" },
    { "id": "series-and-parallel", "role": "uses" },
    { "id": "voltage-measurement", "role": "uses" }
  ],
  "template": null,
  "variantOf": null,
  "params": { "supply": 4.5 },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Both bulbs are dark! Check as few things as you can, then say what is wrong."
      },
      "standard": {
        "prompt": "Two bulbs in series on a {supply|V} battery are both dark. Choose your measurements, then name the fault."
      },
      "explain": "A bulb with a break inside has the whole {supply|V} across it, so if either bulb were broken the meter would show {supply|V} across it. Both bulbs read 0 V, so neither is broken. The battery reads its full {supply|V}, so it is not flat. That leaves a loose wire: with the loop broken no current flows anywhere, so no bulb or wire has any voltage across it, and the whole {supply|V} sits across the gap.",
      "hints": [
        {
          "level": 1,
          "text": "Both bulbs are dark. What do they have in common in a series loop?"
        },
        {
          "level": 2,
          "text": "A voltmeter across a broken part reads the full battery voltage. Across a working part in a broken loop it reads 0 V."
        },
        {
          "level": 3,
          "text": "Measure across each bulb, then across the battery. Two readings of 0 V and one of {supply|V} point to a loose wire."
        }
      ],
      "teach": {
        "ask": "If both bulbs are dark, is it more likely that both are broken, or that one thing in the loop is broken?",
        "adultNote": "A series loop has one path, so one break stops everything. Learners often expect the first bulb to be 'using up' the electricity; the same current flows all the way round."
      },
      "strings": {
        "symptom": "Both bulbs are dark.",
        "fault.wire": "A wire in the loop has come loose",
        "fault.bulb": "One of the bulbs is broken",
        "fault.flat": "The battery is flat",
        "fault.used": "Bulb L1 used up all the electricity",
        "fb.bulb": "A broken bulb has the full {supply|V} across it, because the loop is broken at that bulb. Did either bulb read that?",
        "fb.flat": "A flat battery would read well below {supply|V} across itself. What does your meter say across B1?",
        "fb.used": "Electricity is not used up as it goes round: the same current flows through every part of a series loop. Both bulbs are dark because the loop is broken somewhere."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t2-series-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          { "ref": "B1", "part": "battery-3xaa", "at": "rail-left", "rotation": 0 },
          { "ref": "L1", "part": "bulb-small", "at": "E10", "rotation": 90 },
          { "ref": "L2", "part": "bulb-small", "at": "G16", "rotation": 270 }
        ],
        "wires": [
          { "ref": "W1", "from": "top-plus-10", "to": "A10" },
          { "ref": "W2", "from": "J10", "to": "J16" },
          { "ref": "W3", "from": "A16", "to": "top-minus-16" }
        ],
        "locked": ["B1", "L1", "L2", "W1", "W2", "W3"]
      },
      "symptom": "symptom",
      "fault": { "option": "wire-loose", "ref": "W2", "kind": "open" },
      "faultOptions": [
        { "id": "wire-loose", "text": "fault.wire", "misconception": null },
        { "id": "bulb-broken", "text": "fault.bulb", "misconception": null },
        { "id": "battery-flat", "text": "fault.flat", "misconception": null },
        { "id": "bulb-one-used-up", "text": "fault.used", "misconception": "current-used-up" }
      ],
      "measurements": [
        { "measure": "voltage", "at": "L1", "cost": 1 },
        { "measure": "voltage", "at": "L2", "cost": 1 },
        { "measure": "voltage", "at": "B1", "cost": 1 },
        { "measure": "current", "at": "L1", "cost": 2 }
      ],
      "par": { "measurementCost": 3 },
      "diagnostics": [
        { "when": { "option": "bulb-broken" }, "misconception": null, "feedback": "fb.bulb" },
        { "when": { "option": "battery-flat" }, "misconception": null, "feedback": "fb.flat" },
        {
          "when": { "option": "bulb-one-used-up" },
          "misconception": "current-used-up",
          "feedback": "fb.used"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t2-series-part-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t2-series-part-001",
  "track": "electronics",
  "tier": 2,
  "concepts": [
    {
      "id": "series-and-parallel",
      "role": "target"
    },
    {
      "id": "complete-circuit",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "seriesA": 0.15,
    "minA": 0.14
  },
  "representation": "both",
  "opener": "part-built",
  "text": {
    "en": {
      "junior": {
        "prompt": "Two bulbs in a row, nearly finished. Add the last wire so that both bulbs light."
      },
      "standard": {
        "prompt": "Finish the series circuit: one wire is missing. Both bulbs must carry at least {minA|A}."
      },
      "explain": "The path ran from +, through L1, along W2 to L2, and stopped at L2's top leg. Joining column 16 (A to E) to the − rail closes the loop. Now the same {seriesA|A} flows through both bulbs, and each is dimmer than one bulb on its own.",
      "hints": [
        {
          "level": 1,
          "text": "Follow the path from + until it stops."
        },
        {
          "level": 2,
          "text": "Both bulbs must be on the one path, so the last wire starts after L2."
        },
        {
          "level": 3,
          "text": "Add a wire from column 16 (any hole from A to E) to the − rail at the top."
        }
      ],
      "teach": {
        "ask": "Why are these bulbs dimmer than a single bulb on the same battery?",
        "adultNote": "In series the bulbs share the battery's push, so the current is halved. Learners often expect the first bulb to be brighter; the readings show the two match."
      },
      "strings": {
        "fb.open": "L1 gets no current: the loop is not closed yet, or a wire goes round L1. The last wire must take the current from L2 back to −.",
        "fb.l2": "L1 lights but L2 is dark: the current goes back to − before it reaches L2. In series, both bulbs must be on the one path."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t2-series-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "L1",
            "part": "bulb-small",
            "at": "E10",
            "rotation": 90
          },
          {
            "ref": "L2",
            "part": "bulb-small",
            "at": "G16",
            "rotation": 270
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-10",
            "to": "A10"
          },
          {
            "ref": "W2",
            "from": "J10",
            "to": "J16"
          }
        ],
        "locked": ["B1", "L1", "L2", "W1", "W2"]
      },
      "tray": [],
      "checks": [
        {
          "measure": "current",
          "at": "L1",
          "min": 0.14,
          "unit": "A"
        },
        {
          "measure": "current",
          "at": "L2",
          "min": 0.14,
          "unit": "A"
        }
      ],
      "par": {
        "addedParts": 0
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["L2", "B1"],
          "min": 0,
          "max": 2.17,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "L1",
            "max": 0.14
          },
          "misconception": null,
          "feedback": "fb.open"
        },
        {
          "when": {
            "measure": "current",
            "at": "L2",
            "max": 0.14
          },
          "misconception": null,
          "feedback": "fb.l2"
        }
      ]
    }
  ],
  "kit": ["battery-3xaa", "bulb-small", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t2-series-worked-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t2-series-worked-001",
  "track": "electronics",
  "tier": 2,
  "concepts": [
    {
      "id": "series-and-parallel",
      "role": "target"
    },
    {
      "id": "switches",
      "role": "uses"
    },
    {
      "id": "complete-circuit",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "seriesA": 0.15,
    "oneA": 0.3,
    "minA": 0.14
  },
  "representation": "both",
  "opener": "worked",
  "text": {
    "en": {
      "junior": {
        "prompt": "Two bulbs one after the other, on one path. Read the steps, then press Run."
      },
      "standard": {
        "prompt": "A worked example: two bulbs in series on a {supply|V} battery. Follow the steps, then press Run: each bulb carries at least {minA|A}."
      },
      "explain": "In series there is only one path, so the same {seriesA|A} flows through the switch and both bulbs. The two bulbs share the battery's {supply|V}, so each glows more dimly than one bulb on its own, which would carry {oneA|A}. And because there is only one path, opening the switch, or any other break, stops the current through both.",
      "hints": [
        {
          "level": 1,
          "text": "Trace the path from +. Does it ever split?"
        },
        {
          "level": 2,
          "text": "In series the bulbs share the battery's push, and the same current flows through each."
        },
        {
          "level": 3,
          "text": "If both bulbs are dark, close the switch and press Run."
        }
      ],
      "teach": {
        "ask": "Which bulb gets the current first? Does that make it brighter?",
        "adultNote": "Listen for 'L1 gets it first, so it is brighter'. In a series loop the current is the same everywhere at the same moment, so neither bulb gets more."
      },
      "strings": {
        "predict.q": "Compared with one bulb on its own, each of these two bulbs will be…",
        "predict.right": "Dimmer: the two bulbs share the battery's push",
        "predict.same": "Just as bright: each one gets the whole battery",
        "predict.first": "L1 bright and L2 dim: L1 uses the current up first",
        "fb.open": "Both bulbs are dark: the loop has a gap. In series, one gap stops everything. Is the switch closed?"
      },
      "steps": [
        "There is only one path: from +, through the switch, through L1, along W2, through L2, and back to −. Parts on one path like this are in series.",
        "The same current flows through every part of a series loop. None of it is used up on the way round.",
        "The two bulbs share the battery's push, so the current is smaller than with one bulb: {seriesA|A} instead of {oneA|A}. Both bulbs glow, but more dimly than one would on its own.",
        "Press Run and compare the currents through L1 and L2: they are the same.",
        "Then flip the switch open and press Run again. One break in a series loop stops the current everywhere, so both bulbs go out."
      ]
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t2-series-worked-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "C6",
            "rotation": 0,
            "state": "closed"
          },
          {
            "ref": "L1",
            "part": "bulb-small",
            "at": "E8",
            "rotation": 90
          },
          {
            "ref": "L2",
            "part": "bulb-small",
            "at": "G14",
            "rotation": 270
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-6",
            "to": "A6"
          },
          {
            "ref": "W2",
            "from": "J8",
            "to": "J14"
          },
          {
            "ref": "W3",
            "from": "A14",
            "to": "top-minus-14"
          }
        ],
        "locked": ["B1", "S1", "L1", "L2", "W1", "W2", "W3"]
      },
      "tray": [],
      "predict": {
        "question": "predict.q",
        "options": [
          {
            "text": "predict.right",
            "misconception": null
          },
          {
            "text": "predict.same",
            "misconception": "whole-voltage-on-one-part"
          },
          {
            "text": "predict.first",
            "misconception": "current-used-up"
          }
        ],
        "answer": 0
      },
      "checks": [
        {
          "measure": "current",
          "at": "L1",
          "min": 0.14,
          "unit": "A"
        },
        {
          "measure": "current",
          "at": "L2",
          "min": 0.14,
          "unit": "A"
        }
      ],
      "par": {
        "addedParts": 0
      },
      "accepted": [
        {
          "measure": "current",
          "at": "L1",
          "min": 0.15,
          "max": 0.15,
          "unit": "A"
        },
        {
          "measure": "current",
          "at": "L2",
          "min": 0.15,
          "max": 0.15,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "L1",
            "max": 0.14
          },
          "misconception": null,
          "feedback": "fb.open"
        }
      ]
    }
  ],
  "kit": ["battery-3xaa", "switch-slide", "bulb-small", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t2-share-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t2-share-001",
  "track": "electronics",
  "tier": 2,
  "concepts": [
    {
      "id": "voltage-measurement",
      "role": "target"
    },
    {
      "id": "series-and-parallel",
      "role": "target"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "minV": 2.2,
    "maxV": 2.3,
    "halfV": 2.25
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Wire the two bulbs so that they share the battery's push equally: the meter must show between {minV|V} and {maxV|V} across each one."
      },
      "standard": {
        "prompt": "Wire L1 and L2 to the {supply|V} battery so that the voltage across each bulb is {minV|V} to {maxV|V}."
      },
      "explain": "A voltmeter across a part shows the push it gets. Two identical bulbs on one path (in series) share the battery's {supply|V} equally, {halfV|V} each, and the two shares add up to the whole. Side by side (in parallel), each bulb would get the whole {supply|V}.",
      "hints": [
        {
          "level": 1,
          "text": "Should the bulbs be side by side, or one after the other?"
        },
        {
          "level": 2,
          "text": "On one path the bulbs share the battery's voltage, and their two voltages add up to the battery's."
        },
        {
          "level": 3,
          "text": "Wire + to L1's top half, L1's bottom half to L2's bottom half, and L2's top half to −."
        }
      ],
      "teach": {
        "ask": "If the battery gives {supply|V}, how much do you think each of two identical bulbs in series gets?",
        "adultNote": "This prepares for the Tier 3 rule that voltages in series add up to the supply. Listen for 'each gets all of it', which is only true in parallel."
      },
      "strings": {
        "predict.q": "Once both bulbs are on one path, what will the meter read across each one?",
        "predict.right": "About half of the battery's {supply|V} each",
        "predict.full": "The whole {supply|V} across each",
        "predict.first": "{supply|V} across L1 and nothing across L2",
        "fb.full": "L1 has more than its share: it is not sharing the push with L2. Put both bulbs one after the other on a single path.",
        "fb.l1": "L1 has little or no push across it: it is not on the path yet."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t2-parallel-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "L1",
            "part": "bulb-small",
            "at": "E8",
            "rotation": 90
          },
          {
            "ref": "L2",
            "part": "bulb-small",
            "at": "E16",
            "rotation": 90
          }
        ],
        "wires": [],
        "locked": ["B1", "L1", "L2"]
      },
      "tray": [],
      "predict": {
        "question": "predict.q",
        "options": [
          {
            "text": "predict.right",
            "misconception": null
          },
          {
            "text": "predict.full",
            "misconception": "whole-voltage-on-one-part"
          },
          {
            "text": "predict.first",
            "misconception": "current-used-up"
          }
        ],
        "answer": 0
      },
      "checks": [
        {
          "measure": "voltage",
          "at": "L1",
          "min": 2.2,
          "max": 2.3,
          "unit": "V"
        },
        {
          "measure": "voltage",
          "at": "L2",
          "min": 2.2,
          "max": 2.3,
          "unit": "V"
        }
      ],
      "par": {
        "addedParts": 0
      },
      "accepted": [
        {
          "measure": "voltage",
          "at": "L1",
          "min": 2.25,
          "max": 2.25,
          "unit": "V"
        },
        {
          "measure": "voltage",
          "at": "L2",
          "min": 2.25,
          "max": 2.25,
          "unit": "V"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "voltage",
            "at": "L1",
            "min": 2.3
          },
          "misconception": null,
          "feedback": "fb.full"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "L1",
            "max": 2.2
          },
          "misconception": null,
          "feedback": "fb.l1"
        }
      ]
    }
  ],
  "kit": ["battery-3xaa", "bulb-small", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t2-short-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t2-short-001",
  "track": "electronics",
  "tier": 2,
  "concepts": [
    {
      "id": "open-and-short-faults",
      "role": "target"
    },
    {
      "id": "voltage-measurement",
      "role": "target"
    },
    {
      "id": "series-and-parallel",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "shortA": 0.3,
    "seriesA": 0.15
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Bulb L2 is dark. Use the meter to find out why, with as few readings as you can."
      },
      "standard": {
        "prompt": "Two bulbs in series on a {supply|V} battery: L2 is dark. Choose your measurements, then name the fault."
      },
      "explain": "L1 has the battery's whole {supply|V} across it. So current is flowing, and the loop is not broken, but L2 is taking no share of the push. Something is joining L2's two legs and giving the current an easy path round it: a short. L1 now has the battery to itself and carries {shortA|A}, twice the {seriesA|A} it would carry in series with a working L2, so it is brighter than usual.",
      "hints": [
        {
          "level": 1,
          "text": "Is L2 dark because no current flows anywhere, or because the current is going round it?"
        },
        {
          "level": 2,
          "text": "In series, working bulbs share the push. If one bulb gets all of it, the other is being bypassed."
        },
        {
          "level": 3,
          "text": "Measure the voltage across L1, the bulb that is not dark."
        }
      ],
      "teach": {
        "ask": "If L2 is dark, is L1 dark too? What would each answer tell you?",
        "adultNote": "The key reading is across L1, the other bulb. The whole voltage across L1 means current flows and L2 is bypassed (shorted); 0 V across L1 would mean no current at all: a break somewhere in the loop, or a flat battery."
      },
      "strings": {
        "symptom": "Bulb L2 is dark.",
        "fault.short": "Something is joining L2's two legs (L2 is shorted)",
        "fault.open": "Bulb L2 is broken inside",
        "fault.wire": "A wire has come loose",
        "fault.flat": "The battery is flat",
        "fb.open": "A break inside L2 would stop the current everywhere in this series loop, so L1 would be dark too, with 0 V across it. Measure across L1 to see.",
        "fb.wire": "A loose wire would also stop the current everywhere, so L1 would have 0 V across it.",
        "fb.flat": "A flat battery would leave both bulbs without any push. Measure across L1: does it get any?"
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t2-series-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "L1",
            "part": "bulb-small",
            "at": "E10",
            "rotation": 90
          },
          {
            "ref": "L2",
            "part": "bulb-small",
            "at": "G16",
            "rotation": 270
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-10",
            "to": "A10"
          },
          {
            "ref": "W2",
            "from": "J10",
            "to": "J16"
          },
          {
            "ref": "W3",
            "from": "A16",
            "to": "top-minus-16"
          }
        ],
        "locked": ["B1", "L1", "L2", "W1", "W2", "W3"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "l2-short",
        "ref": "L2",
        "kind": "short"
      },
      "faultOptions": [
        {
          "id": "l2-short",
          "text": "fault.short",
          "misconception": null
        },
        {
          "id": "l2-open",
          "text": "fault.open",
          "misconception": null
        },
        {
          "id": "wire-loose",
          "text": "fault.wire",
          "misconception": null
        },
        {
          "id": "battery-flat",
          "text": "fault.flat",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "L2",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "L1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "L1",
          "cost": 2
        }
      ],
      "par": {
        "measurementCost": 1
      },
      "diagnostics": [
        {
          "when": {
            "option": "l2-open"
          },
          "misconception": null,
          "feedback": "fb.open"
        },
        {
          "when": {
            "option": "wire-loose"
          },
          "misconception": null,
          "feedback": "fb.wire"
        },
        {
          "when": {
            "option": "battery-flat"
          },
          "misconception": null,
          "feedback": "fb.flat"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t2-switch-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t2-switch-001",
  "track": "electronics",
  "tier": 2,
  "concepts": [
    {
      "id": "switches",
      "role": "target"
    },
    {
      "id": "complete-circuit",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "bulbA": 0.3,
    "minA": 0.25
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Move the switch into the loop so that you can turn the bulb on and off. Then switch it on."
      },
      "standard": {
        "prompt": "Move switch S1 into the loop so that it controls bulb L1, then close it so that at least {minA|A} flows."
      },
      "explain": "The switch bridges the gap between column 10 and column 12 (rows F to J). Open, it is a gap and no current flows; closed, it joins the two strips like a wire, and {bulbA|A} flows. A loop has only one path, so a switch anywhere in it, before or after the bulb, does the same job.",
      "hints": [
        {
          "level": 1,
          "text": "Where is the gap in the loop?"
        },
        {
          "level": 2,
          "text": "The switch must bridge the gap, and then be closed to let the current through."
        },
        {
          "level": 3,
          "text": "Move the switch to H10 pointing right, so that its legs are in H10 and H12, then use its toggle to close it."
        }
      ],
      "teach": {
        "ask": "Does it matter which side of the bulb the switch goes?",
        "adultNote": "Listen for 'the switch has to come first' (or 'after'). In a single loop the same current flows everywhere, so a switch works anywhere in it."
      },
      "strings": {
        "predict.q": "Would the switch still turn the bulb on and off if it sat between the + side and the bulb instead?",
        "predict.right": "Yes: anywhere in the loop, it opens and closes the one path",
        "predict.after": "No: a switch only works after the bulb",
        "fb.open": "The bulb is dark. Is the switch in the loop, bridging the gap, and is it closed (on)?",
        "fb.bypass": "The bulb lights, but the current does not go through the switch, so the switch cannot turn it off. Take away the wire that goes round the gap, and let the switch bridge it."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t2-switch-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "L1",
            "part": "bulb-small",
            "at": "E10",
            "rotation": 90
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "H20",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-10",
            "to": "A10"
          },
          {
            "ref": "W2",
            "from": "J12",
            "to": "bottom-minus-12"
          }
        ],
        "locked": ["B1", "L1", "W1", "W2"]
      },
      "tray": [],
      "predict": {
        "question": "predict.q",
        "options": [
          {
            "text": "predict.right",
            "misconception": null
          },
          {
            "text": "predict.after",
            "misconception": "order-matters"
          }
        ],
        "answer": 0
      },
      "checks": [
        {
          "measure": "current",
          "at": "L1",
          "min": 0.25,
          "unit": "A"
        },
        {
          "measure": "current",
          "at": "S1",
          "min": 0.25,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 0
      },
      "par": {
        "addedParts": 0
      },
      "accepted": [
        {
          "measure": "current",
          "at": "L1",
          "min": 0.3,
          "max": 0.3,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "L1",
            "max": 0.25
          },
          "misconception": null,
          "feedback": "fb.open"
        },
        {
          "when": {
            "measure": "current",
            "at": "S1",
            "max": 0.25
          },
          "misconception": null,
          "feedback": "fb.bypass"
        }
      ]
    }
  ],
  "kit": ["battery-3xaa", "bulb-small", "switch-slide", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t2-switch-002.json":`{
  "schemaVersion": 1,
  "id": "elec-t2-switch-002",
  "track": "electronics",
  "tier": 2,
  "concepts": [
    {
      "id": "switches",
      "role": "target"
    },
    {
      "id": "open-and-short-faults",
      "role": "target"
    },
    {
      "id": "voltage-measurement",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The switch is on, but the bulb will not light. Take as few readings as you can, then say what is wrong."
      },
      "standard": {
        "prompt": "The switch is closed but the bulb on the {supply|V} battery is dark. Use the meter to find the break, then name the fault."
      },
      "explain": "With a break in the loop no current flows, so the working bulb and wires read 0 V and the whole {supply|V} appears across the break. The meter across the closed switch reads {supply|V}: the switch is not joining its two sides, so it is broken inside. A working closed switch acts like a wire and reads 0 V.",
      "hints": [
        {
          "level": 1,
          "text": "Nothing lights, so no current flows: somewhere there is a break."
        },
        {
          "level": 2,
          "text": "The battery's whole voltage appears across the break."
        },
        {
          "level": 3,
          "text": "Measure the voltage across the switch, S1."
        }
      ],
      "teach": {
        "ask": "When a switch is on, how much voltage should there be across it?",
        "adultNote": "A closed switch acts like a wire, so it should read about 0 V. The whole battery voltage across a switch that is 'on' means its contacts are not touching."
      },
      "strings": {
        "symptom": "The switch is on (closed), but the bulb stays dark.",
        "fault.switch": "The switch is broken inside (its contacts do not touch)",
        "fault.bulb": "The bulb is broken",
        "fault.flat": "The battery is flat",
        "fault.wire": "A wire has come loose",
        "fb.bulb": "If the bulb were broken, the whole {supply|V} would sit across the bulb, and the switch would read 0 V.",
        "fb.flat": "A flat battery would read well below {supply|V} across itself. What does the meter say across B1?",
        "fb.wire": "With a loose wire, the whole {supply|V} would sit across the gap in that wire, and both the switch and the bulb would read 0 V."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t1-loop-worked-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "C8",
            "rotation": 0,
            "state": "closed"
          },
          {
            "ref": "L1",
            "part": "bulb-small",
            "at": "E10",
            "rotation": 90
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-8",
            "to": "A8"
          },
          {
            "ref": "W2",
            "from": "J10",
            "to": "bottom-minus-10"
          }
        ],
        "locked": ["B1", "S1", "L1", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "switch-broken",
        "ref": "S1",
        "kind": "open"
      },
      "faultOptions": [
        {
          "id": "switch-broken",
          "text": "fault.switch",
          "misconception": null
        },
        {
          "id": "bulb-broken",
          "text": "fault.bulb",
          "misconception": null
        },
        {
          "id": "battery-flat",
          "text": "fault.flat",
          "misconception": null
        },
        {
          "id": "wire-loose",
          "text": "fault.wire",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "S1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "L1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "L1",
          "cost": 2
        }
      ],
      "par": {
        "measurementCost": 1
      },
      "diagnostics": [
        {
          "when": {
            "option": "bulb-broken"
          },
          "misconception": null,
          "feedback": "fb.bulb"
        },
        {
          "when": {
            "option": "battery-flat"
          },
          "misconception": null,
          "feedback": "fb.flat"
        },
        {
          "when": {
            "option": "wire-loose"
          },
          "misconception": null,
          "feedback": "fb.wire"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-alarm-light-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-alarm-light-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "energy-and-battery-life",
      "role": "target"
    },
    {
      "id": "ratio",
      "role": "target"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "ledDrop": 2.0,
    "resistorV": 7.0,
    "minA": 0.002,
    "maxA": 0.02,
    "minR": 700.0,
    "maxR": 3500.0,
    "goodR": 1000,
    "goodA": 0.007,
    "capacity": 500,
    "minHours": 50,
    "maxLifeA": 0.01,
    "goodH": 71.429,
    "budget": 1
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "A 'battery OK' light on a 9 V alarm must be visible (at least {minA|mA}) and let the battery last {minHours|h}. You have {budget} coin."
      },
      "standard": {
        "prompt": "Design brief: a red indicator LED on a {supply|V}, {capacity|mAh} battery must draw at least {minA|mA} and last at least {minHours|h}. Budget: {budget} coin."
      },
      "explain": "The red LED drops about {ledDrop|V}, leaving {supply|V} − {ledDrop|V} = {resistorV|V} for the resistance. The same current flows through every part in series, and I = V ÷ R, so for {minA|mA} to {maxA|mA}, and at most {maxLifeA|mA} so that {capacity|mAh} lasts {minHours|h} (capacity ÷ current), the resistance must be between {minR|ohm} and {maxR|ohm}. A {goodR|ohm} resistor gives {goodA|mA}. That lasts about {goodH|h}.",
      "hints": [
        {
          "level": 1,
          "text": "A brighter light empties the battery sooner. What is the most current it may draw?"
        },
        {
          "level": 2,
          "text": "Ohm's law: I = V ÷ R. Which voltage does the resistance actually get?"
        },
        {
          "level": 3,
          "text": "The resistance gets {supply|V} − {ledDrop|V} = {resistorV|V}. Divide that by the current you want, and check the battery life."
        }
      ],
      "teach": {
        "ask": "If you halve the current, what happens to how long the battery lasts?",
        "adultNote": "Battery life ≈ capacity ÷ current, so halving the current doubles the life. Indicator lights are kept dim for this reason."
      },
      "strings": {
        "fb.none": "No current flows: the loop is not complete. The resistor must join the + side to the LED's + leg.",
        "fb.low": "The LED gets less than {minA|mA}, too dim. That resistance is too big: try a smaller one.",
        "fb.high": "The current is more than {maxA|mA}, over the LED's limit. A bigger resistance lowers it.",
        "fb.life": "The LED is bright enough, but at this current the battery runs out before {minHours|h}. A bigger resistor means a smaller current and a longer life."
      }
    }
  },
  "stages": [
    {
      "mechanic": "design-brief",
      "schematicLayout": "layouts/elec-t3-led-014.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "F12",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J13",
            "to": "bottom-minus-13"
          }
        ],
        "locked": ["B1", "D1", "W1"]
      },
      "tray": ["resistor-220", "resistor-470", "resistor-1000", "resistor-10k"],
      "budget": 1,
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.002,
          "max": 0.02,
          "unit": "A"
        },
        {
          "measure": "batteryLife",
          "at": "B1",
          "min": 50,
          "unit": "h"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "cost": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "D1"],
          "min": 700.0,
          "max": 3500.0,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.002
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.02
          },
          "misconception": null,
          "feedback": "fb.high"
        },
        {
          "when": {
            "measure": "batteryLife",
            "at": "B1",
            "max": 50
          },
          "misconception": "battery-lasts-regardless",
          "feedback": "fb.life"
        }
      ]
    }
  ],
  "kit": ["battery-9v", "led-red", "resistor-1000", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-blue-led-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-blue-led-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "ohms-law",
      "role": "target"
    },
    {
      "id": "series-voltage-sharing",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "ledDrop": 3.0,
    "resistorV": 6.0,
    "minA": 0.01,
    "maxA": 0.02,
    "minR": 300.0,
    "maxR": 600.0,
    "goodR": 470,
    "goodA": 0.012766
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Light the blue LED for a night-sky picture: {minA|mA} to {maxA|mA} from the {supply|V} battery."
      },
      "standard": {
        "prompt": "Light the blue LED at {minA|mA} to {maxA|mA} from a {supply|V} battery. A blue LED drops about {ledDrop|V}."
      },
      "explain": "The blue LED drops about {ledDrop|V}, leaving {supply|V} − {ledDrop|V} = {resistorV|V} for the resistance. The same current flows through every part in series, and I = V ÷ R, so for {minA|mA} to {maxA|mA} the resistance must be between {minR|ohm} and {maxR|ohm}. A {goodR|ohm} resistor gives {goodA|mA}.",
      "hints": [
        {
          "level": 1,
          "text": "A blue LED takes more of the battery than a red one."
        },
        {
          "level": 2,
          "text": "Ohm's law: I = V ÷ R. Which voltage does the resistance actually get?"
        },
        {
          "level": 3,
          "text": "The resistance gets {supply|V} − {ledDrop|V} = {resistorV|V}. Divide that by the current you want."
        }
      ],
      "teach": {
        "ask": "If you used a red LED's 2 V instead of the blue LED's 3 V, would your answer change?",
        "adultNote": "Here it happens not to: the same resistor works either way. The habit to build is to look up each LED's drop."
      },
      "strings": {
        "fb.none": "No current flows: the loop is not complete. The resistor must join the + side to the LED's + leg.",
        "fb.low": "The LED gets less than {minA|mA} and glows too dimly. That resistance is too big: try a smaller one.",
        "fb.high": "The current is more than {maxA|mA}, over the LED's limit. A bigger resistance lowers it.",
        "predict.q": "Compared with a red LED, the blue LED leaves the resistor…",
        "predict.right": "Less voltage: a blue LED drops about 3 V",
        "predict.w1": "The same: every LED drops 2 V",
        "predict.w2": "More voltage: blue LEDs need less"
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t3-led-014.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-blue",
            "at": "F12",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J13",
            "to": "bottom-minus-13"
          }
        ],
        "locked": ["B1", "D1", "W1"]
      },
      "tray": ["resistor-100", "resistor-220", "resistor-470", "resistor-1000"],
      "predict": {
        "question": "predict.q",
        "options": [
          {
            "text": "predict.right",
            "misconception": null
          },
          {
            "text": "predict.w1",
            "misconception": null
          },
          {
            "text": "predict.w2",
            "misconception": null
          }
        ],
        "answer": 0
      },
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.01,
          "max": 0.02,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "D1"],
          "min": 300.0,
          "max": 600.0,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.01
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.02
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": ["battery-9v", "led-blue", "resistor-470", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-blue-led-002.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-blue-led-002",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "ohms-law",
      "role": "target"
    },
    {
      "id": "series-voltage-sharing",
      "role": "target"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "ledDrop": 3.0,
    "resistorV": 1.5,
    "minA": 0.005,
    "maxA": 0.012,
    "minR": 125.0,
    "maxR": 300.0,
    "goodR": 220,
    "goodA": 0.0068182
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "A blue LED on a {supply|V} pack: make it glow at {minA|mA} to {maxA|mA}. It does not leave much for the resistor!"
      },
      "standard": {
        "prompt": "Light the blue LED at {minA|mA} to {maxA|mA} from a {supply|V} pack. The LED drops about {ledDrop|V}."
      },
      "explain": "The blue LED drops about {ledDrop|V}, leaving {supply|V} − {ledDrop|V} = {resistorV|V} for the resistance. The same current flows through every part in series, and I = V ÷ R, so for {minA|mA} to {maxA|mA} the resistance must be between {minR|ohm} and {maxR|ohm}. A {goodR|ohm} resistor gives {goodA|mA}.",
      "hints": [
        {
          "level": 1,
          "text": "How much of the {supply|V} is left once the blue LED has its {ledDrop|V}?"
        },
        {
          "level": 2,
          "text": "Ohm's law: I = V ÷ R. Which voltage does the resistance actually get?"
        },
        {
          "level": 3,
          "text": "The resistance gets {supply|V} − {ledDrop|V} = {resistorV|V}. Divide that by the current you want."
        }
      ],
      "teach": {
        "ask": "Why does a small change in the battery voltage matter so much for a blue LED here?",
        "adultNote": "Only 1.5 V is left for the resistor, so the current is very sensitive to the supply. This is why blue LEDs are hard to run from low-voltage packs."
      },
      "strings": {
        "fb.none": "No current flows: the loop is not complete. The resistor must join the + side to the LED's + leg.",
        "fb.low": "The LED gets less than {minA|mA} and glows too dimly. That resistance is too big: try a smaller one.",
        "fb.high": "The current is more than {maxA|mA}, more than this design allows. A bigger resistance lowers it."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t3-led-014.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-blue",
            "at": "F12",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J13",
            "to": "bottom-minus-13"
          }
        ],
        "locked": ["B1", "D1", "W1"]
      },
      "tray": ["resistor-47", "resistor-100", "resistor-220", "resistor-1000"],
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.005,
          "max": 0.012,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "D1"],
          "min": 125.0,
          "max": 300.0,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.005
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.012
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": ["battery-3xaa", "led-blue", "resistor-220", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-bright-bulb-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-bright-bulb-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "ohms-law",
      "role": "target"
    },
    {
      "id": "series-resistance",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "r1": 47,
    "goodA": 0.072581,
    "faultA": 0.3
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The bulb is shining far more brightly than it is meant to. Find out why."
      },
      "standard": {
        "prompt": "A {r1|ohm} resistor should keep this bulb on a {supply|V} pack at about {goodA|mA}, but it is far too bright. Choose your readings, then name the fault."
      },
      "explain": "R1 reads 0 V while current flows through it: V = I × R, so its resistance is (almost) zero. Something is joining its legs, a short. The bulb now gets the whole {supply|V} and carries {faultA|mA} instead of {goodA|mA}. A bigger battery would leave R1 with a large share of the voltage, not none.",
      "hints": [
        {
          "level": 1,
          "text": "Is something missing from the loop's resistance?"
        },
        {
          "level": 2,
          "text": "A working resistor with current through it always has some voltage across it: V = I × R."
        },
        {
          "level": 3,
          "text": "Measure across R1."
        }
      ],
      "teach": {
        "ask": "What does 0 V across a resistor that has current through it tell you?",
        "adultNote": "V = I × R: with current flowing, 0 V means R is about zero, so the resistor is bypassed. With no current, 0 V means nothing at all."
      },
      "strings": {
        "fault.short": "Something is joining R1's legs (R1 is shorted)",
        "fault.battery": "Someone fitted a bigger battery",
        "fault.bulb": "The bulb has a lower resistance than it should",
        "fb.battery": "A bigger battery would raise the voltage across R1 as well as across the bulb. Measure across R1.",
        "fb.bulb": "A lower-resistance bulb would leave R1 with a bigger share of the voltage, not 0 V.",
        "symptom": "The bulb shines far more brightly than it should."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t3-bulb-r-diag.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-47-1w",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "L1",
            "part": "bulb-small",
            "at": "G5",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J7",
            "to": "bottom-minus-7"
          }
        ],
        "locked": ["B1", "R1", "L1", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "r1-short",
        "ref": "R1",
        "kind": "short"
      },
      "faultOptions": [
        {
          "id": "r1-short",
          "text": "fault.short",
          "misconception": null
        },
        {
          "id": "battery-bigger",
          "text": "fault.battery",
          "misconception": null
        },
        {
          "id": "bulb-low",
          "text": "fault.bulb",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "L1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "L1",
          "cost": 2
        }
      ],
      "par": {
        "measurementCost": 1
      },
      "diagnostics": [
        {
          "when": {
            "option": "battery-bigger"
          },
          "misconception": null,
          "feedback": "fb.battery"
        },
        {
          "when": {
            "option": "bulb-low"
          },
          "misconception": null,
          "feedback": "fb.bulb"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-broken-resistor-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-broken-resistor-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    { "id": "open-and-short-faults", "role": "target" },
    { "id": "ohms-law", "role": "target" },
    { "id": "voltage-measurement", "role": "uses" }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "ledDrop": 2.0,
    "resistorV": 7,
    "minA": 0.01,
    "maxA": 0.02,
    "minR": 350,
    "maxR": 700
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "This LED should glow, but it stays dark. Find the broken part, then fix the circuit."
      },
      "standard": {
        "prompt": "This {supply|V} LED circuit stays dark. Measure to find the faulty part, then rebuild it so the LED runs at {minA|mA} to {maxA|mA}."
      },
      "explain": "With R1 broken open, no current flows, so nothing else in the loop drops any voltage and the whole {supply|V} appears across the break: the meter across R1 reads {supply|V}. A broken LED would put the {supply|V} across D1 instead, and a flat battery would read close to 0 V everywhere. For the fix, the resistor gets {supply|V} − {ledDrop|V} = {resistorV|V}, so R must be between {minR|ohm} and {maxR|ohm}; a 470 Ω resistor gives about 14.9 mA.",
      "hints": [
        { "level": 1, "text": "A meter across a part shows how much push that part gets." },
        {
          "level": 2,
          "text": "In a series loop with a break, where does the battery's voltage end up?"
        },
        {
          "level": 3,
          "text": "Measure across R1. If it reads the full {supply|V}, the break is in R1."
        }
      ],
      "teach": {
        "ask": "If a part is broken, how much voltage do you think it has across it?",
        "adultNote": "Many learners expect 0 V across a broken part. In a series loop the whole supply appears across the gap, which is how the meter finds it."
      },
      "strings": {
        "symptom": "The LED stays dark.",
        "fault.r1Open": "Resistor R1 is broken (open inside)",
        "fault.d1Open": "The LED D1 is broken",
        "fault.flat": "The battery is flat",
        "fb.d1Open": "If you saw {supply|V} across R1, that is the sign of a break in R1 itself: a broken part takes the whole supply voltage. A broken LED would put the {supply|V} across D1 instead.",
        "fb.flat": "A flat battery reads close to 0 V across B1. Measuring the battery first would rule it out.",
        "stage2.prompt": "You found it. R1 has been taken out: add a resistor so D1 runs at {minA|mA} to {maxA|mA}.",
        "fb.high": "The current is above the LED's {maxA|mA} limit. A bigger resistor lowers it.",
        "fb.low": "The LED is too dim: below {minA|mA}. A smaller resistor lets more current through."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t3-broken-resistor-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          { "ref": "B1", "part": "battery-9v", "at": "rail-left", "rotation": 0 },
          { "ref": "R1", "part": "resistor-470", "at": "E5", "rotation": 90 },
          { "ref": "D1", "part": "led-red", "at": "G5", "rotation": 0 }
        ],
        "wires": [
          { "ref": "W1", "from": "top-plus-5", "to": "A5" },
          { "ref": "W2", "from": "J6", "to": "bottom-minus-6" }
        ],
        "locked": ["B1", "R1", "D1", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": { "option": "r1-open", "ref": "R1", "kind": "open" },
      "faultOptions": [
        { "id": "r1-open", "text": "fault.r1Open", "misconception": null },
        { "id": "d1-open", "text": "fault.d1Open", "misconception": "open-has-no-voltage" },
        { "id": "battery-flat", "text": "fault.flat", "misconception": null }
      ],
      "measurements": [
        { "measure": "voltage", "at": "R1", "cost": 1 },
        { "measure": "voltage", "at": "D1", "cost": 1 },
        { "measure": "voltage", "at": "B1", "cost": 1 },
        { "measure": "current", "at": "D1", "cost": 2 }
      ],
      "par": { "measurementCost": 1 },
      "diagnostics": [
        {
          "when": { "option": "d1-open" },
          "misconception": "open-has-no-voltage",
          "feedback": "fb.d1Open"
        },
        { "when": { "option": "battery-flat" }, "misconception": null, "feedback": "fb.flat" }
      ]
    },
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t3-led-014.json",
      "model": "circuit-dc",
      "prompt": "stage2.prompt",
      "start": {
        "placed": [
          { "ref": "B1", "part": "battery-9v", "at": "rail-left", "rotation": 0 },
          { "ref": "D1", "part": "led-red", "at": "G5", "rotation": 0 }
        ],
        "wires": [
          { "ref": "W1", "from": "top-plus-5", "to": "A5" },
          { "ref": "W2", "from": "J6", "to": "bottom-minus-6" }
        ],
        "locked": ["B1", "D1", "W1", "W2"]
      },
      "tray": ["resistor-220", "resistor-470", "resistor-1000"],
      "checks": [{ "measure": "current", "at": "D1", "min": 0.01, "max": 0.02, "unit": "A" }],
      "constraints": { "maxAddedParts": 2 },
      "par": { "addedParts": 1 },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "D1"],
          "min": 350,
          "max": 700,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": { "measure": "current", "at": "D1", "min": 0.02 },
          "misconception": null,
          "feedback": "fb.high"
        },
        {
          "when": { "measure": "current", "at": "D1", "max": 0.01 },
          "misconception": null,
          "feedback": "fb.low"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-budget-led-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-budget-led-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    { "id": "ohms-law", "role": "target" },
    { "id": "series-and-parallel", "role": "uses" },
    { "id": "ratings-and-margin", "role": "uses" }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "ledDrop": 2.0,
    "resistorV": 7,
    "minA": 0.01,
    "maxA": 0.02,
    "minR": 350,
    "maxR": 700,
    "budget": 2,
    "pairR": 440,
    "pairA": 0.015909
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Light the red LED safely with the resistors you have, and spend no more than {budget} coins."
      },
      "standard": {
        "prompt": "Design brief: run the red LED at {minA|mA} to {maxA|mA} from a {supply|V} battery. The tray has {budget} coins' worth of resistors to choose from. Budget: {budget} coins."
      },
      "explain": "The LED drops about {ledDrop|V}, leaving {resistorV|V} for the resistors, so their total must be between {minR|ohm} and {maxR|ohm}. None of the single resistors in the tray is in that range: 100 Ω gives too much current, and 220 Ω still too much, while 10 kΩ gives far too little. Resistors in series add, so two 220 Ω resistors make {pairR|ohm}, which gives {pairA|mA}, for {budget} coins.",
      "hints": [
        { "level": 1, "text": "Try a single resistor first. Does any one in the tray work?" },
        {
          "level": 2,
          "text": "Two resistors in series share the same current, and their resistances add."
        },
        {
          "level": 3,
          "text": "Put two resistors one after the other between the battery and the LED, and check their total against what the LED needs."
        }
      ],
      "teach": {
        "ask": "If one resistor is too small, what could you do with two of them?",
        "adultNote": "The aim is to see that series resistances add. Learners often look for a single magic part before thinking of combining them."
      },
      "strings": {
        "fb.high": "More than {maxA|mA} flows through the LED, above its limit. Add more resistance.",
        "fb.low": "The LED is below {minA|mA}, so it is dim or dark. Use less resistance, and check the loop is complete."
      }
    }
  },
  "stages": [
    {
      "mechanic": "design-brief",
      "schematicLayout": "layouts/elec-t3-budget-led-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          { "ref": "B1", "part": "battery-9v", "at": "rail-left", "rotation": 0 },
          { "ref": "D1", "part": "led-red", "at": "F12", "rotation": 0 }
        ],
        "wires": [{ "ref": "W1", "from": "J13", "to": "bottom-minus-13" }],
        "locked": ["B1", "D1", "W1"]
      },
      "tray": ["resistor-100", "resistor-220", "resistor-10k"],
      "budget": 2,
      "checks": [{ "measure": "current", "at": "D1", "min": 0.01, "max": 0.02, "unit": "A" }],
      "par": { "cost": 2 },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "D1"],
          "min": 350,
          "max": 700,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": { "measure": "current", "at": "D1", "min": 0.02 },
          "misconception": null,
          "feedback": "fb.high"
        },
        {
          "when": { "measure": "current", "at": "D1", "max": 0.01 },
          "misconception": null,
          "feedback": "fb.low"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-bulb-life-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-bulb-life-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "energy-and-battery-life",
      "role": "target"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 3,
    "bulbR": 15,
    "capacity": 1000,
    "minA": 0.04,
    "minHours": 20,
    "maxLifeA": 0.05,
    "minR": 45,
    "maxR": 60,
    "budget": 1,
    "goodR": 47,
    "goodA": 0.048387,
    "goodH": 20.667
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "A torch on a small {supply|V} pack: the bulb must shine (at least {minA|mA}) and the pack must last {minHours|h}. You have {budget} coin."
      },
      "standard": {
        "prompt": "Design brief: a {bulbR|ohm} bulb on a {supply|V}, {capacity|mAh} pack must draw at least {minA|mA} and the pack must last at least {minHours|h}. Budget: {budget} coin."
      },
      "explain": "With R in series the current is {supply|V} ÷ ({bulbR|ohm} + R). To shine, it must be at least {minA|mA}, so R is at most {maxR|ohm}. To last {minHours|h} on {capacity|mAh}, the current must be at most {capacity|mAh} ÷ {minHours|h} = {maxLifeA|mA}, so R is at least {minR|ohm}. A {goodR|ohm} resistor gives {goodA|mA} and about {goodH|h}.",
      "hints": [
        {
          "level": 1,
          "text": "A bulb straight on the pack is bright, but how long does the pack last?"
        },
        {
          "level": 2,
          "text": "Battery life ≈ capacity ÷ current. Too much current and it runs out early."
        },
        {
          "level": 3,
          "text": "The current must be between {minA|mA} and {maxLifeA|mA}. Use I = V ÷ R with the bulb's {bulbR|ohm} included."
        }
      ],
      "teach": {
        "ask": "Would you rather have a brighter torch or one that lasts longer? Can you have both?",
        "adultNote": "Every design trades one thing for another. Here the window is narrow: only one resistor meets both limits."
      },
      "strings": {
        "fb.none": "No current: the loop is not complete.",
        "fb.dim": "The bulb gets less than {minA|mA}: too dim. Use a smaller resistor.",
        "fb.life": "The bulb shines, but the pack runs out before {minHours|h}. Use a bigger resistor."
      }
    }
  },
  "stages": [
    {
      "mechanic": "design-brief",
      "schematicLayout": "layouts/elec-t3-lamp-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-2xaaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "L1",
            "part": "bulb-small",
            "at": "F12",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J14",
            "to": "bottom-minus-14"
          }
        ],
        "locked": ["B1", "L1", "W1"]
      },
      "tray": ["resistor-47", "resistor-68", "resistor-100", "resistor-220"],
      "budget": 1,
      "checks": [
        {
          "measure": "current",
          "at": "L1",
          "min": 0.04,
          "unit": "A"
        },
        {
          "measure": "batteryLife",
          "at": "B1",
          "min": 20,
          "unit": "h"
        }
      ],
      "par": {
        "cost": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "L1"],
          "min": 45,
          "max": 60,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "L1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "current",
            "at": "L1",
            "max": 0.04
          },
          "misconception": null,
          "feedback": "fb.dim"
        },
        {
          "when": {
            "measure": "batteryLife",
            "at": "B1",
            "max": 20
          },
          "misconception": "battery-lasts-regardless",
          "feedback": "fb.life"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-dark-branch-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-dark-branch-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "series-voltage-sharing",
      "role": "target"
    },
    {
      "id": "open-and-short-faults",
      "role": "target"
    },
    {
      "id": "parallel-branches",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "LED D1 shines, but D2 in the other branch is dark. Find the fault with as few readings as you can."
      },
      "standard": {
        "prompt": "Two LED branches, each with its own 470 Ω resistor, on a {supply|V} battery: D1 is lit, D2 is dark. Choose your readings, then name the fault."
      },
      "explain": "D1 is still lit, so the battery is fine, and each branch has its own path, so D1 cannot take D2's share. In D2's branch no current flows, so the working part has 0 V across it and the whole {supply|V} sits across the break. R2 reads {supply|V}: the break is inside R2.",
      "hints": [
        {
          "level": 1,
          "text": "D1 still shines. What does that tell you about the battery?"
        },
        {
          "level": 2,
          "text": "In the dark branch, the break has the whole {supply|V} across it."
        },
        {
          "level": 3,
          "text": "Measure across R2."
        }
      ],
      "teach": {
        "ask": "Can one parallel branch break without the other one noticing?",
        "adultNote": "Yes: each branch is its own loop across the battery. Learners often blame the battery or 'D1 taking it all'."
      },
      "strings": {
        "fault.r2": "Resistor R2 is broken (open)",
        "fault.d2": "LED D2 is broken (open)",
        "fault.flat": "The battery is flat",
        "fault.hog": "D1 is taking all the current",
        "fb.d2": "If D2 were broken, the {supply|V} would be across D2, and R2 would read 0 V.",
        "fb.flat": "A flat battery would dim D1 too, and D1 is still lit.",
        "fb.hog": "Each branch is joined across the battery on its own, so D1 cannot take D2's share.",
        "symptom": "LED D1 is lit. LED D2 is dark."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t3-parallel-led-diag.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-470",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "G5",
            "rotation": 0
          },
          {
            "ref": "R2",
            "part": "resistor-470",
            "at": "E15",
            "rotation": 90
          },
          {
            "ref": "D2",
            "part": "led-red",
            "at": "G15",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J6",
            "to": "bottom-minus-6"
          },
          {
            "ref": "W3",
            "from": "top-plus-15",
            "to": "A15"
          },
          {
            "ref": "W4",
            "from": "J16",
            "to": "bottom-minus-16"
          }
        ],
        "locked": ["B1", "R1", "D1", "R2", "D2", "W1", "W2", "W3", "W4"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "r2-open",
        "ref": "R2",
        "kind": "open"
      },
      "faultOptions": [
        {
          "id": "r2-open",
          "text": "fault.r2",
          "misconception": null
        },
        {
          "id": "d2-open",
          "text": "fault.d2",
          "misconception": null
        },
        {
          "id": "battery-flat",
          "text": "fault.flat",
          "misconception": "one-dark-bulb-means-flat-battery"
        },
        {
          "id": "d1-hogs",
          "text": "fault.hog",
          "misconception": "parallel-branches-compete"
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "R2",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "D2",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "D2",
          "cost": 2
        }
      ],
      "par": {
        "measurementCost": 1
      },
      "diagnostics": [
        {
          "when": {
            "option": "d2-open"
          },
          "misconception": null,
          "feedback": "fb.d2"
        },
        {
          "when": {
            "option": "battery-flat"
          },
          "misconception": "one-dark-bulb-means-flat-battery",
          "feedback": "fb.flat"
        },
        {
          "when": {
            "option": "d1-hogs"
          },
          "misconception": "parallel-branches-compete",
          "feedback": "fb.hog"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-dark-led-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-dark-led-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "series-voltage-sharing",
      "role": "target"
    },
    {
      "id": "open-and-short-faults",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The LED is dark. Find out why with as few readings as you can."
      },
      "standard": {
        "prompt": "A red LED and a resistor on a {supply|V} battery: the LED is dark. Choose your readings, then name the fault."
      },
      "explain": "With a break in the loop no current flows, so R1 drops nothing (0 V) and the whole {supply|V} appears across the break. The meter shows {supply|V} across D1, so the break is inside the LED. A broken resistor would put the {supply|V} across R1 instead.",
      "hints": [
        {
          "level": 1,
          "text": "Is any current flowing? What does that mean for R1's voltage?"
        },
        {
          "level": 2,
          "text": "Across a break in a series loop, the meter reads the whole supply."
        },
        {
          "level": 3,
          "text": "Measure across D1. The full {supply|V} there means the LED is open."
        }
      ],
      "teach": {
        "ask": "Where in a broken loop does the battery's whole voltage show up?",
        "adultNote": "A working resistor with no current through it has 0 V across it (V = I × R = 0). So the supply voltage appears across the break."
      },
      "strings": {
        "fault.led": "The LED is broken (open)",
        "fault.r1": "The resistor R1 is broken (open)",
        "fault.flat": "The battery is flat",
        "fault.wire": "A wire has come loose",
        "fb.r1": "If R1 were broken, the whole {supply|V} would be across R1, and the LED would read 0 V.",
        "fb.flat": "A flat battery could not put {supply|V} across D1.",
        "fb.wire": "With a loose wire, both R1 and the LED would read 0 V; the {supply|V} would be across the gap in the wire.",
        "symptom": "The LED is dark."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t3-broken-resistor-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-470",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "G5",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J6",
            "to": "bottom-minus-6"
          }
        ],
        "locked": ["B1", "R1", "D1", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "d1-open",
        "ref": "D1",
        "kind": "open"
      },
      "faultOptions": [
        {
          "id": "d1-open",
          "text": "fault.led",
          "misconception": null
        },
        {
          "id": "r1-open",
          "text": "fault.r1",
          "misconception": null
        },
        {
          "id": "battery-flat",
          "text": "fault.flat",
          "misconception": null
        },
        {
          "id": "wire-loose",
          "text": "fault.wire",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "D1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "D1",
          "cost": 2
        }
      ],
      "par": {
        "measurementCost": 1
      },
      "diagnostics": [
        {
          "when": {
            "option": "r1-open"
          },
          "misconception": null,
          "feedback": "fb.r1"
        },
        {
          "when": {
            "option": "battery-flat"
          },
          "misconception": null,
          "feedback": "fb.flat"
        },
        {
          "when": {
            "option": "wire-loose"
          },
          "misconception": null,
          "feedback": "fb.wire"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-dark-led-002.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-dark-led-002",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "series-voltage-sharing",
      "role": "target"
    },
    {
      "id": "open-and-short-faults",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The LED is dark. Find the fault: check what you need to, and no more."
      },
      "standard": {
        "prompt": "A red LED and a resistor on a {supply|V} battery: the LED is dark. Choose your readings, then name the fault."
      },
      "explain": "With a break anywhere in the loop no current flows, so every working part reads 0 V and the whole {supply|V} sits across the break. R1 and D1 both read 0 V, so neither is the break, and the battery reads {supply|V}, so it is not flat. That leaves a wire. Here, ruling out every other part takes three readings.",
      "hints": [
        {
          "level": 1,
          "text": "If a part were broken, which reading would show it?"
        },
        {
          "level": 2,
          "text": "A broken part has the whole supply across it; a working part in a broken loop has 0 V."
        },
        {
          "level": 3,
          "text": "Measure across R1, D1 and the battery. If none shows the break, it is a wire."
        }
      ],
      "teach": {
        "ask": "When every part reads 0 V, where is the break?",
        "adultNote": "Fault-finding by elimination: show each part is fine, and what is left is the culprit. Wires cannot be measured here, so they are found last."
      },
      "strings": {
        "fault.wire": "A wire has come loose",
        "fault.r1": "R1 is broken (open)",
        "fault.led": "The LED is broken (open)",
        "fault.flat": "The battery is flat",
        "fb.r1": "A broken R1 would have the whole {supply|V} across it. What does the meter show across R1?",
        "fb.led": "A broken LED would have the whole {supply|V} across it. What does the meter show across D1?",
        "fb.flat": "A flat battery reads close to 0 V. Measure across B1.",
        "symptom": "The LED is dark."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t3-broken-resistor-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-470",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "G5",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J6",
            "to": "bottom-minus-6"
          }
        ],
        "locked": ["B1", "R1", "D1", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "wire-loose",
        "ref": "W2",
        "kind": "open"
      },
      "faultOptions": [
        {
          "id": "wire-loose",
          "text": "fault.wire",
          "misconception": null
        },
        {
          "id": "r1-open",
          "text": "fault.r1",
          "misconception": null
        },
        {
          "id": "d1-open",
          "text": "fault.led",
          "misconception": null
        },
        {
          "id": "battery-flat",
          "text": "fault.flat",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "D1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "D1",
          "cost": 2
        }
      ],
      "par": {
        "measurementCost": 3
      },
      "diagnostics": [
        {
          "when": {
            "option": "r1-open"
          },
          "misconception": null,
          "feedback": "fb.r1"
        },
        {
          "when": {
            "option": "d1-open"
          },
          "misconception": null,
          "feedback": "fb.led"
        },
        {
          "when": {
            "option": "battery-flat"
          },
          "misconception": null,
          "feedback": "fb.flat"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-dark-pair-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-dark-pair-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "series-voltage-sharing",
      "role": "target"
    },
    {
      "id": "open-and-short-faults",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Both LEDs are dark. One part is broken. Find it with as few readings as you can."
      },
      "standard": {
        "prompt": "R1 and two red LEDs in series on a {supply|V} battery: both LEDs are dark. Choose your readings, then name the fault."
      },
      "explain": "Both LEDs are dark, so no current flows anywhere in the loop. The working parts then drop 0 V, and the whole {supply|V} appears across the one break. The meter shows {supply|V} across D2, so D2 is broken inside.",
      "hints": [
        {
          "level": 1,
          "text": "One break stops the current in the whole loop."
        },
        {
          "level": 2,
          "text": "The full supply voltage appears across the break, and 0 V across every working part."
        },
        {
          "level": 3,
          "text": "Measure across each LED in turn. The one with the full {supply|V} is the break."
        }
      ],
      "teach": {
        "ask": "If one LED in a series string breaks, why does the other go dark too?",
        "adultNote": "One path, one current: a break anywhere stops it everywhere. Old strings of fairy lights worked this way, which is why one dead bulb darkened the lot."
      },
      "strings": {
        "fault.d1": "LED D1 is broken (open)",
        "fault.d2": "LED D2 is broken (open)",
        "fault.r1": "R1 is broken (open)",
        "fault.flat": "The battery is flat",
        "fb.d1": "If D1 were broken, the {supply|V} would be across D1, not D2.",
        "fb.r1": "If R1 were broken, the {supply|V} would be across R1, and both LEDs would read 0 V.",
        "fb.flat": "A flat battery could not put {supply|V} across any part.",
        "symptom": "Both LEDs are dark."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t3-two-led-diag.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-330",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "G5",
            "rotation": 0
          },
          {
            "ref": "D2",
            "part": "led-red",
            "at": "I6",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J7",
            "to": "bottom-minus-7"
          }
        ],
        "locked": ["B1", "R1", "D1", "D2", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "d2-open",
        "ref": "D2",
        "kind": "open"
      },
      "faultOptions": [
        {
          "id": "d1-open",
          "text": "fault.d1",
          "misconception": null
        },
        {
          "id": "d2-open",
          "text": "fault.d2",
          "misconception": null
        },
        {
          "id": "r1-open",
          "text": "fault.r1",
          "misconception": null
        },
        {
          "id": "battery-flat",
          "text": "fault.flat",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "D1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "D2",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        }
      ],
      "par": {
        "measurementCost": 1
      },
      "diagnostics": [
        {
          "when": {
            "option": "d1-open"
          },
          "misconception": null,
          "feedback": "fb.d1"
        },
        {
          "when": {
            "option": "r1-open"
          },
          "misconception": null,
          "feedback": "fb.r1"
        },
        {
          "when": {
            "option": "battery-flat"
          },
          "misconception": null,
          "feedback": "fb.flat"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-dim-pack-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-dim-pack-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "series-voltage-sharing",
      "role": "target"
    },
    {
      "id": "voltage-measurement",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 6,
    "cellV": 1.5,
    "faultV": 3,
    "faultA": 0.0045455,
    "goodA": 0.018182
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The LED glows, but much more dimly than it should on its new pack of four cells. Find out why."
      },
      "standard": {
        "prompt": "A red LED and a 220 Ω resistor on a new four-cell ({supply|V}) pack glow far too dimly. Choose your readings, then name the fault."
      },
      "explain": "The pack reads {faultV|V}, not {supply|V}. Cells in series add their voltages, so four {cellV|V} cells give {supply|V}, but a cell put in backwards subtracts its {cellV|V} instead: 1.5 + 1.5 + 1.5 − 1.5 = {faultV|V}. The LED takes its 2 V, leaving only 1 V for the resistor: {faultA|mA} instead of {goodA|mA}. R1 shows it too: it gets only 1 V, where a too-big resistor would still get {supply|V} − 2 V = 4 V. Turn the odd cell round.",
      "hints": [
        {
          "level": 1,
          "text": "The LED glows, so current flows. What could make it so small?"
        },
        {
          "level": 2,
          "text": "Cells in series add. What would one cell the wrong way round do?"
        },
        {
          "level": 3,
          "text": "Measure across the pack, B1."
        }
      ],
      "teach": {
        "ask": "Four 1.5 V cells make 6 V. What would three forwards and one backwards make?",
        "adultNote": "A reversed cell does not just stop adding; it subtracts. 1.5 + 1.5 + 1.5 − 1.5 = 3 V. A meter across the pack shows it at once."
      },
      "strings": {
        "fault.reversed": "One cell is in the wrong way round",
        "fault.flat": "All four cells are flat",
        "fault.big": "The resistor is much bigger than 220 Ω",
        "fb.flat": "A flat pack would read close to 0 V and could not light the LED at all.",
        "fb.big": "A resistor that is too big would leave the pack reading its full {supply|V}. Measure across B1.",
        "symptom": "The LED glows far more dimly than it should."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t3-broken-resistor-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-220",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "G5",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J6",
            "to": "bottom-minus-6"
          }
        ],
        "locked": ["B1", "R1", "D1", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "cell-reversed",
        "ref": "B1",
        "kind": "value",
        "value": 3
      },
      "faultOptions": [
        {
          "id": "cell-reversed",
          "text": "fault.reversed",
          "misconception": null
        },
        {
          "id": "pack-flat",
          "text": "fault.flat",
          "misconception": null
        },
        {
          "id": "r1-big",
          "text": "fault.big",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "D1",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "D1",
          "cost": 2
        }
      ],
      "par": {
        "measurementCost": 1
      },
      "diagnostics": [
        {
          "when": {
            "option": "pack-flat"
          },
          "misconception": null,
          "feedback": "fb.flat"
        },
        {
          "when": {
            "option": "r1-big"
          },
          "misconception": null,
          "feedback": "fb.big"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-faint-led-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-faint-led-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "ohms-law",
      "role": "target"
    },
    {
      "id": "voltage-measurement",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "label": 470,
    "actual": 4700,
    "resistorV": 7,
    "faultA": 0.001489,
    "goodA": 0.01489
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The LED glows, but only very faintly. Find out why with as few readings as you can."
      },
      "standard": {
        "prompt": "A red LED with a resistor labelled {label|ohm} on a {supply|V} battery glows very faintly. Choose your readings, then name the fault."
      },
      "explain": "The battery reads its full {supply|V}, so it is fine. The LED glows, so it takes its usual 2 V, and R1 gets the other {resistorV|V}. The current is only {faultA|mA}, and R = V ÷ I = {resistorV|V} ÷ {faultA|mA} = 4.7 kΩ: ten times the label. A real {label|ohm} resistor would give {goodA|mA}. (A resistor with yellow-violet-red bands instead of yellow-violet-brown is an easy mix-up.)",
      "hints": [
        {
          "level": 1,
          "text": "The LED does glow, so the loop is complete. What could make the current small?"
        },
        {
          "level": 2,
          "text": "A weak battery would read well under {supply|V}. What else limits the current?"
        },
        {
          "level": 3,
          "text": "Measure across B1, then the current: R = V ÷ I gives R1's real value."
        }
      ],
      "teach": {
        "ask": "If the battery is fine and the LED glows, what decides how much current flows?",
        "adultNote": "The resistor sets the current: I = V ÷ R. Reading both its voltage and current lets you work out its real resistance, a real-world check when labels or bands are misread."
      },
      "strings": {
        "fault.big": "R1 is much bigger than its {label|ohm} label",
        "fault.weak": "The battery is worn out",
        "fault.led": "The LED is wearing out",
        "fb.weak": "A worn-out battery would read well below {supply|V}. Measure across B1.",
        "fb.led": "A worn LED would still carry about {goodA|mA} and simply look dim. Measure the current: if it is far smaller than that, something is holding it back.",
        "symptom": "The LED glows very faintly."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t3-broken-resistor-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-470",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "G5",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J6",
            "to": "bottom-minus-6"
          }
        ],
        "locked": ["B1", "R1", "D1", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "r1-big",
        "ref": "R1",
        "kind": "value",
        "value": 4700
      },
      "faultOptions": [
        {
          "id": "r1-big",
          "text": "fault.big",
          "misconception": null
        },
        {
          "id": "battery-weak",
          "text": "fault.weak",
          "misconception": null
        },
        {
          "id": "led-wearing",
          "text": "fault.led",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "D1",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "D1",
          "cost": 2
        }
      ],
      "par": {
        "measurementCost": 3
      },
      "diagnostics": [
        {
          "when": {
            "option": "battery-weak"
          },
          "misconception": null,
          "feedback": "fb.weak"
        },
        {
          "when": {
            "option": "led-wearing"
          },
          "misconception": null,
          "feedback": "fb.led"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-green-led-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-green-led-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "ohms-law",
      "role": "target"
    },
    {
      "id": "series-voltage-sharing",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 6,
    "ledDrop": 2.1,
    "resistorV": 3.9,
    "minA": 0.01,
    "maxA": 0.02,
    "minR": 195.0,
    "maxR": 390.0,
    "goodR": 220,
    "goodA": 0.01773,
    "trapLowA": 0.0065
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Make the green 'ready' light on a model railway glow: {minA|mA} to {maxA|mA} from the {supply|V} pack."
      },
      "standard": {
        "prompt": "Light the green LED at {minA|mA} to {maxA|mA} from a {supply|V} pack. A green LED drops about {ledDrop|V}."
      },
      "explain": "The green LED drops about {ledDrop|V}, leaving {supply|V} − {ledDrop|V} = {resistorV|V} for the resistance. The same current flows through every part in series, and I = V ÷ R, so for {minA|mA} to {maxA|mA} the resistance must be between {minR|ohm} and {maxR|ohm}. A {goodR|ohm} resistor gives {goodA|mA}.",
      "hints": [
        {
          "level": 1,
          "text": "A green LED drops a little more than a red one. What does that leave for the resistor?"
        },
        {
          "level": 2,
          "text": "Ohm's law: I = V ÷ R. Which voltage does the resistance actually get?"
        },
        {
          "level": 3,
          "text": "The resistance gets {supply|V} − {ledDrop|V} = {resistorV|V}. Divide that by the current you want."
        }
      ],
      "teach": {
        "ask": "Does every LED take the same voltage?",
        "adultNote": "Different colours drop different voltages: red about 2 V, this green about 2.1 V, blue about 3 V (some bright green LEDs are nearer 3 V too, so check the part). The method stays the same."
      },
      "strings": {
        "fb.none": "No current flows: the loop is not complete. The resistor must join the + side to the LED's + leg.",
        "fb.low": "The LED gets less than {minA|mA} and glows too dimly. That resistance is too big: try a smaller one.",
        "fb.high": "The current is more than {maxA|mA}, over the LED's limit. A bigger resistance lowers it.",
        "fb.wholeV": "Did you work out the resistor from the whole {supply|V}? It only gets what the LED leaves: {resistorV|V}. So the current is below {minA|mA}."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t3-led-014.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-green",
            "at": "F12",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J13",
            "to": "bottom-minus-13"
          }
        ],
        "locked": ["B1", "D1", "W1"]
      },
      "tray": ["resistor-100", "resistor-220", "resistor-470", "resistor-820"],
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.01,
          "max": 0.02,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "D1"],
          "min": 195.0,
          "max": 390.0,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.0065,
            "max": 0.01
          },
          "misconception": "whole-voltage-on-one-part",
          "feedback": "fb.wholeV"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.01
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.02
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": ["battery-4xaa", "led-green", "resistor-220", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-hot-led-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-hot-led-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "series-resistance",
      "role": "target"
    },
    {
      "id": "ratings-and-margin",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "goodA": 0.01591,
    "faultA": 0.03182,
    "maxA": 0.02
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The LED is far too bright and getting hot. Find the faulty part."
      },
      "standard": {
        "prompt": "R1 and R2 (220 Ω each) in series with a red LED on {supply|V}: the LED is far too bright. Choose your readings, then name the fault."
      },
      "explain": "R2 reads 0 V with current flowing through it, so it is shorted, and R1 carries the whole 7 V on its own. The loop has only 220 Ω instead of 440 Ω, so the current doubles from {goodA|mA} to {faultA|mA}, well past the LED's {maxA|mA} rating. A shorted LED would be dark, not bright.",
      "hints": [
        {
          "level": 1,
          "text": "Too bright means too much current. What has happened to the resistance?"
        },
        {
          "level": 2,
          "text": "In series, resistances add. If one were bypassed, the total would halve."
        },
        {
          "level": 3,
          "text": "Measure across R2. 0 V with current flowing means a short."
        }
      ],
      "teach": {
        "ask": "If one of two series resistors is shorted, what happens to the current?",
        "adultNote": "The total resistance halves, so the current doubles. Series resistors add, so losing one changes everything."
      },
      "strings": {
        "fault.r1": "Something is joining R1's legs (R1 is shorted)",
        "fault.r2": "Something is joining R2's legs (R2 is shorted)",
        "fault.led": "Something is joining the LED's legs (the LED is shorted)",
        "fb.r1": "If R1 were shorted, R1 would read 0 V and R2 would carry the whole 7 V. Measure across R2.",
        "fb.led": "A shorted LED gets no current through it, so it would be dark, not too bright.",
        "symptom": "The LED is far too bright and getting hot."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t3-two-r-diag.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-220",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "R2",
            "part": "resistor-220",
            "at": "I5",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "G8",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J9",
            "to": "bottom-minus-9"
          }
        ],
        "locked": ["B1", "R1", "R2", "D1", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "r2-short",
        "ref": "R2",
        "kind": "short"
      },
      "faultOptions": [
        {
          "id": "r1-short",
          "text": "fault.r1",
          "misconception": null
        },
        {
          "id": "r2-short",
          "text": "fault.r2",
          "misconception": null
        },
        {
          "id": "d1-short",
          "text": "fault.led",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R2",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "D1",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "D1",
          "cost": 2
        }
      ],
      "par": {
        "measurementCost": 1
      },
      "diagnostics": [
        {
          "when": {
            "option": "r1-short"
          },
          "misconception": null,
          "feedback": "fb.r1"
        },
        {
          "when": {
            "option": "d1-short"
          },
          "misconception": null,
          "feedback": "fb.led"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-hybrid-bulb-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-hybrid-bulb-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "ohms-law",
      "role": "target"
    },
    {
      "id": "open-and-short-faults",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "bulbR": 15,
    "minA": 0.05,
    "maxA": 0.1,
    "minR": 30,
    "maxR": 75,
    "goodR": 47,
    "goodA": 0.072581
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The bulb is dark. Find the broken part, then fit a resistor so it glows at {minA|mA} to {maxA|mA}."
      },
      "standard": {
        "prompt": "A bulb and its resistor on a {supply|V} pack: the bulb is dark. Find the fault, then fit a resistor so that the bulb carries {minA|mA} to {maxA|mA}."
      },
      "explain": "The whole {supply|V} sat across R1, so the break was in R1. The new resistor and the {bulbR|ohm} bulb are in series: I = {supply|V} ÷ ({bulbR|ohm} + R). For {minA|mA} to {maxA|mA}, R must be {minR|ohm} to {maxR|ohm}; {goodR|ohm} gives {goodA|mA}. The new resistor is a 1 W part: at {goodA|mA} a standard 0.25 W resistor would run right at its limit.",
      "hints": [
        {
          "level": 1,
          "text": "With the bulb dark, where does the whole supply voltage appear?"
        },
        {
          "level": 2,
          "text": "Across the break. Then, for the repair, remember the bulb's own {bulbR|ohm} adds to your resistor."
        },
        {
          "level": 3,
          "text": "Measure across R1. For the repair, the total resistance must be {supply|V} divided by the current you want."
        }
      ],
      "teach": {
        "ask": "Does the bulb's own resistance count when you choose the new resistor?",
        "adultNote": "Yes: in series the resistances add. Leaving out the bulb picks a slightly wrong value."
      },
      "strings": {
        "symptom": "The bulb is dark.",
        "fault.r1": "R1 is broken (open)",
        "fault.bulb": "The bulb is broken (open)",
        "fault.flat": "The pack is flat",
        "fb.bulb": "If the bulb were broken, the {supply|V} would be across the bulb, and R1 would read 0 V.",
        "fb.flat": "A flat pack could not put {supply|V} across R1.",
        "stage2.prompt": "Found it. Fit a resistor so that the bulb carries {minA|mA} to {maxA|mA}.",
        "fb.none": "No current: fit the resistor across the gap between the + wire and the bulb.",
        "fb.dim": "Less than {minA|mA}: that resistance is too big.",
        "fb.bright": "More than {maxA|mA}: use a bigger resistance."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t3-bulb-r-diag.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-47-1w",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "L1",
            "part": "bulb-small",
            "at": "G5",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J7",
            "to": "bottom-minus-7"
          }
        ],
        "locked": ["B1", "R1", "L1", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "r1-open",
        "ref": "R1",
        "kind": "open"
      },
      "faultOptions": [
        {
          "id": "r1-open",
          "text": "fault.r1",
          "misconception": null
        },
        {
          "id": "bulb-open",
          "text": "fault.bulb",
          "misconception": null
        },
        {
          "id": "battery-flat",
          "text": "fault.flat",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "L1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "L1",
          "cost": 2
        }
      ],
      "par": {
        "measurementCost": 1
      },
      "diagnostics": [
        {
          "when": {
            "option": "bulb-open"
          },
          "misconception": null,
          "feedback": "fb.bulb"
        },
        {
          "when": {
            "option": "battery-flat"
          },
          "misconception": null,
          "feedback": "fb.flat"
        }
      ]
    },
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t3-lamp-001.json",
      "model": "circuit-dc",
      "prompt": "stage2.prompt",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "L1",
            "part": "bulb-small",
            "at": "G5",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J7",
            "to": "bottom-minus-7"
          }
        ],
        "locked": ["B1", "L1", "W1", "W2"]
      },
      "tray": ["resistor-47-1w", "resistor-220", "resistor-470"],
      "checks": [
        {
          "measure": "current",
          "at": "L1",
          "min": 0.05,
          "max": 0.1,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 1
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "L1"],
          "min": 30,
          "max": 75,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "L1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "current",
            "at": "L1",
            "max": 0.05
          },
          "misconception": null,
          "feedback": "fb.dim"
        },
        {
          "when": {
            "measure": "current",
            "at": "L1",
            "min": 0.1
          },
          "misconception": null,
          "feedback": "fb.bright"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-hybrid-faint-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-hybrid-faint-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "ohms-law",
      "role": "target"
    },
    {
      "id": "voltage-measurement",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 6,
    "label": 220,
    "faultA": 0.001818,
    "minA": 0.01,
    "maxA": 0.02,
    "minR": 200,
    "maxR": 400,
    "goodA": 0.01818,
    "healthyA": 0.018182
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The LED glows only faintly. Find the fault, then fit a resistor that makes it glow properly."
      },
      "standard": {
        "prompt": "A red LED with a resistor labelled {label|ohm} on a {supply|V} pack glows faintly. Find the fault, then fit a resistor so that the LED carries {minA|mA} to {maxA|mA}."
      },
      "explain": "The pack read its full {supply|V}, so the current was small because the resistance was too big: R1 was really 2.2 kΩ, giving only {faultA|mA}. The resistor gets 4 V, so for {minA|mA} to {maxA|mA} it must be {minR|ohm} to {maxR|ohm}; a real 220 Ω resistor gives {goodA|mA}.",
      "hints": [
        {
          "level": 1,
          "text": "The LED glows, so the loop is complete. What limits the current?"
        },
        {
          "level": 2,
          "text": "A weak pack would read well under {supply|V}."
        },
        {
          "level": 3,
          "text": "Measure across B1, then the current: R = V ÷ I gives R1's real value. For the repair, the resistor gets {supply|V} − 2 V; divide by the current you want."
        }
      ],
      "teach": {
        "ask": "How could you tell R1's real resistance from the meter?",
        "adultNote": "Read the voltage across R1 and the current through it, then R = V ÷ I. This is how labels are checked."
      },
      "strings": {
        "symptom": "The LED glows only faintly.",
        "fault.big": "R1 is much bigger than its {label|ohm} label",
        "fault.weak": "The pack is worn out",
        "fault.led": "The LED is wearing out",
        "fb.weak": "A worn-out pack would read well below {supply|V}. Measure across B1.",
        "fb.led": "A worn LED would still carry about {healthyA|mA} and simply look dim. Measure the current: if it is far smaller than that, something is holding it back.",
        "stage2.prompt": "Found it: R1 was really 2.2 kΩ. Fit a resistor so that the LED carries {minA|mA} to {maxA|mA}.",
        "fb.none": "No current: fit the resistor across the gap between the + wire and the LED.",
        "fb.low": "Less than {minA|mA}: that resistance is too big.",
        "fb.high": "More than {maxA|mA}: use a bigger resistance."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t3-broken-resistor-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-220",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "G5",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J6",
            "to": "bottom-minus-6"
          }
        ],
        "locked": ["B1", "R1", "D1", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "r1-big",
        "ref": "R1",
        "kind": "value",
        "value": 2200
      },
      "faultOptions": [
        {
          "id": "r1-big",
          "text": "fault.big",
          "misconception": null
        },
        {
          "id": "battery-weak",
          "text": "fault.weak",
          "misconception": null
        },
        {
          "id": "led-wearing",
          "text": "fault.led",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "D1",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "D1",
          "cost": 2
        }
      ],
      "par": {
        "measurementCost": 3
      },
      "diagnostics": [
        {
          "when": {
            "option": "battery-weak"
          },
          "misconception": null,
          "feedback": "fb.weak"
        },
        {
          "when": {
            "option": "led-wearing"
          },
          "misconception": null,
          "feedback": "fb.led"
        }
      ]
    },
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t3-led-014.json",
      "model": "circuit-dc",
      "prompt": "stage2.prompt",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "G5",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J6",
            "to": "bottom-minus-6"
          }
        ],
        "locked": ["B1", "D1", "W1", "W2"]
      },
      "tray": ["resistor-100", "resistor-220", "resistor-470", "resistor-1000"],
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.01,
          "max": 0.02,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 1
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "D1"],
          "min": 200,
          "max": 400,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.01
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.02
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": ["battery-4xaa", "resistor-220", "led-red", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-hybrid-led-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-hybrid-led-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "series-voltage-sharing",
      "role": "target"
    },
    {
      "id": "led-direction",
      "role": "uses"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 6,
    "goodA": 0.018182,
    "minA": 0.01,
    "maxA": 0.02
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The LED is dark. Find the broken part, then fit a new LED so it glows at {minA|mA} to {maxA|mA}."
      },
      "standard": {
        "prompt": "A red LED and a 220 Ω resistor on a {supply|V} pack: the LED is dark. Find the fault, then fit a new LED."
      },
      "explain": "With no current, R1 drops nothing and the whole {supply|V} appears across the break: the meter showed it across the LED, so the LED was broken. A new red LED, + leg towards R1, takes its 2 V and lets 4 V ÷ 220 Ω = {goodA|mA} flow.",
      "hints": [
        {
          "level": 1,
          "text": "Where does the whole supply voltage show up in a broken loop?"
        },
        {
          "level": 2,
          "text": "Across the break: the meter reads the full supply there and 0 V across working parts."
        },
        {
          "level": 3,
          "text": "Measure across D1. For the repair, the new LED's + leg must share a strip with R1's lower leg."
        }
      ],
      "teach": {
        "ask": "When you fit the new LED, what must you check before you press Run?",
        "adultNote": "Which way round it goes. A new LED in backwards would look like the same fault."
      },
      "strings": {
        "symptom": "The LED is dark.",
        "fault.led": "The LED is broken (open)",
        "fault.r1": "R1 is broken (open)",
        "fault.flat": "The battery is flat",
        "fb.r1": "If R1 were broken, the {supply|V} would be across R1, not the LED.",
        "fb.flat": "A flat battery could not put {supply|V} across the LED.",
        "stage2.prompt": "Found it. Fit a new red LED so that it glows at {minA|mA} to {maxA|mA}.",
        "fb.noCurrent": "No current flows. Is the new LED's + leg in the strip below R1 (column 5, F to J), facing the right way?"
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t3-broken-resistor-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-220",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "G5",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J6",
            "to": "bottom-minus-6"
          }
        ],
        "locked": ["B1", "R1", "D1", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "d1-open",
        "ref": "D1",
        "kind": "open"
      },
      "faultOptions": [
        {
          "id": "d1-open",
          "text": "fault.led",
          "misconception": null
        },
        {
          "id": "r1-open",
          "text": "fault.r1",
          "misconception": null
        },
        {
          "id": "battery-flat",
          "text": "fault.flat",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "D1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "D1",
          "cost": 2
        }
      ],
      "par": {
        "measurementCost": 1
      },
      "diagnostics": [
        {
          "when": {
            "option": "r1-open"
          },
          "misconception": null,
          "feedback": "fb.r1"
        },
        {
          "when": {
            "option": "battery-flat"
          },
          "misconception": null,
          "feedback": "fb.flat"
        }
      ]
    },
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t3-replace-led.json",
      "model": "circuit-dc",
      "prompt": "stage2.prompt",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-220",
            "at": "E5",
            "rotation": 90
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J6",
            "to": "bottom-minus-6"
          }
        ],
        "locked": ["B1", "R1", "W1", "W2"]
      },
      "tray": ["led-red"],
      "checks": [
        {
          "measure": "current",
          "at": "B1",
          "min": 0.01,
          "max": 0.02,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 1
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "current",
          "at": "B1",
          "min": 0.0181,
          "max": 0.0182,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "B1",
            "max": 0.0001
          },
          "misconception": "led-works-either-way",
          "feedback": "fb.noCurrent"
        }
      ]
    }
  ],
  "kit": ["battery-4xaa", "resistor-220", "led-red", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-hybrid-nightlight-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-hybrid-nightlight-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "energy-and-battery-life",
      "role": "target"
    },
    {
      "id": "voltage-measurement",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "weakV": 3,
    "faultA": 0.004545,
    "capacity": 2000,
    "minA": 0.005,
    "maxA": 0.015,
    "minHours": 200,
    "maxLifeA": 0.01,
    "minR": 250,
    "maxR": 500,
    "goodR": 470,
    "goodA": 0.005319,
    "goodH": 376
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The night light has gone dim. Find out why, then set it up on a fresh pack so it lasts {minHours|h}."
      },
      "standard": {
        "prompt": "A red LED night light on a {supply|V} pack has gone dim. Find the fault, then fit a resistor so that on a fresh {capacity|mAh} pack the LED carries {minA|mA} to {maxA|mA} and the pack lasts at least {minHours|h}."
      },
      "explain": "The pack read only {weakV|V}: it was worn out, leaving the resistor 1 V and the LED {faultA|mA}. On a fresh pack the resistor gets 2.5 V. To last {minHours|h} the current must be at most {capacity|mAh} ÷ {minHours|h} = {maxLifeA|mA}, so R is at least {minR|ohm}, and {minA|mA} needs R at most {maxR|ohm}; {goodR|ohm} gives {goodA|mA} and about {goodH|h}.",
      "hints": [
        {
          "level": 1,
          "text": "The LED still glows. What could make it dim?"
        },
        {
          "level": 2,
          "text": "A worn pack reads less than its label. Battery life is capacity ÷ current."
        },
        {
          "level": 3,
          "text": "Measure across B1. For the design, the current must be at most {capacity|mAh} ÷ {minHours|h}."
        }
      ],
      "teach": {
        "ask": "Why does a dimmer night light last longer?",
        "adultNote": "Less current drains the same capacity more slowly: life ≈ capacity ÷ current."
      },
      "strings": {
        "symptom": "The night light glows dimly.",
        "fault.weak": "The pack is worn out",
        "fault.big": "The resistor is bigger than its label",
        "fault.led": "The LED is wearing out",
        "fb.big": "A resistor that is too big would leave the pack reading its full {supply|V}. Measure across B1.",
        "fb.led": "A dim LED with a fresh resistor points to the supply first. Measure across B1.",
        "stage2.prompt": "Found it. On this fresh pack, fit a resistor so that the LED carries {minA|mA} to {maxA|mA} and the pack lasts at least {minHours|h}.",
        "fb.none": "No current: fit the resistor across the gap.",
        "fb.low": "Less than {minA|mA}: too dim.",
        "fb.high": "More than {maxA|mA}: use a bigger resistance.",
        "fb.life": "Bright enough, but the pack runs out before {minHours|h}. Use a bigger resistor."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t3-broken-resistor-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-220",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "G5",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J6",
            "to": "bottom-minus-6"
          }
        ],
        "locked": ["B1", "R1", "D1", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "battery-weak",
        "ref": "B1",
        "kind": "value",
        "value": 3
      },
      "faultOptions": [
        {
          "id": "battery-weak",
          "text": "fault.weak",
          "misconception": null
        },
        {
          "id": "r1-big",
          "text": "fault.big",
          "misconception": null
        },
        {
          "id": "led-wearing",
          "text": "fault.led",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "D1",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "D1",
          "cost": 2
        }
      ],
      "par": {
        "measurementCost": 1
      },
      "diagnostics": [
        {
          "when": {
            "option": "r1-big"
          },
          "misconception": null,
          "feedback": "fb.big"
        },
        {
          "when": {
            "option": "led-wearing"
          },
          "misconception": null,
          "feedback": "fb.led"
        }
      ]
    },
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t3-led-014.json",
      "model": "circuit-dc",
      "prompt": "stage2.prompt",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "G5",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J6",
            "to": "bottom-minus-6"
          }
        ],
        "locked": ["B1", "D1", "W1", "W2"]
      },
      "tray": ["resistor-100", "resistor-220", "resistor-470"],
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.005,
          "max": 0.015,
          "unit": "A"
        },
        {
          "measure": "batteryLife",
          "at": "B1",
          "min": 200,
          "unit": "h"
        }
      ],
      "constraints": {
        "maxAddedParts": 1
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "D1"],
          "min": 250,
          "max": 500,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.005
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.015
          },
          "misconception": null,
          "feedback": "fb.high"
        },
        {
          "when": {
            "measure": "batteryLife",
            "at": "B1",
            "max": 200
          },
          "misconception": "battery-lasts-regardless",
          "feedback": "fb.life"
        }
      ]
    }
  ],
  "kit": ["battery-3xaa", "resistor-470", "led-red", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-hybrid-two-leds-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-hybrid-two-leds-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "series-voltage-sharing",
      "role": "target"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "goodA": 0.015152,
    "minA": 0.01,
    "maxA": 0.02
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Both LEDs are dark. Find the broken one, then fit a new LED so both glow at {minA|mA} to {maxA|mA}."
      },
      "standard": {
        "prompt": "R1 (330 Ω) and two red LEDs in series on {supply|V}: both are dark. Find the fault, then fit a new LED in D1's place."
      },
      "explain": "The full {supply|V} showed across D1, so D1 was the break. With a new LED in place, the two LEDs take 4 V, R1 gets 5 V, and 5 V ÷ 330 Ω = {goodA|mA} flows through all three parts.",
      "hints": [
        {
          "level": 1,
          "text": "One break darkens a whole series string. Where is the supply voltage?"
        },
        {
          "level": 2,
          "text": "The full supply appears across the break, and 0 V across each working part."
        },
        {
          "level": 3,
          "text": "Measure across D1. For the repair, the new LED's + leg must share a strip with R1's lower leg, and its − leg with D2's + leg."
        }
      ],
      "teach": {
        "ask": "Why does one broken LED darken the other?",
        "adultNote": "Series parts share one path, so a single break stops the current everywhere."
      },
      "strings": {
        "symptom": "Both LEDs are dark.",
        "fault.d1": "LED D1 is broken (open)",
        "fault.d2": "LED D2 is broken (open)",
        "fault.r1": "R1 is broken (open)",
        "fb.d2": "If D2 were broken, the {supply|V} would be across D2, not D1.",
        "fb.r1": "If R1 were broken, the {supply|V} would be across R1.",
        "stage2.prompt": "Found it. Fit a new red LED in D1's place so that both LEDs carry {minA|mA} to {maxA|mA}.",
        "fb.noCurrent": "No current flows. Is the new LED's + leg in column 5 (F to J), and its − leg in column 6, where D2 starts?"
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t3-two-led-diag.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-330",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "G5",
            "rotation": 0
          },
          {
            "ref": "D2",
            "part": "led-red",
            "at": "I6",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J7",
            "to": "bottom-minus-7"
          }
        ],
        "locked": ["B1", "R1", "D1", "D2", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "d1-open",
        "ref": "D1",
        "kind": "open"
      },
      "faultOptions": [
        {
          "id": "d1-open",
          "text": "fault.d1",
          "misconception": null
        },
        {
          "id": "d2-open",
          "text": "fault.d2",
          "misconception": null
        },
        {
          "id": "r1-open",
          "text": "fault.r1",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "D1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "D2",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        }
      ],
      "par": {
        "measurementCost": 1
      },
      "diagnostics": [
        {
          "when": {
            "option": "d2-open"
          },
          "misconception": null,
          "feedback": "fb.d2"
        },
        {
          "when": {
            "option": "r1-open"
          },
          "misconception": null,
          "feedback": "fb.r1"
        }
      ]
    },
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t3-replace-led-two.json",
      "model": "circuit-dc",
      "prompt": "stage2.prompt",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-330",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "D2",
            "part": "led-red",
            "at": "I6",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J7",
            "to": "bottom-minus-7"
          }
        ],
        "locked": ["B1", "R1", "D2", "W1", "W2"]
      },
      "tray": ["led-red"],
      "checks": [
        {
          "measure": "current",
          "at": "D2",
          "min": 0.01,
          "max": 0.02,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 1
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "current",
          "at": "D2",
          "min": 0.0151,
          "max": 0.0152,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D2",
            "max": 0.0001
          },
          "misconception": "led-works-either-way",
          "feedback": "fb.noCurrent"
        }
      ]
    }
  ],
  "kit": ["battery-9v", "resistor-330", "led-red", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-indicator-brief-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-indicator-brief-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "series-resistance",
      "role": "target"
    },
    {
      "id": "energy-and-battery-life",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "ledDrop": 2.0,
    "resistorV": 7.0,
    "minA": 0.003,
    "maxA": 0.005,
    "minR": 1400.0,
    "maxR": 2330.0,
    "goodR": 1470,
    "goodA": 0.0047619,
    "capacity": 500,
    "minHours": 100,
    "maxLifeA": 0.005,
    "goodH": 105.0,
    "budget": 2
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "A power light that must run {minHours|h} on a {supply|V} battery and still be seen ({minA|mA} to {maxA|mA}). No single resistor works; you have {budget} coins."
      },
      "standard": {
        "prompt": "Design brief: a red LED on a {supply|V}, {capacity|mAh} battery must carry {minA|mA} to {maxA|mA} and last at least {minHours|h}. Budget: {budget} coins."
      },
      "explain": "The red LED drops about {ledDrop|V}, leaving {supply|V} − {ledDrop|V} = {resistorV|V} for the resistance. The same current flows through every part in series, and I = V ÷ R, so for {minA|mA} to {maxA|mA}, and at most {maxLifeA|mA} so that {capacity|mAh} lasts {minHours|h} (capacity ÷ current), the resistance must be between {minR|ohm} and {maxR|ohm}. No single resistor in the tray is in that range, but resistances in series add: 1000 Ω + 470 Ω = {goodR|ohm}, which gives {goodA|mA}. That lasts about {goodH|h}.",
      "hints": [
        {
          "level": 1,
          "text": "Try each resistor alone: two are too small and one is far too big."
        },
        {
          "level": 2,
          "text": "Ohm's law: I = V ÷ R. Which voltage does the resistance actually get?"
        },
        {
          "level": 3,
          "text": "The resistance gets {supply|V} − {ledDrop|V} = {resistorV|V}. Divide that by the current you want, and check the battery life."
        }
      ],
      "teach": {
        "ask": "How can two resistors stand in for one you do not have?",
        "adultNote": "Series resistors add. Learners often try the 10 kΩ and give up because it is too dim; combining two smaller ones hits the window."
      },
      "strings": {
        "fb.none": "No current flows: the loop is not complete. The resistor must join the + side to the LED's + leg.",
        "fb.low": "The LED gets less than {minA|mA}, too dim. That resistance is too big: try a smaller one.",
        "fb.high": "The current is more than {maxA|mA}: too bright, and the battery would not last {minHours|h}. Add more resistance."
      }
    }
  },
  "stages": [
    {
      "mechanic": "design-brief",
      "schematicLayout": "layouts/elec-t3-budget-led-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "F12",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J13",
            "to": "bottom-minus-13"
          }
        ],
        "locked": ["B1", "D1", "W1"]
      },
      "tray": ["resistor-470", "resistor-1000", "resistor-10k"],
      "budget": 2,
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.003,
          "max": 0.005,
          "unit": "A"
        },
        {
          "measure": "batteryLife",
          "at": "B1",
          "min": 100,
          "unit": "h"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "cost": 2
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "D1"],
          "min": 1400.0,
          "max": 2333.0,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.003
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.005
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": ["battery-9v", "led-red", "resistor-1000", "resistor-470", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-lamp-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-lamp-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    { "id": "energy-and-battery-life", "role": "target" },
    { "id": "ohms-law", "role": "uses" },
    { "id": "ratings-and-margin", "role": "uses" }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "bulbR": 15,
    "capacity": 2000,
    "minA": 0.05,
    "maxLifeA": 0.06667,
    "minHours": 30,
    "minR": 52.5,
    "maxR": 75,
    "budget": 1,
    "goodA": 0.05422,
    "goodH": 36.89
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Make the little bulb shine, but not so hard that the batteries run flat in a day. You can spend {budget} coin."
      },
      "standard": {
        "prompt": "Design brief: a {bulbR|ohm} bulb on a {supply|V}, {capacity|mAh} battery pack must draw at least {minA|mA} to shine, and the batteries must last at least {minHours|h}. Budget: {budget} coin."
      },
      "explain": "With a resistor R in series, the current is {supply|V} ÷ ({bulbR|ohm} + R). To shine, the bulb needs at least {minA|mA}, so R can be at most {maxR|ohm}. To last {minHours|h} on {capacity|mAh}, the current must be at most {capacity|mAh} ÷ {minHours|h} = {maxLifeA|mA}, so R must be at least {minR|ohm}. A 68 Ω resistor gives {goodA|mA} and about {goodH|h}, for 1 coin. A 47 Ω resistor would make the bulb brighter, but the pack would last only about 27.6 h, and the resistor would run right at its 0.25 W rating.",
      "hints": [
        {
          "level": 1,
          "text": "A bulb connected straight to the batteries shines very brightly. What does that do to the battery life?"
        },
        {
          "level": 2,
          "text": "The resistor and the bulb are in series, so their resistances add and the same current flows through both."
        },
        {
          "level": 3,
          "text": "The current must be between {minA|mA} and {maxLifeA|mA}. Use I = V ÷ R with the total resistance."
        }
      ],
      "teach": {
        "ask": "Which lasts longer on the same batteries: a very bright bulb or a dim one?",
        "adultNote": "Learners often think battery life depends only on the battery. The current drawn matters just as much: a brighter bulb empties the same battery faster."
      },
      "strings": {
        "fb.dim": "The bulb gets less than {minA|mA} and hardly shines. Use a smaller resistor.",
        "fb.life": "The bulb shines, but at this current the batteries run out before {minHours|h}. A bigger resistor means a smaller current and a longer life."
      }
    }
  },
  "stages": [
    {
      "mechanic": "design-brief",
      "schematicLayout": "layouts/elec-t3-lamp-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          { "ref": "B1", "part": "battery-3xaa", "at": "rail-left", "rotation": 0 },
          { "ref": "L1", "part": "bulb-small", "at": "F12", "rotation": 0 }
        ],
        "wires": [{ "ref": "W1", "from": "J14", "to": "bottom-minus-14" }],
        "locked": ["B1", "L1", "W1"]
      },
      "tray": ["resistor-47", "resistor-68", "resistor-100", "resistor-220"],
      "budget": 1,
      "checks": [
        { "measure": "current", "at": "L1", "min": 0.05, "unit": "A" },
        { "measure": "batteryLife", "at": "B1", "min": 30, "unit": "h" }
      ],
      "par": { "cost": 1 },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "L1"],
          "min": 52.5,
          "max": 75,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": { "measure": "current", "at": "L1", "max": 0.05 },
          "misconception": null,
          "feedback": "fb.dim"
        },
        {
          "when": { "measure": "batteryLife", "at": "B1", "max": 30 },
          "misconception": "battery-lasts-regardless",
          "feedback": "fb.life"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-led-014.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-led-014",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    { "id": "ohms-law", "role": "target" },
    { "id": "series-voltage-sharing", "role": "target" },
    { "id": "ratings-and-margin", "role": "uses" }
  ],
  "template": "led-series-resistor",
  "variantOf": null,
  "params": { "supply": 9, "ledDrop": 2.0, "minA": 0.01, "maxA": 0.02, "predictR": 220 },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Make the red LED glow safely: {minA|mA} to {maxA|mA} from the {supply|V} battery."
      },
      "standard": {
        "prompt": "Light the red LED at {minA|mA} to {maxA|mA} from a {supply|V} battery."
      },
      "explain": "The LED drops about {ledDrop|V}, leaving {resistorV|V} across the resistor. I = {resistorV|V} ÷ R, so R must be between {minR|ohm} and {maxR|ohm}.",
      "hints": [
        {
          "level": 1,
          "text": "Too much current burns an LED out; too little and it barely glows."
        },
        {
          "level": 2,
          "text": "Ohm's law: V = I × R. Which voltage does the resistor actually get?"
        },
        {
          "level": 3,
          "text": "The resistor gets {supply|V} − {ledDrop|V} = {resistorV|V}. Divide that by the current you want."
        }
      ],
      "teach": {
        "ask": "Before you run it: which part decides how much current flows?",
        "adultNote": "Listen for 'the battery decides'. The battery fixes the voltage; the resistor decides the current."
      },
      "strings": {
        "predict.q": "With the {predictR|ohm} resistor, the LED current will be about…",
        "predict.right": "{predictA|mA}",
        "predict.wholeV": "{wrongA|mA}",
        "predict.order": "It depends which side of the LED the resistor goes",
        "fb.wholeV": "Did you use {supply|V} for the resistor? It only gets what the LED leaves: {resistorV|V}.",
        "fb.high": "The current is above the LED's {maxA|mA} limit. A bigger resistor lowers it.",
        "fb.none": "Little or no current: check the loop is closed and the LED faces the right way."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "model": "circuit-dc",
      "start": {
        "placed": [
          { "ref": "B1", "part": "battery-9v", "at": "rail-left", "rotation": 0 },
          { "ref": "D1", "part": "led-red", "at": "F12", "rotation": 0 }
        ],
        "wires": [{ "ref": "W1", "from": "J13", "to": "bottom-minus-13" }],
        "locked": ["B1"]
      },
      "tray": ["resistor-100", "resistor-220", "resistor-470", "resistor-820"],
      "predict": {
        "question": "predict.q",
        "options": [
          { "text": "predict.right", "misconception": null },
          { "text": "predict.wholeV", "misconception": "whole-voltage-on-one-part" },
          { "text": "predict.order", "misconception": "order-matters" }
        ],
        "answer": 0
      },
      "checks": [{ "measure": "current", "at": "D1", "min": 0.01, "max": 0.02, "unit": "A" }],
      "constraints": { "maxAddedParts": 2 },
      "par": { "addedParts": 1 },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "D1"],
          "min": 350,
          "max": 700,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": { "measure": "current", "at": "D1", "min": 0.00778, "max": 0.01 },
          "misconception": "whole-voltage-on-one-part",
          "feedback": "fb.wholeV"
        },
        {
          "when": { "measure": "current", "at": "D1", "min": 0.02 },
          "misconception": null,
          "feedback": "fb.high"
        },
        {
          "when": { "measure": "current", "at": "D1", "max": 0.00778 },
          "misconception": null,
          "feedback": "fb.none"
        }
      ],
      "schematicLayout": "layouts/elec-t3-led-014.json"
    }
  ],
  "kit": ["battery-9v", "led-red", "resistor-470", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-led-plus-r-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-led-plus-r-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "series-resistance",
      "role": "target"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "ledDrop": 2.0,
    "resistorV": 7.0,
    "minA": 0.013,
    "maxA": 0.02,
    "minR": 250,
    "maxR": 438.46,
    "goodR": 330,
    "goodA": 0.016279,
    "fixedR": 100,
    "minTotal": 350,
    "maxTotal": 538.46,
    "goodTotal": 430,
    "forgotA": 0.01228
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "R1 (100 Ω) is already in this LED's loop. Add one more resistor so the LED carries {minA|mA} to {maxA|mA}."
      },
      "standard": {
        "prompt": "R1 ({fixedR|ohm}) is already in series with the red LED. Add a resistor so that the LED carries {minA|mA} to {maxA|mA} from {supply|V}."
      },
      "explain": "The LED drops about {ledDrop|V}, so the two resistors share {resistorV|V}. Their resistances add: I = {resistorV|V} ÷ ({fixedR|ohm} + R). For {minA|mA} to {maxA|mA}, the total must be {minTotal|ohm} to {maxTotal|ohm}, so the new resistor must be {minR|ohm} to {maxR|ohm}. A {goodR|ohm} resistor makes {goodTotal|ohm} in all and gives {goodA|mA}.",
      "hints": [
        {
          "level": 1,
          "text": "R1 is already holding the current back. Does your new resistor need to do all the work?"
        },
        {
          "level": 2,
          "text": "Ohm's law: I = V ÷ R. Which voltage does the resistance actually get?"
        },
        {
          "level": 3,
          "text": "The resistors share {resistorV|V}. Work out the total resistance you need, then take off R1's {fixedR|ohm}."
        }
      ],
      "teach": {
        "ask": "If R1 is already 100 Ω, does the new resistor need the whole resistance?",
        "adultNote": "Series resistances add. A learner who ignores R1 picks 470 Ω and gets {forgotA|mA}, just too little; 330 Ω works because R1 makes up the rest."
      },
      "strings": {
        "fb.none": "No current flows: the loop is not complete. The resistor must join the + side to the LED's + leg.",
        "fb.low": "The LED gets less than {minA|mA} and glows too dimly. That resistance is too big: try a smaller one.",
        "fb.high": "The current is more than {maxA|mA}, over the LED's limit. A bigger resistance lowers it.",
        "fb.forgot": "The LED gets {forgotA|mA}, just under {minA|mA}. Did you choose a resistor for the whole job and forget R1? Its {fixedR|ohm} adds to yours."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t3-led-plus-r.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "F12",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-100",
            "at": "G13",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J16",
            "to": "bottom-minus-16"
          }
        ],
        "locked": ["B1", "D1", "R1", "W1"]
      },
      "tray": ["resistor-100", "resistor-220", "resistor-330", "resistor-470", "resistor-1000"],
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.013,
          "max": 0.02,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "D1"],
          "min": 250,
          "max": 438.4,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.0109,
            "max": 0.013
          },
          "misconception": null,
          "feedback": "fb.forgot"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.013
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.02
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": ["battery-9v", "led-red", "resistor-100", "resistor-330", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-led-short-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-led-short-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    { "id": "open-and-short-faults", "role": "target" },
    { "id": "ohms-law", "role": "uses" },
    { "id": "voltage-measurement", "role": "uses" }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "shortA": 0.019149,
    "r1": 470,
    "goodA": 0.014894
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The LED will not glow. Find out why with as few readings as you can."
      },
      "standard": {
        "prompt": "A {supply|V} battery, a {r1|ohm} resistor and an LED in series. The LED stays dark. Choose your measurements, then name the fault."
      },
      "explain": "Current is flowing, {shortA|mA}, yet the LED is dark. That only happens if the current is going round the LED instead of through it: D1 is shorted. A broken LED or resistor would stop all current, and a flat battery would give almost none. Voltages alone cannot tell the two cases apart: across D1 a short and an open R1 both read 0 V, and across R1 both read the full {supply|V}. Only the current shows the difference.",
      "hints": [
        { "level": 1, "text": "The LED is dark, but is anything else working?" },
        {
          "level": 2,
          "text": "A short is a path with no resistance. An open is a break. They have opposite effects on current."
        },
        {
          "level": 3,
          "text": "Voltage readings look the same for a shorted LED and an open resistor. Measure the current to tell them apart."
        }
      ],
      "teach": {
        "ask": "If the LED is dark, does that mean no electricity is flowing?",
        "adultNote": "Learners often equate 'not glowing' with 'no current'. A short lets current bypass a part, so it is dark even though current flows: here {shortA|mA}, a little more than the {goodA|mA} it drew when it worked."
      },
      "strings": {
        "symptom": "The LED stays dark.",
        "fault.d1Short": "The LED D1 is shorted (current goes round it)",
        "fault.d1Open": "The LED D1 is broken (open)",
        "fault.r1Open": "Resistor R1 is broken (open)",
        "fault.flat": "The battery is flat",
        "fb.d1Open": "A broken LED would stop all current, and the whole {supply|V} would be across D1. Is any current flowing?",
        "fb.r1Open": "A broken R1 would stop all current. Measure the current: is any flowing?",
        "fb.flat": "A flat battery would read close to 0 V and give almost no current."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t3-broken-resistor-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          { "ref": "B1", "part": "battery-9v", "at": "rail-left", "rotation": 0 },
          { "ref": "R1", "part": "resistor-470", "at": "E5", "rotation": 90 },
          { "ref": "D1", "part": "led-red", "at": "G5", "rotation": 0 }
        ],
        "wires": [
          { "ref": "W1", "from": "top-plus-5", "to": "A5" },
          { "ref": "W2", "from": "J6", "to": "bottom-minus-6" }
        ],
        "locked": ["B1", "R1", "D1", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": { "option": "d1-short", "ref": "D1", "kind": "short" },
      "faultOptions": [
        { "id": "d1-short", "text": "fault.d1Short", "misconception": null },
        { "id": "d1-open", "text": "fault.d1Open", "misconception": null },
        { "id": "r1-open", "text": "fault.r1Open", "misconception": null },
        { "id": "battery-flat", "text": "fault.flat", "misconception": null }
      ],
      "measurements": [
        { "measure": "voltage", "at": "R1", "cost": 1 },
        { "measure": "voltage", "at": "D1", "cost": 1 },
        { "measure": "voltage", "at": "B1", "cost": 1 },
        { "measure": "current", "at": "R1", "cost": 2 },
        { "measure": "current", "at": "D1", "cost": 2 }
      ],
      "par": { "measurementCost": 2 },
      "diagnostics": [
        { "when": { "option": "d1-open" }, "misconception": null, "feedback": "fb.d1Open" },
        { "when": { "option": "r1-open" }, "misconception": null, "feedback": "fb.r1Open" },
        { "when": { "option": "battery-flat" }, "misconception": null, "feedback": "fb.flat" }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-margin-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-margin-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "ratings-and-margin",
      "role": "target"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "ledDrop": 2.0,
    "resistorV": 7.0,
    "minA": 0.008,
    "maxA": 0.015,
    "minR": 467.0,
    "maxR": 875.0,
    "goodR": 470,
    "goodA": 0.014894
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The LED is rated for 20 mA, but a good design leaves room to spare. Keep it between {minA|mA} and {maxA|mA}."
      },
      "standard": {
        "prompt": "Light the red LED from the {supply|V} battery at {minA|mA} to {maxA|mA}: well inside its 20 mA rating."
      },
      "explain": "The red LED drops about {ledDrop|V}, leaving {supply|V} − {ledDrop|V} = {resistorV|V} for the resistance. The same current flows through every part in series, and I = V ÷ R, so for {minA|mA} to {maxA|mA} the resistance must be between {minR|ohm} and {maxR|ohm}. A {goodR|ohm} resistor gives {goodA|mA}. That is 75% of the LED's 20 mA rating, so a fresh battery or a slightly low resistor cannot push it past its limit.",
      "hints": [
        {
          "level": 1,
          "text": "Running a part right at its limit shortens its life. How far below 20 mA is this brief?"
        },
        {
          "level": 2,
          "text": "Ohm's law: I = V ÷ R. Which voltage does the resistance actually get?"
        },
        {
          "level": 3,
          "text": "The resistance gets {supply|V} − {ledDrop|V} = {resistorV|V}. Divide that by the current you want."
        }
      ],
      "teach": {
        "ask": "Why not run the LED at exactly 20 mA?",
        "adultNote": "Parts vary and batteries are a little high when fresh, so designers keep a margin. 15 mA is 75% of the rating, a common target."
      },
      "strings": {
        "fb.none": "No current flows: the loop is not complete. The resistor must join the + side to the LED's + leg.",
        "fb.low": "The LED gets less than {minA|mA} and glows too dimly. That resistance is too big: try a smaller one.",
        "fb.high": "The current is more than {maxA|mA}, more than this design allows. A bigger resistance lowers it."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t3-led-014.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "F12",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J13",
            "to": "bottom-minus-13"
          }
        ],
        "locked": ["B1", "D1", "W1"]
      },
      "tray": ["resistor-220", "resistor-330", "resistor-470", "resistor-1000"],
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.008,
          "max": 0.015,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "D1"],
          "min": 466.7,
          "max": 875.0,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.008
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.015
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": ["battery-9v", "led-red", "resistor-470", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-margin-brief-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-margin-brief-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "ratings-and-margin",
      "role": "target"
    },
    {
      "id": "energy-and-battery-life",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 6,
    "ledDrop": 2.0,
    "resistorV": 4.0,
    "minA": 0.008,
    "maxA": 0.015,
    "minR": 300.0,
    "maxR": 500.0,
    "goodR": 470,
    "goodA": 0.008511,
    "capacity": 2000,
    "minHours": 150,
    "maxLifeA": 0.01333,
    "goodH": 235.0,
    "budget": 1
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "A shed light on a {supply|V} pack: keep the LED well under its limit (at most {maxA|mA}), bright enough (at least {minA|mA}), and lasting {minHours|h}. You have {budget} coin."
      },
      "standard": {
        "prompt": "Design brief: red LED on a {supply|V}, {capacity|mAh} pack. It must carry {minA|mA} to {maxA|mA} (a margin under its 20 mA rating) and last at least {minHours|h}. Budget: {budget} coin."
      },
      "explain": "The red LED drops about {ledDrop|V}, leaving {supply|V} − {ledDrop|V} = {resistorV|V} for the resistance. The same current flows through every part in series, and I = V ÷ R, so for {minA|mA} to {maxA|mA}, and at most {maxLifeA|mA} so that {capacity|mAh} lasts {minHours|h} (capacity ÷ current), the resistance must be between {minR|ohm} and {maxR|ohm}. A {goodR|ohm} resistor gives {goodA|mA}. That lasts about {goodH|h}.",
      "hints": [
        {
          "level": 1,
          "text": "Three limits here: bright enough, inside the margin, and long enough. Which is the tightest?"
        },
        {
          "level": 2,
          "text": "Ohm's law: I = V ÷ R. Which voltage does the resistance actually get?"
        },
        {
          "level": 3,
          "text": "The resistance gets {supply|V} − {ledDrop|V} = {resistorV|V}. Divide that by the current you want, and check the battery life."
        }
      ],
      "teach": {
        "ask": "Which of the three limits decides the smallest resistor you may use?",
        "adultNote": "Here the battery-life limit (13.3 mA) is tighter than the 15 mA margin. Real designs often have one limit that matters most."
      },
      "strings": {
        "fb.none": "No current flows: the loop is not complete. The resistor must join the + side to the LED's + leg.",
        "fb.low": "The LED gets less than {minA|mA}, too dim. That resistance is too big: try a smaller one.",
        "fb.high": "The current is more than {maxA|mA}, more than this design allows. A bigger resistance lowers it.",
        "fb.life": "The LED is bright enough, but at this current the batteries run out before {minHours|h}. A bigger resistor means a smaller current and a longer life."
      }
    }
  },
  "stages": [
    {
      "mechanic": "design-brief",
      "schematicLayout": "layouts/elec-t3-led-014.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "F12",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J13",
            "to": "bottom-minus-13"
          }
        ],
        "locked": ["B1", "D1", "W1"]
      },
      "tray": ["resistor-100", "resistor-220", "resistor-470", "resistor-1000"],
      "budget": 1,
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.008,
          "max": 0.015,
          "unit": "A"
        },
        {
          "measure": "batteryLife",
          "at": "B1",
          "min": 150,
          "unit": "h"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "cost": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "D1"],
          "min": 300.0,
          "max": 500.0,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.008
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.015
          },
          "misconception": null,
          "feedback": "fb.high"
        },
        {
          "when": {
            "measure": "batteryLife",
            "at": "B1",
            "max": 150
          },
          "misconception": "battery-lasts-regardless",
          "feedback": "fb.life"
        }
      ]
    }
  ],
  "kit": ["battery-4xaa", "led-red", "resistor-470", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-nightlight-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-nightlight-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    { "id": "energy-and-battery-life", "role": "target" },
    { "id": "ohms-law", "role": "uses" },
    { "id": "ratings-and-margin", "role": "uses" }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 3,
    "ledDrop": 2.0,
    "resistorV": 1,
    "capacity": 1000,
    "minA": 0.005,
    "maxA": 0.02,
    "minHours": 80,
    "maxLifeA": 0.0125,
    "minR": 80,
    "maxR": 200,
    "budget": 2
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Design a night-light! Make the red LED glow for at least {minHours|h} on the two AAA batteries, and spend no more than {budget} coins."
      },
      "standard": {
        "prompt": "Design brief: run the red LED at {minA|mA} to {maxA|mA} from a {supply|V}, {capacity|mAh} battery pack for at least {minHours|h}. Budget: {budget} coins."
      },
      "explain": "The LED drops about {ledDrop|V}, leaving {resistorV|V} for the resistor. To glow, the LED needs at least {minA|mA}, so R can be at most {maxR|ohm}. To last {minHours|h} on {capacity|mAh}, the current must stay at or below {capacity|mAh} ÷ {minHours|h} = {maxLifeA|mA}, so R must be at least {minR|ohm}. One 100 Ω resistor gives 10 mA and about 100 h, for 1 coin.",
      "hints": [
        {
          "level": 1,
          "text": "Two things limit you: how brightly the LED glows and how long the batteries last."
        },
        {
          "level": 2,
          "text": "Battery life ≈ capacity ÷ current. A smaller current makes the batteries last longer."
        },
        {
          "level": 3,
          "text": "To last {minHours|h}, the current can be at most {maxLifeA|mA}. Use Ohm's law with the {resistorV|V} the resistor gets."
        }
      ],
      "teach": {
        "ask": "What do you think happens to the battery life if more current flows?",
        "adultNote": "Listen for 'the battery lasts the same either way'. Capacity in mAh is a fixed amount of charge: double the current and it runs out in half the time."
      },
      "strings": {
        "fb.high": "The LED current is above its {maxA|mA} limit. Add more resistance.",
        "fb.life": "The LED glows, but at this current the batteries run out before {minHours|h}. More resistance means less current and a longer life.",
        "fb.dim": "Below {minA|mA} the LED barely glows. Use less resistance.",
        "fb.none": "No current flows: the loop is not complete. The resistor must join the + side to the LED's + leg."
      }
    }
  },
  "stages": [
    {
      "mechanic": "design-brief",
      "schematicLayout": "layouts/elec-t3-led-014.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          { "ref": "B1", "part": "battery-2xaaa", "at": "rail-left", "rotation": 0 },
          { "ref": "D1", "part": "led-red", "at": "F12", "rotation": 0 }
        ],
        "wires": [{ "ref": "W1", "from": "J13", "to": "bottom-minus-13" }],
        "locked": ["B1", "D1", "W1"]
      },
      "tray": ["resistor-47", "resistor-68", "resistor-100", "resistor-220"],
      "budget": 2,
      "checks": [
        { "measure": "current", "at": "D1", "min": 0.005, "max": 0.02, "unit": "A" },
        { "measure": "batteryLife", "at": "B1", "min": 80, "unit": "h" }
      ],
      "par": { "cost": 1 },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "D1"],
          "min": 80,
          "max": 200,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": { "measure": "current", "at": "D1", "max": 0.0001 },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": { "measure": "current", "at": "D1", "min": 0.02 },
          "misconception": null,
          "feedback": "fb.high"
        },
        {
          "when": { "measure": "batteryLife", "at": "B1", "max": 80 },
          "misconception": "battery-lasts-regardless",
          "feedback": "fb.life"
        },
        {
          "when": { "measure": "current", "at": "D1", "max": 0.005 },
          "misconception": null,
          "feedback": "fb.dim"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-nightlight-002.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-nightlight-002",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    { "id": "energy-and-battery-life", "role": "target" },
    { "id": "ohms-law", "role": "uses" }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "ledDrop": 2.0,
    "resistorV": 2.5,
    "capacity": 2000,
    "minA": 0.005,
    "maxA": 0.02,
    "minHours": 150,
    "maxLifeA": 0.013333,
    "minR": 187.5,
    "maxR": 500,
    "budget": 2,
    "goodA": 0.011364,
    "goodH": 176
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Make a night-light that glows for at least {minHours|h} on the big battery pack, using no more than {budget} coins of resistors."
      },
      "standard": {
        "prompt": "Design brief: run the red LED at {minA|mA} to {maxA|mA} from a {supply|V}, {capacity|mAh} battery pack for at least {minHours|h}. Budget: {budget} coins."
      },
      "explain": "The LED drops about {ledDrop|V}, leaving {resistorV|V} for the resistor. To last {minHours|h} on {capacity|mAh}, the current must be at most {capacity|mAh} ÷ {minHours|h} = {maxLifeA|mA}, so R must be at least {minR|ohm}. To glow, the LED needs at least {minA|mA}, so R can be at most {maxR|ohm}. A single 220 Ω resistor gives {goodA|mA} and about {goodH|h}, for 1 coin.",
      "hints": [
        {
          "level": 1,
          "text": "Two limits again: how bright the LED is and how long the batteries last."
        },
        {
          "level": 2,
          "text": "Battery life ≈ capacity ÷ current. Less current means a longer life."
        },
        {
          "level": 3,
          "text": "To last {minHours|h}, the current can be at most {maxLifeA|mA}. The resistor gets {resistorV|V}, so use Ohm's law to find its size."
        }
      ],
      "teach": {
        "ask": "A bigger battery pack lasts longer. What else could make a night-light last longer?",
        "adultNote": "Listen for 'use less electricity'. Capacity is a fixed amount of charge, so a smaller current makes it last longer: that is the idea behind a bigger resistor."
      },
      "strings": {
        "fb.high": "The LED current is above its {maxA|mA} limit. Add more resistance.",
        "fb.life": "The LED glows, but at this current the batteries run out before {minHours|h}. A smaller current makes them last longer.",
        "fb.dim": "Below {minA|mA} the LED barely glows. Use less resistance.",
        "fb.none": "No current flows: the loop is not complete. The resistor must join the + side to the LED's + leg."
      }
    }
  },
  "stages": [
    {
      "mechanic": "design-brief",
      "schematicLayout": "layouts/elec-t3-led-014.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          { "ref": "B1", "part": "battery-3xaa", "at": "rail-left", "rotation": 0 },
          { "ref": "D1", "part": "led-red", "at": "F12", "rotation": 0 }
        ],
        "wires": [{ "ref": "W1", "from": "J13", "to": "bottom-minus-13" }],
        "locked": ["B1", "D1", "W1"]
      },
      "tray": ["resistor-68", "resistor-100", "resistor-220", "resistor-470", "resistor-1000"],
      "budget": 2,
      "checks": [
        { "measure": "current", "at": "D1", "min": 0.005, "max": 0.02, "unit": "A" },
        { "measure": "batteryLife", "at": "B1", "min": 150, "unit": "h" }
      ],
      "par": { "cost": 1 },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "D1"],
          "min": 187.5,
          "max": 500,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": { "measure": "current", "at": "D1", "max": 0.0001 },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": { "measure": "current", "at": "D1", "min": 0.02 },
          "misconception": null,
          "feedback": "fb.high"
        },
        {
          "when": { "measure": "batteryLife", "at": "B1", "max": 150 },
          "misconception": "battery-lasts-regardless",
          "feedback": "fb.life"
        },
        {
          "when": { "measure": "current", "at": "D1", "max": 0.005 },
          "misconception": null,
          "feedback": "fb.dim"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-ohms-part-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-ohms-part-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "ohms-law",
      "role": "target"
    },
    {
      "id": "series-voltage-sharing",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 6,
    "ledDrop": 2.0,
    "resistorV": 4.0,
    "minA": 0.01,
    "maxA": 0.02,
    "minR": 200.0,
    "maxR": 400.0,
    "goodR": 220,
    "goodA": 0.018182,
    "trapLowA": 0.006667
  },
  "representation": "both",
  "opener": "part-built",
  "text": {
    "en": {
      "junior": {
        "prompt": "The wires are in. Choose the resistor that lets the red LED glow safely, {minA|mA} to {maxA|mA}, and put it in the gap."
      },
      "standard": {
        "prompt": "Part-built: the LED and wires are in place. Choose and fit the resistor so that the LED carries {minA|mA} to {maxA|mA} from the {supply|V} pack."
      },
      "explain": "The red LED drops about {ledDrop|V}, leaving {supply|V} − {ledDrop|V} = {resistorV|V} for the resistance. The same current flows through every part in series, and I = V ÷ R, so for {minA|mA} to {maxA|mA} the resistance must be between {minR|ohm} and {maxR|ohm}. A {goodR|ohm} resistor gives {goodA|mA}.",
      "hints": [
        {
          "level": 1,
          "text": "The LED takes {ledDrop|V}. How much of the {supply|V} is left for the resistor?"
        },
        {
          "level": 2,
          "text": "Ohm's law: I = V ÷ R. Which voltage does the resistance actually get?"
        },
        {
          "level": 3,
          "text": "The resistance gets {supply|V} − {ledDrop|V} = {resistorV|V}. Divide that by the current you want."
        }
      ],
      "teach": {
        "ask": "What would go wrong if you divided the whole {supply|V} by the current you want?",
        "adultNote": "Listen for the subtraction: the resistor gets {supply|V} − {ledDrop|V}. Using the whole supply picks a resistor that is too big and a dim LED."
      },
      "strings": {
        "fb.none": "No current flows: the loop is not complete. The resistor must join the + side to the LED's + leg.",
        "fb.low": "The LED gets less than {minA|mA} and glows too dimly. That resistance is too big: try a smaller one.",
        "fb.high": "The current is more than {maxA|mA}, over the LED's limit. A bigger resistance lowers it.",
        "fb.wholeV": "Did you work out the resistor from the whole {supply|V}? It only gets what the LED leaves: {resistorV|V}. So the current is below {minA|mA}."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t3-led-014.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "F12",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J13",
            "to": "bottom-minus-13"
          },
          {
            "ref": "W2",
            "from": "top-plus-12",
            "to": "A12"
          }
        ],
        "locked": ["B1", "D1", "W1", "W2"]
      },
      "tray": ["resistor-100", "resistor-220", "resistor-470", "resistor-1000"],
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.01,
          "max": 0.02,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 1
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "D1"],
          "min": 200.0,
          "max": 400.0,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.006667,
            "max": 0.01
          },
          "misconception": "whole-voltage-on-one-part",
          "feedback": "fb.wholeV"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.01
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.02
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": ["battery-4xaa", "led-red", "resistor-220", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-ohms-worked-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-ohms-worked-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "ohms-law",
      "role": "target"
    },
    {
      "id": "series-voltage-sharing",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 6,
    "ledDrop": 2,
    "resistorV": 4,
    "r1": 220,
    "goodA": 0.01818,
    "wrongA": 0.02727,
    "minA": 0.01,
    "maxA": 0.02
  },
  "representation": "both",
  "opener": "worked",
  "text": {
    "en": {
      "junior": {
        "prompt": "Here is an LED circuit that works. Follow the steps to see how much current flows, then press Run."
      },
      "standard": {
        "prompt": "A worked example: a {supply|V} pack, a {r1|ohm} resistor and a red LED. Follow the steps to find the current, then press Run."
      },
      "explain": "The LED takes about {ledDrop|V} whatever the current, so the resistor gets the rest: {supply|V} − {ledDrop|V} = {resistorV|V}. Ohm's law gives I = V ÷ R = {resistorV|V} ÷ {r1|ohm} = {goodA|mA}, and in series that same current flows through the LED. Using the whole {supply|V} would give {wrongA|mA}, which is wrong: the resistor never gets the LED's share.",
      "hints": [
        {
          "level": 1,
          "text": "Which part limits the current, and what voltage does it actually get?"
        },
        {
          "level": 2,
          "text": "Ohm's law: I = V ÷ R, using the voltage across the resistor only."
        },
        {
          "level": 3,
          "text": "The resistor gets {supply|V} − {ledDrop|V} = {resistorV|V}. Divide by {r1|ohm}."
        }
      ],
      "teach": {
        "ask": "Before you run it: which voltage do we divide by the resistance?",
        "adultNote": "Listen for 'the battery voltage'. The resistor only gets what the LED leaves, so the LED's drop comes off first."
      },
      "strings": {
        "predict.q": "The current through the LED will be about…",
        "predict.right": "{goodA|mA}",
        "predict.wholeV": "{wrongA|mA}",
        "predict.order": "It depends which side of the LED the resistor goes",
        "fb.off": "No current: the switch is open, so the loop is broken. Close it and run again."
      },
      "steps": [
        "The LED takes about {ledDrop|V} of the pack's {supply|V}, whatever the current. That is how an LED behaves.",
        "The rest is left across the resistor: {supply|V} − {ledDrop|V} = {resistorV|V}. Voltages round a series loop add up to the supply.",
        "Ohm's law gives the resistor's current: I = V ÷ R = {resistorV|V} ÷ {r1|ohm} = {goodA|mA}.",
        "In a series loop the same current flows through every part, so the LED carries {goodA|mA} too: under its {maxA|mA} limit.",
        "Press Run and check the meter. Then flip the switch open and run again: no loop, no current."
      ]
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t3-ohms-worked-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "C3",
            "rotation": 0,
            "state": "closed"
          },
          {
            "ref": "R1",
            "part": "resistor-220",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "G5",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-3",
            "to": "A3"
          },
          {
            "ref": "W2",
            "from": "J6",
            "to": "bottom-minus-6"
          }
        ],
        "locked": ["B1", "S1", "R1", "D1", "W1", "W2"]
      },
      "tray": [],
      "predict": {
        "question": "predict.q",
        "options": [
          {
            "text": "predict.right",
            "misconception": null
          },
          {
            "text": "predict.wholeV",
            "misconception": "whole-voltage-on-one-part"
          },
          {
            "text": "predict.order",
            "misconception": "order-matters"
          }
        ],
        "answer": 0
      },
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.01,
          "max": 0.02,
          "unit": "A"
        }
      ],
      "par": {
        "addedParts": 0
      },
      "accepted": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.0181,
          "max": 0.0182,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.01
          },
          "misconception": null,
          "feedback": "fb.off"
        }
      ]
    }
  ],
  "kit": ["battery-4xaa", "switch-slide", "resistor-220", "led-red", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-one-cell-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-one-cell-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "series-voltage-sharing",
      "role": "target"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "cellV": 1.5,
    "ledDrop": 2,
    "r1": 100,
    "goodV": 3,
    "goodA": 0.01,
    "minA": 0.005,
    "maxA": 0.015,
    "highA": 0.025
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Choose a battery for this LED and its {r1|ohm} resistor so that the LED glows at {minA|mA} to {maxA|mA}."
      },
      "standard": {
        "prompt": "Fit a battery so that D1 carries {minA|mA} to {maxA|mA} through R1 ({r1|ohm})."
      },
      "explain": "The LED needs about {ledDrop|V} before any current flows at all. A single {cellV|V} cell is below that, so it cannot light the LED, however small the resistor. Two cells give {goodV|V}: the LED takes {ledDrop|V}, R1 gets 1 V, and I = 1 V ÷ {r1|ohm} = {goodA|mA}. Three cells (4.5 V) would push {highA|mA}, too much.",
      "hints": [
        {
          "level": 1,
          "text": "Which battery can push past the LED's own drop?"
        },
        {
          "level": 2,
          "text": "The LED takes about {ledDrop|V} first; only the rest drives current through R1."
        },
        {
          "level": 3,
          "text": "For each battery, take off {ledDrop|V}, then divide by {r1|ohm}."
        }
      ],
      "teach": {
        "ask": "Why can't one 1.5 V cell light an LED, even with no resistor?",
        "adultNote": "An LED needs about 2 V across it before it conducts. Below that, almost no current flows. This is a forward voltage, not a resistance problem."
      },
      "strings": {
        "predict.q": "With a single {cellV|V} cell, the LED will…",
        "predict.right": "Stay dark: {cellV|V} is less than the {ledDrop|V} it needs",
        "predict.dim": "Glow dimly",
        "predict.normal": "Glow normally: any battery lights an LED",
        "fb.dark": "The LED stays dark: this battery cannot even cover the LED's {ledDrop|V} drop, so no current flows. Choose a bigger battery.",
        "fb.high": "The LED carries more than {maxA|mA}. That battery pushes too hard for R1: choose a smaller one."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t3-weak-battery-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "R1",
            "part": "resistor-100",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "G5",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J6",
            "to": "bottom-minus-6"
          }
        ],
        "locked": ["R1", "D1", "W1", "W2"]
      },
      "tray": ["battery-1xaa", "battery-2xaaa", "battery-3xaa"],
      "predict": {
        "question": "predict.q",
        "options": [
          {
            "text": "predict.right",
            "misconception": null
          },
          {
            "text": "predict.dim",
            "misconception": null
          },
          {
            "text": "predict.normal",
            "misconception": null
          }
        ],
        "answer": 0
      },
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.005,
          "max": 0.015,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 1
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.01,
          "max": 0.01,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.dark"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.015
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": ["battery-2xaaa", "resistor-100", "led-red", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-one-dark-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-one-dark-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "series-voltage-sharing",
      "role": "target"
    },
    {
      "id": "ratings-and-margin",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "ledDrop": 2,
    "faultA": 0.021212,
    "goodA": 0.015152,
    "maxA": 0.02,
    "r1": 330
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "LED D1 is dark. Find out why with as few readings as you can."
      },
      "standard": {
        "prompt": "R1 ({r1|ohm}) and two red LEDs in series on a {supply|V} battery: D1 is dark. Choose your readings, then name the fault."
      },
      "explain": "D2 still has its {ledDrop|V} across it, so current is flowing: the loop is not broken. The same current passes D1's place, yet D1 is dark, so it must be going round D1: something is joining its legs, a short (a meter across D1 would read 0 V). With D1 bypassed, R1 gets 7 V instead of 5 V and the current rises to {faultA|mA}, over D2's {maxA|mA} limit. A short does not just darken one part; it can overload the others.",
      "hints": [
        {
          "level": 1,
          "text": "Is D1 dark because nothing flows, or because the current goes round it?"
        },
        {
          "level": 2,
          "text": "If D2 still has its 2 V, current is flowing."
        },
        {
          "level": 3,
          "text": "Measure across D2."
        }
      ],
      "teach": {
        "ask": "Why might a short across one LED harm the other one?",
        "adultNote": "With D1 bypassed, the loop has less to share the 9 V, so the current goes up (from 15.2 mA to 21.2 mA here), past D2's rating."
      },
      "strings": {
        "fault.short": "Something is joining D1's legs (D1 is shorted)",
        "fault.open": "D1 is broken (open)",
        "fault.r1": "R1 is broken (open)",
        "fault.flat": "The battery is flat",
        "fb.open": "If D1 were open, no current would flow and D2 would be dark too, with 0 V across it.",
        "fb.r1": "With R1 open, no current would flow and both LEDs would read 0 V.",
        "fb.flat": "A flat battery could not light D2 or put 2 V across it.",
        "symptom": "LED D1 is dark."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t3-two-led-diag.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-330",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "G5",
            "rotation": 0
          },
          {
            "ref": "D2",
            "part": "led-red",
            "at": "I6",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J7",
            "to": "bottom-minus-7"
          }
        ],
        "locked": ["B1", "R1", "D1", "D2", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "d1-short",
        "ref": "D1",
        "kind": "short"
      },
      "faultOptions": [
        {
          "id": "d1-short",
          "text": "fault.short",
          "misconception": null
        },
        {
          "id": "d1-open",
          "text": "fault.open",
          "misconception": null
        },
        {
          "id": "r1-open",
          "text": "fault.r1",
          "misconception": null
        },
        {
          "id": "battery-flat",
          "text": "fault.flat",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "D1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "D2",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "D2",
          "cost": 2
        }
      ],
      "par": {
        "measurementCost": 1
      },
      "diagnostics": [
        {
          "when": {
            "option": "d1-open"
          },
          "misconception": null,
          "feedback": "fb.open"
        },
        {
          "when": {
            "option": "r1-open"
          },
          "misconception": null,
          "feedback": "fb.r1"
        },
        {
          "when": {
            "option": "battery-flat"
          },
          "misconception": null,
          "feedback": "fb.flat"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-parallel-leds-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-parallel-leds-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "ohms-law",
      "role": "target"
    },
    {
      "id": "parallel-branches",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "redDrop": 2,
    "ledDrop": 2.1,
    "resistorV": 6.9,
    "minA": 0.01,
    "maxA": 0.02,
    "minR": 345,
    "maxR": 690,
    "goodR": 470,
    "goodA": 0.01468
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The red LED already works. Add a resistor so the green LED in its own branch glows too: {minA|mA} to {maxA|mA}."
      },
      "standard": {
        "prompt": "D1 (red) is already lit through R1. Give the green LED, D2, its own resistor so that it carries {minA|mA} to {maxA|mA} from {supply|V}."
      },
      "explain": "D2's branch is joined straight across the battery, so it gets the whole {supply|V} whatever D1's branch does. The green LED drops about {ledDrop|V}, leaving {resistorV|V} for its resistor: for {minA|mA} to {maxA|mA}, R must be {minR|ohm} to {maxR|ohm}. A {goodR|ohm} resistor gives {goodA|mA}. D1 keeps its own current.",
      "hints": [
        {
          "level": 1,
          "text": "D1's branch has its own path. Does D2's branch care what D1 does?"
        },
        {
          "level": 2,
          "text": "Each branch gets the full battery voltage. Then use I = V ÷ R for D2's branch alone."
        },
        {
          "level": 3,
          "text": "D2's resistor gets {supply|V} − {ledDrop|V} = {resistorV|V}. Divide that by the current you want."
        }
      ],
      "teach": {
        "ask": "When D2's branch is added, does D1 get dimmer?",
        "adultNote": "Listen for 'they share the battery'. Each branch is across the battery on its own, so D1 is unchanged; the battery supplies both currents."
      },
      "strings": {
        "predict.q": "Once D2 lights, the current through D1 will…",
        "predict.right": "Stay the same: each branch has its own path",
        "predict.halve": "Halve: the two LEDs share the battery",
        "fb.none": "D2 gets no current: its branch is not complete. Join the + side to D2's + leg through a resistor.",
        "fb.low": "D2 gets less than {minA|mA}: that resistance is too big.",
        "fb.high": "D2 carries more than {maxA|mA}, over its limit: use a bigger resistance."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t3-parallel-leds.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-470",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "G5",
            "rotation": 0
          },
          {
            "ref": "D2",
            "part": "led-green",
            "at": "F15",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J6",
            "to": "bottom-minus-6"
          },
          {
            "ref": "W3",
            "from": "J16",
            "to": "bottom-minus-16"
          }
        ],
        "locked": ["B1", "R1", "D1", "D2", "W1", "W2", "W3"]
      },
      "tray": ["resistor-100", "resistor-220", "resistor-470", "resistor-1000"],
      "predict": {
        "question": "predict.q",
        "options": [
          {
            "text": "predict.right",
            "misconception": null
          },
          {
            "text": "predict.halve",
            "misconception": "parallel-branches-compete"
          }
        ],
        "answer": 0
      },
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.01,
          "unit": "A"
        },
        {
          "measure": "current",
          "at": "D2",
          "min": 0.01,
          "max": 0.02,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "current",
          "at": "D2",
          "min": 0.0146,
          "max": 0.0147,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D2",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "current",
            "at": "D2",
            "max": 0.01
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "D2",
            "min": 0.02
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": ["battery-9v", "resistor-470", "led-red", "led-green", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-red-3v-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-red-3v-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "ohms-law",
      "role": "target"
    },
    {
      "id": "series-voltage-sharing",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 3,
    "ledDrop": 2.0,
    "resistorV": 1.0,
    "minA": 0.005,
    "maxA": 0.015,
    "minR": 66.7,
    "maxR": 200.0,
    "goodR": 100,
    "goodA": 0.01
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "A tiny {supply|V} pack and a red LED: find the resistor that makes it glow at {minA|mA} to {maxA|mA}."
      },
      "standard": {
        "prompt": "Light the red LED at {minA|mA} to {maxA|mA} from a {supply|V} pack."
      },
      "explain": "The red LED drops about {ledDrop|V}, leaving {supply|V} − {ledDrop|V} = {resistorV|V} for the resistance. The same current flows through every part in series, and I = V ÷ R, so for {minA|mA} to {maxA|mA} the resistance must be between {minR|ohm} and {maxR|ohm}. A {goodR|ohm} resistor gives {goodA|mA}.",
      "hints": [
        {
          "level": 1,
          "text": "With only {supply|V}, the LED takes most of it. What is left?"
        },
        {
          "level": 2,
          "text": "Ohm's law: I = V ÷ R. Which voltage does the resistance actually get?"
        },
        {
          "level": 3,
          "text": "The resistance gets {supply|V} − {ledDrop|V} = {resistorV|V}. Divide that by the current you want."
        }
      ],
      "teach": {
        "ask": "Why do small batteries need small resistors?",
        "adultNote": "With 3 V, only 1 V is left after the LED, so a small resistance already limits the current. The right value depends on the voltage left, not on the battery alone."
      },
      "strings": {
        "fb.none": "No current flows: the loop is not complete. The resistor must join the + side to the LED's + leg.",
        "fb.low": "The LED gets less than {minA|mA} and glows too dimly. That resistance is too big: try a smaller one.",
        "fb.high": "The current is more than {maxA|mA}, more than this design allows. A bigger resistance lowers it."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t3-led-014.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-2xaaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "F12",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J13",
            "to": "bottom-minus-13"
          }
        ],
        "locked": ["B1", "D1", "W1"]
      },
      "tray": ["resistor-47", "resistor-100", "resistor-330", "resistor-1000"],
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.005,
          "max": 0.015,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "D1"],
          "min": 66.67,
          "max": 200.0,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.005
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.015
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": ["battery-2xaaa", "led-red", "resistor-100", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-red-6v-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-red-6v-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "ohms-law",
      "role": "target"
    },
    {
      "id": "ratings-and-margin",
      "role": "uses"
    }
  ],
  "template": "led-margin",
  "variantOf": null,
  "params": {
    "supply": 6,
    "ledDrop": 2.0,
    "minA": 0.008,
    "maxA": 0.015,
    "goodR": 330
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Light up a doorbell button with the red LED: {minA|mA} to {maxA|mA} from the {supply|V} battery."
      },
      "standard": {
        "prompt": "Light the red LED at {minA|mA} to {maxA|mA} from a {supply|V} battery."
      },
      "explain": "The red LED drops about {ledDrop|V}, leaving {supply|V} − {ledDrop|V} = {resistorV|V} for the resistance. The same current flows through every part in series, and I = V ÷ R, so for {minA|mA} to {maxA|mA} the resistance must be between {minR|ohm} and {maxR|ohm}. A {goodR|ohm} resistor gives {goodA|mA}.",
      "hints": [
        {
          "level": 1,
          "text": "Work out what the resistor gets first."
        },
        {
          "level": 2,
          "text": "Ohm's law: I = V ÷ R. Which voltage does the resistance actually get?"
        },
        {
          "level": 3,
          "text": "The resistance gets {supply|V} − {ledDrop|V} = {resistorV|V}. Divide that by the current you want."
        }
      ],
      "teach": {
        "ask": "Which resistor would you try first, and why?",
        "adultNote": "Estimating first ({resistorV|V} ÷ about 10 mA) turns trial and error into a check. Encourage a guess before every Run."
      },
      "strings": {
        "fb.none": "No current flows: the loop is not complete. The resistor must join the + side to the LED's + leg.",
        "fb.low": "The LED gets less than {minA|mA} and glows too dimly. That resistance is too big: try a smaller one.",
        "fb.high": "The current is more than {maxA|mA}, more than this design allows. A bigger resistance lowers it.",
        "fb.wholeV": "Did you work out the resistor from the whole {supply|V}? It only gets what the LED leaves: {resistorV|V}. So the current is below {minA|mA}."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t3-led-014.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "F12",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J13",
            "to": "bottom-minus-13"
          }
        ],
        "locked": ["B1", "D1", "W1"]
      },
      "tray": ["resistor-68", "resistor-100", "resistor-220", "resistor-330"],
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.008,
          "max": 0.015,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "D1"],
          "min": 266.7,
          "max": 500.0,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.005333,
            "max": 0.008
          },
          "misconception": "whole-voltage-on-one-part",
          "feedback": "fb.wholeV"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.008
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.015
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": ["battery-4xaa", "led-red", "resistor-330", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-red-green-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-red-green-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "series-voltage-sharing",
      "role": "target"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 6,
    "ledDrop": 2.0,
    "resistorV": 1.9,
    "minA": 0.005,
    "maxA": 0.015,
    "minR": 127.0,
    "maxR": 380.0,
    "goodR": 220,
    "goodA": 0.0086364,
    "chainDrop": 4.1,
    "greenDrop": 2.1
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "A red LED and a green LED share one path on a {supply|V} pack. Fit a resistor so both glow: {minA|mA} to {maxA|mA}."
      },
      "standard": {
        "prompt": "A red ({ledDrop|V}) and a green LED in series on a {supply|V} pack. Choose the resistor for {minA|mA} to {maxA|mA}."
      },
      "explain": "The red LED drops about {ledDrop|V} and the green one about {greenDrop|V}, {chainDrop|V} in all, leaving {supply|V} − {chainDrop|V} = {resistorV|V} for the resistor. The same current flows through all three parts, so I = {resistorV|V} ÷ R. For {minA|mA} to {maxA|mA}, R must be between {minR|ohm} and {maxR|ohm}: a {goodR|ohm} resistor gives {goodA|mA}.",
      "hints": [
        {
          "level": 1,
          "text": "Each LED takes its own drop. Add them up first."
        },
        {
          "level": 2,
          "text": "Ohm's law: I = V ÷ R. Which voltage does the resistance actually get?"
        },
        {
          "level": 3,
          "text": "The resistor gets {supply|V} − {chainDrop|V} = {resistorV|V}. Divide that by the current you want."
        }
      ],
      "teach": {
        "ask": "Do two different LEDs in series carry different currents?",
        "adultNote": "No: one path, one current. Only their voltage shares differ (2 V for red, 2.1 V for green)."
      },
      "strings": {
        "fb.none": "No current flows: the loop is not complete. The resistor must join the + side to the LED's + leg.",
        "fb.low": "The LED gets less than {minA|mA} and glows too dimly. That resistance is too big: try a smaller one.",
        "fb.high": "The current is more than {maxA|mA}, more than this design allows. A bigger resistance lowers it."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t3-two-leds-gap.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "F12",
            "rotation": 0
          },
          {
            "ref": "D2",
            "part": "led-green",
            "at": "G13",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J14",
            "to": "bottom-minus-14"
          }
        ],
        "locked": ["B1", "D1", "D2", "W1"]
      },
      "tray": ["resistor-47", "resistor-100", "resistor-220", "resistor-1000"],
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.005,
          "max": 0.015,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "D1"],
          "min": 126.7,
          "max": 380.0,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.005
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.015
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": ["battery-4xaa", "led-red", "led-green", "resistor-220", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-series-r-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-series-r-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "series-resistance",
      "role": "target"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "ledDrop": 2.0,
    "resistorV": 7.0,
    "minA": 0.01,
    "maxA": 0.015,
    "minR": 467.0,
    "maxR": 700.0,
    "goodR": 550,
    "goodA": 0.012727
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "No single resistor in the tray is right for this LED. Use two to make it glow at {minA|mA} to {maxA|mA}."
      },
      "standard": {
        "prompt": "Light the red LED at {minA|mA} to {maxA|mA} from the {supply|V} battery. No single resistor in the tray works on its own."
      },
      "explain": "The red LED drops about {ledDrop|V}, leaving {supply|V} − {ledDrop|V} = {resistorV|V} for the resistance. The same current flows through every part in series, and I = V ÷ R, so for {minA|mA} to {maxA|mA} the resistance must be between {minR|ohm} and {maxR|ohm}. No single resistor in the tray is in that range, but resistances in series add: 220 Ω + 330 Ω = {goodR|ohm}, which gives {goodA|mA}.",
      "hints": [
        {
          "level": 1,
          "text": "Try each resistor alone first. Then think about joining two."
        },
        {
          "level": 2,
          "text": "Ohm's law: I = V ÷ R. Which voltage does the resistance actually get?"
        },
        {
          "level": 3,
          "text": "The resistance gets {supply|V} − {ledDrop|V} = {resistorV|V}. Divide that by the current you want."
        }
      ],
      "teach": {
        "ask": "If one resistor is too small and another too big, what can you do?",
        "adultNote": "Resistances in series add, so two small ones can stand in for one bigger value. Engineers do this when the right value is not in the drawer."
      },
      "strings": {
        "fb.none": "No current flows: the loop is not complete. The resistor must join the + side to the LED's + leg.",
        "fb.low": "The LED gets less than {minA|mA} and glows too dimly. That resistance is too big: try a smaller one.",
        "fb.high": "The current is more than {maxA|mA}, more than this design allows. A bigger resistance lowers it."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t3-budget-led-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "F12",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J13",
            "to": "bottom-minus-13"
          }
        ],
        "locked": ["B1", "D1", "W1"]
      },
      "tray": ["resistor-220", "resistor-330", "resistor-820"],
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.01,
          "max": 0.015,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "addedParts": 2
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "D1"],
          "min": 466.7,
          "max": 700.0,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.01
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.015
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": ["battery-9v", "led-red", "resistor-220", "resistor-330", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-series-r-002.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-series-r-002",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "series-resistance",
      "role": "target"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 6,
    "bulbR": 15,
    "minA": 0.04,
    "maxA": 0.06,
    "minR": 85,
    "maxR": 135,
    "goodR": 115,
    "goodA": 0.04615
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Make the bulb glow gently: {minA|mA} to {maxA|mA}. You will need two resistors."
      },
      "standard": {
        "prompt": "Bring the {bulbR|ohm} bulb on the {supply|V} pack to {minA|mA}–{maxA|mA} using resistors in series."
      },
      "explain": "The bulb and the resistors are all in series, so their resistances add: {supply|V} ÷ ({bulbR|ohm} + R) is the current. For {minA|mA} to {maxA|mA}, R must be {minR|ohm} to {maxR|ohm}. Neither 47 Ω nor 68 Ω is enough alone, but together they make {goodR|ohm}, giving {goodA|mA}. (Two 47 Ω resistors, 94 Ω, also work.)",
      "hints": [
        {
          "level": 1,
          "text": "Try each resistor alone and read the current."
        },
        {
          "level": 2,
          "text": "In series, resistances add: the bulb's {bulbR|ohm} counts too."
        },
        {
          "level": 3,
          "text": "Work out the total resistance the loop needs, take off the bulb's {bulbR|ohm}, then find two tray resistors that add up to that."
        }
      ],
      "teach": {
        "ask": "Does the bulb's own resistance matter here?",
        "adultNote": "Yes: the bulb is a resistance in the same loop. Learners often leave it out and pick too big a resistor."
      },
      "strings": {
        "fb.none": "No current: the loop is not complete. Join the + side through your resistors to the bulb.",
        "fb.dim": "Less than {minA|mA}: the total resistance is too big.",
        "fb.bright": "More than {maxA|mA}: the bulb is too bright. Add more resistance in series."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t3-bulb-two-r.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "L1",
            "part": "bulb-small",
            "at": "F12",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J14",
            "to": "bottom-minus-14"
          }
        ],
        "locked": ["B1", "L1", "W1"]
      },
      "tray": ["resistor-47", "resistor-68", "resistor-220"],
      "checks": [
        {
          "measure": "current",
          "at": "L1",
          "min": 0.04,
          "max": 0.06,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "addedParts": 2
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "L1"],
          "min": 85,
          "max": 135,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "L1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "current",
            "at": "L1",
            "max": 0.04
          },
          "misconception": null,
          "feedback": "fb.dim"
        },
        {
          "when": {
            "measure": "current",
            "at": "L1",
            "min": 0.06
          },
          "misconception": null,
          "feedback": "fb.bright"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-share-part-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-share-part-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "series-voltage-sharing",
      "role": "target"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "ledDrop": 2.0,
    "resistorV": 5.0,
    "minA": 0.01,
    "maxA": 0.02,
    "minR": 250.0,
    "maxR": 500.0,
    "goodR": 330,
    "goodA": 0.015152,
    "chainDrop": 4.0
  },
  "representation": "both",
  "opener": "part-built",
  "text": {
    "en": {
      "junior": {
        "prompt": "Two red LEDs are wired one after the other. Fit a resistor so they both glow safely: {minA|mA} to {maxA|mA}."
      },
      "standard": {
        "prompt": "Part-built: two red LEDs in series on a {supply|V} battery, wires in place. Fit the resistor so that the LEDs carry {minA|mA} to {maxA|mA}."
      },
      "explain": "The two LEDs drop about {ledDrop|V} each, {chainDrop|V} in all, leaving {supply|V} − {chainDrop|V} = {resistorV|V} for the resistance. The same current flows through every part in series, and I = V ÷ R, so for {minA|mA} to {maxA|mA} the resistance must be between {minR|ohm} and {maxR|ohm}. A {goodR|ohm} resistor gives {goodA|mA}.",
      "hints": [
        {
          "level": 1,
          "text": "Each LED takes its own share of the {supply|V}. How much is left for the resistor?"
        },
        {
          "level": 2,
          "text": "Ohm's law: I = V ÷ R. Which voltage does the resistance actually get?"
        },
        {
          "level": 3,
          "text": "The resistance gets {supply|V} − {chainDrop|V} = {resistorV|V}. Divide that by the current you want."
        }
      ],
      "teach": {
        "ask": "With two LEDs in the loop, how much voltage does the resistor get?",
        "adultNote": "Listen for 'take off 2 V' (one LED). With two LEDs, 4 V comes off before the resistor gets its share."
      },
      "strings": {
        "fb.none": "No current flows: the loop is not complete. The resistor must join the + side to the LED's + leg.",
        "fb.low": "The LED gets less than {minA|mA} and glows too dimly. That resistance is too big: try a smaller one.",
        "fb.high": "The current is more than {maxA|mA}, over the LED's limit. A bigger resistance lowers it."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t3-two-leds-gap.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "F12",
            "rotation": 0
          },
          {
            "ref": "D2",
            "part": "led-red",
            "at": "G13",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J14",
            "to": "bottom-minus-14"
          },
          {
            "ref": "W2",
            "from": "top-plus-12",
            "to": "A12"
          }
        ],
        "locked": ["B1", "D1", "D2", "W1", "W2"]
      },
      "tray": ["resistor-100", "resistor-220", "resistor-330", "resistor-1000"],
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.01,
          "max": 0.02,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 1
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "D1"],
          "min": 250.0,
          "max": 500.0,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.01
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.02
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": ["battery-9v", "led-red", "resistor-330", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-share-worked-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-share-worked-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "series-voltage-sharing",
      "role": "target"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "ledDrop": 2,
    "twoDrop": 4,
    "resistorV": 5,
    "r1": 330,
    "goodA": 0.015152,
    "wrongV": 7,
    "minA": 0.01,
    "maxA": 0.02
  },
  "representation": "both",
  "opener": "worked",
  "text": {
    "en": {
      "junior": {
        "prompt": "Two LEDs and a resistor share one battery. Follow the steps, then press Run and read the meter."
      },
      "standard": {
        "prompt": "A worked example: R1 ({r1|ohm}) and two red LEDs in series on a {supply|V} battery. Follow the steps, then press Run."
      },
      "explain": "In series the voltages add up to the supply: {ledDrop|V} + {ledDrop|V} for the LEDs, and the rest, {resistorV|V}, across R1. Ohm's law then gives the current: {resistorV|V} ÷ {r1|ohm} = {goodA|mA}, the same through every part. Forgetting the second LED would leave {wrongV|V} for R1, and the wrong current.",
      "hints": [
        {
          "level": 1,
          "text": "Trace the path from +. How many parts share the {supply|V}?"
        },
        {
          "level": 2,
          "text": "The voltages across parts in series add up to the supply."
        },
        {
          "level": 3,
          "text": "Take both LEDs' {ledDrop|V} away from {supply|V}, then use I = V ÷ R for R1."
        }
      ],
      "teach": {
        "ask": "If each LED takes 2 V, how much is left for the resistor?",
        "adultNote": "This is Kirchhoff's voltage idea at Tier 3: the shares round one loop add up to the supply. Listen for learners who take off only one LED's drop."
      },
      "strings": {
        "predict.q": "The meter across R1 will read about…",
        "predict.right": "{resistorV|V}",
        "predict.oneLed": "{wrongV|V}: everything but one LED's share",
        "predict.whole": "{supply|V}: the whole battery",
        "fb.off": "No current: the switch is open, so the loop is broken. Close it and run again."
      },
      "steps": [
        "There is one path: from +, through the switch, R1, D1 and D2, and back to −. Every part is in series.",
        "Each red LED takes about {ledDrop|V}, so the two take {twoDrop|V} between them.",
        "The voltages round a series loop add up to the supply, so R1 gets what is left: {supply|V} − {twoDrop|V} = {resistorV|V}.",
        "Ohm's law: I = {resistorV|V} ÷ {r1|ohm} = {goodA|mA}, the same through every part.",
        "Press Run: the readings across R1, D1 and D2 add up to {supply|V}. Then open the switch and run again."
      ]
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t3-share-worked-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "C3",
            "rotation": 0,
            "state": "closed"
          },
          {
            "ref": "R1",
            "part": "resistor-330",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "G5",
            "rotation": 0
          },
          {
            "ref": "D2",
            "part": "led-red",
            "at": "I6",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-3",
            "to": "A3"
          },
          {
            "ref": "W2",
            "from": "J7",
            "to": "bottom-minus-7"
          }
        ],
        "locked": ["B1", "S1", "R1", "D1", "D2", "W1", "W2"]
      },
      "tray": [],
      "predict": {
        "question": "predict.q",
        "options": [
          {
            "text": "predict.right",
            "misconception": null
          },
          {
            "text": "predict.oneLed",
            "misconception": null
          },
          {
            "text": "predict.whole",
            "misconception": "whole-voltage-on-one-part"
          }
        ],
        "answer": 0
      },
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.01,
          "max": 0.02,
          "unit": "A"
        }
      ],
      "par": {
        "addedParts": 0
      },
      "accepted": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.0151,
          "max": 0.0152,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.01
          },
          "misconception": null,
          "feedback": "fb.off"
        }
      ]
    }
  ],
  "kit": ["battery-9v", "switch-slide", "resistor-330", "led-red", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-three-leds-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-three-leds-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "series-voltage-sharing",
      "role": "target"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "ledDrop": 2.0,
    "resistorV": 3.0,
    "minA": 0.01,
    "maxA": 0.02,
    "minR": 150.0,
    "maxR": 300.0,
    "goodR": 220,
    "goodA": 0.01364,
    "chainDrop": 6.0
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Three red LEDs in a row for a robot's eyes and nose. Fit one resistor so they all glow: {minA|mA} to {maxA|mA}."
      },
      "standard": {
        "prompt": "Three red LEDs in series on a {supply|V} battery. Choose the resistor so that they carry {minA|mA} to {maxA|mA}."
      },
      "explain": "The 3 LEDs drop about {ledDrop|V} each, {chainDrop|V} in all, leaving {supply|V} − {chainDrop|V} = {resistorV|V} for the resistance. The same current flows through every part in series, and I = V ÷ R, so for {minA|mA} to {maxA|mA} the resistance must be between {minR|ohm} and {maxR|ohm}. A {goodR|ohm} resistor gives {goodA|mA}.",
      "hints": [
        {
          "level": 1,
          "text": "Three LEDs each take their share first. What is left?"
        },
        {
          "level": 2,
          "text": "Ohm's law: I = V ÷ R. Which voltage does the resistance actually get?"
        },
        {
          "level": 3,
          "text": "The resistance gets {supply|V} − {chainDrop|V} = {resistorV|V}. Divide that by the current you want."
        }
      ],
      "teach": {
        "ask": "How many LEDs like these could one 9 V battery light in a row before none of them could glow?",
        "adultNote": "Four LEDs would take 8 V, leaving 1 V; five would need 10 V, more than the battery has. The series shares must fit inside the supply."
      },
      "strings": {
        "fb.none": "No current flows: the loop is not complete. The resistor must join the + side to the LED's + leg.",
        "fb.low": "The LED gets less than {minA|mA} and glows too dimly. That resistance is too big: try a smaller one.",
        "fb.high": "The current is more than {maxA|mA}, over the LED's limit. A bigger resistance lowers it."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t3-three-leds-gap.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "F12",
            "rotation": 0
          },
          {
            "ref": "D2",
            "part": "led-red",
            "at": "G13",
            "rotation": 0
          },
          {
            "ref": "D3",
            "part": "led-red",
            "at": "H14",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J15",
            "to": "bottom-minus-15"
          }
        ],
        "locked": ["B1", "D1", "D2", "D3", "W1"]
      },
      "tray": ["resistor-47", "resistor-100", "resistor-220", "resistor-1000"],
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.01,
          "max": 0.02,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "D1"],
          "min": 150.0,
          "max": 300.0,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.01
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.02
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": ["battery-9v", "led-red", "resistor-220", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-two-leds-brief-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-two-leds-brief-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "series-voltage-sharing",
      "role": "target"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "ledDrop": 2,
    "chainDrop": 4,
    "resistorV": 5,
    "minA": 0.008,
    "maxA": 0.015,
    "budget": 1,
    "goodR": 470,
    "goodA": 0.01064,
    "oneA": 0.01489
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Light both red LEDs at {minA|mA} to {maxA|mA}. You have only {budget} coin, and each resistor costs 1."
      },
      "standard": {
        "prompt": "Design brief: light D1 and D2 at {minA|mA} to {maxA|mA} each from {supply|V}. Budget: {budget} coin; wires are free."
      },
      "explain": "Each LED with its own resistor would cost 2 coins. Put the two LEDs in series with one resistor instead: they take {chainDrop|V} between them, leaving {resistorV|V}, so one {goodR|ohm} resistor gives {goodA|mA} through both. One resistor, one coin.",
      "hints": [
        {
          "level": 1,
          "text": "Two resistors cost too much. Can the LEDs share one?"
        },
        {
          "level": 2,
          "text": "In series, the same current flows through both LEDs, and they take {ledDrop|V} each."
        },
        {
          "level": 3,
          "text": "Chain the resistor and both LEDs in one loop. The resistor gets {supply|V} − {chainDrop|V} = {resistorV|V}."
        }
      ],
      "teach": {
        "ask": "How can two LEDs share one resistor?",
        "adultNote": "In series one current flows through everything, so one resistor limits both. The cost is that the LEDs share the supply, which only works when there is voltage to spare."
      },
      "strings": {
        "fb.bright": "D1 carries more than {maxA|mA}. Use a bigger resistance.",
        "fb.dim1": "D1 is too dim or dark: is it in the loop?",
        "fb.dim2": "D2 is not getting its share. LEDs side by side on one resistor do not share the current fairly; chain D2 after D1 so that the same current flows through both."
      }
    }
  },
  "stages": [
    {
      "mechanic": "design-brief",
      "schematicLayout": "layouts/elec-t3-two-leds-brief.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "F8",
            "rotation": 0
          },
          {
            "ref": "D2",
            "part": "led-red",
            "at": "F16",
            "rotation": 0
          }
        ],
        "wires": [],
        "locked": ["B1", "D1", "D2"]
      },
      "tray": ["resistor-220", "resistor-330", "resistor-470"],
      "budget": 1,
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.008,
          "max": 0.015,
          "unit": "A"
        },
        {
          "measure": "current",
          "at": "D2",
          "min": 0.008,
          "max": 0.015,
          "unit": "A"
        }
      ],
      "par": {
        "cost": 1
      },
      "accepted": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.0106,
          "max": 0.0107,
          "unit": "A"
        },
        {
          "measure": "current",
          "at": "D2",
          "min": 0.0106,
          "max": 0.0107,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.015
          },
          "misconception": null,
          "feedback": "fb.bright"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.008
          },
          "misconception": null,
          "feedback": "fb.dim1"
        },
        {
          "when": {
            "measure": "current",
            "at": "D2",
            "max": 0.008
          },
          "misconception": null,
          "feedback": "fb.dim2"
        }
      ]
    }
  ],
  "kit": ["battery-9v", "led-red", "resistor-470", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-weak-battery-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-weak-battery-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    { "id": "voltage-measurement", "role": "target" },
    { "id": "ohms-law", "role": "uses" },
    { "id": "ratings-and-margin", "role": "uses" }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "weakV": 2.6,
    "ledDrop": 2.0,
    "minA": 0.01,
    "maxA": 0.02,
    "r1": 470
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The LED is only glowing a tiny bit. Find the problem, then fix it with a new battery."
      },
      "standard": {
        "prompt": "This LED circuit has a {supply|V} battery and a {r1|ohm} resistor, but the LED only glows faintly. Measure to find the fault, then choose a battery so the LED runs at {minA|mA} to {maxA|mA}."
      },
      "explain": "A battery marked {supply|V} should read about {supply|V}. This one reads {weakV|V}, so it is worn out. The LED still takes its usual {ledDrop|V}, leaving very little for the resistor, so very little current flows and the LED is dim. The {r1|ohm} resistor is fine: a bigger resistor would have left the battery reading {supply|V}. A fresh {supply|V} battery gives ({supply|V} − {ledDrop|V}) ÷ {r1|ohm} = 14.9 mA, which is in the {minA|mA} to {maxA|mA} range.",
      "hints": [
        { "level": 1, "text": "The LED glows, so the loop is complete. What is missing?" },
        {
          "level": 2,
          "text": "A battery has a marked voltage. A voltmeter shows whether it still delivers it."
        },
        {
          "level": 3,
          "text": "Measure across B1. If it reads far below {supply|V}, the battery is worn out."
        }
      ],
      "teach": {
        "ask": "A battery says 9 V on the label. Does it always give 9 V?",
        "adultNote": "Many learners think a battery is either working or dead. A weak battery still lights things, only dimly; measuring its voltage shows how worn it is."
      },
      "strings": {
        "symptom": "The LED glows faintly.",
        "fault.weak": "The battery is worn out (its voltage has dropped)",
        "fault.r1Big": "Resistor R1 is bigger than its label says",
        "fault.led": "The LED is wearing out",
        "stage2.prompt": "Found it. Choose a battery so that D1 runs at {minA|mA} to {maxA|mA} through R1.",
        "fb.r1Big": "A resistor that is too big would leave the battery at its full {supply|V}. What does your meter say across B1?",
        "fb.led": "A glowing LED always has about {ledDrop|V} across it, dim or bright, so its reading cannot show it is wearing out. Check the battery.",
        "fb.low": "The LED is too dim: below {minA|mA}. This battery does not push enough voltage through the resistor. Try a bigger one."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t3-broken-resistor-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          { "ref": "B1", "part": "battery-9v", "at": "rail-left", "rotation": 0 },
          { "ref": "R1", "part": "resistor-470", "at": "E5", "rotation": 90 },
          { "ref": "D1", "part": "led-red", "at": "G5", "rotation": 0 }
        ],
        "wires": [
          { "ref": "W1", "from": "top-plus-5", "to": "A5" },
          { "ref": "W2", "from": "J6", "to": "bottom-minus-6" }
        ],
        "locked": ["B1", "R1", "D1", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": { "option": "battery-weak", "ref": "B1", "kind": "value", "value": 2.6 },
      "faultOptions": [
        { "id": "battery-weak", "text": "fault.weak", "misconception": null },
        { "id": "r1-big", "text": "fault.r1Big", "misconception": null },
        { "id": "led-wearing", "text": "fault.led", "misconception": null }
      ],
      "measurements": [
        { "measure": "voltage", "at": "B1", "cost": 1 },
        { "measure": "voltage", "at": "R1", "cost": 1 },
        { "measure": "voltage", "at": "D1", "cost": 1 },
        { "measure": "current", "at": "D1", "cost": 2 }
      ],
      "par": { "measurementCost": 1 },
      "diagnostics": [
        { "when": { "option": "r1-big" }, "misconception": null, "feedback": "fb.r1Big" },
        { "when": { "option": "led-wearing" }, "misconception": null, "feedback": "fb.led" }
      ]
    },
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t3-weak-battery-001.json",
      "model": "circuit-dc",
      "prompt": "stage2.prompt",
      "start": {
        "placed": [
          { "ref": "R1", "part": "resistor-470", "at": "E5", "rotation": 90 },
          { "ref": "D1", "part": "led-red", "at": "G5", "rotation": 0 }
        ],
        "wires": [
          { "ref": "W1", "from": "top-plus-5", "to": "A5" },
          { "ref": "W2", "from": "J6", "to": "bottom-minus-6" }
        ],
        "locked": ["R1", "D1", "W1", "W2"]
      },
      "tray": ["battery-2xaaa", "battery-3xaa", "battery-9v"],
      "checks": [{ "measure": "current", "at": "D1", "min": 0.01, "max": 0.02, "unit": "A" }],
      "constraints": { "maxAddedParts": 1 },
      "par": { "addedParts": 1 },
      "accepted": [{ "measure": "current", "at": "D1", "min": 0.01, "max": 0.02, "unit": "A" }],
      "diagnostics": [
        {
          "when": { "measure": "current", "at": "D1", "max": 0.01 },
          "misconception": null,
          "feedback": "fb.low"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t3-which-resistor-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t3-which-resistor-001",
  "track": "electronics",
  "tier": 3,
  "concepts": [
    {
      "id": "series-voltage-sharing",
      "role": "target"
    },
    {
      "id": "ratio",
      "role": "target"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "label": 470,
    "share": 3.5,
    "v1": 0.6364,
    "v2": 6.364
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The LED glows very faintly. R1 and R2 are both labelled 470 Ω. Which one is wrong? Use as few readings as you can."
      },
      "standard": {
        "prompt": "R1 and R2 are both labelled {label|ohm}, in series with a red LED on {supply|V}. The LED glows very faintly. Choose your readings, then name the fault."
      },
      "explain": "Two equal resistors in series would share the 7 V the LED leaves equally: {share|V} each. Instead R2 reads {v2|V} and R1 only {v1|V}. In series, each resistor's share of the voltage is in proportion to its resistance, so R2 is about ten times R1: R2 is the one far bigger than its label.",
      "hints": [
        {
          "level": 1,
          "text": "The LED glows, so current flows. Which resistor is holding it back?"
        },
        {
          "level": 2,
          "text": "Series resistors share the voltage in proportion to their resistances."
        },
        {
          "level": 3,
          "text": "Measure across R2. Equal resistors would each get {share|V}."
        }
      ],
      "teach": {
        "ask": "If two resistors in series have very different voltages across them, what does that tell you?",
        "adultNote": "The same current flows through both, so V = I × R makes each voltage proportional to its resistance. The bigger share marks the bigger resistor."
      },
      "strings": {
        "fault.r1": "R1 is much bigger than its label",
        "fault.r2": "R2 is much bigger than its label",
        "fault.weak": "The battery is worn out",
        "fb.r1": "If R1 were the big one, R1 would take the big share of the voltage. Measure across R2 and compare.",
        "fb.weak": "A worn-out battery would leave both resistors with small, equal shares, not one big one.",
        "symptom": "The LED glows very faintly."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t3-two-r-diag.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-470",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "R2",
            "part": "resistor-470",
            "at": "I5",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "G8",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J9",
            "to": "bottom-minus-9"
          }
        ],
        "locked": ["B1", "R1", "R2", "D1", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "r2-big",
        "ref": "R2",
        "kind": "value",
        "value": 4700
      },
      "faultOptions": [
        {
          "id": "r1-big",
          "text": "fault.r1",
          "misconception": null
        },
        {
          "id": "r2-big",
          "text": "fault.r2",
          "misconception": null
        },
        {
          "id": "battery-weak",
          "text": "fault.weak",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R2",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "D1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "D1",
          "cost": 2
        }
      ],
      "par": {
        "measurementCost": 1
      },
      "diagnostics": [
        {
          "when": {
            "option": "r1-big"
          },
          "misconception": null,
          "feedback": "fb.r1"
        },
        {
          "when": {
            "option": "battery-weak"
          },
          "misconception": null,
          "feedback": "fb.weak"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-and-diag-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-and-diag-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "logic-gates",
      "role": "target"
    },
    {
      "id": "voltage-measurement",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 6
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Both switches are on, but the AND gate's LED stays dark. Find the fault with as few readings as you can."
      },
      "standard": {
        "prompt": "Both switches are closed, yet the LED on the AND gate's output is dark. Choose your readings, then name the fault."
      },
      "explain": "Each input's voltage shows across its pull-down resistor. R2 reads 0 V, so input B is low even though S2 is closed: S2 is not making contact. (Input A is fine: S1 is closed, so R1 would read {supply|V}.) With one input low, the AND gate's output stays low and the LED stays dark.",
      "hints": [
        {
          "level": 1,
          "text": "An AND gate needs both inputs high. Are they?"
        },
        {
          "level": 2,
          "text": "Each input's level shows as the voltage across its pull-down resistor (R1 for A, R2 for B)."
        },
        {
          "level": 3,
          "text": "Measure across R2."
        }
      ],
      "teach": {
        "ask": "How can you see an input's level without a special probe?",
        "adultNote": "The pull-down resistor sits between the input and 0 V, so its voltage is the input voltage. Reading it is a standard fault-finding trick."
      },
      "strings": {
        "fault.s2": "Switch S2 is broken (it does not close)",
        "fault.s1": "Switch S1 is broken (it does not close)",
        "fault.gate": "The AND gate is broken",
        "fault.led": "The LED is broken (open)",
        "fb.s1": "If S1 were broken, R1 would read 0 V. It reads {supply|V}.",
        "fb.gate": "Before blaming the gate, check its inputs. One of them is low, so the gate is doing its job.",
        "fb.led": "A broken LED would leave both inputs high. One input is low.",
        "symptom": "Both switches are on, but the LED is dark."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t4-logic-done.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "U1",
            "part": "gate-and",
            "at": "E14",
            "rotation": 0
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "top-plus-14",
            "rotation": 90,
            "state": "closed"
          },
          {
            "ref": "R1",
            "part": "resistor-10k",
            "at": "D14",
            "rotation": 180
          },
          {
            "ref": "S2",
            "part": "switch-slide",
            "at": "top-plus-16",
            "rotation": 90,
            "state": "closed"
          },
          {
            "ref": "R2",
            "part": "resistor-10k",
            "at": "D16",
            "rotation": 0
          },
          {
            "ref": "R3",
            "part": "resistor-1000",
            "at": "G17",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "H20",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "A11",
            "to": "top-minus-11"
          },
          {
            "ref": "W2",
            "from": "A19",
            "to": "top-minus-19"
          },
          {
            "ref": "W3",
            "from": "J21",
            "to": "bottom-minus-21"
          },
          {
            "ref": "W4",
            "from": "J15",
            "to": "J17"
          }
        ],
        "locked": ["B1", "U1", "S1", "R1", "S2", "R2", "R3", "D1", "W1", "W2", "W3", "W4"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "s2-broken",
        "ref": "S2",
        "kind": "open"
      },
      "faultOptions": [
        {
          "id": "s2-broken",
          "text": "fault.s2",
          "misconception": null
        },
        {
          "id": "s1-broken",
          "text": "fault.s1",
          "misconception": null
        },
        {
          "id": "gate-broken",
          "text": "fault.gate",
          "misconception": null
        },
        {
          "id": "led-broken",
          "text": "fault.led",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R2",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R3",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "D1",
          "cost": 1
        }
      ],
      "par": {
        "measurementCost": 1
      },
      "diagnostics": [
        {
          "when": {
            "option": "s1-broken"
          },
          "misconception": null,
          "feedback": "fb.s1"
        },
        {
          "when": {
            "option": "gate-broken"
          },
          "misconception": null,
          "feedback": "fb.gate"
        },
        {
          "when": {
            "option": "led-broken"
          },
          "misconception": null,
          "feedback": "fb.led"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-and-gate-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-and-gate-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    { "id": "logic-gates", "role": "target" },
    { "id": "ohms-law", "role": "uses" }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 6,
    "ledDrop": 2.0,
    "resistorV": 4,
    "minA": 0.002,
    "maxA": 0.005,
    "minR": 800,
    "maxR": 2000
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Both switches are on, so the AND gate's output is high. Use it to light the LED gently: {minA|mA} to {maxA|mA}."
      },
      "standard": {
        "prompt": "Drive the LED from the AND gate's output (column 15) at {minA|mA} to {maxA|mA}. The gate runs from the {supply|V} rails."
      },
      "explain": "With both switches closed, both inputs are high, so the AND gate's output is high, at the {supply|V} supply. The LED drops {ledDrop|V}, leaving {resistorV|V} for the resistor, so R must be between {minR|ohm} and {maxR|ohm}: a 1 kΩ resistor gives 4 mA. A logic output can supply only a few milliamps, which is why the target is small. Switch either input off and the output goes low, so the LED goes out. R1 and R2 hold each input low while its switch is open, as real logic chips need.",
      "hints": [
        {
          "level": 1,
          "text": "Find the gate's output pin, then light the LED from it, not from the battery."
        },
        {
          "level": 2,
          "text": "The output is high, at {supply|V}. The resistor gets what the LED leaves: I = V ÷ R."
        },
        {
          "level": 3,
          "text": "The resistor gets {supply|V} − {ledDrop|V} = {resistorV|V}. Divide that by the current you want."
        }
      ],
      "teach": {
        "ask": "If you switch S2 off, what will the LED do?",
        "adultNote": "Listen for 'it stays on, because S1 is still on'. An AND gate needs every input high; one input is enough only for an OR gate."
      },
      "strings": {
        "predict.q": "Once it works, if you switch S2 off, the LED will…",
        "predict.right": "Go out",
        "predict.any": "Stay lit, because S1 is still on",
        "predict.half": "Glow at half brightness",
        "fb.high": "The LED current is above {maxA|mA}, more than a logic output should supply. Use a bigger resistor.",
        "fb.low": "The LED barely glows: below {minA|mA}. Use a smaller resistor.",
        "fb.gate": "The gate is not lighting the LED. Its output is high only when both inputs are high, and the resistor must join the gate's output (column 15) to the LED."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t4-and-gate-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          { "ref": "B1", "part": "battery-4xaa", "at": "rail-left", "rotation": 0 },
          { "ref": "U1", "part": "gate-and", "at": "E14", "rotation": 0 },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "top-plus-14",
            "rotation": 90,
            "state": "closed"
          },
          {
            "ref": "S2",
            "part": "switch-slide",
            "at": "top-plus-16",
            "rotation": 90,
            "state": "closed"
          },
          { "ref": "R1", "part": "resistor-10k", "at": "D14", "rotation": 180 },
          { "ref": "R2", "part": "resistor-10k", "at": "D16", "rotation": 0 },
          { "ref": "D1", "part": "led-red", "at": "H20", "rotation": 0 }
        ],
        "wires": [
          { "ref": "W1", "from": "A11", "to": "top-minus-11" },
          { "ref": "W2", "from": "A19", "to": "top-minus-19" },
          { "ref": "W3", "from": "J21", "to": "bottom-minus-21" }
        ],
        "locked": ["B1", "U1", "S1", "S2", "R1", "R2", "D1", "W1", "W2", "W3"]
      },
      "tray": ["resistor-220", "resistor-470", "resistor-1000", "resistor-10k"],
      "predict": {
        "question": "predict.q",
        "options": [
          { "text": "predict.right", "misconception": null },
          { "text": "predict.any", "misconception": "and-gate-any-input" },
          { "text": "predict.half", "misconception": null }
        ],
        "answer": 0
      },
      "checks": [
        { "measure": "current", "at": "D1", "min": 0.002, "max": 0.005, "unit": "A" },
        { "measure": "current", "at": "U1", "min": 0.002, "unit": "A" }
      ],
      "constraints": { "maxAddedParts": 2 },
      "par": { "addedParts": 1 },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["U1", "D1"],
          "min": 800,
          "max": 2000,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": { "measure": "current", "at": "D1", "min": 0.005 },
          "misconception": null,
          "feedback": "fb.high"
        },
        {
          "when": { "measure": "current", "at": "D1", "min": 0.0001, "max": 0.002 },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": { "measure": "current", "at": "U1", "max": 0.0001 },
          "misconception": null,
          "feedback": "fb.gate"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-and-worked-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-and-worked-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "logic-gates",
      "role": "target"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 6,
    "ledDrop": 2,
    "resistorV": 4,
    "minA": 0.002,
    "maxA": 0.005,
    "minR": 800,
    "maxR": 2000,
    "goodA": 0.004,
    "r3": 1000
  },
  "representation": "both",
  "opener": "worked",
  "text": {
    "en": {
      "junior": {
        "prompt": "Here an AND gate lights an LED. Follow the steps, press Run, then try switching S1 or S2 off."
      },
      "standard": {
        "prompt": "A worked example: an AND gate with two switch inputs drives an LED through a {r3|ohm} resistor from the {supply|V} rails. Follow the steps, then press Run."
      },
      "explain": "An AND gate's output is high only when every input is high. With both switches closed, both inputs are at {supply|V}, so the output is high; the LED takes {ledDrop|V}, R3 gets {resistorV|V}, and {resistorV|V} ÷ {r3|ohm} = {goodA|mA} flows. Switch either input off and the output goes low: the LED goes out. R1 and R2 hold each input low while its switch is open.",
      "hints": [
        {
          "level": 1,
          "text": "What does an AND gate need before its output goes high?"
        },
        {
          "level": 2,
          "text": "Every input must be high. The output then sits at the supply voltage."
        },
        {
          "level": 3,
          "text": "With the output at {supply|V}, R3 gets {supply|V} − {ledDrop|V} = {resistorV|V}."
        }
      ],
      "teach": {
        "ask": "Before you switch S2 off: what will the LED do?",
        "adultNote": "Listen for 'it stays on, because S1 is still on'. That is an OR gate; an AND gate needs every input."
      },
      "strings": {
        "fb.off": "The LED is dark: an AND gate's output is high only when both inputs are high. Are both switches closed?"
      },
      "steps": [
        "Each switch joins an input to the + rail when closed. R1 and R2 pull the inputs down to 0 V when the switches are open.",
        "With S1 and S2 both closed, inputs A and B are both high.",
        "An AND gate's output is high only when every input is high, so the output (column 15) is at {supply|V}.",
        "The output drives the LED through R3: ({supply|V} − {ledDrop|V}) ÷ {r3|ohm} = {goodA|mA}.",
        "Press Run. Then switch S1 or S2 off and run again: one low input makes the output low, and the LED goes out."
      ]
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t4-logic-done.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "U1",
            "part": "gate-and",
            "at": "E14",
            "rotation": 0
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "top-plus-14",
            "rotation": 90,
            "state": "closed"
          },
          {
            "ref": "R1",
            "part": "resistor-10k",
            "at": "D14",
            "rotation": 180
          },
          {
            "ref": "S2",
            "part": "switch-slide",
            "at": "top-plus-16",
            "rotation": 90,
            "state": "closed"
          },
          {
            "ref": "R2",
            "part": "resistor-10k",
            "at": "D16",
            "rotation": 0
          },
          {
            "ref": "R3",
            "part": "resistor-1000",
            "at": "G17",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "H20",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "A11",
            "to": "top-minus-11"
          },
          {
            "ref": "W2",
            "from": "A19",
            "to": "top-minus-19"
          },
          {
            "ref": "W3",
            "from": "J21",
            "to": "bottom-minus-21"
          },
          {
            "ref": "W4",
            "from": "J15",
            "to": "J17"
          }
        ],
        "locked": ["B1", "U1", "S1", "R1", "S2", "R2", "R3", "D1", "W1", "W2", "W3", "W4"]
      },
      "tray": [],
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.002,
          "max": 0.005,
          "unit": "A"
        },
        {
          "measure": "current",
          "at": "U1",
          "min": 0.002,
          "unit": "A"
        }
      ],
      "par": {
        "addedParts": 0
      },
      "accepted": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.004,
          "max": 0.004,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.002
          },
          "misconception": "and-gate-any-input",
          "feedback": "fb.off"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-battery-power-brief-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-battery-power-brief-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "power",
      "role": "target"
    },
    {
      "id": "series-resistance",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "minA": 0.004,
    "maxP": 0.05,
    "maxA": 0.005556,
    "budget": 2,
    "goodR": 1470,
    "goodA": 0.004762,
    "goodP": 0.04286,
    "minR": 1260,
    "maxR": 1750
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "A standby light must take no more than {maxP|mW} from the battery, yet carry at least {minA|mA}. You have {budget} coins."
      },
      "standard": {
        "prompt": "Design brief: a red LED on {supply|V} must carry at least {minA|mA} while the battery supplies no more than {maxP|mW}. Budget: {budget} coins."
      },
      "explain": "The battery supplies P = V × I = {supply|V} × I, so I can be at most {maxA|mA}. With 7 V for the resistance, that means {minR|ohm} to {maxR|ohm}. No single resistor fits, but 1 kΩ + 470 Ω in series = {goodR|ohm} gives {goodA|mA}, and the battery supplies {goodP|mW}.",
      "hints": [
        {
          "level": 1,
          "text": "The battery's power is its voltage times the current it supplies."
        },
        {
          "level": 2,
          "text": "{maxP|mW} from {supply|V} sets the most current you may draw."
        },
        {
          "level": 3,
          "text": "Find the current range, then the resistance range, then two resistors that add up to it."
        }
      ],
      "teach": {
        "ask": "Where does the battery's power go in this circuit?",
        "adultNote": "Some into the LED (2 V × I) and most into the resistors (7 V × I). They add up to 9 V × I."
      },
      "strings": {
        "fb.none": "No current: the loop is not complete.",
        "fb.dim": "Less than {minA|mA}: the resistance is too big.",
        "fb.power": "The battery supplies more than {maxP|mW}: the current is too big. Add resistance."
      }
    }
  },
  "stages": [
    {
      "mechanic": "design-brief",
      "schematicLayout": "layouts/elec-t3-budget-led-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "F12",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J13",
            "to": "bottom-minus-13"
          }
        ],
        "locked": ["B1", "D1", "W1"]
      },
      "tray": ["resistor-470", "resistor-1000", "resistor-10k"],
      "budget": 2,
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.004,
          "unit": "A"
        },
        {
          "measure": "power",
          "at": "B1",
          "max": 0.05,
          "unit": "W"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "cost": 2
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "D1"],
          "min": 1260.0,
          "max": 1750.0,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.004
          },
          "misconception": null,
          "feedback": "fb.dim"
        },
        {
          "when": {
            "measure": "power",
            "at": "B1",
            "min": 0.05
          },
          "misconception": null,
          "feedback": "fb.power"
        }
      ]
    }
  ],
  "kit": ["battery-9v", "led-red", "resistor-1000", "resistor-470", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-bulb-power-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-bulb-power-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "power",
      "role": "target"
    },
    {
      "id": "series-resistance",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "bulbR": 15,
    "minP": 0.05,
    "maxP": 0.1,
    "goodR": 47,
    "goodA": 0.07258,
    "goodP": 0.07902,
    "fullP": 1.35,
    "rP": 0.2476
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Dim the bulb so that it takes only {minP|W} to {maxP|W}."
      },
      "standard": {
        "prompt": "Add a resistor in series with the {bulbR|ohm} bulb so that the bulb takes {minP|W} to {maxP|W} from the {supply|V} pack."
      },
      "explain": "Straight across the pack the bulb would take {fullP|W}. With R in series the current is {supply|V} ÷ ({bulbR|ohm} + R), and the bulb's power is I² × {bulbR|ohm}. A {goodR|ohm} resistor gives {goodA|mA}, so the bulb takes {goodP|W}. The resistor itself takes {rP|W}. A standard 0.25 W resistor would run right at its limit, with no margin, so the tray's 47 Ω resistor is a 1 W one.",
      "hints": [
        {
          "level": 1,
          "text": "The bulb's power depends on its current squared."
        },
        {
          "level": 2,
          "text": "P = I² × R for the bulb, and I = {supply|V} ÷ (total resistance)."
        },
        {
          "level": 3,
          "text": "For each resistor, find the current, then I² × {bulbR|ohm}."
        }
      ],
      "teach": {
        "ask": "Where does the rest of the battery's power go?",
        "adultNote": "Into the resistor, as heat. Here the resistor takes three times the bulb's power, so it needs a power rating with room to spare."
      },
      "strings": {
        "fb.none": "No current: the loop is not complete.",
        "fb.low": "The bulb takes less than {minP|W}: use a smaller resistor.",
        "fb.high": "The bulb takes more than {maxP|W}: use a bigger resistor."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t3-lamp-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "L1",
            "part": "bulb-small",
            "at": "F12",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J14",
            "to": "bottom-minus-14"
          }
        ],
        "locked": ["B1", "L1", "W1"]
      },
      "tray": ["resistor-47-1w", "resistor-100", "resistor-220"],
      "checks": [
        {
          "measure": "power",
          "at": "L1",
          "min": 0.05,
          "max": 0.1,
          "unit": "W"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "L1"],
          "min": 40.12,
          "max": 62.94,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "power",
            "at": "L1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "power",
            "at": "L1",
            "max": 0.05
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "power",
            "at": "L1",
            "min": 0.1
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-divider-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-divider-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    { "id": "voltage-divider", "role": "target" },
    { "id": "series-voltage-sharing", "role": "uses" },
    { "id": "ratio", "role": "uses" }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "r2": 1000,
    "minV": 4,
    "maxV": 5,
    "minR": 800,
    "maxR": 1250,
    "halfV": 4.5
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Build a voltage divider: give resistor R2 between {minV|V} and {maxV|V} from the {supply|V} battery."
      },
      "standard": {
        "prompt": "Add R1 in series with R2 ({r2|ohm}) so that the voltage across R2 is {minV|V} to {maxV|V} from the {supply|V} supply."
      },
      "explain": "R1 and R2 in series share the {supply|V} in proportion to their resistances: V2 = {supply|V} × R2 ÷ (R1 + R2). For V2 between {minV|V} and {maxV|V}, R1 must be between {minR|ohm} and {maxR|ohm}. An R1 of {r2|ohm}, the same as R2, splits the supply equally: {halfV|V} each.",
      "hints": [
        {
          "level": 1,
          "text": "Two resistors in series share the battery's voltage. Which one gets the bigger share?"
        },
        {
          "level": 2,
          "text": "The bigger resistor gets the bigger share: V2 = V × R2 ÷ (R1 + R2)."
        },
        {
          "level": 3,
          "text": "For about half the supply across R2, make R1 about the same size as R2: {r2|ohm}."
        }
      ],
      "teach": {
        "ask": "If R1 and R2 are the same size, how will they share the {supply|V}?",
        "adultNote": "Listen for 'the first resistor takes most of it'. Equal resistors in series split the voltage equally, whichever comes first."
      },
      "strings": {
        "predict.q": "If R1 is the same size as R2 ({r2|ohm}), the voltage across R2 will be…",
        "predict.right": "{halfV|V}: an equal share",
        "predict.whole": "{supply|V}: the full supply",
        "predict.first": "Nearly 0 V: R1 uses the voltage up first",
        "fb.alone": "R2 is straight across the battery, so it gets the full {supply|V}. Put R1 in series with it so that the two share the voltage.",
        "fb.high": "R2 gets more than {maxV|V}: R1 is too small to take its share. Use a bigger R1.",
        "fb.low": "R2 gets less than {minV|V}: R1 is taking too big a share. Use a smaller R1.",
        "fb.none": "No current flows through R2: check that the loop is complete."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t4-divider-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          { "ref": "B1", "part": "battery-9v", "at": "rail-left", "rotation": 0 },
          { "ref": "R2", "part": "resistor-1000", "at": "G18", "rotation": 0 }
        ],
        "wires": [{ "ref": "W1", "from": "J21", "to": "bottom-minus-21" }],
        "locked": ["B1", "R2", "W1"]
      },
      "tray": ["resistor-220", "resistor-470", "resistor-1000"],
      "predict": {
        "question": "predict.q",
        "options": [
          { "text": "predict.right", "misconception": null },
          { "text": "predict.whole", "misconception": "whole-voltage-on-one-part" },
          { "text": "predict.first", "misconception": "order-matters" }
        ],
        "answer": 0
      },
      "checks": [{ "measure": "voltage", "at": "R2", "min": 4, "max": 5, "unit": "V" }],
      "constraints": { "maxAddedParts": 2 },
      "par": { "addedParts": 1 },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "R2"],
          "min": 800,
          "max": 1250,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": { "measure": "voltage", "at": "R2", "min": 8.99 },
          "misconception": null,
          "feedback": "fb.alone"
        },
        {
          "when": { "measure": "voltage", "at": "R2", "min": 5, "max": 8.99 },
          "misconception": null,
          "feedback": "fb.high"
        },
        {
          "when": { "measure": "voltage", "at": "R2", "min": 0.01, "max": 4 },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": { "measure": "voltage", "at": "R2", "max": 0.01 },
          "misconception": null,
          "feedback": "fb.none"
        }
      ]
    }
  ],
  "kit": ["battery-9v", "resistor-1000", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-divider-002.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-divider-002",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    { "id": "voltage-divider", "role": "target" },
    { "id": "series-voltage-sharing", "role": "uses" },
    { "id": "ratio", "role": "uses" }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "r2": 470,
    "minV": 2,
    "maxV": 2.6,
    "minR": 1157,
    "maxR": 1645,
    "budget": 2,
    "goodV": 2.18
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "A sensor needs a small slice of the battery: between {minV|V} and {maxV|V}. Share the {supply|V} out with the resistors you have."
      },
      "standard": {
        "prompt": "Design brief: R2 ({r2|ohm}) is fixed. Add resistors in series with it so that the voltage across R2 is {minV|V} to {maxV|V} from the {supply|V} supply. Budget: {budget} coins."
      },
      "explain": "R1 and R2 in series share the {supply|V} in proportion to their resistances: V2 = {supply|V} × R2 ÷ (R1 + R2). For V2 between {minV|V} and {maxV|V}, the total R1 must be between {minR|ohm} and {maxR|ohm}. No single resistor in the tray fits (1 kΩ is too small and 10 kΩ too big), so use two in series: 1 kΩ and 470 Ω make 1470 Ω, which gives {goodV|V} across R2, for {budget} coins.",
      "hints": [
        {
          "level": 1,
          "text": "R2 should get a small share. Should R1 be bigger or smaller than R2?"
        },
        {
          "level": 2,
          "text": "The bigger resistor gets the bigger share: V2 = V × R2 ÷ (R1 + R2)."
        },
        {
          "level": 3,
          "text": "R1 must be a few times bigger than R2. Check whether one resistor in the tray is enough, or whether you need two in series."
        }
      ],
      "teach": {
        "ask": "If you want only a small share of the battery for R2, should the other resistor be bigger or smaller than R2?",
        "adultNote": "Listen for 'the first resistor uses up the voltage first'. The shares depend only on the sizes, not on the order."
      },
      "strings": {
        "fb.alone": "R2 is straight across the battery, so it gets the full {supply|V}. Put R1 in series with it so that the two share the voltage.",
        "fb.high": "R2 gets more than {maxV|V}: R1 is too small to take its share. Use more resistance for R1.",
        "fb.low": "R2 gets less than {minV|V}: R1 is taking too big a share. Use less resistance for R1.",
        "fb.none": "No current flows through R2: check that the loop is complete."
      }
    }
  },
  "stages": [
    {
      "mechanic": "design-brief",
      "schematicLayout": "layouts/elec-t4-divider-002.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          { "ref": "B1", "part": "battery-9v", "at": "rail-left", "rotation": 0 },
          { "ref": "R2", "part": "resistor-470", "at": "G18", "rotation": 0 }
        ],
        "wires": [{ "ref": "W1", "from": "J21", "to": "bottom-minus-21" }],
        "locked": ["B1", "R2", "W1"]
      },
      "tray": ["resistor-220", "resistor-470", "resistor-1000", "resistor-10k"],
      "budget": 2,
      "checks": [{ "measure": "voltage", "at": "R2", "min": 2, "max": 2.6, "unit": "V" }],
      "par": { "cost": 2 },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "R2"],
          "min": 1157,
          "max": 1645,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": { "measure": "voltage", "at": "R2", "min": 8.99 },
          "misconception": null,
          "feedback": "fb.alone"
        },
        {
          "when": { "measure": "voltage", "at": "R2", "min": 2.6, "max": 8.99 },
          "misconception": null,
          "feedback": "fb.high"
        },
        {
          "when": { "measure": "voltage", "at": "R2", "min": 0.01, "max": 2 },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": { "measure": "voltage", "at": "R2", "max": 0.01 },
          "misconception": null,
          "feedback": "fb.none"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-divider-003.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-divider-003",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "voltage-divider",
      "role": "target"
    },
    {
      "id": "ratio",
      "role": "uses"
    }
  ],
  "template": "divider-fraction",
  "variantOf": null,
  "params": {
    "supply": 9,
    "r2": 1000,
    "goodR": 470
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Make a sensor supply: the meter across R2 must read {minV|V} to {maxV|V}."
      },
      "standard": {
        "prompt": "Choose R1 so that the {r2|ohm} R2 gets {minV|V} to {maxV|V} of the {supply|V} battery."
      },
      "explain": "The same current flows through R1 and R2, so each takes a share of the {supply|V} in proportion to its resistance: the voltage across R2 is {supply|V} × R2 ÷ (R1 + R2). For {minV|V} to {maxV|V} across the {r2|ohm} R2, R1 must be {minR|ohm} to {maxR|ohm}. A {goodR|ohm} resistor gives {goodV|V}.",
      "hints": [
        {
          "level": 1,
          "text": "R2 should get most of the battery here. Should R1 be bigger or smaller than R2?"
        },
        {
          "level": 2,
          "text": "The same current flows through both resistors, so the bigger one takes the bigger share."
        },
        {
          "level": 3,
          "text": "The voltage across R2 is {supply|V} × R2 ÷ (R1 + R2). Try each R1 in that."
        }
      ],
      "teach": {
        "ask": "R2 must get about two thirds. What does that say about R1?",
        "adultNote": "R1 gets the other third, so it is about half of R2. Dividers work in ratios, not absolute values."
      },
      "strings": {
        "fb.none": "No current: the loop is not complete, so R2 gets nothing. Join the + side to R2 through R1.",
        "fb.low": "R2 gets less than {minV|V}: R1 is taking too big a share. Use a smaller R1.",
        "fb.high": "R2 gets more than {maxV|V}: R1 is taking too small a share. Use a bigger R1."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t4-divider-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R2",
            "part": "resistor-1000",
            "at": "G18",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J21",
            "to": "bottom-minus-21"
          }
        ],
        "locked": ["B1", "R2", "W1"]
      },
      "tray": ["resistor-47", "resistor-100", "resistor-330", "resistor-470"],
      "checks": [
        {
          "measure": "voltage",
          "at": "R2",
          "min": 5.4,
          "max": 6.3,
          "unit": "V"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "R2"],
          "min": 428.6,
          "max": 666.6,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "voltage",
            "at": "R2",
            "max": 0.01
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "R2",
            "max": 5.4
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "R2",
            "min": 6.3
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": ["battery-9v", "resistor-470", "resistor-1000", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-divider-004.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-divider-004",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "voltage-divider",
      "role": "target"
    },
    {
      "id": "ratio",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 6,
    "r2": 220,
    "minV": 1,
    "maxV": 2,
    "minR": 440.0,
    "maxR": 1100.0,
    "goodR": 1000,
    "goodV": 1.082
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Get a small voltage from a {supply|V} pack: the meter across R2 must read {minV|V} to {maxV|V}."
      },
      "standard": {
        "prompt": "Choose R1 so that the {r2|ohm} R2 gets {minV|V} to {maxV|V} of the {supply|V} pack."
      },
      "explain": "The same current flows through R1 and R2, so each takes a share of the {supply|V} in proportion to its resistance: the voltage across R2 is {supply|V} × R2 ÷ (R1 + R2). For {minV|V} to {maxV|V} across the {r2|ohm} R2, R1 must be {minR|ohm} to {maxR|ohm}. A {goodR|ohm} resistor gives {goodV|V}.",
      "hints": [
        {
          "level": 1,
          "text": "R2 should get only a small slice. How big must R1 be?"
        },
        {
          "level": 2,
          "text": "The same current flows through both resistors, so the bigger one takes the bigger share."
        },
        {
          "level": 3,
          "text": "The voltage across R2 is {supply|V} × R2 ÷ (R1 + R2). Try each R1 in that."
        }
      ],
      "teach": {
        "ask": "If R2 gets a sixth, how many times bigger than R2 is R1?",
        "adultNote": "About five times: R1 takes five sixths. A divider gives small voltages without needing a small battery."
      },
      "strings": {
        "fb.none": "No current: the loop is not complete, so R2 gets nothing. Join the + side to R2 through R1.",
        "fb.low": "R2 gets less than {minV|V}: R1 is taking too big a share. Use a smaller R1.",
        "fb.high": "R2 gets more than {maxV|V}: R1 is taking too small a share. Use a bigger R1.",
        "predict.q": "Compared with R2, R1 will need to be…",
        "predict.right": "Much bigger: it must take most of the voltage",
        "predict.w1": "Much smaller: the smaller resistor takes the bigger share",
        "predict.w2": "About the same"
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t4-divider-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R2",
            "part": "resistor-220",
            "at": "G18",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J21",
            "to": "bottom-minus-21"
          }
        ],
        "locked": ["B1", "R2", "W1"]
      },
      "tray": ["resistor-100", "resistor-220", "resistor-1000", "resistor-10k"],
      "predict": {
        "question": "predict.q",
        "options": [
          {
            "text": "predict.right",
            "misconception": null
          },
          {
            "text": "predict.w1",
            "misconception": "divider-share-backwards"
          },
          {
            "text": "predict.w2",
            "misconception": null
          }
        ],
        "answer": 0
      },
      "checks": [
        {
          "measure": "voltage",
          "at": "R2",
          "min": 1,
          "max": 2,
          "unit": "V"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "R2"],
          "min": 440.0,
          "max": 1100.0,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "voltage",
            "at": "R2",
            "max": 0.01
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "R2",
            "max": 1
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "R2",
            "min": 2
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": ["battery-4xaa", "resistor-1000", "resistor-220", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-divider-005.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-divider-005",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "voltage-divider",
      "role": "target"
    },
    {
      "id": "ratio",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "r2": 330,
    "minV": 1.5,
    "maxV": 2.5,
    "minR": 264,
    "maxR": 660,
    "goodR": 470,
    "goodV": 1.856
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The meter across R2 must read {minV|V} to {maxV|V} from the {supply|V} pack."
      },
      "standard": {
        "prompt": "Choose R1 so that the {r2|ohm} R2 gets {minV|V} to {maxV|V} of the {supply|V} pack."
      },
      "explain": "The same current flows through R1 and R2, so each takes a share of the {supply|V} in proportion to its resistance: the voltage across R2 is {supply|V} × R2 ÷ (R1 + R2). For {minV|V} to {maxV|V} across the {r2|ohm} R2, R1 must be {minR|ohm} to {maxR|ohm}. A {goodR|ohm} resistor gives {goodV|V}.",
      "hints": [
        {
          "level": 1,
          "text": "R2 should get about half of the pack, or a little less. So how does R1 compare with R2?"
        },
        {
          "level": 2,
          "text": "The same current flows through both resistors, so the bigger one takes the bigger share."
        },
        {
          "level": 3,
          "text": "The voltage across R2 is {supply|V} × R2 ÷ (R1 + R2). Try each R1 in that."
        }
      ],
      "teach": {
        "ask": "If the battery were 9 V instead, would the same R1 still give {minV|V} to {maxV|V}?",
        "adultNote": "No: a divider sets a fraction, R2 ÷ (R1 + R2), of whatever supply it gets. With 9 V the same pair would give twice the voltage, so R1 would have to be bigger."
      },
      "strings": {
        "fb.none": "No current: the loop is not complete, so R2 gets nothing. Join the + side to R2 through R1.",
        "fb.low": "R2 gets less than {minV|V}: R1 is taking too big a share. Use a smaller R1.",
        "fb.high": "R2 gets more than {maxV|V}: R1 is taking too small a share. Use a bigger R1."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t4-divider-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R2",
            "part": "resistor-330",
            "at": "G18",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J21",
            "to": "bottom-minus-21"
          }
        ],
        "locked": ["B1", "R2", "W1"]
      },
      "tray": ["resistor-100", "resistor-470", "resistor-1000", "resistor-10k"],
      "checks": [
        {
          "measure": "voltage",
          "at": "R2",
          "min": 1.5,
          "max": 2.5,
          "unit": "V"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "R2"],
          "min": 264,
          "max": 660,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "voltage",
            "at": "R2",
            "max": 0.01
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "R2",
            "max": 1.5
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "R2",
            "min": 2.5
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": ["battery-3xaa", "resistor-470", "resistor-330", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-divider-brief-003.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-divider-brief-003",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "voltage-divider",
      "role": "target"
    },
    {
      "id": "series-resistance",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 6,
    "r2": 1000,
    "minV": 1.6,
    "maxV": 2.2,
    "minR": 1730.0,
    "maxR": 2750.0,
    "goodR": 2000,
    "goodV": 2.0,
    "budget": 2
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "R2 must get {minV|V} to {maxV|V} of the {supply|V} pack. No single resistor works; you have {budget} coins."
      },
      "standard": {
        "prompt": "Design brief: choose R1 so that the {r2|ohm} R2 gets {minV|V} to {maxV|V} of {supply|V}. Budget: {budget} coins."
      },
      "explain": "The same current flows through R1 and R2, so each takes a share of the {supply|V} in proportion to its resistance: the voltage across R2 is {supply|V} × R2 ÷ (R1 + R2). For {minV|V} to {maxV|V} across the {r2|ohm} R2, R1 must be {minR|ohm} to {maxR|ohm}. No single resistor in the tray fits, but in series 1000 Ω + 1000 Ω = {goodR|ohm}, which gives {goodV|V}.",
      "hints": [
        {
          "level": 1,
          "text": "R2 should get about a third. How big must R1 be?"
        },
        {
          "level": 2,
          "text": "The same current flows through both resistors, so the bigger one takes the bigger share."
        },
        {
          "level": 3,
          "text": "The voltage across R2 is {supply|V} × R2 ÷ (R1 + R2). Try each R1 in that."
        }
      ],
      "teach": {
        "ask": "If no single resistor has the value you need, what can you do?",
        "adultNote": "Combine: in series resistances add. Two 1 kΩ make the 2 kΩ that a third needs."
      },
      "strings": {
        "fb.none": "No current: the loop is not complete, so R2 gets nothing. Join the + side to R2 through R1.",
        "fb.low": "R2 gets less than {minV|V}: R1 is taking too big a share. Use a smaller R1.",
        "fb.high": "R2 gets more than {maxV|V}: R1 is taking too small a share. Use a bigger R1."
      }
    }
  },
  "stages": [
    {
      "mechanic": "design-brief",
      "schematicLayout": "layouts/elec-t4-divider-002.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R2",
            "part": "resistor-1000",
            "at": "G18",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J21",
            "to": "bottom-minus-21"
          }
        ],
        "locked": ["B1", "R2", "W1"]
      },
      "tray": ["resistor-220", "resistor-470", "resistor-1000", "resistor-10k"],
      "budget": 2,
      "checks": [
        {
          "measure": "voltage",
          "at": "R2",
          "min": 1.6,
          "max": 2.2,
          "unit": "V"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "cost": 2
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "R2"],
          "min": 1728.0,
          "max": 2750.0,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "voltage",
            "at": "R2",
            "max": 0.01
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "R2",
            "max": 1.6
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "R2",
            "min": 2.2
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": ["battery-4xaa", "resistor-1000", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-divider-brief-004.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-divider-brief-004",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "voltage-divider",
      "role": "target"
    },
    {
      "id": "series-resistance",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "r2": 10000,
    "minV": 2.8,
    "maxV": 3.2,
    "minR": 18100,
    "maxR": 22100,
    "goodR": 20000,
    "goodV": 3,
    "budget": 2
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Make 3 V from the 9 V battery for a sensor, drawing very little current. R2 is 10 kΩ. You have {budget} coins."
      },
      "standard": {
        "prompt": "Design brief: R2 (10 kΩ) must get {minV|V} to {maxV|V} of {supply|V}. Budget: {budget} coins."
      },
      "explain": "The same current flows through R1 and R2, so each takes a share of the {supply|V} in proportion to its resistance: the voltage across R2 is {supply|V} × R2 ÷ (R1 + R2). For {minV|V} to {maxV|V} across the {r2|ohm} R2, R1 must be {minR|ohm} to {maxR|ohm}. No single resistor in the tray fits, but in series 10000 Ω + 10000 Ω = {goodR|ohm}, which gives {goodV|V}. The divider draws only {supply|V} ÷ 30 kΩ = 0.3 mA, so the battery lasts a long time.",
      "hints": [
        {
          "level": 1,
          "text": "R2 should get about a third. How big must R1 be compared with R2?"
        },
        {
          "level": 2,
          "text": "The same current flows through both resistors, so the bigger one takes the bigger share."
        },
        {
          "level": 3,
          "text": "The voltage across R2 is {supply|V} × R2 ÷ (R1 + R2). Try each R1 in that."
        }
      ],
      "teach": {
        "ask": "Why would a designer use 10 kΩ resistors rather than 100 Ω ones for the same ratio?",
        "adultNote": "The ratio sets the voltage, but the total sets the current: 30 kΩ draws only 0.3 mA from the battery. Big values waste less."
      },
      "strings": {
        "fb.none": "No current: the loop is not complete, so R2 gets nothing. Join the + side to R2 through R1.",
        "fb.low": "R2 gets less than {minV|V}: R1 is taking too big a share. Use a smaller R1.",
        "fb.high": "R2 gets more than {maxV|V}: R1 is taking too small a share. Use a bigger R1."
      }
    }
  },
  "stages": [
    {
      "mechanic": "design-brief",
      "schematicLayout": "layouts/elec-t4-divider-002.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R2",
            "part": "resistor-10k",
            "at": "G18",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J21",
            "to": "bottom-minus-21"
          }
        ],
        "locked": ["B1", "R2", "W1"]
      },
      "tray": ["resistor-470", "resistor-1000", "resistor-10k"],
      "budget": 2,
      "checks": [
        {
          "measure": "voltage",
          "at": "R2",
          "min": 2.8,
          "max": 3.2,
          "unit": "V"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "cost": 2
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "R2"],
          "min": 18130,
          "max": 22140,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "voltage",
            "at": "R2",
            "max": 0.01
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "R2",
            "max": 2.8
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "R2",
            "min": 3.2
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": ["battery-9v", "resistor-10k", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-divider-dead-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-divider-dead-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "voltage-divider",
      "role": "target"
    },
    {
      "id": "open-and-short-faults",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "halfV": 4.5
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The divider's output (the voltage across R2) should be 4.5 V, but it is 0 V. Find the fault."
      },
      "standard": {
        "prompt": "R1 and R2 (1 kΩ each) divide {supply|V}; the output across R2 should be {halfV|V} but reads 0 V. Choose your readings, then name the fault."
      },
      "explain": "0 V across R2 has two possible causes: no current at all (R1 broken), or R2 shorted (current flows, but R2 has no resistance to drop it across). The current tells them apart: it is 0, so the loop is broken, and R1 is open. A shorted R2 would carry {supply|V} ÷ 1 kΩ = 9 mA.",
      "hints": [
        {
          "level": 1,
          "text": "0 V across R2. Is that because no current flows, or because R2 has no resistance?"
        },
        {
          "level": 2,
          "text": "Voltages alone cannot tell an open R1 from a shorted R2. What can?"
        },
        {
          "level": 3,
          "text": "Measure the current through R2."
        }
      ],
      "teach": {
        "ask": "Why can't the voltmeter alone find this fault?",
        "adultNote": "An open R1 and a shorted R2 both leave R2 at 0 V and R1 at 9 V. Only the current differs: none for the open, 9 mA for the short."
      },
      "strings": {
        "fault.r1open": "R1 is broken (open)",
        "fault.r1short": "Something is joining R1's legs (R1 is shorted)",
        "fault.r2open": "R2 is broken (open)",
        "fault.r2short": "Something is joining R2's legs (R2 is shorted)",
        "fb.r1short": "A shorted R1 would put the whole {supply|V} across R2, not 0 V.",
        "fb.r2open": "A broken R2 would have the whole {supply|V} across it, not 0 V.",
        "fb.r2short": "A shorted R2 would still let current flow: about 9 mA. The meter shows none.",
        "symptom": "The output across R2 reads 0 V."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t4-divider-diag.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-1000",
            "at": "E18",
            "rotation": 90
          },
          {
            "ref": "R2",
            "part": "resistor-1000",
            "at": "G18",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-18",
            "to": "A18"
          },
          {
            "ref": "W2",
            "from": "J21",
            "to": "bottom-minus-21"
          }
        ],
        "locked": ["B1", "R1", "R2", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "r1-open",
        "ref": "R1",
        "kind": "open"
      },
      "faultOptions": [
        {
          "id": "r1-open",
          "text": "fault.r1open",
          "misconception": null
        },
        {
          "id": "r1-short",
          "text": "fault.r1short",
          "misconception": null
        },
        {
          "id": "r2-open",
          "text": "fault.r2open",
          "misconception": null
        },
        {
          "id": "r2-short",
          "text": "fault.r2short",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R2",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "R2",
          "cost": 2
        },
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        }
      ],
      "par": {
        "measurementCost": 2
      },
      "diagnostics": [
        {
          "when": {
            "option": "r1-short"
          },
          "misconception": null,
          "feedback": "fb.r1short"
        },
        {
          "when": {
            "option": "r2-open"
          },
          "misconception": null,
          "feedback": "fb.r2open"
        },
        {
          "when": {
            "option": "r2-short"
          },
          "misconception": null,
          "feedback": "fb.r2short"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-divider-dead-002.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-divider-dead-002",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "voltage-divider",
      "role": "target"
    },
    {
      "id": "open-and-short-faults",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 6,
    "designV": 4.082,
    "faultA": 0.01277
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "This divider's output should be about 4 V, but it reads 0 V. Find the fault with as few readings as you can."
      },
      "standard": {
        "prompt": "R1 (470 Ω) and R2 (1 kΩ) divide {supply|V}; the output across R2 should be {designV|V} but reads 0 V. Choose your readings, then name the fault."
      },
      "explain": "0 V across R2 means either no current (R1 open) or no resistance in R2 (R2 shorted). The meter shows {faultA|mA} flowing, so the loop is complete: R2 is shorted, and R1 carries the whole {supply|V} on its own.",
      "hints": [
        {
          "level": 1,
          "text": "0 V across R2: no current, or no resistance?"
        },
        {
          "level": 2,
          "text": "An open R1 and a shorted R2 both give 0 V across R2. The current differs."
        },
        {
          "level": 3,
          "text": "Measure the current through R2."
        }
      ],
      "teach": {
        "ask": "Current is flowing, yet R2 reads 0 V. What does V = I × R say about R2?",
        "adultNote": "With current flowing, 0 V means R is about zero: R2 is bypassed. With no current, 0 V says nothing about R2."
      },
      "strings": {
        "fault.r1open": "R1 is broken (open)",
        "fault.r1short": "Something is joining R1's legs (R1 is shorted)",
        "fault.r2open": "R2 is broken (open)",
        "fault.r2short": "Something is joining R2's legs (R2 is shorted)",
        "fb.r1open": "An open R1 would stop the current. The meter shows {faultA|mA} flowing.",
        "fb.r1short": "A shorted R1 would put the whole {supply|V} across R2, not 0 V.",
        "fb.r2open": "A broken R2 would have the whole {supply|V} across it, not 0 V.",
        "symptom": "The output across R2 reads 0 V."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t4-divider-diag.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-470",
            "at": "E18",
            "rotation": 90
          },
          {
            "ref": "R2",
            "part": "resistor-1000",
            "at": "G18",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-18",
            "to": "A18"
          },
          {
            "ref": "W2",
            "from": "J21",
            "to": "bottom-minus-21"
          }
        ],
        "locked": ["B1", "R1", "R2", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "r2-short",
        "ref": "R2",
        "kind": "short"
      },
      "faultOptions": [
        {
          "id": "r1-open",
          "text": "fault.r1open",
          "misconception": null
        },
        {
          "id": "r1-short",
          "text": "fault.r1short",
          "misconception": null
        },
        {
          "id": "r2-open",
          "text": "fault.r2open",
          "misconception": null
        },
        {
          "id": "r2-short",
          "text": "fault.r2short",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R2",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "R1",
          "cost": 2
        },
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        }
      ],
      "par": {
        "measurementCost": 2
      },
      "diagnostics": [
        {
          "when": {
            "option": "r1-open"
          },
          "misconception": null,
          "feedback": "fb.r1open"
        },
        {
          "when": {
            "option": "r1-short"
          },
          "misconception": null,
          "feedback": "fb.r1short"
        },
        {
          "when": {
            "option": "r2-open"
          },
          "misconception": null,
          "feedback": "fb.r2open"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-divider-high-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-divider-high-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "voltage-divider",
      "role": "target"
    },
    {
      "id": "open-and-short-faults",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "faultA": 0.009
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "This divider's output should be half the battery, but it reads the full 9 V. Find the fault."
      },
      "standard": {
        "prompt": "R1 and R2 (1 kΩ each) divide {supply|V}; the output across R2 reads the full {supply|V}. Choose your readings, then name the fault."
      },
      "explain": "The whole {supply|V} across R2 means either R2 is broken (no current: the supply appears across the break) or R1 is shorted (current flows, but R1 drops nothing). The meter shows {faultA|mA}, so current flows: R1 is shorted.",
      "hints": [
        {
          "level": 1,
          "text": "The full supply across R2. Is that a break in R2, or nothing left for R1 to take?"
        },
        {
          "level": 2,
          "text": "Both give the full supply across R2. The current tells them apart."
        },
        {
          "level": 3,
          "text": "Measure the current through R1."
        }
      ],
      "teach": {
        "ask": "If R2 reads the full supply, which two faults could it be?",
        "adultNote": "R2 open (no current, the supply across the break) or R1 shorted (R1 takes nothing). Same voltages, different currents."
      },
      "strings": {
        "fault.r1open": "R1 is broken (open)",
        "fault.r1short": "Something is joining R1's legs (R1 is shorted)",
        "fault.r2open": "R2 is broken (open)",
        "fault.r2short": "Something is joining R2's legs (R2 is shorted)",
        "fb.r1open": "An open R1 would leave R2 with 0 V, not the full supply.",
        "fb.r2open": "A broken R2 would stop the current. The meter shows {faultA|mA} flowing.",
        "fb.r2short": "A shorted R2 would read 0 V, not the full supply.",
        "symptom": "The output across R2 reads the full 9 V."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t4-divider-diag.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-1000",
            "at": "E18",
            "rotation": 90
          },
          {
            "ref": "R2",
            "part": "resistor-1000",
            "at": "G18",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-18",
            "to": "A18"
          },
          {
            "ref": "W2",
            "from": "J21",
            "to": "bottom-minus-21"
          }
        ],
        "locked": ["B1", "R1", "R2", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "r1-short",
        "ref": "R1",
        "kind": "short"
      },
      "faultOptions": [
        {
          "id": "r1-open",
          "text": "fault.r1open",
          "misconception": null
        },
        {
          "id": "r1-short",
          "text": "fault.r1short",
          "misconception": null
        },
        {
          "id": "r2-open",
          "text": "fault.r2open",
          "misconception": null
        },
        {
          "id": "r2-short",
          "text": "fault.r2short",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R2",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "R1",
          "cost": 2
        },
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        }
      ],
      "par": {
        "measurementCost": 2
      },
      "diagnostics": [
        {
          "when": {
            "option": "r1-open"
          },
          "misconception": null,
          "feedback": "fb.r1open"
        },
        {
          "when": {
            "option": "r2-open"
          },
          "misconception": null,
          "feedback": "fb.r2open"
        },
        {
          "when": {
            "option": "r2-short"
          },
          "misconception": null,
          "feedback": "fb.r2short"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-divider-high-002.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-divider-high-002",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "voltage-divider",
      "role": "target"
    },
    {
      "id": "ratio",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "designV": 4.5,
    "faultV": 6,
    "faultA": 0.003
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The divider's output is too high: 6 V instead of 4.5 V. Both resistors are labelled 1 kΩ. Find the fault."
      },
      "standard": {
        "prompt": "R1 and R2 are both labelled 1 kΩ and divide {supply|V}, but R2 reads {faultV|V}. Choose your readings, then name the fault."
      },
      "explain": "R2 has the bigger share, so either R2 is bigger than its label or R1 is smaller. A smaller R1 would make the total resistance smaller and the current bigger than 4.5 mA; the meter shows {faultA|mA}, so the total is {supply|V} ÷ {faultA|mA} = 3 kΩ. R2 is 2 kΩ, not 1 kΩ: two thirds of the total, two thirds of the voltage.",
      "hints": [
        {
          "level": 1,
          "text": "R2's share is too big. Which two changes could do that?"
        },
        {
          "level": 2,
          "text": "A bigger R2 lowers the current; a smaller R1 raises it."
        },
        {
          "level": 3,
          "text": "Measure the current through R2."
        }
      ],
      "teach": {
        "ask": "If R2 gets two thirds of the voltage, what fraction of the total resistance is it?",
        "adultNote": "Two thirds: in series the voltage shares match the resistance shares exactly. That is the ratio idea at work."
      },
      "strings": {
        "fault.r2": "R2 is bigger than its label",
        "fault.r1": "R1 is smaller than its label",
        "fb.r1": "A smaller R1 would make the current bigger than 4.5 mA. The meter shows only {faultA|mA}.",
        "symptom": "The output across R2 is too high."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t4-divider-diag.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-1000",
            "at": "E18",
            "rotation": 90
          },
          {
            "ref": "R2",
            "part": "resistor-1000",
            "at": "G18",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-18",
            "to": "A18"
          },
          {
            "ref": "W2",
            "from": "J21",
            "to": "bottom-minus-21"
          }
        ],
        "locked": ["B1", "R1", "R2", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "r2-big",
        "ref": "R2",
        "kind": "value",
        "value": 2000
      },
      "faultOptions": [
        {
          "id": "r2-big",
          "text": "fault.r2",
          "misconception": null
        },
        {
          "id": "r1-small",
          "text": "fault.r1",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R2",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "R2",
          "cost": 2
        },
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        }
      ],
      "par": {
        "measurementCost": 2
      },
      "diagnostics": [
        {
          "when": {
            "option": "r1-small"
          },
          "misconception": null,
          "feedback": "fb.r1"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-divider-low-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-divider-low-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "voltage-divider",
      "role": "target"
    },
    {
      "id": "ratio",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "designV": 4.5,
    "faultV": 0.8182,
    "faultA": 0.0008182
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The divider's output is far too low: about 0.8 V instead of 4.5 V. Both resistors are labelled 1 kΩ. Find the fault."
      },
      "standard": {
        "prompt": "R1 and R2 are both labelled 1 kΩ and divide {supply|V}, but R2 reads only {faultV|V}. Choose your readings, then name the fault."
      },
      "explain": "R2 gets far too little, so either R1 is too big, R2 is too small, or the battery is low. The battery reads {supply|V}. A small R2 would let a large current flow; the meter shows only {faultA|mA}, so the total resistance is about {supply|V} ÷ {faultA|mA} = 11 kΩ. R1 is 10 kΩ, not 1 kΩ.",
      "hints": [
        {
          "level": 1,
          "text": "R2's share is too small. What could make R1's share too big?"
        },
        {
          "level": 2,
          "text": "Too big an R1 and too small an R2 both shrink R2's share. One makes the current small, the other large."
        },
        {
          "level": 3,
          "text": "Measure across B1, and the current through R2."
        }
      ],
      "teach": {
        "ask": "How can the current tell 'R1 too big' from 'R2 too small'?",
        "adultNote": "Both shift the share towards R1, but a bigger R1 makes the total resistance bigger (small current) while a smaller R2 makes it smaller (large current)."
      },
      "strings": {
        "fault.r1": "R1 is much bigger than its label",
        "fault.r2": "R2 is much smaller than its label",
        "fault.weak": "The battery is low",
        "fb.r2": "A much smaller R2 would let a large current flow. The meter shows only {faultA|mA}.",
        "fb.weak": "A low battery would read well under {supply|V} across B1.",
        "symptom": "The output across R2 is far too low."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t4-divider-diag.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-1000",
            "at": "E18",
            "rotation": 90
          },
          {
            "ref": "R2",
            "part": "resistor-1000",
            "at": "G18",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-18",
            "to": "A18"
          },
          {
            "ref": "W2",
            "from": "J21",
            "to": "bottom-minus-21"
          }
        ],
        "locked": ["B1", "R1", "R2", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "r1-big",
        "ref": "R1",
        "kind": "value",
        "value": 10000
      },
      "faultOptions": [
        {
          "id": "r1-big",
          "text": "fault.r1",
          "misconception": null
        },
        {
          "id": "r2-small",
          "text": "fault.r2",
          "misconception": null
        },
        {
          "id": "battery-low",
          "text": "fault.weak",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R2",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "R2",
          "cost": 2
        }
      ],
      "par": {
        "measurementCost": 3
      },
      "diagnostics": [
        {
          "when": {
            "option": "r2-small"
          },
          "misconception": null,
          "feedback": "fb.r2"
        },
        {
          "when": {
            "option": "battery-low"
          },
          "misconception": null,
          "feedback": "fb.weak"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-divider-part-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-divider-part-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "voltage-divider",
      "role": "target"
    },
    {
      "id": "ratio",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "r2": 470,
    "minV": 2.5,
    "maxV": 3.5,
    "minR": 739.0,
    "maxR": 1220.0,
    "goodR": 1000,
    "goodV": 2.878
  },
  "representation": "both",
  "opener": "part-built",
  "text": {
    "en": {
      "junior": {
        "prompt": "R2 and the wires are in. Choose R1 so that the meter across R2 reads {minV|V} to {maxV|V}."
      },
      "standard": {
        "prompt": "Part-built: R2 ({r2|ohm}) and the wires are in place. Choose and fit R1 so that R2 gets {minV|V} to {maxV|V} of the {supply|V}."
      },
      "explain": "The same current flows through R1 and R2, so each takes a share of the {supply|V} in proportion to its resistance: the voltage across R2 is {supply|V} × R2 ÷ (R1 + R2). For {minV|V} to {maxV|V} across the {r2|ohm} R2, R1 must be {minR|ohm} to {maxR|ohm}. A {goodR|ohm} resistor gives {goodV|V}.",
      "hints": [
        {
          "level": 1,
          "text": "R2 should get about a third of the battery. How big must R1 be compared with R2?"
        },
        {
          "level": 2,
          "text": "The same current flows through both resistors, so the bigger one takes the bigger share."
        },
        {
          "level": 3,
          "text": "The voltage across R2 is {supply|V} × R2 ÷ (R1 + R2). Try each R1 in that."
        }
      ],
      "teach": {
        "ask": "If R2 gets a third of the voltage, what fraction does R1 get?",
        "adultNote": "Two thirds, so R1 must be about twice R2. Ratios make dividers quick to estimate."
      },
      "strings": {
        "fb.none": "No current: the loop is not complete, so R2 gets nothing. Join the + side to R2 through R1.",
        "fb.low": "R2 gets less than {minV|V}: R1 is taking too big a share. Use a smaller R1.",
        "fb.high": "R2 gets more than {maxV|V}: R1 is taking too small a share. Use a bigger R1.",
        "predict.q": "If you used a bigger R1, R2's voltage would…",
        "predict.right": "Go down: R1 takes a bigger share",
        "predict.w1": "Go up: a bigger resistor lets more through",
        "predict.w2": "Stay the same: the battery sets it"
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t4-divider-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R2",
            "part": "resistor-470",
            "at": "G18",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J21",
            "to": "bottom-minus-21"
          },
          {
            "ref": "W2",
            "from": "top-plus-18",
            "to": "A18"
          }
        ],
        "locked": ["B1", "R2", "W1", "W2"]
      },
      "tray": ["resistor-220", "resistor-470", "resistor-1000"],
      "predict": {
        "question": "predict.q",
        "options": [
          {
            "text": "predict.right",
            "misconception": null
          },
          {
            "text": "predict.w1",
            "misconception": "divider-share-backwards"
          },
          {
            "text": "predict.w2",
            "misconception": null
          }
        ],
        "answer": 0
      },
      "checks": [
        {
          "measure": "voltage",
          "at": "R2",
          "min": 2.5,
          "max": 3.5,
          "unit": "V"
        }
      ],
      "constraints": {
        "maxAddedParts": 1
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "R2"],
          "min": 738.6,
          "max": 1222.0,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "voltage",
            "at": "R2",
            "max": 0.01
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "R2",
            "max": 2.5
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "R2",
            "min": 3.5
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": ["battery-9v", "resistor-1000", "resistor-470", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-divider-worked-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-divider-worked-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "voltage-divider",
      "role": "target"
    },
    {
      "id": "series-voltage-sharing",
      "role": "uses"
    },
    {
      "id": "ratio",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "r1": 1000,
    "r2": 1000,
    "halfV": 4.5,
    "current": 0.0045
  },
  "representation": "both",
  "opener": "worked",
  "text": {
    "en": {
      "junior": {
        "prompt": "Two resistors share a 9 V battery. Follow the steps, then press Run and read the meter across R2."
      },
      "standard": {
        "prompt": "A worked example: R1 and R2 ({r1|ohm} each) in series across {supply|V}. Follow the steps to find the voltage across R2, then press Run."
      },
      "explain": "The same current flows through both resistors, so V = I × R gives each a share in proportion to its resistance. Equal resistors share equally: {halfV|V} each. In general, the voltage across R2 is {supply|V} × R2 ÷ (R1 + R2). This is a voltage divider: a way to get a smaller voltage from a bigger one.",
      "hints": [
        {
          "level": 1,
          "text": "Do the two resistors carry the same current?"
        },
        {
          "level": 2,
          "text": "Same current, so each resistor's voltage is I × R."
        },
        {
          "level": 3,
          "text": "The current is {supply|V} ÷ (R1 + R2). Multiply it by R2."
        }
      ],
      "teach": {
        "ask": "If R2 were made bigger, would its share go up or down?",
        "adultNote": "Up: the bigger resistor always takes the bigger share. Listen for the opposite, a common mix-up."
      },
      "strings": {
        "predict.q": "The meter across R2 will read…",
        "predict.right": "{halfV|V}: equal resistors share equally",
        "predict.whole": "{supply|V}",
        "predict.first": "0 V: R1 takes it all first",
        "fb.off": "No current: the switch is open. Close it and run again."
      },
      "steps": [
        "R1 and R2 are in series, so the same current flows through both: I = {supply|V} ÷ ({r1|ohm} + {r2|ohm}) = {current|mA}.",
        "Each resistor's voltage is V = I × R. R2 gets {current|mA} × {r2|ohm} = {halfV|V}.",
        "The two shares add up to the supply: {halfV|V} + {halfV|V} = {supply|V}.",
        "In one line: V across R2 = {supply|V} × R2 ÷ (R1 + R2). Equal resistors give half.",
        "Press Run and read R2. Then open the switch: with no current, R2 gets nothing."
      ]
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t4-divider-worked-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "C14",
            "rotation": 0,
            "state": "closed"
          },
          {
            "ref": "R1",
            "part": "resistor-1000",
            "at": "E16",
            "rotation": 90
          },
          {
            "ref": "R2",
            "part": "resistor-1000",
            "at": "I16",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-14",
            "to": "A14"
          },
          {
            "ref": "W2",
            "from": "J19",
            "to": "bottom-minus-19"
          }
        ],
        "locked": ["B1", "S1", "R1", "R2", "W1", "W2"]
      },
      "tray": [],
      "predict": {
        "question": "predict.q",
        "options": [
          {
            "text": "predict.right",
            "misconception": null
          },
          {
            "text": "predict.whole",
            "misconception": "whole-voltage-on-one-part"
          },
          {
            "text": "predict.first",
            "misconception": "current-used-up"
          }
        ],
        "answer": 0
      },
      "checks": [
        {
          "measure": "voltage",
          "at": "R2",
          "min": 4.4,
          "max": 4.6,
          "unit": "V"
        }
      ],
      "par": {
        "addedParts": 0
      },
      "accepted": [
        {
          "measure": "voltage",
          "at": "R2",
          "min": 4.5,
          "max": 4.5,
          "unit": "V"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "voltage",
            "at": "R2",
            "max": 4.4
          },
          "misconception": null,
          "feedback": "fb.off"
        }
      ]
    }
  ],
  "kit": ["battery-9v", "switch-slide", "resistor-1000", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-heater-brief-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-heater-brief-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "power",
      "role": "target"
    },
    {
      "id": "ratings-and-margin",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 6,
    "bulbR": 15,
    "minP": 0.1,
    "maxP": 0.2,
    "budget": 3,
    "goodA": 0.09677,
    "goodP": 0.1405,
    "rP": 0.4402
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Dim the bulb on the {supply|V} pack so it takes {minP|W} to {maxP|W}. Watch out: the resistor will get hot. You have {budget} coins."
      },
      "standard": {
        "prompt": "Design brief: a {bulbR|ohm} bulb on {supply|V} must take {minP|W} to {maxP|W}. Choose the resistor, and make sure it can take the heat. Budget: {budget} coins."
      },
      "explain": "A 47 Ω resistor in series gives I = {supply|V} ÷ 62 Ω = {goodA|mA}, so the bulb takes {goodP|W}. The resistor takes I² × 47 Ω = {rP|W}: nearly twice what a standard 0.25 W resistor can handle, so the brief needs the 1 W part, which costs more. At {rP|W} it runs below half its 1 W rating, a safe margin. Choosing a part means checking its power, not just its value.",
      "hints": [
        {
          "level": 1,
          "text": "The resistor and the bulb carry the same current. Which one has the bigger resistance?"
        },
        {
          "level": 2,
          "text": "P = I² × R for each part in series: the bigger resistance takes the bigger power."
        },
        {
          "level": 3,
          "text": "Work out the current, then the power in the resistor. Is it under its rating?"
        }
      ],
      "teach": {
        "ask": "Which part gets hotter here: the bulb or the resistor?",
        "adultNote": "The resistor: it has the bigger resistance and the same current, so it takes about three times the power. Learners often expect the bulb, because it glows."
      },
      "strings": {
        "predict.q": "With a 47 Ω resistor in series, the resistor will take about…",
        "predict.right": "About 0.44 W: more than a standard 0.25 W resistor can handle",
        "predict.small": "0.1 W: resistors only take a little",
        "predict.none": "Nothing: a resistor only limits the current",
        "fb.none": "No current: the loop is not complete.",
        "fb.low": "The bulb takes less than {minP|W}: use a smaller resistor.",
        "fb.high": "The bulb takes more than {maxP|W}: use a bigger resistor."
      }
    }
  },
  "stages": [
    {
      "mechanic": "design-brief",
      "schematicLayout": "layouts/elec-t3-lamp-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "L1",
            "part": "bulb-small",
            "at": "F12",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J14",
            "to": "bottom-minus-14"
          }
        ],
        "locked": ["B1", "L1", "W1"]
      },
      "tray": ["resistor-47-1w", "resistor-100", "resistor-220"],
      "predict": {
        "question": "predict.q",
        "options": [
          {
            "text": "predict.right",
            "misconception": null
          },
          {
            "text": "predict.small",
            "misconception": null
          },
          {
            "text": "predict.none",
            "misconception": null
          }
        ],
        "answer": 0
      },
      "budget": 3,
      "checks": [
        {
          "measure": "power",
          "at": "L1",
          "min": 0.1,
          "max": 0.2,
          "unit": "W"
        }
      ],
      "par": {
        "cost": 3
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "L1"],
          "min": 36.97,
          "max": 58.48,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "power",
            "at": "L1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "power",
            "at": "L1",
            "max": 0.1
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "power",
            "at": "L1",
            "min": 0.2
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ],
      "constraints": {
        "maxAddedParts": 1
      }
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-hot-led-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-hot-led-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "power",
      "role": "target"
    },
    {
      "id": "ratings-and-margin",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "label": 470,
    "faultA": 0.1489,
    "faultP": 0.2979,
    "designP": 0.02979,
    "maxA": 0.02,
    "ledDrop": 2,
    "faultRP": 1.042
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The LED is blazing and getting hot. Its resistor is labelled 470 Ω. Find out what is wrong."
      },
      "standard": {
        "prompt": "A red LED with a resistor labelled {label|ohm} on {supply|V} is far too bright and hot. Choose your readings, then name the fault."
      },
      "explain": "R1 still has 7 V across it, so it is in the loop and not shorted, and a shorted LED would be dark, not blazing. So R1 is letting far too much current through: its value is wrong. The current would read {faultA|mA}, so R1 = 7 V ÷ {faultA|mA} = 47 Ω, a tenth of its label. The LED now takes {ledDrop|V} × {faultA|mA} = {faultP|W} instead of {designP|W}, far past its {maxA|mA} rating; it will soon fail. R1 itself takes 7 V × {faultA|mA} = {faultRP|W}, four times a standard 0.25 W resistor's rating, so it is overheating too.",
      "hints": [
        {
          "level": 1,
          "text": "Too bright means too much current. What sets the current?"
        },
        {
          "level": 2,
          "text": "If R1 still has 7 V across it, it is still in the loop. So is its resistance right?"
        },
        {
          "level": 3,
          "text": "Measure across R1."
        }
      ],
      "teach": {
        "ask": "How much more power is the LED taking than it was designed for?",
        "adultNote": "Ten times the current at the same 2 V means ten times the power. Mixing up a resistor's bands by one colour is a tenfold mistake."
      },
      "strings": {
        "fault.small": "R1 is much smaller than its label",
        "fault.r1short": "Something is joining R1's legs (R1 is shorted)",
        "fault.ledshort": "Something is joining the LED's legs (the LED is shorted)",
        "fb.r1short": "A shorted R1 would have 0 V across it. R1 reads 7 V.",
        "fb.ledshort": "A shorted LED gets no current through it, so it would be dark, not blazing.",
        "symptom": "The LED is far too bright and getting hot."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t3-broken-resistor-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-470",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "G5",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J6",
            "to": "bottom-minus-6"
          }
        ],
        "locked": ["B1", "R1", "D1", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "r1-small",
        "ref": "R1",
        "kind": "value",
        "value": 47
      },
      "faultOptions": [
        {
          "id": "r1-small",
          "text": "fault.small",
          "misconception": null
        },
        {
          "id": "r1-short",
          "text": "fault.r1short",
          "misconception": null
        },
        {
          "id": "d1-short",
          "text": "fault.ledshort",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "D1",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "D1",
          "cost": 2
        },
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        }
      ],
      "par": {
        "measurementCost": 1
      },
      "diagnostics": [
        {
          "when": {
            "option": "r1-short"
          },
          "misconception": null,
          "feedback": "fb.r1short"
        },
        {
          "when": {
            "option": "d1-short"
          },
          "misconception": null,
          "feedback": "fb.ledshort"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-hybrid-and-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-hybrid-and-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "logic-gates",
      "role": "target"
    },
    {
      "id": "voltage-measurement",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 6,
    "ledDrop": 2,
    "resistorV": 4,
    "minA": 0.002,
    "maxA": 0.005,
    "minR": 800,
    "maxR": 2000,
    "goodA": 0.004
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Both switches are on, but the AND gate's LED is dark. Find the fault, then fit a new switch and switch it on."
      },
      "standard": {
        "prompt": "Both switches are closed, yet the AND gate's LED is dark. Find the fault, then fit a new switch in S2's place and close it."
      },
      "explain": "R2 read 0 V, so input B was low although S2 was closed: S2 did not make contact. A new switch from the + rail to input B (column 16), closed, makes both inputs high, so the AND gate's output goes high and the LED lights at {goodA|mA}.",
      "hints": [
        {
          "level": 1,
          "text": "Are both inputs of the AND gate really high?"
        },
        {
          "level": 2,
          "text": "An input's level shows across its pull-down resistor."
        },
        {
          "level": 3,
          "text": "Measure across R2. For the repair, the new switch goes from the + rail (column 16) down to row B, pointing down."
        }
      ],
      "teach": {
        "ask": "Once the new switch is in, what must you do before you press Run?",
        "adultNote": "Close it: a new switch starts open. The AND gate needs both inputs high."
      },
      "strings": {
        "symptom": "Both switches are on, but the LED is dark.",
        "fault.s2": "Switch S2 is broken (it does not close)",
        "fault.s1": "Switch S1 is broken (it does not close)",
        "fault.gate": "The AND gate is broken",
        "fb.s1": "If S1 were broken, R1 would read 0 V.",
        "fb.gate": "Check the inputs first: one of them is low, so the gate is doing its job.",
        "stage2.prompt": "Found it. Fit a new switch in S2's place (top + rail, column 16, pointing down) and close it.",
        "fb.dark": "The LED is dark: input B is still low. Is the new switch from the + rail to column 16, and is it closed?"
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t4-logic-done.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "U1",
            "part": "gate-and",
            "at": "E14",
            "rotation": 0
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "top-plus-14",
            "rotation": 90,
            "state": "closed"
          },
          {
            "ref": "R1",
            "part": "resistor-10k",
            "at": "D14",
            "rotation": 180
          },
          {
            "ref": "S2",
            "part": "switch-slide",
            "at": "top-plus-16",
            "rotation": 90,
            "state": "closed"
          },
          {
            "ref": "R2",
            "part": "resistor-10k",
            "at": "D16",
            "rotation": 0
          },
          {
            "ref": "R3",
            "part": "resistor-1000",
            "at": "G17",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "H20",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "A11",
            "to": "top-minus-11"
          },
          {
            "ref": "W2",
            "from": "A19",
            "to": "top-minus-19"
          },
          {
            "ref": "W3",
            "from": "J21",
            "to": "bottom-minus-21"
          },
          {
            "ref": "W4",
            "from": "J15",
            "to": "J17"
          }
        ],
        "locked": ["B1", "U1", "S1", "R1", "S2", "R2", "R3", "D1", "W1", "W2", "W3", "W4"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "s2-broken",
        "ref": "S2",
        "kind": "open"
      },
      "faultOptions": [
        {
          "id": "s2-broken",
          "text": "fault.s2",
          "misconception": null
        },
        {
          "id": "s1-broken",
          "text": "fault.s1",
          "misconception": null
        },
        {
          "id": "gate-broken",
          "text": "fault.gate",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R2",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R3",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "D1",
          "cost": 1
        }
      ],
      "par": {
        "measurementCost": 1
      },
      "diagnostics": [
        {
          "when": {
            "option": "s1-broken"
          },
          "misconception": null,
          "feedback": "fb.s1"
        },
        {
          "when": {
            "option": "gate-broken"
          },
          "misconception": null,
          "feedback": "fb.gate"
        }
      ]
    },
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t4-logic-fix-b.json",
      "model": "circuit-dc",
      "prompt": "stage2.prompt",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "U1",
            "part": "gate-and",
            "at": "E14",
            "rotation": 0
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "top-plus-14",
            "rotation": 90,
            "state": "closed"
          },
          {
            "ref": "R1",
            "part": "resistor-10k",
            "at": "D14",
            "rotation": 180
          },
          {
            "ref": "R2",
            "part": "resistor-10k",
            "at": "D16",
            "rotation": 0
          },
          {
            "ref": "R3",
            "part": "resistor-1000",
            "at": "G17",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "H20",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "A11",
            "to": "top-minus-11"
          },
          {
            "ref": "W2",
            "from": "A19",
            "to": "top-minus-19"
          },
          {
            "ref": "W3",
            "from": "J21",
            "to": "bottom-minus-21"
          },
          {
            "ref": "W4",
            "from": "J15",
            "to": "J17"
          }
        ],
        "locked": ["B1", "U1", "S1", "R1", "R2", "R3", "D1", "W1", "W2", "W3", "W4"]
      },
      "tray": ["switch-slide"],
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.002,
          "max": 0.005,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 1
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.004,
          "max": 0.004,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.002
          },
          "misconception": "and-gate-any-input",
          "feedback": "fb.dark"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-hybrid-burnt-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-hybrid-burnt-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "power",
      "role": "target"
    },
    {
      "id": "ratings-and-margin",
      "role": "uses"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "oldR": 100,
    "oldA": 0.07,
    "oldP": 0.49,
    "rating": 0.25,
    "minA": 0.01,
    "maxA": 0.02,
    "minR": 350,
    "maxR": 700,
    "goodR": 470,
    "goodA": 0.01489,
    "goodP": 0.1043
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The LED has gone dark and its resistor looks scorched. Find the fault, then fit a resistor that will not burn."
      },
      "standard": {
        "prompt": "A red LED with a {oldR|ohm} resistor on {supply|V} has gone dark. Find the fault, then fit a resistor so that the LED carries {minA|mA} to {maxA|mA}."
      },
      "explain": "The whole {supply|V} sat across R1, so R1 had burnt open. With only {oldR|ohm}, the circuit carried 7 V ÷ {oldR|ohm} = {oldA|mA} (far over the LED's 20 mA too, so a real LED may have been damaged as well), and R1 took I² × R = {oldP|W}, about twice its {rating|W} rating. A {goodR|ohm} resistor gives {goodA|mA}, and takes only {goodP|W}.",
      "hints": [
        {
          "level": 1,
          "text": "Where does the whole supply voltage appear in a broken loop?"
        },
        {
          "level": 2,
          "text": "A scorched part has taken more power than its rating. P = I² × R."
        },
        {
          "level": 3,
          "text": "Measure across R1. For the repair, the resistor gets 7 V; divide by the current you want."
        }
      ],
      "teach": {
        "ask": "Why did the old resistor burn?",
        "adultNote": "Too small a resistance let a large current flow, and the power I² × R went far past its rating. Checking power is part of choosing a resistor."
      },
      "strings": {
        "symptom": "The LED is dark, and R1 looks scorched.",
        "fault.r1": "R1 has burnt out (open)",
        "fault.led": "The LED is broken (open)",
        "fault.flat": "The battery is flat",
        "fb.led": "A broken LED would have the whole {supply|V} across it, and R1 would read 0 V.",
        "fb.flat": "A flat battery could not put {supply|V} across R1.",
        "stage2.prompt": "Found it. Fit a new resistor so that the LED carries {minA|mA} to {maxA|mA}.",
        "fb.none": "No current: fit the resistor across the gap.",
        "fb.low": "Less than {minA|mA}: use a smaller resistor.",
        "fb.high": "More than {maxA|mA}: too much current for the LED, and more heat in the resistor. Use a bigger one."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t3-broken-resistor-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-100",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "G5",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J6",
            "to": "bottom-minus-6"
          }
        ],
        "locked": ["B1", "R1", "D1", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "r1-open",
        "ref": "R1",
        "kind": "open"
      },
      "faultOptions": [
        {
          "id": "r1-open",
          "text": "fault.r1",
          "misconception": null
        },
        {
          "id": "d1-open",
          "text": "fault.led",
          "misconception": null
        },
        {
          "id": "battery-flat",
          "text": "fault.flat",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "D1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "D1",
          "cost": 2
        }
      ],
      "par": {
        "measurementCost": 1
      },
      "diagnostics": [
        {
          "when": {
            "option": "d1-open"
          },
          "misconception": null,
          "feedback": "fb.led"
        },
        {
          "when": {
            "option": "battery-flat"
          },
          "misconception": null,
          "feedback": "fb.flat"
        }
      ]
    },
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t3-led-014.json",
      "model": "circuit-dc",
      "prompt": "stage2.prompt",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "G5",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J6",
            "to": "bottom-minus-6"
          }
        ],
        "locked": ["B1", "D1", "W1", "W2"]
      },
      "tray": ["resistor-100", "resistor-220", "resistor-470", "resistor-1000"],
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.01,
          "max": 0.02,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 1
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "D1"],
          "min": 350,
          "max": 700,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.01
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.02
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": ["battery-9v", "led-red", "resistor-470", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-hybrid-divider-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-hybrid-divider-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "voltage-divider",
      "role": "target"
    },
    {
      "id": "open-and-short-faults",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "minV": 4,
    "maxV": 5,
    "minR": 800,
    "maxR": 1250
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The divider's output is 0 V. Find the fault, then fit a new R1 so the output is {minV|V} to {maxV|V}."
      },
      "standard": {
        "prompt": "R1 and R2 (1 kΩ each) divide {supply|V}, but R2 reads 0 V. Find the fault, then fit a new R1 so that R2 gets {minV|V} to {maxV|V}."
      },
      "explain": "No current flowed, so R1 was open (a shorted R2 would have carried 9 mA). For the repair, the voltage across R2 is {supply|V} × 1 kΩ ÷ (R1 + 1 kΩ): for {minV|V} to {maxV|V}, R1 must be {minR|ohm} to {maxR|ohm}, and a new 1 kΩ gives 4.5 V.",
      "hints": [
        {
          "level": 1,
          "text": "0 V across R2: no current, or no resistance in R2?"
        },
        {
          "level": 2,
          "text": "The current tells an open R1 from a shorted R2."
        },
        {
          "level": 3,
          "text": "Measure the current through R2. For the repair, R2's share is R2 ÷ (R1 + R2)."
        }
      ],
      "teach": {
        "ask": "Could you have found this fault with the voltmeter alone?",
        "adultNote": "No: an open R1 and a shorted R2 give the same voltages. One current reading settles it."
      },
      "strings": {
        "fault.r1open": "R1 is broken (open)",
        "fault.r1short": "Something is joining R1's legs (R1 is shorted)",
        "fault.r2open": "R2 is broken (open)",
        "fault.r2short": "Something is joining R2's legs (R2 is shorted)",
        "symptom": "The output across R2 reads 0 V.",
        "fb.r1short": "A shorted R1 would put the whole {supply|V} across R2.",
        "fb.r2open": "A broken R2 would have the whole {supply|V} across it.",
        "fb.r2short": "A shorted R2 would still carry about 9 mA. The meter shows none.",
        "stage2.prompt": "Found it. Fit a new R1 so that R2 gets {minV|V} to {maxV|V}.",
        "fb.none": "No current: fit R1 between the + side and R2.",
        "fb.low": "R2 gets less than {minV|V}: use a smaller R1.",
        "fb.high": "R2 gets more than {maxV|V}: use a bigger R1."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t4-divider-diag.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-1000",
            "at": "E18",
            "rotation": 90
          },
          {
            "ref": "R2",
            "part": "resistor-1000",
            "at": "G18",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-18",
            "to": "A18"
          },
          {
            "ref": "W2",
            "from": "J21",
            "to": "bottom-minus-21"
          }
        ],
        "locked": ["B1", "R1", "R2", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "r1-open",
        "ref": "R1",
        "kind": "open"
      },
      "faultOptions": [
        {
          "id": "r1-open",
          "text": "fault.r1open",
          "misconception": null
        },
        {
          "id": "r1-short",
          "text": "fault.r1short",
          "misconception": null
        },
        {
          "id": "r2-open",
          "text": "fault.r2open",
          "misconception": null
        },
        {
          "id": "r2-short",
          "text": "fault.r2short",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R2",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "R2",
          "cost": 2
        },
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        }
      ],
      "par": {
        "measurementCost": 2
      },
      "diagnostics": [
        {
          "when": {
            "option": "r1-short"
          },
          "misconception": null,
          "feedback": "fb.r1short"
        },
        {
          "when": {
            "option": "r2-open"
          },
          "misconception": null,
          "feedback": "fb.r2open"
        },
        {
          "when": {
            "option": "r2-short"
          },
          "misconception": null,
          "feedback": "fb.r2short"
        }
      ]
    },
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t4-divider-001.json",
      "model": "circuit-dc",
      "prompt": "stage2.prompt",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R2",
            "part": "resistor-1000",
            "at": "G18",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J21",
            "to": "bottom-minus-21"
          }
        ],
        "locked": ["B1", "R2", "W1"]
      },
      "tray": ["resistor-220", "resistor-470", "resistor-1000"],
      "checks": [
        {
          "measure": "voltage",
          "at": "R2",
          "min": 4,
          "max": 5,
          "unit": "V"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "R2"],
          "min": 800,
          "max": 1250,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "voltage",
            "at": "R2",
            "max": 0.01
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "R2",
            "max": 4
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "R2",
            "min": 5
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-hybrid-divider-002.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-hybrid-divider-002",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "voltage-divider",
      "role": "target"
    },
    {
      "id": "open-and-short-faults",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "minV": 5.5,
    "maxV": 6.5,
    "r2": 1000,
    "minR": 384.7,
    "maxR": 636.3,
    "goodV": 6.122
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "This divider should give about 6 V, but its output reads the full 9 V. Find the fault, then fit a new R1."
      },
      "standard": {
        "prompt": "R1 (470 Ω) and R2 (1 kΩ) divide {supply|V}; R2 should get about 6 V but reads {supply|V}. Find the fault, then fit a new R1 so that R2 gets {minV|V} to {maxV|V}."
      },
      "explain": "Current was flowing (9 mA), so R2 was not broken: R1 was shorted, taking no share. For the repair, R2 gets {supply|V} × 1 kΩ ÷ (R1 + 1 kΩ): for {minV|V} to {maxV|V}, R1 must be {minR|ohm} to {maxR|ohm}, and a new 470 Ω gives {goodV|V}.",
      "hints": [
        {
          "level": 1,
          "text": "The full supply across R2: is R2 broken, or is R1 taking nothing?"
        },
        {
          "level": 2,
          "text": "The current tells them apart."
        },
        {
          "level": 3,
          "text": "Measure the current through R1. For the repair, R2's share is R2 ÷ (R1 + R2)."
        }
      ],
      "teach": {
        "ask": "Why does a shorted R1 give R2 the whole supply?",
        "adultNote": "R1 drops nothing, so all of the battery's voltage is left for R2. The shares still add up to the supply."
      },
      "strings": {
        "fault.r1open": "R1 is broken (open)",
        "fault.r1short": "Something is joining R1's legs (R1 is shorted)",
        "fault.r2open": "R2 is broken (open)",
        "fault.r2short": "Something is joining R2's legs (R2 is shorted)",
        "symptom": "The output across R2 reads the full 9 V.",
        "fb.r1open": "An open R1 would leave R2 with 0 V.",
        "fb.r2open": "A broken R2 would stop the current. Current is flowing.",
        "fb.r2short": "A shorted R2 would read 0 V.",
        "stage2.prompt": "Found it. Fit a new R1 so that R2 gets {minV|V} to {maxV|V}.",
        "fb.none": "No current: fit R1 between the + side and R2.",
        "fb.low": "R2 gets less than {minV|V}: use a smaller R1.",
        "fb.high": "R2 gets more than {maxV|V}: use a bigger R1."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t4-divider-diag.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-470",
            "at": "E18",
            "rotation": 90
          },
          {
            "ref": "R2",
            "part": "resistor-1000",
            "at": "G18",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-18",
            "to": "A18"
          },
          {
            "ref": "W2",
            "from": "J21",
            "to": "bottom-minus-21"
          }
        ],
        "locked": ["B1", "R1", "R2", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "r1-short",
        "ref": "R1",
        "kind": "short"
      },
      "faultOptions": [
        {
          "id": "r1-open",
          "text": "fault.r1open",
          "misconception": null
        },
        {
          "id": "r1-short",
          "text": "fault.r1short",
          "misconception": null
        },
        {
          "id": "r2-open",
          "text": "fault.r2open",
          "misconception": null
        },
        {
          "id": "r2-short",
          "text": "fault.r2short",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R2",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "R1",
          "cost": 2
        },
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        }
      ],
      "par": {
        "measurementCost": 2
      },
      "diagnostics": [
        {
          "when": {
            "option": "r1-open"
          },
          "misconception": null,
          "feedback": "fb.r1open"
        },
        {
          "when": {
            "option": "r2-open"
          },
          "misconception": null,
          "feedback": "fb.r2open"
        },
        {
          "when": {
            "option": "r2-short"
          },
          "misconception": null,
          "feedback": "fb.r2short"
        }
      ]
    },
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t4-divider-001.json",
      "model": "circuit-dc",
      "prompt": "stage2.prompt",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R2",
            "part": "resistor-1000",
            "at": "G18",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J21",
            "to": "bottom-minus-21"
          }
        ],
        "locked": ["B1", "R2", "W1"]
      },
      "tray": ["resistor-220", "resistor-470", "resistor-1000"],
      "checks": [
        {
          "measure": "voltage",
          "at": "R2",
          "min": 5.5,
          "max": 6.5,
          "unit": "V"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "R2"],
          "min": 384.7,
          "max": 636.3,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "voltage",
            "at": "R2",
            "max": 0.01
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "R2",
            "max": 5.5
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "R2",
            "min": 6.5
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-hybrid-not-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-hybrid-not-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "logic-gates",
      "role": "target"
    },
    {
      "id": "voltage-measurement",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 6,
    "ledDrop": 2,
    "resistorV": 4,
    "minA": 0.002,
    "maxA": 0.005,
    "minR": 800,
    "maxR": 2000,
    "goodA": 0.004
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The switch is off, so the NOT gate's LED should be lit, but it is dark. Find the fault, then fit a new switch and turn it on: the LED should go dark."
      },
      "standard": {
        "prompt": "A NOT gate with S1 open should light its LED, but the LED is dark. Find the fault, then fit a new switch in S1's place and close it, so the input is high and the LED goes dark."
      },
      "explain": "R1 read {supply|V}: the input was high although S1 was meant to be open, so S1 was stuck closed. A NOT gate inverts, so its output was low. The new switch, closed, joins the input to the + rail: R1 reads {supply|V}, the output goes low and the LED goes dark. Open it and R1 holds the input low; the output goes high and the LED lights at {goodA|mA}.",
      "hints": [
        {
          "level": 1,
          "text": "With the switch off, should the input be high or low?"
        },
        {
          "level": 2,
          "text": "The input's level shows across R1."
        },
        {
          "level": 3,
          "text": "Measure across R1. For the repair, fit the new switch from the + rail (column 14) down to row B, and close it."
        }
      ],
      "teach": {
        "ask": "Why does the LED light when the switch is open?",
        "adultNote": "Open switch → input low (held by R1) → a NOT gate's output is high. Learners often expect 'switch off, light off'."
      },
      "strings": {
        "symptom": "The switch is off, but the LED is dark.",
        "fault.stuck": "Switch S1 is stuck closed",
        "fault.gate": "The NOT gate is broken",
        "fault.r3": "R3 is broken (open)",
        "fb.gate": "Check the input first: it is high, so a low output is exactly what a NOT gate gives.",
        "fb.r3": "With R3 open, R1 would still read 0 V with the switch off. It reads {supply|V}.",
        "stage2.prompt": "Found it. Fit a new switch in S1's place (top + rail, column 14, pointing down) and close it. With the input high, the LED should go dark.",
        "fb.low": "The LED is lit: R1 reads 0 V, so the input is still low and the NOT gate's output is high. Is the new switch in S1's place, and closed?"
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t4-not-done.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "U1",
            "part": "gate-not",
            "at": "E14",
            "rotation": 0
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "top-plus-14",
            "rotation": 90,
            "state": "open"
          },
          {
            "ref": "R1",
            "part": "resistor-10k",
            "at": "D14",
            "rotation": 180
          },
          {
            "ref": "R3",
            "part": "resistor-1000",
            "at": "G17",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "H20",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "A11",
            "to": "top-minus-11"
          },
          {
            "ref": "W3",
            "from": "J21",
            "to": "bottom-minus-21"
          },
          {
            "ref": "W4",
            "from": "J15",
            "to": "J17"
          }
        ],
        "locked": ["B1", "U1", "S1", "R1", "R3", "D1", "W1", "W3", "W4"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "s1-stuck",
        "ref": "S1",
        "kind": "short"
      },
      "faultOptions": [
        {
          "id": "s1-stuck",
          "text": "fault.stuck",
          "misconception": null
        },
        {
          "id": "gate-broken",
          "text": "fault.gate",
          "misconception": null
        },
        {
          "id": "r3-open",
          "text": "fault.r3",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R3",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "D1",
          "cost": 1
        }
      ],
      "par": {
        "measurementCost": 1
      },
      "diagnostics": [
        {
          "when": {
            "option": "gate-broken"
          },
          "misconception": "not-gate-follows-input",
          "feedback": "fb.gate"
        },
        {
          "when": {
            "option": "r3-open"
          },
          "misconception": null,
          "feedback": "fb.r3"
        }
      ]
    },
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t4-not-fix.json",
      "model": "circuit-dc",
      "prompt": "stage2.prompt",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "U1",
            "part": "gate-not",
            "at": "E14",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-10k",
            "at": "D14",
            "rotation": 180
          },
          {
            "ref": "R3",
            "part": "resistor-1000",
            "at": "G17",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "H20",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "A11",
            "to": "top-minus-11"
          },
          {
            "ref": "W3",
            "from": "J21",
            "to": "bottom-minus-21"
          },
          {
            "ref": "W4",
            "from": "J15",
            "to": "J17"
          }
        ],
        "locked": ["B1", "U1", "R1", "R3", "D1", "W1", "W3", "W4"]
      },
      "tray": ["switch-slide"],
      "checks": [
        {
          "measure": "voltage",
          "at": "R1",
          "min": 5.9,
          "max": 6,
          "unit": "V"
        },
        {
          "measure": "current",
          "at": "D1",
          "max": 0.0001,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 1
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "voltage",
          "at": "R1",
          "min": 6,
          "max": 6,
          "unit": "V"
        },
        {
          "measure": "current",
          "at": "D1",
          "min": 0,
          "max": 0,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "voltage",
            "at": "R1",
            "max": 3
          },
          "misconception": null,
          "feedback": "fb.low"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-hybrid-parallel-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-hybrid-parallel-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "parallel-resistance",
      "role": "target"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "minA": 0.015,
    "maxA": 0.02,
    "faultA": 0.008537,
    "goodA": 0.01554
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The LED is only half as bright as it should be. Find the fault, then fit a resistor beside R1 to bring it back to {minA|mA} to {maxA|mA}."
      },
      "standard": {
        "prompt": "Two 820 Ω resistors in parallel limited this LED on {supply|V}; now it is dim. Find the fault, then fit a resistor beside R1 so that the LED carries {minA|mA} to {maxA|mA}."
      },
      "explain": "R2 carried no current: it was open, so R1 alone gave {faultA|mA}. A new resistor beside R1 adds a second path. With 1 kΩ beside 820 Ω, 1 ÷ R = 1 ÷ 820 + 1 ÷ 1000, so R = 451 Ω and the LED gets {goodA|mA}.",
      "hints": [
        {
          "level": 1,
          "text": "Parallel resistors share the same voltage. What differs between them?"
        },
        {
          "level": 2,
          "text": "Their currents. A broken one carries none."
        },
        {
          "level": 3,
          "text": "Measure the current through R2. For the repair, R1 and the new resistor together must be 350 Ω to 467 Ω."
        }
      ],
      "teach": {
        "ask": "Why does adding a resistor in parallel make the LED brighter?",
        "adultNote": "It adds a path for current, so the total resistance falls. Listen for 'more resistors means more resistance', which is only true in series."
      },
      "strings": {
        "symptom": "The LED glows about half as brightly as it should.",
        "fault.r2": "R2 is broken (open)",
        "fault.r1": "R1 is broken (open)",
        "fault.weak": "The battery is worn out",
        "fb.r1": "If R1 were broken, R2 would carry all the current. R2 carries none.",
        "fb.weak": "A worn-out battery would leave both resistors carrying small, equal currents.",
        "stage2.prompt": "Found it. Fit a resistor beside R1 (pointing down from D12) so that the LED carries {minA|mA} to {maxA|mA}.",
        "fb.low": "Less than {minA|mA}: the two paths together still resist too much. Try a smaller resistor beside R1.",
        "fb.high": "More than {maxA|mA}: the resistor beside R1 is too small."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t4-parallel-r-diag.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "F12",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-820",
            "at": "E12",
            "rotation": 90
          },
          {
            "ref": "R2",
            "part": "resistor-820",
            "at": "D12",
            "rotation": 90
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J13",
            "to": "bottom-minus-13"
          },
          {
            "ref": "W2",
            "from": "top-plus-12",
            "to": "A12"
          }
        ],
        "locked": ["B1", "D1", "R1", "R2", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "r2-open",
        "ref": "R2",
        "kind": "open"
      },
      "faultOptions": [
        {
          "id": "r2-open",
          "text": "fault.r2",
          "misconception": null
        },
        {
          "id": "r1-open",
          "text": "fault.r1",
          "misconception": null
        },
        {
          "id": "battery-weak",
          "text": "fault.weak",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R2",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "R1",
          "cost": 2
        },
        {
          "measure": "current",
          "at": "R2",
          "cost": 2
        }
      ],
      "par": {
        "measurementCost": 2
      },
      "diagnostics": [
        {
          "when": {
            "option": "r1-open"
          },
          "misconception": null,
          "feedback": "fb.r1"
        },
        {
          "when": {
            "option": "battery-weak"
          },
          "misconception": null,
          "feedback": "fb.weak"
        }
      ]
    },
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t4-parallel-r-fix.json",
      "model": "circuit-dc",
      "prompt": "stage2.prompt",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "F12",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-820",
            "at": "E12",
            "rotation": 90
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J13",
            "to": "bottom-minus-13"
          },
          {
            "ref": "W2",
            "from": "top-plus-12",
            "to": "A12"
          }
        ],
        "locked": ["B1", "D1", "R1", "W1", "W2"]
      },
      "tray": ["resistor-220", "resistor-470", "resistor-1000"],
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.015,
          "max": 0.02,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 1
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.0155,
          "max": 0.0156,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.015
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.02
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": ["battery-9v", "led-red", "resistor-820", "resistor-1000", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-hybrid-power-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-hybrid-power-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "power",
      "role": "target"
    },
    {
      "id": "voltage-measurement",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "weakV": 3,
    "bulbR": 15,
    "faultP": 0.6,
    "minP": 1,
    "maxP": 1.5,
    "goodP": 1.35
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The bulb is dimmer than it should be. Find out why, then fit a battery that gives it {minP|W} to {maxP|W}."
      },
      "standard": {
        "prompt": "A {bulbR|ohm} bulb straight across a {supply|V} pack should take {goodP|W}, but it is dim. Find the fault, then fit a battery so that the bulb takes {minP|W} to {maxP|W}."
      },
      "explain": "The pack read only {weakV|V}: worn out. With {weakV|V} the bulb takes V² ÷ R = {faultP|W}. A fresh {supply|V} pack gives {goodP|W}; a 9 V battery would give 5.4 W, far too much for this bulb.",
      "hints": [
        {
          "level": 1,
          "text": "The bulb is dim: less power. What could have dropped?"
        },
        {
          "level": 2,
          "text": "Power is V² ÷ R for the bulb alone. A small drop in voltage makes a big drop in power."
        },
        {
          "level": 3,
          "text": "Measure across B1. For the repair, work out V² ÷ {bulbR|ohm} for each battery."
        }
      ],
      "teach": {
        "ask": "The pack lost a third of its voltage. How much of the power did the bulb lose?",
        "adultNote": "More than half: power goes with the square of the voltage, so two thirds of the voltage gives four ninths of the power."
      },
      "strings": {
        "symptom": "The bulb glows dimly.",
        "fault.weak": "The pack is worn out",
        "fault.bulb": "The bulb has a higher resistance than it should",
        "fb.bulb": "A higher-resistance bulb would still have the pack's full {supply|V} across it. Measure across B1.",
        "stage2.prompt": "Found it. Fit a battery so that the bulb takes {minP|W} to {maxP|W}.",
        "fb.low": "The bulb takes less than {minP|W}: choose a bigger battery.",
        "fb.high": "The bulb takes more than {maxP|W}: choose a smaller battery."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t1-loop-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "L1",
            "part": "bulb-small",
            "at": "E10",
            "rotation": 90
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-10",
            "to": "A10"
          },
          {
            "ref": "W2",
            "from": "J10",
            "to": "bottom-minus-10"
          }
        ],
        "locked": ["B1", "L1", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "battery-weak",
        "ref": "B1",
        "kind": "value",
        "value": 3
      },
      "faultOptions": [
        {
          "id": "battery-weak",
          "text": "fault.weak",
          "misconception": null
        },
        {
          "id": "bulb-high",
          "text": "fault.bulb",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "L1",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "L1",
          "cost": 2
        }
      ],
      "par": {
        "measurementCost": 1
      },
      "diagnostics": [
        {
          "when": {
            "option": "bulb-high"
          },
          "misconception": null,
          "feedback": "fb.bulb"
        }
      ]
    },
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t4-power-part-001.json",
      "model": "circuit-dc",
      "prompt": "stage2.prompt",
      "start": {
        "placed": [
          {
            "ref": "L1",
            "part": "bulb-small",
            "at": "E10",
            "rotation": 90
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-10",
            "to": "A10"
          },
          {
            "ref": "W2",
            "from": "J10",
            "to": "bottom-minus-10"
          }
        ],
        "locked": ["L1", "W1", "W2"]
      },
      "tray": ["battery-2xaaa", "battery-3xaa", "battery-9v"],
      "checks": [
        {
          "measure": "power",
          "at": "L1",
          "min": 1,
          "max": 1.5,
          "unit": "W"
        }
      ],
      "constraints": {
        "maxAddedParts": 1
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "power",
          "at": "L1",
          "min": 1.35,
          "max": 1.35,
          "unit": "W"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "power",
            "at": "L1",
            "max": 1
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "power",
            "at": "L1",
            "min": 1.5
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": ["battery-3xaa", "bulb-small", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-lamp-out-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-lamp-out-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "power",
      "role": "target"
    },
    {
      "id": "ratings-and-margin",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "r1": 100,
    "designA": 0.07826,
    "rP": 0.6125,
    "rating": 0.25
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The bulb went out, and there was a smell of something hot. Find the broken part."
      },
      "standard": {
        "prompt": "A {r1|ohm} resistor (rated {rating|W}) and a bulb on a {supply|V} battery: the bulb has gone out. Choose your readings, then name the fault."
      },
      "explain": "The whole {supply|V} sits across R1 with no current flowing, so R1 is broken open. Why did it fail? Working, the circuit carried {designA|mA}, so R1 took P = I² × R = {rP|W}, more than twice its {rating|W} rating. It overheated and burnt out. A resistor rated for at least that power, with a margin, is needed.",
      "hints": [
        {
          "level": 1,
          "text": "Where does the whole battery voltage appear when the loop is broken?"
        },
        {
          "level": 2,
          "text": "Across the break. And a burning smell hints at a part that got too hot."
        },
        {
          "level": 3,
          "text": "Measure across R1."
        }
      ],
      "teach": {
        "ask": "Why does a resistor have a power rating as well as a resistance?",
        "adultNote": "Because it turns electrical energy into heat. Above its rating it gets hot enough to change value or burn open. Power, not current, decides."
      },
      "strings": {
        "fault.r1": "R1 has burnt out (open)",
        "fault.bulb": "The bulb has burnt out (open)",
        "fault.flat": "The battery is flat",
        "fb.bulb": "A broken bulb would have the whole {supply|V} across it, and R1 would read 0 V.",
        "fb.flat": "A flat battery could not put {supply|V} across R1.",
        "symptom": "The bulb has gone out."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t3-bulb-r-diag.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-100",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "L1",
            "part": "bulb-small",
            "at": "G5",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J7",
            "to": "bottom-minus-7"
          }
        ],
        "locked": ["B1", "R1", "L1", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "r1-open",
        "ref": "R1",
        "kind": "open"
      },
      "faultOptions": [
        {
          "id": "r1-open",
          "text": "fault.r1",
          "misconception": null
        },
        {
          "id": "bulb-open",
          "text": "fault.bulb",
          "misconception": null
        },
        {
          "id": "battery-flat",
          "text": "fault.flat",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "L1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "L1",
          "cost": 2
        }
      ],
      "par": {
        "measurementCost": 1
      },
      "diagnostics": [
        {
          "when": {
            "option": "bulb-open"
          },
          "misconception": null,
          "feedback": "fb.bulb"
        },
        {
          "when": {
            "option": "battery-flat"
          },
          "misconception": null,
          "feedback": "fb.flat"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-led-power-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-led-power-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "power",
      "role": "target"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "ledDrop": 2,
    "minP": 0.02,
    "maxP": 0.03,
    "minA": 0.01,
    "maxA": 0.015,
    "minR": 467,
    "maxR": 700,
    "goodR": 470,
    "goodA": 0.01489,
    "goodP": 0.02979
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Make the red LED use between {minP|mW} and {maxP|mW} of power from the {supply|V} battery."
      },
      "standard": {
        "prompt": "Choose the resistor so that the red LED takes {minP|mW} to {maxP|mW} from the {supply|V} battery."
      },
      "explain": "The LED always has about {ledDrop|V} across it, so its power is {ledDrop|V} × I. For {minP|mW} to {maxP|mW} the current must be {minA|mA} to {maxA|mA}, and the resistor (with 7 V across it) must be {minR|ohm} to {maxR|ohm}. A {goodR|ohm} resistor gives {goodA|mA}, so the LED takes {goodP|mW}.",
      "hints": [
        {
          "level": 1,
          "text": "The LED's voltage hardly changes. So what sets its power?"
        },
        {
          "level": 2,
          "text": "P = V × I, with V = {ledDrop|V} for the LED."
        },
        {
          "level": 3,
          "text": "Find the current that gives the power you want, then the resistor that gives that current."
        }
      ],
      "teach": {
        "ask": "Which takes more power here: the LED or the resistor?",
        "adultNote": "The resistor: it has 7 V across it and the same current, so it takes 3.5 times the LED's power. A simple LED circuit turns most of its energy into heat in the resistor."
      },
      "strings": {
        "fb.none": "No current: the loop is not complete.",
        "fb.low": "The LED takes less than {minP|mW}: the current is too small. Use a smaller resistor.",
        "fb.high": "The LED takes more than {maxP|mW}: use a bigger resistor."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t3-led-014.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "F12",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J13",
            "to": "bottom-minus-13"
          }
        ],
        "locked": ["B1", "D1", "W1"]
      },
      "tray": ["resistor-220", "resistor-470", "resistor-1000"],
      "checks": [
        {
          "measure": "power",
          "at": "D1",
          "min": 0.02,
          "max": 0.03,
          "unit": "W"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "D1"],
          "min": 466.7,
          "max": 700.0,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "power",
            "at": "D1",
            "max": 0.0002
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "power",
            "at": "D1",
            "max": 0.02
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "power",
            "at": "D1",
            "min": 0.03
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": ["battery-9v", "led-red", "resistor-470", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-led-power-brief-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-led-power-brief-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "power",
      "role": "target"
    },
    {
      "id": "energy-and-battery-life",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "ledDrop": 2,
    "capacity": 2000,
    "minP": 0.015,
    "minHours": 200,
    "maxLifeA": 0.01,
    "minA": 0.0075,
    "minR": 250,
    "maxR": 333,
    "budget": 1,
    "goodR": 330,
    "goodA": 0.007576,
    "goodP": 0.01515,
    "goodH": 264.0
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "A garden marker light: the LED must take at least {minP|mW} so it shows, and the {capacity|mAh} pack must last {minHours|h}. You have {budget} coin."
      },
      "standard": {
        "prompt": "Design brief: a red LED on a {supply|V}, {capacity|mAh} pack must take at least {minP|mW} and last at least {minHours|h}. Budget: {budget} coin."
      },
      "explain": "The LED's power is {ledDrop|V} × I, so it needs at least {minA|mA}. The pack lasts {capacity|mAh} ÷ I, so I can be at most {maxLifeA|mA}. The resistor gets 2.5 V, so it must be {minR|ohm} to {maxR|ohm}: {goodR|ohm} gives {goodA|mA}, {goodP|mW} and about {goodH|h}.",
      "hints": [
        {
          "level": 1,
          "text": "Two limits pull opposite ways. Which sets the smallest resistor, and which the biggest?"
        },
        {
          "level": 2,
          "text": "Power sets the least current; battery life sets the most."
        },
        {
          "level": 3,
          "text": "Turn both limits into currents, then into resistances: R = 2.5 V ÷ I."
        }
      ],
      "teach": {
        "ask": "Why do brighter lights empty batteries faster?",
        "adultNote": "More power is more energy each second, and the battery holds a fixed amount. Life ≈ capacity ÷ current."
      },
      "strings": {
        "fb.none": "No current: the loop is not complete.",
        "fb.low": "The LED takes less than {minP|mW}: too dim. Use a smaller resistor.",
        "fb.life": "Bright enough, but the pack runs out before {minHours|h}. Use a bigger resistor."
      }
    }
  },
  "stages": [
    {
      "mechanic": "design-brief",
      "schematicLayout": "layouts/elec-t3-led-014.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "F12",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J13",
            "to": "bottom-minus-13"
          }
        ],
        "locked": ["B1", "D1", "W1"]
      },
      "tray": ["resistor-100", "resistor-220", "resistor-330", "resistor-1000"],
      "budget": 1,
      "checks": [
        {
          "measure": "power",
          "at": "D1",
          "min": 0.015,
          "unit": "W"
        },
        {
          "measure": "batteryLife",
          "at": "B1",
          "min": 200,
          "unit": "h"
        }
      ],
      "par": {
        "cost": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "D1"],
          "min": 250,
          "max": 333.3,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "power",
            "at": "D1",
            "max": 0.0002
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "power",
            "at": "D1",
            "max": 0.015
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "batteryLife",
            "at": "B1",
            "max": 200
          },
          "misconception": "battery-lasts-regardless",
          "feedback": "fb.life"
        }
      ]
    }
  ],
  "kit": ["battery-3xaa", "led-red", "resistor-330", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-not-brief-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-not-brief-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "logic-gates",
      "role": "target"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 6,
    "ledDrop": 2,
    "resistorV": 4,
    "minA": 0.002,
    "maxA": 0.005,
    "minR": 800,
    "maxR": 2000,
    "goodA": 0.004,
    "budget": 2
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Make a warning light that is ON while the switch is OFF. Choose the gate to fit. You have {budget} coins."
      },
      "standard": {
        "prompt": "Design brief: the LED must light while S1 is open. Fit the right gate in the chip space (E14). Budget: {budget} coins."
      },
      "explain": "'On when the switch is off' is the opposite of the input: a NOT gate. With S1 open, R1 holds the input low, the NOT gate's output is high, and the LED lights at {goodA|mA}. An AND or OR gate with its inputs low would have a low output.",
      "hints": [
        {
          "level": 1,
          "text": "Should the output follow the switch, or do the opposite?"
        },
        {
          "level": 2,
          "text": "A NOT gate gives the opposite of its input."
        },
        {
          "level": 3,
          "text": "Put the gate's first leg in E14, pointing right."
        }
      ],
      "teach": {
        "ask": "Where might you want a light that is on when a switch is off?",
        "adultNote": "A 'door open' warning: the switch is pressed (on) while the door is shut, so the light should show when it is released."
      },
      "strings": {
        "fb.dark": "The LED is dark: with the switch off the input is low, and this gate's output is low too. Which gate gives the opposite?"
      }
    }
  },
  "stages": [
    {
      "mechanic": "design-brief",
      "schematicLayout": "layouts/elec-t4-not-brief.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "top-plus-14",
            "rotation": 90,
            "state": "open"
          },
          {
            "ref": "R1",
            "part": "resistor-10k",
            "at": "D14",
            "rotation": 180
          },
          {
            "ref": "R3",
            "part": "resistor-1000",
            "at": "G17",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "H20",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "A11",
            "to": "top-minus-11"
          },
          {
            "ref": "W3",
            "from": "J21",
            "to": "bottom-minus-21"
          },
          {
            "ref": "W4",
            "from": "J15",
            "to": "J17"
          }
        ],
        "locked": ["B1", "S1", "R1", "R3", "D1", "W1", "W3", "W4"]
      },
      "tray": ["gate-and", "gate-or", "gate-not"],
      "budget": 2,
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.002,
          "max": 0.005,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 1
      },
      "par": {
        "cost": 2
      },
      "accepted": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.004,
          "max": 0.004,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.002
          },
          "misconception": "not-gate-follows-input",
          "feedback": "fb.dark"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-not-diag-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-not-diag-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "logic-gates",
      "role": "target"
    },
    {
      "id": "voltage-measurement",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 6
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The switch is off, so this NOT gate should light the LED. It is dark. Find the fault."
      },
      "standard": {
        "prompt": "A NOT gate with its switch S1 open should have a high output and a lit LED, but the LED is dark. Choose your readings, then name the fault."
      },
      "explain": "R1 reads {supply|V}: the input is high, even though S1 is meant to be open. The switch is stuck closed, joining the input to the + rail. A NOT gate gives the opposite of its input, so its output is low and the LED is dark. The gate is doing its job.",
      "hints": [
        {
          "level": 1,
          "text": "With the switch off, what should the input be? Is it?"
        },
        {
          "level": 2,
          "text": "The input's level shows across the pull-down resistor R1."
        },
        {
          "level": 3,
          "text": "Measure across R1."
        }
      ],
      "teach": {
        "ask": "What should a NOT gate's output be when its input is high?",
        "adultNote": "Low. Faults often look like 'the gate is broken' when the gate is correctly inverting a wrong input."
      },
      "strings": {
        "fault.stuck": "Switch S1 is stuck closed",
        "fault.gate": "The NOT gate is broken",
        "fault.r3": "R3 is broken (open)",
        "fb.gate": "Check the input first. It is high, so a low output is exactly what a NOT gate should give.",
        "fb.r3": "With R3 open, the input would still read 0 V across R1 when S1 is off. It reads {supply|V}.",
        "symptom": "The switch is off, but the LED is dark."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t4-not-done.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "U1",
            "part": "gate-not",
            "at": "E14",
            "rotation": 0
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "top-plus-14",
            "rotation": 90,
            "state": "open"
          },
          {
            "ref": "R1",
            "part": "resistor-10k",
            "at": "D14",
            "rotation": 180
          },
          {
            "ref": "R3",
            "part": "resistor-1000",
            "at": "G17",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "H20",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "A11",
            "to": "top-minus-11"
          },
          {
            "ref": "W3",
            "from": "J21",
            "to": "bottom-minus-21"
          },
          {
            "ref": "W4",
            "from": "J15",
            "to": "J17"
          }
        ],
        "locked": ["B1", "U1", "S1", "R1", "R3", "D1", "W1", "W3", "W4"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "s1-stuck",
        "ref": "S1",
        "kind": "short"
      },
      "faultOptions": [
        {
          "id": "s1-stuck",
          "text": "fault.stuck",
          "misconception": null
        },
        {
          "id": "gate-broken",
          "text": "fault.gate",
          "misconception": null
        },
        {
          "id": "r3-open",
          "text": "fault.r3",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R3",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "D1",
          "cost": 1
        }
      ],
      "par": {
        "measurementCost": 1
      },
      "diagnostics": [
        {
          "when": {
            "option": "gate-broken"
          },
          "misconception": "not-gate-follows-input",
          "feedback": "fb.gate"
        },
        {
          "when": {
            "option": "r3-open"
          },
          "misconception": null,
          "feedback": "fb.r3"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-not-gate-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-not-gate-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "logic-gates",
      "role": "target"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 6,
    "ledDrop": 2,
    "resistorV": 4,
    "minA": 0.002,
    "maxA": 0.005,
    "minR": 800,
    "maxR": 2000,
    "goodA": 0.004
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The switch is off, so this NOT gate's output is high. Use it to light the LED: {minA|mA} to {maxA|mA}."
      },
      "standard": {
        "prompt": "Drive the LED from the NOT gate's output (column 15) at {minA|mA} to {maxA|mA}. Its input switch S1 is open."
      },
      "explain": "A NOT gate (an inverter) gives the opposite of its input. With S1 open, R1 holds the input low, so the output is high, at {supply|V}. The LED drops {ledDrop|V}, so R must be {minR|ohm} to {maxR|ohm}: 1 kΩ gives {goodA|mA}. Close S1 and the light goes out: a light that is on when a switch is off.",
      "hints": [
        {
          "level": 1,
          "text": "What does a NOT gate do to its input?"
        },
        {
          "level": 2,
          "text": "The output is high, at {supply|V}. The resistor gets what the LED leaves: I = V ÷ R."
        },
        {
          "level": 3,
          "text": "The resistor gets {supply|V} − {ledDrop|V} = {resistorV|V}. Divide that by the current you want."
        }
      ],
      "teach": {
        "ask": "Can you think of a light that should be on when a switch is off?",
        "adultNote": "A fridge light is one: its switch is pressed while the door is shut, and the light comes on when the door opens and releases it. A 'door open' warning, or a night light that comes on when daylight is gone, are NOT-style ideas too."
      },
      "strings": {
        "fb.high": "The LED current is above {maxA|mA}, more than a logic output should supply. Use a bigger resistor.",
        "fb.low": "The LED barely glows: below {minA|mA}. Use a smaller resistor.",
        "predict.q": "With the switch off, the NOT gate's output is…",
        "predict.right": "High: a NOT gate gives the opposite of its input",
        "predict.same": "Low, the same as its input",
        "fb.gate": "The gate is not lighting the LED. Join its output (column 15) to the LED through the resistor, and leave S1 open."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t4-not-build.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "U1",
            "part": "gate-not",
            "at": "E14",
            "rotation": 0
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "top-plus-14",
            "rotation": 90,
            "state": "open"
          },
          {
            "ref": "R1",
            "part": "resistor-10k",
            "at": "D14",
            "rotation": 180
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "H20",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "A11",
            "to": "top-minus-11"
          },
          {
            "ref": "W3",
            "from": "J21",
            "to": "bottom-minus-21"
          }
        ],
        "locked": ["B1", "U1", "S1", "R1", "D1", "W1", "W3"]
      },
      "tray": ["resistor-220", "resistor-470", "resistor-1000", "resistor-10k"],
      "predict": {
        "question": "predict.q",
        "options": [
          {
            "text": "predict.right",
            "misconception": null
          },
          {
            "text": "predict.same",
            "misconception": "not-gate-follows-input"
          }
        ],
        "answer": 0
      },
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.002,
          "max": 0.005,
          "unit": "A"
        },
        {
          "measure": "current",
          "at": "U1",
          "min": 0.002,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["U1", "D1"],
          "min": 800,
          "max": 2000,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.005
          },
          "misconception": null,
          "feedback": "fb.high"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.0001,
            "max": 0.002
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "U1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.gate"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-or-diag-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-or-diag-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "logic-gates",
      "role": "target"
    },
    {
      "id": "voltage-measurement",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 6
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "S1 is on, so the OR gate's output should light the LED. It is dark. Find the fault."
      },
      "standard": {
        "prompt": "An OR gate with S1 closed and S2 open: its output should light the LED through R3, but the LED is dark. Choose your readings, then name the fault."
      },
      "explain": "S1 is closed, so input A is high (R1 would read {supply|V}) and an OR gate's output must be high. R3 reads the whole {supply|V}, which leaves nothing for the LED, so no current gets through: R3 is the break. It is open, between the high output and the LED.",
      "hints": [
        {
          "level": 1,
          "text": "With S1 on, should an OR gate's output be high?"
        },
        {
          "level": 2,
          "text": "If the output is high and the LED dark, look for the break between them."
        },
        {
          "level": 3,
          "text": "Measure across R3."
        }
      ],
      "teach": {
        "ask": "If the gate's output is high but the LED is dark, where would you look?",
        "adultNote": "Along the path from the output to the LED and back to 0 V. The full voltage across one part of that path marks the break."
      },
      "strings": {
        "fault.r3": "R3 is broken (open)",
        "fault.gate": "The OR gate is broken",
        "fault.s1": "Switch S1 is broken",
        "fault.led": "The LED is broken (open)",
        "fb.gate": "A dead gate output would leave R3 with 0 V across it. R3 has the whole {supply|V}.",
        "fb.s1": "If S1 were broken, R1 would read 0 V.",
        "fb.led": "A broken LED would have the voltage across it, and R3 would read 0 V.",
        "symptom": "S1 is on, but the LED is dark."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t4-logic-done.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "U1",
            "part": "gate-or",
            "at": "E14",
            "rotation": 0
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "top-plus-14",
            "rotation": 90,
            "state": "closed"
          },
          {
            "ref": "R1",
            "part": "resistor-10k",
            "at": "D14",
            "rotation": 180
          },
          {
            "ref": "S2",
            "part": "switch-slide",
            "at": "top-plus-16",
            "rotation": 90,
            "state": "open"
          },
          {
            "ref": "R2",
            "part": "resistor-10k",
            "at": "D16",
            "rotation": 0
          },
          {
            "ref": "R3",
            "part": "resistor-1000",
            "at": "G17",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "H20",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "A11",
            "to": "top-minus-11"
          },
          {
            "ref": "W2",
            "from": "A19",
            "to": "top-minus-19"
          },
          {
            "ref": "W3",
            "from": "J21",
            "to": "bottom-minus-21"
          },
          {
            "ref": "W4",
            "from": "J15",
            "to": "J17"
          }
        ],
        "locked": ["B1", "U1", "S1", "R1", "S2", "R2", "R3", "D1", "W1", "W2", "W3", "W4"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "r3-open",
        "ref": "R3",
        "kind": "open"
      },
      "faultOptions": [
        {
          "id": "r3-open",
          "text": "fault.r3",
          "misconception": null
        },
        {
          "id": "gate-broken",
          "text": "fault.gate",
          "misconception": null
        },
        {
          "id": "s1-broken",
          "text": "fault.s1",
          "misconception": null
        },
        {
          "id": "led-broken",
          "text": "fault.led",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R2",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R3",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "D1",
          "cost": 1
        }
      ],
      "par": {
        "measurementCost": 1
      },
      "diagnostics": [
        {
          "when": {
            "option": "gate-broken"
          },
          "misconception": null,
          "feedback": "fb.gate"
        },
        {
          "when": {
            "option": "s1-broken"
          },
          "misconception": null,
          "feedback": "fb.s1"
        },
        {
          "when": {
            "option": "led-broken"
          },
          "misconception": null,
          "feedback": "fb.led"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-or-gate-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-or-gate-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "logic-gates",
      "role": "target"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 6,
    "ledDrop": 2,
    "resistorV": 4,
    "minA": 0.002,
    "maxA": 0.005,
    "minR": 800,
    "maxR": 2000,
    "goodA": 0.004
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "With only S2 on, light the LED from the OR gate's output: {minA|mA} to {maxA|mA}."
      },
      "standard": {
        "prompt": "Drive the LED from the OR gate's output (column 15) at {minA|mA} to {maxA|mA}. S1 is open, S2 is closed; the gate runs from the {supply|V} rails."
      },
      "explain": "An OR gate's output is high when at least one input is high, so S2 alone sets it at {supply|V}. The LED drops {ledDrop|V}, leaving {resistorV|V} for the resistor, so R must be {minR|ohm} to {maxR|ohm}: 1 kΩ gives {goodA|mA}. You need a wire from the output (column 15) and the resistor on to the LED's + leg (column 20).",
      "hints": [
        {
          "level": 1,
          "text": "Find the gate's output pin, then light the LED from it, not from the battery."
        },
        {
          "level": 2,
          "text": "The output is high, at {supply|V}. The resistor gets what the LED leaves: I = V ÷ R."
        },
        {
          "level": 3,
          "text": "The resistor gets {supply|V} − {ledDrop|V} = {resistorV|V}. Divide that by the current you want."
        }
      ],
      "teach": {
        "ask": "If you switched S2 off too, what would the LED do?",
        "adultNote": "Go out: with both inputs low, an OR gate's output is low. With either input high, it is high."
      },
      "strings": {
        "fb.high": "The LED current is above {maxA|mA}, more than a logic output should supply. Use a bigger resistor.",
        "fb.low": "The LED barely glows: below {minA|mA}. Use a smaller resistor.",
        "predict.q": "With only S2 on, the OR gate's output is…",
        "predict.right": "High: one input on is enough for OR",
        "predict.both": "Low: OR needs both inputs on",
        "fb.gate": "The gate is not lighting the LED. Join its output (column 15) to the LED through the resistor."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t4-and-gate-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "U1",
            "part": "gate-or",
            "at": "E14",
            "rotation": 0
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "top-plus-14",
            "rotation": 90,
            "state": "open"
          },
          {
            "ref": "R1",
            "part": "resistor-10k",
            "at": "D14",
            "rotation": 180
          },
          {
            "ref": "S2",
            "part": "switch-slide",
            "at": "top-plus-16",
            "rotation": 90,
            "state": "closed"
          },
          {
            "ref": "R2",
            "part": "resistor-10k",
            "at": "D16",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "H20",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "A11",
            "to": "top-minus-11"
          },
          {
            "ref": "W2",
            "from": "A19",
            "to": "top-minus-19"
          },
          {
            "ref": "W3",
            "from": "J21",
            "to": "bottom-minus-21"
          }
        ],
        "locked": ["B1", "U1", "S1", "R1", "S2", "R2", "D1", "W1", "W2", "W3"]
      },
      "tray": ["resistor-220", "resistor-470", "resistor-1000", "resistor-10k"],
      "predict": {
        "question": "predict.q",
        "options": [
          {
            "text": "predict.right",
            "misconception": null
          },
          {
            "text": "predict.both",
            "misconception": "or-needs-both"
          }
        ],
        "answer": 0
      },
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.002,
          "max": 0.005,
          "unit": "A"
        },
        {
          "measure": "current",
          "at": "U1",
          "min": 0.002,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["U1", "D1"],
          "min": 800,
          "max": 2000,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.005
          },
          "misconception": null,
          "feedback": "fb.high"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.0001,
            "max": 0.002
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "U1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.gate"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-or-part-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-or-part-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "logic-gates",
      "role": "target"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 6,
    "ledDrop": 2,
    "resistorV": 4,
    "minA": 0.002,
    "maxA": 0.005,
    "minR": 800,
    "maxR": 2000,
    "goodA": 0.004
  },
  "representation": "both",
  "opener": "part-built",
  "text": {
    "en": {
      "junior": {
        "prompt": "Only switch S1 is on, and this OR gate's output is high. Fit the resistor so the LED glows gently: {minA|mA} to {maxA|mA}."
      },
      "standard": {
        "prompt": "Part-built: an OR gate with S1 closed and S2 open; the output wire is in. Fit the resistor so that the LED carries {minA|mA} to {maxA|mA} from the {supply|V} output."
      },
      "explain": "An OR gate's output is high when at least one input is high. S1 alone is enough, so the output sits at {supply|V}. The LED drops {ledDrop|V}, leaving {resistorV|V}, so R must be {minR|ohm} to {maxR|ohm}: 1 kΩ gives {goodA|mA}. A logic output can only supply a few milliamps, which is why the target is small.",
      "hints": [
        {
          "level": 1,
          "text": "Is the OR gate's output high with only one switch on?"
        },
        {
          "level": 2,
          "text": "The output is high, at {supply|V}. The resistor gets what the LED leaves: I = V ÷ R."
        },
        {
          "level": 3,
          "text": "The resistor gets {supply|V} − {ledDrop|V} = {resistorV|V}. Divide that by the current you want."
        }
      ],
      "teach": {
        "ask": "What would an AND gate do here, with only S1 on?",
        "adultNote": "Its output would be low and the LED dark. Comparing the two gates with the same switches is the clearest way to learn them."
      },
      "strings": {
        "fb.high": "The LED current is above {maxA|mA}, more than a logic output should supply. Use a bigger resistor.",
        "fb.low": "The LED barely glows: below {minA|mA}. Use a smaller resistor.",
        "fb.gate": "The gate is not driving the LED. Join the resistor from the output wire's end (column 17) to the LED (column 20)."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t4-and-gate-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "U1",
            "part": "gate-or",
            "at": "E14",
            "rotation": 0
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "top-plus-14",
            "rotation": 90,
            "state": "closed"
          },
          {
            "ref": "R1",
            "part": "resistor-10k",
            "at": "D14",
            "rotation": 180
          },
          {
            "ref": "S2",
            "part": "switch-slide",
            "at": "top-plus-16",
            "rotation": 90,
            "state": "open"
          },
          {
            "ref": "R2",
            "part": "resistor-10k",
            "at": "D16",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "H20",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "A11",
            "to": "top-minus-11"
          },
          {
            "ref": "W2",
            "from": "A19",
            "to": "top-minus-19"
          },
          {
            "ref": "W3",
            "from": "J21",
            "to": "bottom-minus-21"
          },
          {
            "ref": "W4",
            "from": "J15",
            "to": "J17"
          }
        ],
        "locked": ["B1", "U1", "S1", "R1", "S2", "R2", "D1", "W1", "W2", "W3", "W4"]
      },
      "tray": ["resistor-220", "resistor-470", "resistor-1000", "resistor-10k"],
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.002,
          "max": 0.005,
          "unit": "A"
        },
        {
          "measure": "current",
          "at": "U1",
          "min": 0.002,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 1
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["U1", "D1"],
          "min": 800,
          "max": 2000,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.005
          },
          "misconception": null,
          "feedback": "fb.high"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.0001,
            "max": 0.002
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "U1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.gate"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-parallel-brief-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-parallel-brief-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "parallel-resistance",
      "role": "target"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "ledDrop": 2,
    "resistorV": 7,
    "minA": 0.015,
    "maxA": 0.02,
    "minR": 350,
    "maxR": 467,
    "goodR": 449,
    "goodA": 0.01559,
    "budget": 2
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Light the LED at {minA|mA} to {maxA|mA}. The 470 Ω resistor alone is just too big. You have {budget} coins."
      },
      "standard": {
        "prompt": "Design brief: light the red LED at {minA|mA} to {maxA|mA} from {supply|V}. Budget: {budget} coins."
      },
      "explain": "The resistance must be {minR|ohm} to {maxR|ohm} for {minA|mA} to {maxA|mA}, and no single tray resistor is in that range. Side by side, 470 Ω and 10000 Ω give the current two paths, so together they resist less than either: 1 ÷ R = 1 ÷ 470 + 1 ÷ 10000, so R = {goodR|ohm}, which gives {goodA|mA}. A 10 kΩ resistor beside 470 Ω lowers the total only slightly, which is all this brief needs.",
      "hints": [
        {
          "level": 1,
          "text": "470 Ω is only just too big. How could you lower it a little?"
        },
        {
          "level": 2,
          "text": "Two resistors side by side resist less than either one alone."
        },
        {
          "level": 3,
          "text": "For two in parallel, R = (R1 × R2) ÷ (R1 + R2). Try pairs from the tray."
        }
      ],
      "teach": {
        "ask": "Can a big resistor in parallel with a small one change things much?",
        "adultNote": "A little: 10 kΩ beside 470 Ω makes 449 Ω. The big resistor carries only a small extra current, so it nudges the total down. Engineers use this to trim values."
      },
      "strings": {
        "fb.none": "No current: the loop is not complete.",
        "fb.low": "Less than {minA|mA}: the resistance is still too big. A resistor in parallel lowers it.",
        "fb.high": "More than {maxA|mA}: the resistance is too small."
      }
    }
  },
  "stages": [
    {
      "mechanic": "design-brief",
      "schematicLayout": "layouts/elec-t4-parallel-r.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "F12",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J13",
            "to": "bottom-minus-13"
          }
        ],
        "locked": ["B1", "D1", "W1"]
      },
      "tray": ["resistor-470", "resistor-820", "resistor-1000", "resistor-10k"],
      "budget": 2,
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.015,
          "max": 0.02,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "cost": 2
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "D1"],
          "min": 350,
          "max": 466.6,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.015
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.02
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": ["battery-9v", "led-red", "resistor-470", "resistor-10k", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-parallel-diag-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-parallel-diag-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "parallel-resistance",
      "role": "target"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "designA": 0.01707,
    "faultA": 0.008537
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The LED glows only about half as brightly as it used to. Find out why with as few readings as you can."
      },
      "standard": {
        "prompt": "Two 820 Ω resistors side by side limit this LED's current on {supply|V}. It used to carry {designA|mA}; now it is much dimmer. Choose your readings, then name the fault."
      },
      "explain": "Both resistors have the same 7 V across them whatever happens, so voltage readings cannot tell them apart. The current through R2 is 0: R2 has broken open, so all the current goes through R1, and the LED gets {faultA|mA}, half of {designA|mA}. Two parallel paths had half the resistance of one.",
      "hints": [
        {
          "level": 1,
          "text": "Which readings would be different for a broken R1 and a broken R2?"
        },
        {
          "level": 2,
          "text": "Parallel resistors always share the same voltage. Their currents differ."
        },
        {
          "level": 3,
          "text": "Measure the current through R2 (or R1)."
        }
      ],
      "teach": {
        "ask": "Why does losing one of two parallel resistors halve the current?",
        "adultNote": "Two equal paths have half the resistance of one, so losing a path doubles the resistance and halves the current."
      },
      "strings": {
        "fault.r2": "R2 is broken (open)",
        "fault.r1": "R1 is broken (open)",
        "fault.weak": "The battery is worn out",
        "fb.r1": "If R1 were broken, R2 would carry all the current. The meter shows none through R2.",
        "fb.weak": "A worn-out battery would leave both resistors carrying small, equal currents. R2 carries none.",
        "symptom": "The LED glows about half as brightly as before."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t4-parallel-r-diag.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "F12",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-820",
            "at": "E12",
            "rotation": 90
          },
          {
            "ref": "R2",
            "part": "resistor-820",
            "at": "D12",
            "rotation": 90
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J13",
            "to": "bottom-minus-13"
          },
          {
            "ref": "W2",
            "from": "top-plus-12",
            "to": "A12"
          }
        ],
        "locked": ["B1", "D1", "R1", "R2", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "r2-open",
        "ref": "R2",
        "kind": "open"
      },
      "faultOptions": [
        {
          "id": "r2-open",
          "text": "fault.r2",
          "misconception": null
        },
        {
          "id": "r1-open",
          "text": "fault.r1",
          "misconception": null
        },
        {
          "id": "battery-weak",
          "text": "fault.weak",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R2",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "R1",
          "cost": 2
        },
        {
          "measure": "current",
          "at": "R2",
          "cost": 2
        },
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        }
      ],
      "par": {
        "measurementCost": 2
      },
      "diagnostics": [
        {
          "when": {
            "option": "r1-open"
          },
          "misconception": null,
          "feedback": "fb.r1"
        },
        {
          "when": {
            "option": "battery-weak"
          },
          "misconception": null,
          "feedback": "fb.weak"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-parallel-r-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-parallel-r-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "parallel-resistance",
      "role": "target"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "ledDrop": 2,
    "resistorV": 7,
    "minA": 0.015,
    "maxA": 0.02,
    "minR": 350,
    "maxR": 467,
    "goodR": 410,
    "goodA": 0.01707
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Make the LED glow brightly: {minA|mA} to {maxA|mA}. No single resistor works, and neither do two in a row."
      },
      "standard": {
        "prompt": "Light the red LED at {minA|mA} to {maxA|mA} from {supply|V}. No single tray resistor works."
      },
      "explain": "The resistance must be {minR|ohm} to {maxR|ohm} for {minA|mA} to {maxA|mA}, and no single tray resistor, or pair in a row, is in that range. Side by side, 820 Ω and 820 Ω give the current two paths, so together they resist less than either: 1 ÷ R = 1 ÷ 820 + 1 ÷ 820, so R = {goodR|ohm}, which gives {goodA|mA}.",
      "hints": [
        {
          "level": 1,
          "text": "100 Ω is too small and 820 Ω too big. Is there a way to make something in between?"
        },
        {
          "level": 2,
          "text": "Two resistors side by side resist less than either one alone."
        },
        {
          "level": 3,
          "text": "For two in parallel, R = (R1 × R2) ÷ (R1 + R2). Try pairs from the tray."
        }
      ],
      "teach": {
        "ask": "If two equal resistors are side by side, what is their total?",
        "adultNote": "Half of one. Two paths carry twice the current for the same voltage, so the resistance halves."
      },
      "strings": {
        "fb.none": "No current: the loop is not complete.",
        "fb.low": "Less than {minA|mA}: the resistance is still too big. A resistor in parallel lowers it.",
        "fb.high": "More than {maxA|mA}: the resistance is too small.",
        "predict.q": "Two 1000 Ω resistors side by side will resist…",
        "predict.right": "500 Ω: less than either one",
        "predict.adds": "2000 Ω: they add up",
        "predict.same": "1000 Ω: the same as one"
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t4-parallel-r.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "F12",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J13",
            "to": "bottom-minus-13"
          }
        ],
        "locked": ["B1", "D1", "W1"]
      },
      "tray": ["resistor-100", "resistor-820", "resistor-1000"],
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.015,
          "max": 0.02,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "addedParts": 2
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "D1"],
          "min": 350,
          "max": 466.6,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.015
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.02
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ],
      "predict": {
        "question": "predict.q",
        "options": [
          {
            "text": "predict.right",
            "misconception": null
          },
          {
            "text": "predict.adds",
            "misconception": "parallel-adds-resistance"
          },
          {
            "text": "predict.same",
            "misconception": null
          }
        ],
        "answer": 0
      }
    }
  ],
  "kit": ["battery-9v", "led-red", "resistor-820", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-parallel-r-002.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-parallel-r-002",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "parallel-resistance",
      "role": "target"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "ledDrop": 2,
    "resistorV": 2.5,
    "minA": 0.015,
    "maxA": 0.02,
    "minR": 125,
    "maxR": 167,
    "goodR": 132,
    "goodA": 0.01894
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Light the LED at {minA|mA} to {maxA|mA} from the {supply|V} pack. You will need two resistors side by side."
      },
      "standard": {
        "prompt": "Light the red LED at {minA|mA} to {maxA|mA} from {supply|V}, using resistors in parallel."
      },
      "explain": "The resistance must be {minR|ohm} to {maxR|ohm} for {minA|mA} to {maxA|mA}, and no single tray resistor is in that range. Side by side, 220 Ω and 330 Ω give the current two paths, so together they resist less than either: 1 ÷ R = 1 ÷ 220 + 1 ÷ 330, so R = {goodR|ohm}, which gives {goodA|mA}.",
      "hints": [
        {
          "level": 1,
          "text": "100 Ω is too small; 220 Ω too big. Can two resistors make something in between?"
        },
        {
          "level": 2,
          "text": "Two resistors side by side resist less than either one alone."
        },
        {
          "level": 3,
          "text": "For two in parallel, R = (R1 × R2) ÷ (R1 + R2). Try pairs from the tray."
        }
      ],
      "teach": {
        "ask": "Is two resistors in parallel always less than the smaller one?",
        "adultNote": "Always: adding a path can only make it easier for current to flow."
      },
      "strings": {
        "fb.none": "No current: the loop is not complete.",
        "fb.low": "Less than {minA|mA}: the resistance is still too big. A resistor in parallel lowers it.",
        "fb.high": "More than {maxA|mA}: the resistance is too small."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t4-parallel-r.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "F12",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J13",
            "to": "bottom-minus-13"
          }
        ],
        "locked": ["B1", "D1", "W1"]
      },
      "tray": ["resistor-100", "resistor-220", "resistor-330", "resistor-1000"],
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.015,
          "max": 0.02,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "addedParts": 2
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "D1"],
          "min": 125,
          "max": 166.6,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.015
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.02
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": ["battery-3xaa", "led-red", "resistor-220", "resistor-330", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-power-parallel-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-power-parallel-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "power",
      "role": "target"
    },
    {
      "id": "parallel-branches",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "eachP": 1.35,
    "minP": 1.3,
    "totalP": 2.7,
    "seriesP": 0.3375
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Wire the two bulbs so that each one takes at least {minP|W}."
      },
      "standard": {
        "prompt": "Wire L1 and L2 to the {supply|V} pack so that each bulb takes at least {minP|W}."
      },
      "explain": "In parallel each bulb has the whole {supply|V} across it and takes {eachP|W}, as it would alone; the pack supplies both, {totalP|W} in all. In series each bulb would get half the voltage and half the current, so a quarter of the power: {seriesP|W}.",
      "hints": [
        {
          "level": 1,
          "text": "How does each bulb get the whole battery voltage?"
        },
        {
          "level": 2,
          "text": "In parallel, each branch gets the full supply. Power is V × I for each."
        },
        {
          "level": 3,
          "text": "Give each bulb its own path from + to −."
        }
      ],
      "teach": {
        "ask": "How much power does the pack supply in total?",
        "adultNote": "The branch powers add: 1.35 W + 1.35 W = 2.7 W. Total power is always the sum of the parts' powers."
      },
      "strings": {
        "predict.q": "With both bulbs at full power, the pack will supply…",
        "predict.right": "{totalP|W}: both bulbs' power added",
        "predict.shared": "{eachP|W}, shared between the two bulbs",
        "fb.series": "Each bulb takes only a quarter of its full power: they are in series, sharing the voltage. Give each its own path.",
        "fb.l1": "L1 takes less than {minP|W}: it does not have the whole {supply|V} across it.",
        "fb.l2": "L2 takes less than {minP|W}: it does not have the whole {supply|V} across it."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t2-parallel-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "L1",
            "part": "bulb-small",
            "at": "E8",
            "rotation": 90
          },
          {
            "ref": "L2",
            "part": "bulb-small",
            "at": "E16",
            "rotation": 90
          }
        ],
        "wires": [],
        "locked": ["B1", "L1", "L2"]
      },
      "tray": [],
      "predict": {
        "question": "predict.q",
        "options": [
          {
            "text": "predict.right",
            "misconception": null
          },
          {
            "text": "predict.shared",
            "misconception": "parallel-branches-compete"
          }
        ],
        "answer": 0
      },
      "checks": [
        {
          "measure": "power",
          "at": "L1",
          "min": 1.3,
          "unit": "W"
        },
        {
          "measure": "power",
          "at": "L2",
          "min": 1.3,
          "unit": "W"
        }
      ],
      "par": {
        "addedParts": 0
      },
      "accepted": [
        {
          "measure": "power",
          "at": "L1",
          "min": 1.35,
          "max": 1.35,
          "unit": "W"
        },
        {
          "measure": "power",
          "at": "L2",
          "min": 1.35,
          "max": 1.35,
          "unit": "W"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "power",
            "at": "L1",
            "min": 0.3,
            "max": 0.4
          },
          "misconception": null,
          "feedback": "fb.series"
        },
        {
          "when": {
            "measure": "power",
            "at": "L1",
            "max": 1.3
          },
          "misconception": null,
          "feedback": "fb.l1"
        },
        {
          "when": {
            "measure": "power",
            "at": "L2",
            "max": 1.3
          },
          "misconception": null,
          "feedback": "fb.l2"
        }
      ]
    }
  ],
  "kit": ["battery-3xaa", "bulb-small", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-power-part-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-power-part-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "power",
      "role": "target"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "bulbR": 15,
    "minP": 0.5,
    "maxP": 1,
    "goodV": 3,
    "goodA": 0.2,
    "goodP": 0.6,
    "nextP": 1.35
  },
  "representation": "both",
  "opener": "part-built",
  "text": {
    "en": {
      "junior": {
        "prompt": "The bulb is wired up. Choose the battery so it takes between {minP|W} and {maxP|W}."
      },
      "standard": {
        "prompt": "Part-built: the {bulbR|ohm} bulb is wired to the rails. Choose a battery so that it takes {minP|W} to {maxP|W}."
      },
      "explain": "P = V² ÷ R for the bulb on its own. The {goodV|V} pack gives {goodA|A} and {goodP|W}, inside the range. The 4.5 V pack would give {nextP|W}: power grows with the square of the voltage, so 1.5 times the voltage gives 2.25 times the power.",
      "hints": [
        {
          "level": 1,
          "text": "Bigger battery, more power. But how much more?"
        },
        {
          "level": 2,
          "text": "P = V × I, and the current also rises with the voltage."
        },
        {
          "level": 3,
          "text": "Work out P = V² ÷ R for each battery, with R = {bulbR|ohm}."
        }
      ],
      "teach": {
        "ask": "If the voltage doubles, what happens to the bulb's power?",
        "adultNote": "Both the voltage and the current double, so the power goes up four times. Listen for 'twice the power'."
      },
      "strings": {
        "fb.low": "The bulb takes less than {minP|W}: choose a bigger battery.",
        "fb.high": "The bulb takes more than {maxP|W}: choose a smaller battery."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t4-power-part-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "L1",
            "part": "bulb-small",
            "at": "E10",
            "rotation": 90
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-10",
            "to": "A10"
          },
          {
            "ref": "W2",
            "from": "J10",
            "to": "bottom-minus-10"
          }
        ],
        "locked": ["L1", "W1", "W2"]
      },
      "tray": ["battery-1xaa", "battery-2xaaa", "battery-3xaa"],
      "checks": [
        {
          "measure": "power",
          "at": "L1",
          "min": 0.5,
          "max": 1,
          "unit": "W"
        }
      ],
      "constraints": {
        "maxAddedParts": 1
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "power",
          "at": "L1",
          "min": 0.6,
          "max": 0.6,
          "unit": "W"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "power",
            "at": "L1",
            "max": 0.5
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "power",
            "at": "L1",
            "min": 1
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": ["battery-2xaaa", "bulb-small", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-power-worked-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-power-worked-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "power",
      "role": "target"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "bulbR": 15,
    "bulbA": 0.3,
    "bulbP": 1.35,
    "minP": 1.3
  },
  "representation": "both",
  "opener": "worked",
  "text": {
    "en": {
      "junior": {
        "prompt": "Here a bulb is lit straight from a {supply|V} pack. Follow the steps to work out its power, then press Run."
      },
      "standard": {
        "prompt": "A worked example: how much power does the {bulbR|ohm} bulb take from the {supply|V} pack? Follow the steps, then press Run."
      },
      "explain": "Power is the rate at which energy is transferred: P = V × I. The bulb has {supply|V} across it and carries {bulbA|A}, so it takes {bulbP|W}. The same answer comes from P = I² × R = ({bulbA|A})² × {bulbR|ohm}, or P = V² ÷ R = ({supply|V})² ÷ {bulbR|ohm}. A watt is one joule every second.",
      "hints": [
        {
          "level": 1,
          "text": "Power needs two readings, not one."
        },
        {
          "level": 2,
          "text": "P = V × I: the voltage across the part times the current through it."
        },
        {
          "level": 3,
          "text": "Multiply {supply|V} by the current the bulb carries."
        }
      ],
      "teach": {
        "ask": "Is a bigger current always more power?",
        "adultNote": "Only for the same voltage. Power is voltage times current; listen for learners who quote the current (0.3) as the power."
      },
      "strings": {
        "predict.q": "The bulb's power will be about…",
        "predict.right": "{bulbP|W}",
        "predict.current": "0.3 W: the same as its current",
        "predict.voltage": "4.5 W: the same as the battery",
        "fb.off": "No power: the switch is open, so no current flows. Close it and run again."
      },
      "steps": [
        "The bulb sits straight across the pack, so it has the whole {supply|V} across it.",
        "Ohm's law gives its current: I = V ÷ R = {supply|V} ÷ {bulbR|ohm} = {bulbA|A}.",
        "Power is voltage times current: P = V × I = {supply|V} × {bulbA|A} = {bulbP|W}.",
        "Check another way: P = I² × R = {bulbA|A} × {bulbA|A} × {bulbR|ohm}, the same {bulbP|W}.",
        "Press Run and read the bulb's power. Then open the switch: no current, no power."
      ]
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t1-loop-worked-001.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "C8",
            "rotation": 0,
            "state": "closed"
          },
          {
            "ref": "L1",
            "part": "bulb-small",
            "at": "E10",
            "rotation": 90
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-8",
            "to": "A8"
          },
          {
            "ref": "W2",
            "from": "J10",
            "to": "bottom-minus-10"
          }
        ],
        "locked": ["B1", "S1", "L1", "W1", "W2"]
      },
      "tray": [],
      "predict": {
        "question": "predict.q",
        "options": [
          {
            "text": "predict.right",
            "misconception": null
          },
          {
            "text": "predict.current",
            "misconception": "power-is-current"
          },
          {
            "text": "predict.voltage",
            "misconception": null
          }
        ],
        "answer": 0
      },
      "checks": [
        {
          "measure": "power",
          "at": "L1",
          "min": 1.3,
          "unit": "W"
        }
      ],
      "par": {
        "addedParts": 0
      },
      "accepted": [
        {
          "measure": "power",
          "at": "L1",
          "min": 1.35,
          "max": 1.35,
          "unit": "W"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "power",
            "at": "L1",
            "max": 1.3
          },
          "misconception": null,
          "feedback": "fb.off"
        }
      ]
    }
  ],
  "kit": ["battery-3xaa", "switch-slide", "bulb-small", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t4-which-gate-brief-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t4-which-gate-brief-001",
  "track": "electronics",
  "tier": 4,
  "concepts": [
    {
      "id": "logic-gates",
      "role": "target"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 6,
    "ledDrop": 2,
    "resistorV": 4,
    "minA": 0.002,
    "maxA": 0.005,
    "minR": 800,
    "maxR": 2000,
    "goodA": 0.004,
    "budget": 2
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "A hall light should come on when either door switch is on. Here only S1 is on. Choose the gate to fit. You have {budget} coins."
      },
      "standard": {
        "prompt": "Design brief: the LED must light when either switch is on (S1 is on, S2 is off now). Fit the right gate in the chip space (E14). Budget: {budget} coins."
      },
      "explain": "'Either switch' is an OR rule: the output is high when at least one input is high. With only S1 on, an OR gate's output is high and the LED lights through R3 at {goodA|mA}. An AND gate would need both switches on, so it would leave this LED dark.",
      "hints": [
        {
          "level": 1,
          "text": "'Either switch' or 'both switches': which gate is which?"
        },
        {
          "level": 2,
          "text": "OR: high when at least one input is high. AND: high only when all are high."
        },
        {
          "level": 3,
          "text": "Put the gate's first leg in E14, pointing right."
        }
      ],
      "teach": {
        "ask": "Where might you want AND instead of OR?",
        "adultNote": "A machine that needs two hands on two buttons to start (so neither hand is near the blade) is an AND. Lights from either of two doors are OR."
      },
      "strings": {
        "fb.dark": "The LED is dark: with only S1 on, this gate's output is low. Which gate is high when either input is high?"
      }
    }
  },
  "stages": [
    {
      "mechanic": "design-brief",
      "schematicLayout": "layouts/elec-t4-logic-brief.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "top-plus-14",
            "rotation": 90,
            "state": "closed"
          },
          {
            "ref": "R1",
            "part": "resistor-10k",
            "at": "D14",
            "rotation": 180
          },
          {
            "ref": "S2",
            "part": "switch-slide",
            "at": "top-plus-16",
            "rotation": 90,
            "state": "open"
          },
          {
            "ref": "R2",
            "part": "resistor-10k",
            "at": "D16",
            "rotation": 0
          },
          {
            "ref": "R3",
            "part": "resistor-1000",
            "at": "G17",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "H20",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "A11",
            "to": "top-minus-11"
          },
          {
            "ref": "W2",
            "from": "A19",
            "to": "top-minus-19"
          },
          {
            "ref": "W3",
            "from": "J21",
            "to": "bottom-minus-21"
          },
          {
            "ref": "W4",
            "from": "J15",
            "to": "J17"
          }
        ],
        "locked": ["B1", "S1", "R1", "S2", "R2", "R3", "D1", "W1", "W2", "W3", "W4"]
      },
      "tray": ["gate-and", "gate-or"],
      "budget": 2,
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.002,
          "max": 0.005,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 1
      },
      "par": {
        "cost": 2
      },
      "accepted": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.004,
          "max": 0.004,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.002
          },
          "misconception": "or-needs-both",
          "feedback": "fb.dark"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t5-bridge-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t5-bridge-001",
  "track": "electronics",
  "tier": 5,
  "concepts": [
    {
      "id": "kirchhoff-voltage-law",
      "role": "target"
    },
    {
      "id": "voltage-divider",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 6,
    "r1": 1000,
    "r2": 470,
    "r3": 220,
    "ideal": 103.4,
    "maxV": 0.05,
    "r2Bal": 1.917
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Balance the bridge: choose R4 so the meter across R5, in the middle, reads almost nothing (under {maxV|V}). A wire across the meter does not count."
      },
      "standard": {
        "prompt": "Wheatstone bridge on 6 V: R1 (1000 Ω) over R2 (470 Ω) on the left, R3 (220 Ω) over R4 on the right, and a 10 kΩ detector R5 between the middles. Choose R4 so that R5 has under {maxV|V} across it. A wire across R5 does not count: the bridge must be balanced, not the detector bypassed."
      },
      "explain": "Go round the small loop through R1, R5 and R3 (Kirchhoff's voltage law): the voltage across R5 is the difference between R1's and R3's voltages. It is zero when both sides divide the 6 V in the same ratio: R1 ÷ R2 = R3 ÷ R4. So R4 = R3 × R2 ÷ R1 = 220 Ω × 470 Ω ÷ 1000 Ω = {ideal|ohm}, and 100 Ω leaves only a few hundredths of a volt across R5.",
      "hints": [
        {
          "level": 1,
          "text": "When is there no push across R5? Compare the voltages at its two ends."
        },
        {
          "level": 2,
          "text": "Balance means both sides divide the 6 V in the same ratio: R1 ÷ R2 = R3 ÷ R4."
        },
        {
          "level": 3,
          "text": "R4 = R3 × R2 ÷ R1."
        }
      ],
      "teach": {
        "ask": "Why is a balanced bridge a good way to measure an unknown resistor?",
        "adultNote": "At balance the detector reads zero whatever the battery voltage, so a worn battery or a rough meter does not spoil the result. Scales and strain gauges use bridges."
      },
      "strings": {
        "fb.open": "The bridge is not balanced: the right side has no path down to the − rail, so its middle sits near 6 V. Fit R4 from the right middle to the − rail.",
        "fb.off": "R5 still has more than {maxV|V} across it: the two sides do not divide the 6 V in the same ratio. Compare R1 ÷ R2 with R3 ÷ R4.",
        "fb.wire": "R5 reads almost nothing, but that proves nothing while it is bypassed: a jumper wire joins its two ends or a middle to a rail, or a resistor sits across it, so R2 does not have the balanced bridge's {r2Bal|V} across it. Take the bypass away, then balance the bridge with R4."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t5-bridge-gap.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-1000",
            "at": "top-plus-5",
            "rotation": 90
          },
          {
            "ref": "R2",
            "part": "resistor-470",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "R3",
            "part": "resistor-220",
            "at": "top-plus-10",
            "rotation": 90
          },
          {
            "ref": "R5",
            "part": "resistor-10k",
            "at": "B5",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "A8",
            "to": "A10"
          },
          {
            "ref": "W2",
            "from": "J5",
            "to": "bottom-minus-5"
          },
          {
            "ref": "W3",
            "from": "J10",
            "to": "bottom-minus-10"
          }
        ],
        "locked": ["B1", "R1", "R2", "R3", "R5", "W1", "W2", "W3"]
      },
      "tray": ["resistor-47", "resistor-100", "resistor-220", "resistor-470"],
      "checks": [
        {
          "measure": "voltage",
          "at": "R5",
          "max": 0.05,
          "unit": "V"
        },
        {
          "measure": "voltage",
          "at": "R2",
          "min": 1.9,
          "max": 1.94,
          "unit": "V"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "voltage",
          "at": "R5",
          "min": 0,
          "max": 0.05,
          "unit": "V"
        },
        {
          "measure": "voltage",
          "at": "R2",
          "min": 1.9,
          "max": 1.94,
          "unit": "V"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "voltage",
            "at": "R5",
            "max": 0.05
          },
          "misconception": null,
          "feedback": "fb.wire"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "R3",
            "min": 0.001,
            "max": 0.2
          },
          "misconception": null,
          "feedback": "fb.open"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "R5",
            "min": 0.05
          },
          "misconception": null,
          "feedback": "fb.off"
        }
      ]
    }
  ],
  "kit": [
    "battery-4xaa",
    "resistor-1000",
    "resistor-470",
    "resistor-220",
    "resistor-100",
    "resistor-10k",
    "jumper-wire"
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t5-bridge-off-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t5-bridge-off-001",
  "track": "electronics",
  "tier": 5,
  "concepts": [
    {
      "id": "kirchhoff-voltage-law",
      "role": "target"
    },
    {
      "id": "voltage-divider",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "detector": 1.531,
    "iR4": 0.013148,
    "designI": 0.009574
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "This bridge should be balanced, but the meter across R5 reads {detector|V}. Find which arm is wrong with as few readings as you can."
      },
      "standard": {
        "prompt": "A bridge on 9 V: R1 and R2 (1 kΩ each) on the left, R3 and R4 (470 Ω each) on the right, and a 10 kΩ detector R5 between the middles. It should be balanced, but R5 reads {detector|V}. Choose your readings, then name the fault."
      },
      "explain": "The detector shows the bridge is out of balance, but a too-big R3 and a too-small R4 both pull the right middle down, so the voltages look alike. The current tells them apart. R4 carries {iR4|mA}, far more than the {designI|mA} that 470 Ω + 470 Ω should carry. More current on the right means less resistance there, so R4 is smaller than its label: it is 220 Ω. A bigger R3 would have meant less current on the right, about 6 mA.",
      "hints": [
        {
          "level": 1,
          "text": "Which two faults would pull the right middle down? Do they change the current the same way?"
        },
        {
          "level": 2,
          "text": "A too-small R4 lowers the right side's resistance; a too-big R3 raises it."
        },
        {
          "level": 3,
          "text": "Measure the current through R4."
        }
      ],
      "teach": {
        "ask": "Why can a single voltage across the detector not tell you which arm is wrong?",
        "adultNote": "Different faults can shift the middle by the same amount. A second, different kind of reading (here, a current) separates them."
      },
      "strings": {
        "symptom": "The bridge should be balanced, but R5 reads {detector|V}.",
        "fault.r4": "R4 is smaller than its label",
        "fault.r3": "R3 is bigger than its label",
        "fault.r1": "R1 is smaller than its label",
        "fb.r3": "A bigger R3 would mean less current on the right, about 6 mA. R4 carries {iR4|mA}.",
        "fb.r1": "A fault on the left would leave the right side carrying close to its proper {designI|mA}. R4 carries {iR4|mA}."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t5-bridge.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-1000",
            "at": "top-plus-5",
            "rotation": 90
          },
          {
            "ref": "R2",
            "part": "resistor-1000",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "R3",
            "part": "resistor-470",
            "at": "top-plus-10",
            "rotation": 90
          },
          {
            "ref": "R4",
            "part": "resistor-470",
            "at": "E10",
            "rotation": 90
          },
          {
            "ref": "R5",
            "part": "resistor-10k",
            "at": "B5",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "A8",
            "to": "A10"
          },
          {
            "ref": "W2",
            "from": "J5",
            "to": "bottom-minus-5"
          },
          {
            "ref": "W3",
            "from": "J10",
            "to": "bottom-minus-10"
          }
        ],
        "locked": ["B1", "R1", "R2", "R3", "R4", "R5", "W1", "W2", "W3"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "r4-small",
        "ref": "R4",
        "kind": "value",
        "value": 220
      },
      "faultOptions": [
        {
          "id": "r4-small",
          "text": "fault.r4",
          "misconception": null
        },
        {
          "id": "r3-big",
          "text": "fault.r3",
          "misconception": null
        },
        {
          "id": "r1-small",
          "text": "fault.r1",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "R2",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R4",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "R3",
          "cost": 2
        },
        {
          "measure": "current",
          "at": "R4",
          "cost": 2
        }
      ],
      "par": {
        "measurementCost": 2
      },
      "diagnostics": [
        {
          "when": {
            "option": "r3-big"
          },
          "misconception": null,
          "feedback": "fb.r3"
        },
        {
          "when": {
            "option": "r1-small"
          },
          "misconception": null,
          "feedback": "fb.r1"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t5-hidden-branch-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t5-hidden-branch-001",
  "track": "electronics",
  "tier": 5,
  "concepts": [
    {
      "id": "kirchhoff-current-law",
      "role": "target"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 6,
    "designI": 0.01277,
    "total": 0.01877,
    "i2": 0.006,
    "designTotal": 0.02553
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Two branches labelled 470 Ω share a 6 V pack, but the pack supplies less current than it should. A meter will not fit in R2’s branch. Find the fault with as few readings as you can."
      },
      "standard": {
        "prompt": "R1 and R2, both labelled 470 Ω, are in parallel across a 6 V pack, which supplies less current than it should. An ammeter will not fit in R2’s branch. Choose your readings, then name the fault."
      },
      "explain": "The pack supplies {total|mA}, less than the {designTotal|mA} two 470 Ω branches should take; on its own that could mean either resistor is too big. R1 carries its proper {designI|mA}, so R1 is fine. Kirchhoff's current law gives R2's current without measuring it: {total|mA} − {designI|mA} = {i2|mA}. That is less than 470 Ω should carry but not zero, so R2 is not open: it is bigger than its label, {supply|V} ÷ {i2|mA} = 1000 Ω.",
      "hints": [
        {
          "level": 1,
          "text": "You cannot measure R2's current directly. What could you measure instead?"
        },
        {
          "level": 2,
          "text": "The pack's current is R1's current plus R2's current."
        },
        {
          "level": 3,
          "text": "Measure the pack's current and R1's current, then take one from the other."
        }
      ],
      "teach": {
        "ask": "How can you find the current in a branch you cannot put a meter in?",
        "adultNote": "Measure everything else at the junction: the current in equals the current out, so the missing branch's current is the difference. Engineers do this when a wire cannot be opened."
      },
      "strings": {
        "symptom": "The pack supplies less current than it should.",
        "fault.r2big": "R2 is bigger than its label",
        "fault.r2open": "R2 is broken (open)",
        "fault.r1big": "R1 is bigger than its label",
        "fb.open": "An open R2 would carry nothing, and the pack would supply only R1's {designI|mA}. It supplies {total|mA}, so R2 still carries {i2|mA}.",
        "fb.r1": "If R1 were the big one, it would carry less than {designI|mA}. It carries its proper {designI|mA}."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t5-two-branches.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-470",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "R2",
            "part": "resistor-470",
            "at": "E10",
            "rotation": 90
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J5",
            "to": "bottom-minus-5"
          },
          {
            "ref": "W3",
            "from": "top-plus-10",
            "to": "A10"
          },
          {
            "ref": "W4",
            "from": "J10",
            "to": "bottom-minus-10"
          }
        ],
        "locked": ["B1", "R1", "R2", "W1", "W2", "W3", "W4"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "r2-big",
        "ref": "R2",
        "kind": "value",
        "value": 1000
      },
      "faultOptions": [
        {
          "id": "r2-big",
          "text": "fault.r2big",
          "misconception": null
        },
        {
          "id": "r2-open",
          "text": "fault.r2open",
          "misconception": null
        },
        {
          "id": "r1-big",
          "text": "fault.r1big",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "current",
          "at": "B1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R2",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "R1",
          "cost": 2
        }
      ],
      "par": {
        "measurementCost": 3
      },
      "diagnostics": [
        {
          "when": {
            "option": "r2-open"
          },
          "misconception": null,
          "feedback": "fb.open"
        },
        {
          "when": {
            "option": "r1-big"
          },
          "misconception": null,
          "feedback": "fb.r1"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t5-hybrid-branch-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t5-hybrid-branch-001",
  "track": "electronics",
  "tier": 5,
  "concepts": [
    {
      "id": "kirchhoff-current-law",
      "role": "target"
    },
    {
      "id": "open-and-short-faults",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 6,
    "i1": 0.006,
    "i2": 0.01277,
    "i3": 0.01818,
    "total": 0.036948,
    "faultTotal": 0.01877,
    "noR1": 0.030948,
    "noR2": 0.02418,
    "minA": 0.035,
    "maxA": 0.04,
    "minR": 282.6,
    "maxR": 369.6
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "One branch has stopped working. Find which, then fit a new resistor so the pack supplies {minA|mA} to {maxA|mA} again."
      },
      "standard": {
        "prompt": "R1 (1000 Ω), R2 (470 Ω) and R3 (330 Ω) are in parallel across a 6 V pack, and one has broken open. Find it, then fit a new resistor in its place so that the pack supplies {minA|mA} to {maxA|mA}."
      },
      "explain": "The pack should supply {i1|mA} + {i2|mA} + {i3|mA}, about {total|mA}, but supplies {faultTotal|mA}: the missing current, close to {i3|mA}, is R3's share, so R3 was open. For the repair, the new branch must carry what is left of the target: R must be {minR|ohm} to {maxR|ohm}, and a new 330 Ω brings the total back to {total|mA}.",
      "hints": [
        {
          "level": 1,
          "text": "Voltages are the same in every branch. Which reading shows the missing current?"
        },
        {
          "level": 2,
          "text": "The pack's current is the sum of the branch currents."
        },
        {
          "level": 3,
          "text": "Measure the pack's current. For the repair, work out the current the third branch must carry."
        }
      ],
      "teach": {
        "ask": "Could you have found the broken branch with the voltmeter alone?",
        "adultNote": "No: every branch has 6 V across it, broken or not. The current at the junction gives it away."
      },
      "strings": {
        "symptom": "One branch has stopped carrying current.",
        "fault.r1": "R1 is broken (open)",
        "fault.r2": "R2 is broken (open)",
        "fault.r3": "R3 is broken (open)",
        "fb.r1": "If R1 were open, only {i1|mA} would be missing: the pack would supply {noR1|mA}.",
        "fb.r2": "If R2 were open, {i2|mA} would be missing: the pack would supply {noR2|mA}.",
        "stage2.prompt": "Found it. Fit a new resistor in the third branch so that the pack supplies {minA|mA} to {maxA|mA}.",
        "fb.low": "Less than {minA|mA}: the new branch carries too little. Use a smaller resistor.",
        "fb.high": "More than {maxA|mA}: the new branch carries too much. Use a bigger resistor."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t5-three-branches.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-1000",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "R2",
            "part": "resistor-470",
            "at": "E10",
            "rotation": 90
          },
          {
            "ref": "R3",
            "part": "resistor-330",
            "at": "E15",
            "rotation": 90
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J5",
            "to": "bottom-minus-5"
          },
          {
            "ref": "W3",
            "from": "top-plus-10",
            "to": "A10"
          },
          {
            "ref": "W4",
            "from": "J10",
            "to": "bottom-minus-10"
          },
          {
            "ref": "W5",
            "from": "top-plus-15",
            "to": "A15"
          },
          {
            "ref": "W6",
            "from": "J15",
            "to": "bottom-minus-15"
          }
        ],
        "locked": ["B1", "R1", "R2", "R3", "W1", "W2", "W3", "W4", "W5", "W6"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "r3-open",
        "ref": "R3",
        "kind": "open"
      },
      "faultOptions": [
        {
          "id": "r3-open",
          "text": "fault.r3",
          "misconception": null
        },
        {
          "id": "r1-open",
          "text": "fault.r1",
          "misconception": null
        },
        {
          "id": "r2-open",
          "text": "fault.r2",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "current",
          "at": "B1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R3",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "R1",
          "cost": 2
        },
        {
          "measure": "current",
          "at": "R2",
          "cost": 2
        }
      ],
      "par": {
        "measurementCost": 1
      },
      "diagnostics": [
        {
          "when": {
            "option": "r1-open"
          },
          "misconception": null,
          "feedback": "fb.r1"
        },
        {
          "when": {
            "option": "r2-open"
          },
          "misconception": null,
          "feedback": "fb.r2"
        }
      ]
    },
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t5-three-branches-gap.json",
      "model": "circuit-dc",
      "prompt": "stage2.prompt",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-1000",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "R2",
            "part": "resistor-470",
            "at": "E10",
            "rotation": 90
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J5",
            "to": "bottom-minus-5"
          },
          {
            "ref": "W3",
            "from": "top-plus-10",
            "to": "A10"
          },
          {
            "ref": "W4",
            "from": "J10",
            "to": "bottom-minus-10"
          },
          {
            "ref": "W5",
            "from": "top-plus-15",
            "to": "A15"
          },
          {
            "ref": "W6",
            "from": "J15",
            "to": "bottom-minus-15"
          }
        ],
        "locked": ["B1", "R1", "R2", "W1", "W2", "W3", "W4", "W5", "W6"]
      },
      "tray": ["resistor-220", "resistor-330", "resistor-470"],
      "checks": [
        {
          "measure": "current",
          "at": "B1",
          "min": 0.035,
          "max": 0.04,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 1
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "current",
          "at": "B1",
          "min": 0.03695,
          "max": 0.03695,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "B1",
            "max": 0.035
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "B1",
            "min": 0.04
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t5-hybrid-bridge-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t5-hybrid-bridge-001",
  "track": "electronics",
  "tier": 5,
  "concepts": [
    {
      "id": "kirchhoff-voltage-law",
      "role": "target"
    },
    {
      "id": "open-and-short-faults",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "shortI": 0.019149,
    "maxV": 0.05
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The bridge is far out of balance: R5 reads several volts. Find the fault, then fit a new resistor to balance it again."
      },
      "standard": {
        "prompt": "A bridge on 9 V: R1 and R2 (1 kΩ each) on the left, R3 and R4 (470 Ω each) on the right, and a 10 kΩ detector R5. R5 reads several volts. Find the fault, then repair the bridge so that R5 has under {maxV|V} across it."
      },
      "explain": "R5 reads several volts, so one middle has moved a long way from 4.5 V. The current through R3 shows which: almost nothing flows, so the right side has no path down to the − rail, and R4 is open. A shorted R3 would carry the full {supply|V} ÷ 470 Ω = {shortI|mA} into R4, and a broken R2 would leave R3 carrying about 9 mA. For the repair, balance needs R1 ÷ R2 = R3 ÷ R4, so R4 must equal R3: 470 Ω.",
      "hints": [
        {
          "level": 1,
          "text": "R5 reads several volts, so one middle is a long way from 4.5 V. Which faults could do that?"
        },
        {
          "level": 2,
          "text": "An open R4 stops the right side carrying current; a shorted R3 lets it carry more."
        },
        {
          "level": 3,
          "text": "Measure the current through R3. For the repair, R1 ÷ R2 = R3 ÷ R4."
        }
      ],
      "teach": {
        "ask": "When the bridge is balanced, what current flows through R5?",
        "adultNote": "None: its two ends are at the same voltage. Kirchhoff's voltage law round the middle loop shows why."
      },
      "strings": {
        "symptom": "R5 reads several volts.",
        "fault.r4": "R4 is broken (open)",
        "fault.r3": "Something is joining R3's legs (R3 is shorted)",
        "fault.r2": "R2 is broken (open)",
        "fb.r3": "A shorted R3 would carry at least {shortI|mA}. Almost nothing flows through R3.",
        "fb.r2": "A broken R2 would lift the left middle, not the right one, and R3 would still carry about 9 mA.",
        "stage2.prompt": "Found it. Fit a new R4 so that R5 has under {maxV|V} across it. A wire across R5 does not count.",
        "fb.off": "R5 still has more than {maxV|V} across it: R3 ÷ R4 does not match R1 ÷ R2.",
        "fb.wire": "R5 reads nothing, but that proves nothing while it is bypassed: a jumper wire joins its two ends, or a middle to a rail, so R2 no longer has half the {supply|V} across it. Remove that wire, then balance the bridge with R4."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t5-bridge.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-1000",
            "at": "top-plus-5",
            "rotation": 90
          },
          {
            "ref": "R2",
            "part": "resistor-1000",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "R3",
            "part": "resistor-470",
            "at": "top-plus-10",
            "rotation": 90
          },
          {
            "ref": "R4",
            "part": "resistor-470",
            "at": "E10",
            "rotation": 90
          },
          {
            "ref": "R5",
            "part": "resistor-10k",
            "at": "B5",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "A8",
            "to": "A10"
          },
          {
            "ref": "W2",
            "from": "J5",
            "to": "bottom-minus-5"
          },
          {
            "ref": "W3",
            "from": "J10",
            "to": "bottom-minus-10"
          }
        ],
        "locked": ["B1", "R1", "R2", "R3", "R4", "R5", "W1", "W2", "W3"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "r4-open",
        "ref": "R4",
        "kind": "open"
      },
      "faultOptions": [
        {
          "id": "r4-open",
          "text": "fault.r4",
          "misconception": null
        },
        {
          "id": "r3-short",
          "text": "fault.r3",
          "misconception": null
        },
        {
          "id": "r2-open",
          "text": "fault.r2",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "R2",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "R3",
          "cost": 2
        },
        {
          "measure": "current",
          "at": "R4",
          "cost": 2
        }
      ],
      "par": {
        "measurementCost": 2
      },
      "diagnostics": [
        {
          "when": {
            "option": "r3-short"
          },
          "misconception": null,
          "feedback": "fb.r3"
        },
        {
          "when": {
            "option": "r2-open"
          },
          "misconception": null,
          "feedback": "fb.r2"
        }
      ]
    },
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t5-bridge-gap.json",
      "model": "circuit-dc",
      "prompt": "stage2.prompt",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-1000",
            "at": "top-plus-5",
            "rotation": 90
          },
          {
            "ref": "R2",
            "part": "resistor-1000",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "R3",
            "part": "resistor-470",
            "at": "top-plus-10",
            "rotation": 90
          },
          {
            "ref": "R5",
            "part": "resistor-10k",
            "at": "B5",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "A8",
            "to": "A10"
          },
          {
            "ref": "W2",
            "from": "J5",
            "to": "bottom-minus-5"
          },
          {
            "ref": "W3",
            "from": "J10",
            "to": "bottom-minus-10"
          }
        ],
        "locked": ["B1", "R1", "R2", "R3", "R5", "W1", "W2", "W3"]
      },
      "tray": ["resistor-220", "resistor-470", "resistor-1000"],
      "checks": [
        {
          "measure": "voltage",
          "at": "R5",
          "max": 0.05,
          "unit": "V"
        },
        {
          "measure": "voltage",
          "at": "R2",
          "min": 4.45,
          "max": 4.55,
          "unit": "V"
        }
      ],
      "constraints": {
        "maxAddedParts": 1
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "voltage",
          "at": "R5",
          "min": 0,
          "max": 0.001,
          "unit": "V"
        },
        {
          "measure": "voltage",
          "at": "R2",
          "min": 4.45,
          "max": 4.55,
          "unit": "V"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "voltage",
            "at": "R5",
            "min": 0.05
          },
          "misconception": null,
          "feedback": "fb.off"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "R5",
            "max": 0.001
          },
          "misconception": null,
          "feedback": "fb.wire"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t5-hybrid-power-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t5-hybrid-power-001",
  "track": "electronics",
  "tier": 5,
  "concepts": [
    {
      "id": "power-transfer",
      "role": "target"
    },
    {
      "id": "internal-resistance",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "emf": 9,
    "r": 47,
    "minP": 0.4,
    "minR": 27.16,
    "maxR": 81.34,
    "bestP": 0.4309
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The load on the worn battery has gone cold. Find out why, then fit a load that takes at least {minP|W}."
      },
      "standard": {
        "prompt": "R1 on the worn 9 V battery (r = 47 Ω) has gone cold. Find the fault, then fit a load that takes at least {minP|W}."
      },
      "explain": "The terminals read the full {emf|V}: with no current, nothing is lost inside, so the battery is fine and R1 is open. A flat battery would read nearly 0 V. For the repair, the load gets at least {minP|W} only from {minR|ohm} to {maxR|ohm}, around the matched 47 Ω, which gives {bestP|W}. It must be a 1 W part.",
      "hints": [
        {
          "level": 1,
          "text": "If no current flows, how much voltage is lost inside the battery?"
        },
        {
          "level": 2,
          "text": "An open load leaves the full EMF at the terminals; a flat battery leaves almost nothing."
        },
        {
          "level": 3,
          "text": "Measure across B1. For the repair, match the load to the battery's internal resistance."
        }
      ],
      "teach": {
        "ask": "Why does a battery read its full EMF when nothing draws current?",
        "adultNote": "Lost volts are I × r, and with no current that is zero. That is why a meter alone cannot show how worn a battery is."
      },
      "strings": {
        "symptom": "R1 has gone cold.",
        "fault.open": "R1 is broken (open)",
        "fault.flat": "The battery is flat",
        "fb.flat": "A flat battery would read close to 0 V. The terminals read {emf|V}.",
        "stage2.prompt": "Found it. Fit a load that takes at least {minP|W} from the worn battery.",
        "fb.none": "No power: nothing is connected across the battery yet.",
        "fb.big": "Less than {minP|W}, with more than half the EMF left: the load is too big. Try a smaller one.",
        "fb.small": "Less than {minP|W}, with more than half the EMF lost inside: the load is too small."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t5-load.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v-worn",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "C14",
            "rotation": 0,
            "state": "closed"
          },
          {
            "ref": "R1",
            "part": "resistor-47-1w",
            "at": "E16",
            "rotation": 90
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-14",
            "to": "A14"
          },
          {
            "ref": "W2",
            "from": "J16",
            "to": "bottom-minus-16"
          }
        ],
        "locked": ["B1", "S1", "R1", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "r1-open",
        "ref": "R1",
        "kind": "open"
      },
      "faultOptions": [
        {
          "id": "r1-open",
          "text": "fault.open",
          "misconception": null
        },
        {
          "id": "battery-flat",
          "text": "fault.flat",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "R1",
          "cost": 2
        }
      ],
      "par": {
        "measurementCost": 1
      },
      "diagnostics": [
        {
          "when": {
            "option": "battery-flat"
          },
          "misconception": null,
          "feedback": "fb.flat"
        }
      ]
    },
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t5-load-gap.json",
      "model": "circuit-dc",
      "prompt": "stage2.prompt",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v-worn",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "C14",
            "rotation": 0,
            "state": "closed"
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-14",
            "to": "A14"
          },
          {
            "ref": "W2",
            "from": "J16",
            "to": "bottom-minus-16"
          }
        ],
        "locked": ["B1", "S1", "W1", "W2"]
      },
      "tray": ["resistor-47-1w", "resistor-100-1w", "resistor-220", "resistor-470"],
      "checks": [
        {
          "measure": "power",
          "at": "B1",
          "min": 0.4,
          "unit": "W"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["S1", "B1"],
          "min": 27.17,
          "max": 81.33,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "power",
            "at": "B1",
            "max": 0.001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "B1",
            "min": 4.5
          },
          "misconception": null,
          "feedback": "fb.big"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "B1",
            "max": 4.5
          },
          "misconception": "max-current-max-power",
          "feedback": "fb.small"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t5-hybrid-sag-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t5-hybrid-sag-001",
  "track": "electronics",
  "tier": 5,
  "concepts": [
    {
      "id": "internal-resistance",
      "role": "target"
    },
    {
      "id": "voltage-measurement",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "emf": 9,
    "r": 47,
    "label": 470,
    "designV": 8.182,
    "faultV": 5.4545,
    "faultA": 0.01161,
    "smallA": 0.07544,
    "weak": 6,
    "minV": 8.5
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The worn battery only manages {faultV|V} across R1. Find out why, then fit a battery that gives R1 at least {minV|V}."
      },
      "standard": {
        "prompt": "R1 ({label|ohm}) on the worn 9 V battery (r = 47 Ω) should get {designV|V}, but gets {faultV|V}. Find the fault, then fit a battery so that R1 gets at least {minV|V}."
      },
      "explain": "Only {faultA|mA} flows. If R1 were too small, the current would be bigger (about {smallA|mA}), not smaller, so R1 is fine and the battery's EMF has dropped to about {weak|V}: it is running down. For the repair, a fresh 9 V battery has almost no internal resistance, so R1 gets nearly the full 9 V. Another worn 9 V battery would lose 0.82 V inside and give only {designV|V}.",
      "hints": [
        {
          "level": 1,
          "text": "Too little voltage across R1. Is too much current flowing, or too little?"
        },
        {
          "level": 2,
          "text": "A smaller R1 would draw more current; a weaker battery pushes less."
        },
        {
          "level": 3,
          "text": "Measure the current through R1. For the repair, think about each battery’s internal resistance."
        }
      ],
      "teach": {
        "ask": "Why is a fresh 9 V battery better here than another worn one with the same EMF?",
        "adultNote": "Its internal resistance is tiny, so almost nothing is lost inside. The label shows the EMF, not what reaches the circuit."
      },
      "strings": {
        "symptom": "R1 gets only {faultV|V} from the worn battery.",
        "fault.weak": "The battery's EMF has dropped",
        "fault.small": "R1 is smaller than its label",
        "fb.small": "A smaller R1 would draw more current than {label|ohm} should, about {smallA|mA}. The current is lower, so R1 is not the fault.",
        "stage2.prompt": "Found it. Fit a battery so that R1 gets at least {minV|V}.",
        "fb.worn": "R1 gets {designV|V}: this battery says 9 V too, but it is worn, and 0.82 V is lost inside it. Try a fresh one.",
        "fb.low": "R1 gets less than {minV|V}: this battery's EMF is too low. Try another."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t5-load.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v-worn",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "C14",
            "rotation": 0,
            "state": "closed"
          },
          {
            "ref": "R1",
            "part": "resistor-470",
            "at": "E16",
            "rotation": 90
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-14",
            "to": "A14"
          },
          {
            "ref": "W2",
            "from": "J16",
            "to": "bottom-minus-16"
          }
        ],
        "locked": ["B1", "S1", "R1", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "emf-low",
        "ref": "B1",
        "kind": "value",
        "value": 6
      },
      "faultOptions": [
        {
          "id": "emf-low",
          "text": "fault.weak",
          "misconception": null
        },
        {
          "id": "r1-small",
          "text": "fault.small",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "R1",
          "cost": 2
        }
      ],
      "par": {
        "measurementCost": 2
      },
      "diagnostics": [
        {
          "when": {
            "option": "r1-small"
          },
          "misconception": null,
          "feedback": "fb.small"
        }
      ]
    },
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t5-load-battery-gap.json",
      "model": "circuit-dc",
      "prompt": "stage2.prompt",
      "start": {
        "placed": [
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "C14",
            "rotation": 0,
            "state": "closed"
          },
          {
            "ref": "R1",
            "part": "resistor-470",
            "at": "E16",
            "rotation": 90
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-14",
            "to": "A14"
          },
          {
            "ref": "W2",
            "from": "J16",
            "to": "bottom-minus-16"
          }
        ],
        "locked": ["S1", "R1", "W1", "W2"]
      },
      "tray": ["battery-4xaa", "battery-9v", "battery-9v-worn"],
      "checks": [
        {
          "measure": "voltage",
          "at": "R1",
          "min": 8.5,
          "unit": "V"
        }
      ],
      "constraints": {
        "maxAddedParts": 1
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "voltage",
          "at": "R1",
          "min": 9,
          "max": 9,
          "unit": "V"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "voltage",
            "at": "R1",
            "min": 8,
            "max": 8.5
          },
          "misconception": "battery-fixed-voltage",
          "feedback": "fb.worn"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "R1",
            "max": 8.5
          },
          "misconception": null,
          "feedback": "fb.low"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t5-junction-part-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t5-junction-part-001",
  "track": "electronics",
  "tier": 5,
  "concepts": [
    {
      "id": "kirchhoff-current-law",
      "role": "target"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "i1": 0.0045,
    "i2": 0.0095745,
    "minA": 0.03,
    "maxA": 0.038,
    "minI3": 0.0159255,
    "maxI3": 0.0239255,
    "minR": 188.08,
    "maxR": 282.57,
    "i3": 0.0204545,
    "total": 0.034529
  },
  "representation": "both",
  "opener": "part-built",
  "text": {
    "en": {
      "junior": {
        "prompt": "Two branches are in. Fit a resistor in the third branch so the 4.5 V pack supplies {minA|mA} to {maxA|mA} in all."
      },
      "standard": {
        "prompt": "Part-built: R1 (1000 Ω) and R2 (470 Ω) are across the 4.5 V pack, and the third branch is wired. Fit R3 so that the pack supplies {minA|mA} to {maxA|mA}."
      },
      "explain": "The pack supplies the sum of the branch currents: {i1|mA} + {i2|mA} + I3. For {minA|mA} to {maxA|mA}, the new branch must carry {minI3|mA} to {maxI3|mA}, so R3 = {supply|V} ÷ I3 must be {minR|ohm} to {maxR|ohm}. A 220 Ω resistor carries {i3|mA}, for about {total|mA} in all.",
      "hints": [
        {
          "level": 1,
          "text": "The two branches already in carry some of the total. How much is left for the third?"
        },
        {
          "level": 2,
          "text": "The current in equals the current out: total = I1 + I2 + I3."
        },
        {
          "level": 3,
          "text": "Find I1 and I2 with I = V ÷ R, take them from the total, then find R3."
        }
      ],
      "teach": {
        "ask": "If you add a fourth branch, what happens to the current in the first three?",
        "adultNote": "Nothing: each still has the full 4.5 V across it; only the total the pack supplies goes up. With a worn battery the others would each carry a little less, because more current means more voltage is lost inside it."
      },
      "strings": {
        "fb.low": "The pack supplies less than {minA|mA}: the third branch carries too little. Use a smaller R3.",
        "fb.high": "The pack supplies more than {maxA|mA}: the third branch carries too much. Use a bigger R3."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t5-three-branches-gap.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-1000",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "R2",
            "part": "resistor-470",
            "at": "E10",
            "rotation": 90
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J5",
            "to": "bottom-minus-5"
          },
          {
            "ref": "W3",
            "from": "top-plus-10",
            "to": "A10"
          },
          {
            "ref": "W4",
            "from": "J10",
            "to": "bottom-minus-10"
          },
          {
            "ref": "W5",
            "from": "top-plus-15",
            "to": "A15"
          },
          {
            "ref": "W6",
            "from": "J15",
            "to": "bottom-minus-15"
          }
        ],
        "locked": ["B1", "R1", "R2", "W1", "W2", "W3", "W4", "W5", "W6"]
      },
      "tray": ["resistor-100", "resistor-220", "resistor-470", "resistor-1000"],
      "checks": [
        {
          "measure": "current",
          "at": "B1",
          "min": 0.03,
          "max": 0.038,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 1
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "current",
          "at": "B1",
          "min": 0.034529,
          "max": 0.034529,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "B1",
            "max": 0.03
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "B1",
            "min": 0.038
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": ["battery-3xaa", "resistor-1000", "resistor-470", "resistor-220", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t5-junction-worked-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t5-junction-worked-001",
  "track": "electronics",
  "tier": 5,
  "concepts": [
    {
      "id": "kirchhoff-current-law",
      "role": "target"
    },
    {
      "id": "parallel-branches",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 4.5,
    "i1": 0.0045,
    "i2": 0.0095745,
    "i3": 0.0204545,
    "total": 0.034529,
    "without": 0.0140745,
    "seriesI": 0.0026627
  },
  "representation": "both",
  "opener": "worked",
  "text": {
    "en": {
      "junior": {
        "prompt": "Three branches share one 4.5 V pack. Follow the steps, press Run, and read how much current the pack supplies."
      },
      "standard": {
        "prompt": "A worked example: R1 (1000 Ω), R2 (470 Ω) and R3 (220 Ω) are in parallel across a 4.5 V pack. Follow the steps to find the current the pack supplies, then press Run."
      },
      "explain": "Kirchhoff's current law: at any junction, the current flowing in equals the current flowing out, because charge is not stored or lost there. The branch currents {i1|mA}, {i2|mA} and {i3|mA} join at the pack's leads, so the pack supplies their sum, about {total|mA}.",
      "hints": [
        {
          "level": 1,
          "text": "Each branch is straight across the pack. What voltage does each one get?"
        },
        {
          "level": 2,
          "text": "Find each branch current with I = V ÷ R."
        },
        {
          "level": 3,
          "text": "Add the three branch currents: that is what the pack supplies."
        }
      ],
      "teach": {
        "ask": "Which branch carries the most current, and does it carry all of it?",
        "adultNote": "The 220 Ω branch carries the most, but not all: every branch carries V ÷ R. Listen for 'the current takes the easy path', a common half-truth."
      },
      "strings": {
        "predict.q": "The pack will supply about…",
        "predict.right": "{total|mA}: the three branch currents added",
        "predict.easiest": "{i3|mA}: it all takes the easiest path",
        "predict.series": "About {seriesI|mA}: {supply|V} ÷ (1000 Ω + 470 Ω + 220 Ω)",
        "fb.off": "The pack supplies only {without|mA}: S1 is open, so the 220 Ω branch carries nothing. Close it and run again."
      },
      "steps": [
        "Each branch is straight across the pack, so each has the whole {supply|V} across it.",
        "Ohm's law for each branch: {supply|V} ÷ 1000 Ω = {i1|mA}, {supply|V} ÷ 470 Ω = {i2|mA} and {supply|V} ÷ 220 Ω = {i3|mA}.",
        "Kirchhoff's current law: where the branches meet, the current in equals the current out. So the pack supplies {i1|mA} + {i2|mA} + {i3|mA}, about {total|mA}.",
        "Every branch carries some current. The smallest resistance carries the most, but not all of it.",
        "Press Run and read the pack's current. Then open S1: the 220 Ω branch stops, and the pack supplies only {without|mA}."
      ]
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t5-junction-worked.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-3xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-1000",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "R2",
            "part": "resistor-470",
            "at": "E10",
            "rotation": 90
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "C15",
            "rotation": 0,
            "state": "closed"
          },
          {
            "ref": "R3",
            "part": "resistor-220",
            "at": "E17",
            "rotation": 90
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J5",
            "to": "bottom-minus-5"
          },
          {
            "ref": "W3",
            "from": "top-plus-10",
            "to": "A10"
          },
          {
            "ref": "W4",
            "from": "J10",
            "to": "bottom-minus-10"
          },
          {
            "ref": "W5",
            "from": "top-plus-15",
            "to": "A15"
          },
          {
            "ref": "W6",
            "from": "J17",
            "to": "bottom-minus-17"
          }
        ],
        "locked": ["B1", "R1", "R2", "S1", "R3", "W1", "W2", "W3", "W4", "W5", "W6"]
      },
      "tray": [],
      "predict": {
        "question": "predict.q",
        "options": [
          {
            "text": "predict.right",
            "misconception": null
          },
          {
            "text": "predict.easiest",
            "misconception": "current-takes-easiest-path"
          },
          {
            "text": "predict.series",
            "misconception": "parallel-adds-resistance"
          }
        ],
        "answer": 0
      },
      "checks": [
        {
          "measure": "current",
          "at": "B1",
          "min": 0.034,
          "max": 0.035,
          "unit": "A"
        }
      ],
      "par": {
        "addedParts": 0
      },
      "accepted": [
        {
          "measure": "current",
          "at": "B1",
          "min": 0.034529,
          "max": 0.034529,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "B1",
            "max": 0.034
          },
          "misconception": null,
          "feedback": "fb.off"
        }
      ]
    }
  ],
  "kit": [
    "battery-3xaa",
    "resistor-1000",
    "resistor-470",
    "resistor-220",
    "switch-slide",
    "jumper-wire"
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t5-led-chain-brief-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t5-led-chain-brief-001",
  "track": "electronics",
  "tier": 5,
  "concepts": [
    {
      "id": "kirchhoff-voltage-law",
      "role": "target"
    },
    {
      "id": "internal-resistance",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "emf": 9,
    "r": 47,
    "minA": 0.01,
    "maxA": 0.015,
    "budget": 1,
    "minR": 286.3,
    "maxR": 453,
    "goodA": 0.01326,
    "naiveA": 0.01515,
    "trapA": 0.009671
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Two red LEDs in a row on the worn 9 V battery (47 Ω inside). Fit one resistor so they carry {minA|mA} to {maxA|mA}. You have {budget} coin."
      },
      "standard": {
        "prompt": "Design brief: two red LEDs in series on the worn 9 V battery (r = 47 Ω). Choose the resistor so that they carry {minA|mA} to {maxA|mA}. Budget: {budget} coin."
      },
      "explain": "Go round the loop (Kirchhoff's voltage law): {emf|V} = I × r + I × R + 2 V + 2 V, because the battery's own {r|ohm} is part of the loop. So I = 5 V ÷ (R + {r|ohm}). For {minA|mA} to {maxA|mA}, R must be {minR|ohm} to {maxR|ohm}. A 330 Ω resistor gives {goodA|mA}. Forgetting r, 330 Ω looks a little too strong ({naiveA|mA}) and 470 Ω looks safe, but 470 Ω really gives only {trapA|mA}.",
      "hints": [
        {
          "level": 1,
          "text": "Go once round the loop. Which parts take a share of the 9 V?"
        },
        {
          "level": 2,
          "text": "The two LEDs take about 2 V each, and the battery's own r takes I × r."
        },
        {
          "level": 3,
          "text": "I = (9 V − 4 V) ÷ (R + 47 Ω). Try each resistor."
        }
      ],
      "teach": {
        "ask": "Going round this loop, how many parts take a share of the 9 V?",
        "adultNote": "Four: the battery's own internal resistance, the resistor and the two LEDs. Learners often leave out the battery itself."
      },
      "strings": {
        "fb.none": "No current: the loop is not complete, or an LED faces the wrong way.",
        "fb.forgot": "Just under {minA|mA}. Did you leave the battery's own {r|ohm} out of the loop? It takes a share of the voltage too.",
        "fb.low": "Less than {minA|mA}: too much resistance in the loop. Use a smaller resistor.",
        "fb.high": "More than {maxA|mA}: use a bigger resistor."
      }
    }
  },
  "stages": [
    {
      "mechanic": "design-brief",
      "schematicLayout": "layouts/elec-t5-two-led-string-gap.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v-worn",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "F12",
            "rotation": 0
          },
          {
            "ref": "D2",
            "part": "led-red",
            "at": "G13",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J14",
            "to": "bottom-minus-14"
          }
        ],
        "locked": ["B1", "D1", "D2", "W1"]
      },
      "tray": ["resistor-220", "resistor-330", "resistor-470", "resistor-1000"],
      "budget": 1,
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.01,
          "max": 0.015,
          "unit": "A"
        }
      ],
      "par": {
        "cost": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "D1"],
          "min": 286.3,
          "max": 452.9,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.0085,
            "max": 0.01
          },
          "misconception": "battery-fixed-voltage",
          "feedback": "fb.forgot"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.01
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.015
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t5-loop-worked-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t5-loop-worked-001",
  "track": "electronics",
  "tier": 5,
  "concepts": [
    {
      "id": "kirchhoff-voltage-law",
      "role": "target"
    },
    {
      "id": "series-voltage-sharing",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "current": 0.004762,
    "v1": 4.762,
    "v2": 2.238,
    "ledDrop": 2
  },
  "representation": "both",
  "opener": "worked",
  "text": {
    "en": {
      "junior": {
        "prompt": "Go round the loop and add up the voltages. Follow the steps, press Run, then read the meters."
      },
      "standard": {
        "prompt": "A worked example: a 9 V battery drives R1 (1000 Ω), R2 (470 Ω) and a red LED in one loop. Follow the steps to find each voltage, then press Run."
      },
      "explain": "Kirchhoff's voltage law: going round any closed loop, the voltages across the parts add up to the EMF driving it, because each charge gives up all the energy the battery gave it. Here {v1|V} + {v2|V} + {ledDrop|V} = {supply|V}.",
      "hints": [
        {
          "level": 1,
          "text": "Going once round the loop, where does the battery’s 9 V go?"
        },
        {
          "level": 2,
          "text": "The voltages across the parts add up to the battery voltage. The LED takes about 2 V."
        },
        {
          "level": 3,
          "text": "The resistors share 7 V; the current is 7 V ÷ 1470 Ω."
        }
      ],
      "teach": {
        "ask": "If you added another resistor to the loop, would the voltages still add up to 9 V?",
        "adultNote": "Yes: they always add up to the EMF; each part just gets a smaller share. Listen for learners who think the current gets used up along the way: the current is the same all round the loop, and it is the voltage that is shared out."
      },
      "strings": {
        "predict.q": "Add up the voltages across R1, R2 and the LED. You will get…",
        "predict.right": "{supply|V}: the same as the battery",
        "predict.less": "Less than 9 V: some is used up by the current",
        "predict.more": "More than 9 V: each part takes the full voltage",
        "fb.off": "No current: S1 is open. The whole 9 V is now across the open switch, so the voltages still add up to 9 V. Close it and run again."
      },
      "steps": [
        "Kirchhoff's voltage law: going round any closed loop, the voltages across the parts add up to the EMF that drives it.",
        "Here 9 V = V(R1) + V(R2) + V(LED). The LED takes about {ledDrop|V}, so the two resistors share 7 V.",
        "The same current flows all round the loop: I = 7 V ÷ (1000 Ω + 470 Ω) = {current|mA}.",
        "So V(R1) = {v1|V} and V(R2) = {v2|V}. Check: {v1|V} + {v2|V} + {ledDrop|V} = {supply|V}.",
        "Press Run and read the meters. Then open S1: no current flows, and the whole 9 V appears across the open switch."
      ]
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t5-switched-loop.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "C5",
            "rotation": 0,
            "state": "closed"
          },
          {
            "ref": "R1",
            "part": "resistor-1000",
            "at": "E7",
            "rotation": 90
          },
          {
            "ref": "R2",
            "part": "resistor-470",
            "at": "I7",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "G10",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J11",
            "to": "bottom-minus-11"
          }
        ],
        "locked": ["B1", "S1", "R1", "R2", "D1", "W1", "W2"]
      },
      "tray": [],
      "predict": {
        "question": "predict.q",
        "options": [
          {
            "text": "predict.right",
            "misconception": null
          },
          {
            "text": "predict.less",
            "misconception": "current-used-up"
          },
          {
            "text": "predict.more",
            "misconception": "whole-voltage-on-one-part"
          }
        ],
        "answer": 0
      },
      "checks": [
        {
          "measure": "voltage",
          "at": "R1",
          "min": 4.7,
          "max": 4.85,
          "unit": "V"
        }
      ],
      "par": {
        "addedParts": 0
      },
      "accepted": [
        {
          "measure": "voltage",
          "at": "R1",
          "min": 4.762,
          "max": 4.762,
          "unit": "V"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "voltage",
            "at": "R1",
            "max": 0.01
          },
          "misconception": null,
          "feedback": "fb.off"
        }
      ]
    }
  ],
  "kit": ["battery-9v", "switch-slide", "resistor-1000", "resistor-470", "led-red", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t5-lost-volts-part-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t5-lost-volts-part-001",
  "track": "electronics",
  "tier": 5,
  "concepts": [
    {
      "id": "internal-resistance",
      "role": "target"
    },
    {
      "id": "ratio",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "emf": 9,
    "r": 47,
    "minV": 8,
    "maxV": 8.4,
    "minR": 376,
    "maxR": 658,
    "goodR": 470,
    "goodA": 0.01741,
    "goodLost": 0.8182,
    "goodV": 8.182
  },
  "representation": "both",
  "opener": "part-built",
  "text": {
    "en": {
      "junior": {
        "prompt": "This worn battery loses some voltage inside when it works. Fit a resistor so the meter across the battery reads {minV|V} to {maxV|V}."
      },
      "standard": {
        "prompt": "Part-built: the worn 9 V battery (r = 47 Ω) and the switch are wired in. Fit a load resistor so that the terminal voltage is {minV|V} to {maxV|V}."
      },
      "explain": "The load and the internal resistance share the EMF like a divider: terminal voltage = {emf|V} × R ÷ (R + {r|ohm}). For {minV|V} to {maxV|V}, R must be {minR|ohm} to {maxR|ohm}. A {goodR|ohm} resistor draws {goodA|mA}, loses {goodA|mA} × {r|ohm} = {goodLost|V} inside, and leaves {goodV|V}.",
      "hints": [
        {
          "level": 1,
          "text": "A bigger load resistor draws less current. Does that lose more or less voltage inside?"
        },
        {
          "level": 2,
          "text": "R and r share the EMF: terminal voltage = {emf|V} × R ÷ (R + {r|ohm})."
        },
        {
          "level": 3,
          "text": "Try each resistor in {emf|V} × R ÷ (R + {r|ohm})."
        }
      ],
      "teach": {
        "ask": "Which load makes the battery's voltage sag most: a big resistor or a small one?",
        "adultNote": "The small one: it draws the most current, so I × r is biggest. Listen for 'the battery always gives 9 V'."
      },
      "strings": {
        "fb.none": "The meter shows the full {emf|V}: with nothing drawing current, nothing is lost inside. Fit a load resistor across the gap.",
        "fb.low": "The terminal voltage has sagged below {minV|V}: the load draws so much current that too much is lost inside. Use a bigger resistor.",
        "fb.high": "Above {maxV|V}: the load draws too little current to pull the voltage down. Use a smaller resistor."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t5-load-gap.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v-worn",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "C14",
            "rotation": 0,
            "state": "closed"
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-14",
            "to": "A14"
          },
          {
            "ref": "W2",
            "from": "J16",
            "to": "bottom-minus-16"
          }
        ],
        "locked": ["B1", "S1", "W1", "W2"]
      },
      "tray": ["resistor-220", "resistor-330", "resistor-470", "resistor-1000"],
      "checks": [
        {
          "measure": "voltage",
          "at": "B1",
          "min": 8,
          "max": 8.4,
          "unit": "V"
        }
      ],
      "constraints": {
        "maxAddedParts": 1
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["S1", "B1"],
          "min": 376,
          "max": 662,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "voltage",
            "at": "B1",
            "min": 8.99
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "B1",
            "max": 8
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "B1",
            "min": 8.4
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t5-lost-volts-worked-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t5-lost-volts-worked-001",
  "track": "electronics",
  "tier": 5,
  "concepts": [
    {
      "id": "internal-resistance",
      "role": "target"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "emf": 9,
    "r": 47,
    "load": 330,
    "current": 0.02387,
    "lost": 1.122,
    "terminal": 7.878
  },
  "representation": "both",
  "opener": "worked",
  "text": {
    "en": {
      "junior": {
        "prompt": "Real batteries lose a little voltage inside. Follow the steps, press Run, and read the meter across the worn battery."
      },
      "standard": {
        "prompt": "A worked example: a worn 9 V battery (internal resistance r = 47 Ω) drives a 330 Ω resistor. Follow the steps to find its terminal voltage, then press Run."
      },
      "explain": "A real battery acts like a perfect {emf|V} source with a small resistance r inside it, in series with whatever you connect. With {load|ohm} connected, I = {emf|V} ÷ ({load|ohm} + {r|ohm}) = {current|mA}, and I × r = {lost|V} is lost inside, so the terminals show {emf|V} − {lost|V} = {terminal|V}. The harder a battery works, the more its voltage sags.",
      "hints": [
        {
          "level": 1,
          "text": "Does the battery's own resistance carry the current too?"
        },
        {
          "level": 2,
          "text": "The current flows through R1 and r in series: I = EMF ÷ (R + r)."
        },
        {
          "level": 3,
          "text": "The voltage lost inside is I × r. Take it away from {emf|V}."
        }
      ],
      "teach": {
        "ask": "Why might a battery read 9 V on a meter yet struggle to light a lamp?",
        "adultNote": "A meter on its own draws almost no current, so nothing is lost inside and it reads the full EMF. Under load, I × r is lost; a worn battery has a large r, so its voltage collapses."
      },
      "strings": {
        "predict.q": "With the switch closed, the meter across the battery will read about…",
        "predict.right": "{terminal|V}: some voltage is lost inside",
        "predict.label": "{emf|V}: a battery always gives its label",
        "predict.half": "4.5 V: the battery and R1 share it equally",
        "fb.off": "The meter shows the full {emf|V}: S1 is open, so no current flows and nothing is lost inside. Close it and run again."
      },
      "steps": [
        "The battery has an EMF of {emf|V} and an internal resistance r = {r|ohm}. Think of r as a resistor inside the battery, in series with R1.",
        "The current is I = EMF ÷ (R + r) = {emf|V} ÷ ({load|ohm} + {r|ohm}) = {current|mA}.",
        "The voltage lost inside is I × r = {current|mA} × {r|ohm} = {lost|V}.",
        "The terminal voltage is EMF − I × r = {emf|V} − {lost|V} = {terminal|V}. That is also the voltage across R1.",
        "Press Run and read the meter across the battery. Then open S1: with no current, it reads the full {emf|V}."
      ]
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t5-load.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v-worn",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "C14",
            "rotation": 0,
            "state": "closed"
          },
          {
            "ref": "R1",
            "part": "resistor-330",
            "at": "E16",
            "rotation": 90
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-14",
            "to": "A14"
          },
          {
            "ref": "W2",
            "from": "J16",
            "to": "bottom-minus-16"
          }
        ],
        "locked": ["B1", "S1", "R1", "W1", "W2"]
      },
      "tray": [],
      "predict": {
        "question": "predict.q",
        "options": [
          {
            "text": "predict.right",
            "misconception": null
          },
          {
            "text": "predict.label",
            "misconception": "battery-fixed-voltage"
          },
          {
            "text": "predict.half",
            "misconception": null
          }
        ],
        "answer": 0
      },
      "checks": [
        {
          "measure": "voltage",
          "at": "B1",
          "min": 7.8,
          "max": 7.95,
          "unit": "V"
        }
      ],
      "par": {
        "addedParts": 0
      },
      "accepted": [
        {
          "measure": "voltage",
          "at": "B1",
          "min": 7.878,
          "max": 7.878,
          "unit": "V"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "voltage",
            "at": "B1",
            "min": 8.99
          },
          "misconception": null,
          "feedback": "fb.off"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t5-low-total-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t5-low-total-001",
  "track": "electronics",
  "tier": 5,
  "concepts": [
    {
      "id": "kirchhoff-current-law",
      "role": "target"
    },
    {
      "id": "open-and-short-faults",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 6,
    "i1": 0.006,
    "i2": 0.01277,
    "i3": 0.02727,
    "total": 0.04604,
    "faultTotal": 0.03327,
    "noR1": 0.04004,
    "noR3": 0.01877
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "One of the three branches has stopped working. Find which one with as few readings as you can."
      },
      "standard": {
        "prompt": "R1 (1000 Ω), R2 (470 Ω) and R3 (220 Ω) are in parallel across a 6 V pack. One has broken open. Choose your readings, then name the fault."
      },
      "explain": "Every branch has the full {supply|V} across it, working or not, so voltage readings cannot find the break. Kirchhoff's current law can: the pack should supply {i1|mA} + {i2|mA} + {i3|mA}, about {total|mA}, but it supplies {faultTotal|mA}. The missing current, close to {i2|mA}, is the 470 Ω branch's share, so R2 is open.",
      "hints": [
        {
          "level": 1,
          "text": "Every branch has 6 V across it, broken or not. Which reading can still tell them apart?"
        },
        {
          "level": 2,
          "text": "The pack's current is the sum of the branch currents."
        },
        {
          "level": 3,
          "text": "Measure the pack's current, then work out which branch's share is missing."
        }
      ],
      "teach": {
        "ask": "How can one reading at the pack tell you which of three branches is broken?",
        "adultNote": "Each branch carries a different, known current, so the amount missing names the branch. Kirchhoff's current law turns one cheap reading into three."
      },
      "strings": {
        "symptom": "One branch has stopped carrying current.",
        "fault.r1": "R1 is broken (open)",
        "fault.r2": "R2 is broken (open)",
        "fault.r3": "R3 is broken (open)",
        "fb.r1": "If R1 were open, only its {i1|mA} would be missing: the pack would supply {noR1|mA}.",
        "fb.r3": "If R3 were open, its {i3|mA} would be missing: the pack would supply {noR3|mA}."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t5-three-branches.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-4xaa",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-1000",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "R2",
            "part": "resistor-470",
            "at": "E10",
            "rotation": 90
          },
          {
            "ref": "R3",
            "part": "resistor-220",
            "at": "E15",
            "rotation": 90
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J5",
            "to": "bottom-minus-5"
          },
          {
            "ref": "W3",
            "from": "top-plus-10",
            "to": "A10"
          },
          {
            "ref": "W4",
            "from": "J10",
            "to": "bottom-minus-10"
          },
          {
            "ref": "W5",
            "from": "top-plus-15",
            "to": "A15"
          },
          {
            "ref": "W6",
            "from": "J15",
            "to": "bottom-minus-15"
          }
        ],
        "locked": ["B1", "R1", "R2", "R3", "W1", "W2", "W3", "W4", "W5", "W6"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "r2-open",
        "ref": "R2",
        "kind": "open"
      },
      "faultOptions": [
        {
          "id": "r2-open",
          "text": "fault.r2",
          "misconception": null
        },
        {
          "id": "r1-open",
          "text": "fault.r1",
          "misconception": null
        },
        {
          "id": "r3-open",
          "text": "fault.r3",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "current",
          "at": "B1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R2",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R3",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "R1",
          "cost": 2
        },
        {
          "measure": "current",
          "at": "R2",
          "cost": 2
        },
        {
          "measure": "current",
          "at": "R3",
          "cost": 2
        }
      ],
      "par": {
        "measurementCost": 1
      },
      "diagnostics": [
        {
          "when": {
            "option": "r1-open"
          },
          "misconception": null,
          "feedback": "fb.r1"
        },
        {
          "when": {
            "option": "r3-open"
          },
          "misconception": null,
          "feedback": "fb.r3"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t5-max-power-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t5-max-power-001",
  "track": "electronics",
  "tier": 5,
  "concepts": [
    {
      "id": "power-transfer",
      "role": "target"
    },
    {
      "id": "internal-resistance",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "emf": 9,
    "r": 47,
    "minP": 0.42,
    "minR": 34.13,
    "maxR": 64.73,
    "bestA": 0.09574,
    "bestP": 0.4309,
    "pairP": 0.4304,
    "eachP": 0.2152
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Get as much power as you can out of the worn battery: the load must take at least {minP|W}."
      },
      "standard": {
        "prompt": "The worn 9 V battery has r = 47 Ω. Choose a load that takes at least {minP|W} from it."
      },
      "explain": "The load's power is P = I² × R with I = {emf|V} ÷ (R + {r|ohm}). It is largest when R equals the battery's internal resistance, and at least {minP|W} only for {minR|ohm} to {maxR|ohm}. The 47 Ω, 1 W resistor gives {bestA|mA} and {bestP|W}; a 0.25 W part would overheat. Two 100 Ω, 1 W resistors side by side (50 Ω) also work: {pairP|W} in all, about {eachP|W} each.",
      "hints": [
        {
          "level": 1,
          "text": "A tiny load draws lots of current but gets little voltage; a huge one, the opposite. Where is the best?"
        },
        {
          "level": 2,
          "text": "P = I² × R, with I = 9 V ÷ (R + 47 Ω). Try a few values."
        },
        {
          "level": 3,
          "text": "The best load matches the battery's internal resistance."
        }
      ],
      "teach": {
        "ask": "Is the most powerful load also the most efficient one?",
        "adultNote": "No. At the best match half the energy is lost inside the battery. A bigger load wastes less but receives less power."
      },
      "strings": {
        "fb.none": "No power: nothing is connected across the battery yet.",
        "fb.big": "Less than {minP|W}, and the terminals still show more than half the EMF: the load is too big, so it draws too little current. Try a smaller one.",
        "fb.small": "Less than {minP|W}, and more than half the EMF is lost inside: the load draws lots of current but gets little voltage. Try a bigger one."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t5-load-gap.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v-worn",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "C14",
            "rotation": 0,
            "state": "closed"
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-14",
            "to": "A14"
          },
          {
            "ref": "W2",
            "from": "J16",
            "to": "bottom-minus-16"
          }
        ],
        "locked": ["B1", "S1", "W1", "W2"]
      },
      "tray": ["resistor-47-1w", "resistor-100-1w", "resistor-220", "resistor-470"],
      "checks": [
        {
          "measure": "power",
          "at": "B1",
          "min": 0.42,
          "unit": "W"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["S1", "B1"],
          "min": 34.14,
          "max": 64.72,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "power",
            "at": "B1",
            "max": 0.001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "B1",
            "min": 4.5
          },
          "misconception": null,
          "feedback": "fb.big"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "B1",
            "max": 4.5
          },
          "misconception": "max-current-max-power",
          "feedback": "fb.small"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t5-max-power-worked-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t5-max-power-worked-001",
  "track": "electronics",
  "tier": 5,
  "concepts": [
    {
      "id": "power-transfer",
      "role": "target"
    },
    {
      "id": "power",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "emf": 9,
    "r": 47,
    "current": 0.09574,
    "power": 0.4309,
    "terminal": 4.5
  },
  "representation": "both",
  "opener": "worked",
  "text": {
    "en": {
      "junior": {
        "prompt": "Which load gets the most power from a worn battery? Follow the steps, press Run, and read the power in R1."
      },
      "standard": {
        "prompt": "A worked example: the worn 9 V battery (r = 47 Ω) drives a 47 Ω, 1 W load. Follow the steps to find the load’s power, then press Run."
      },
      "explain": "Maximum power transfer: a source with internal resistance r delivers the most power to a load when the load’s resistance equals r. Here P = EMF² ÷ 4r = 81 V² ÷ 188 Ω = {power|W}. The price is efficiency: half of the 9 V is lost inside, so the battery wastes as much power as it delivers.",
      "hints": [
        {
          "level": 1,
          "text": "A small load draws more current but gets less voltage. Which matters more?"
        },
        {
          "level": 2,
          "text": "P = I² × R, with I = EMF ÷ (R + r)."
        },
        {
          "level": 3,
          "text": "Work out I for R = 47 Ω, then I² × 47 Ω."
        }
      ],
      "teach": {
        "ask": "If the load matches the battery, where does the other half of the energy go?",
        "adultNote": "Into heating the battery itself. Matching gives the most power, not the best efficiency, which is why mains supplies and batteries are not matched to their loads."
      },
      "strings": {
        "predict.q": "Which load would take the most power from this battery?",
        "predict.right": "47 Ω: the same as the battery’s internal resistance",
        "predict.big": "10 kΩ: it gets almost the whole 9 V",
        "predict.small": "A very small resistor: it draws the most current",
        "fb.off": "No power: S1 is open, so no current flows. Close it and run again."
      },
      "steps": [
        "The current is I = EMF ÷ (R + r) = {emf|V} ÷ (47 Ω + 47 Ω) = {current|mA}.",
        "R1 takes P = I² × R = ({current|mA})² × 47 Ω, which is about 0.43 W.",
        "A bigger load gets more voltage but less current; a smaller one more current but less voltage. The power peaks in between, when R = r.",
        "At R = r, half the EMF is lost inside: the terminals show {terminal|V}. R1 is a 1 W part, because 0.43 W would overheat a 0.25 W resistor.",
        "Press Run and read the power in R1. Then open S1: no current, no power."
      ]
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t5-load.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v-worn",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "C14",
            "rotation": 0,
            "state": "closed"
          },
          {
            "ref": "R1",
            "part": "resistor-47-1w",
            "at": "E16",
            "rotation": 90
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-14",
            "to": "A14"
          },
          {
            "ref": "W2",
            "from": "J16",
            "to": "bottom-minus-16"
          }
        ],
        "locked": ["B1", "S1", "R1", "W1", "W2"]
      },
      "tray": [],
      "predict": {
        "question": "predict.q",
        "options": [
          {
            "text": "predict.right",
            "misconception": null
          },
          {
            "text": "predict.big",
            "misconception": null
          },
          {
            "text": "predict.small",
            "misconception": "max-current-max-power"
          }
        ],
        "answer": 0
      },
      "checks": [
        {
          "measure": "power",
          "at": "R1",
          "min": 0.42,
          "max": 0.44,
          "unit": "W"
        }
      ],
      "par": {
        "addedParts": 0
      },
      "accepted": [
        {
          "measure": "power",
          "at": "R1",
          "min": 0.4309,
          "max": 0.4309,
          "unit": "W"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "power",
            "at": "R1",
            "max": 0.001
          },
          "misconception": null,
          "feedback": "fb.off"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t5-power-brief-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t5-power-brief-001",
  "track": "electronics",
  "tier": 5,
  "concepts": [
    {
      "id": "power-transfer",
      "role": "target"
    },
    {
      "id": "internal-resistance",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "emf": 9,
    "r": 47,
    "minP": 0.3,
    "minV": 6,
    "budget": 3,
    "minR": 94,
    "maxR": 162.4,
    "oneP": 0.3748,
    "pairP": 0.36148,
    "pairV": 6.306,
    "eachP": 0.1807,
    "bestP": 0.4309
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Run a small heater from the worn battery: it must take at least {minP|W}, and the battery must keep at least {minV|V} at its terminals so it does not waste too much. You have {budget} coins."
      },
      "standard": {
        "prompt": "Design brief: a load on the worn 9 V battery (r = 47 Ω) must take at least {minP|W}, with the terminal voltage at least {minV|V} (no more than a third of the EMF lost inside). Budget: {budget} coins."
      },
      "explain": "Two limits pull opposite ways. For at least {minP|W} the load must be at most {maxR|ohm} (the matched 47 Ω would give the most, {bestP|W}), but keeping {minV|V} at the terminals needs at least {minR|ohm}. So the load must be {minR|ohm} to {maxR|ohm}. The 100 Ω, 1 W part works ({oneP|W}) for 3 coins, but two 220 Ω resistors side by side make 110 Ω for 2 coins: {pairP|W} at {pairV|V}, and each takes only {eachP|W}, inside its 0.25 W rating.",
      "hints": [
        {
          "level": 1,
          "text": "More power wants a load near 47 Ω; less waste wants a bigger load. Where do the two meet?"
        },
        {
          "level": 2,
          "text": "Terminal voltage = 9 V × R ÷ (R + 47 Ω), and power = (terminal voltage)² ÷ R."
        },
        {
          "level": 3,
          "text": "Find the smallest R that keeps 6 V, then check its power. Two resistors side by side can share the heat."
        }
      ],
      "teach": {
        "ask": "Why might a designer accept less than the maximum power?",
        "adultNote": "To waste less energy inside the battery, so it lasts longer and runs cooler. Real designs trade power against efficiency."
      },
      "strings": {
        "fb.none": "No power: nothing is connected across the battery yet.",
        "fb.waste": "The terminals show less than {minV|V}: the load draws so much current that more than a third of the EMF is lost inside. Use more resistance.",
        "fb.low": "The load takes less than {minP|W}: it draws too little current. Use less resistance."
      }
    }
  },
  "stages": [
    {
      "mechanic": "design-brief",
      "schematicLayout": "layouts/elec-t5-load-pair-gap.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v-worn",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "C14",
            "rotation": 0,
            "state": "closed"
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-14",
            "to": "A14"
          },
          {
            "ref": "W2",
            "from": "J16",
            "to": "bottom-minus-16"
          }
        ],
        "locked": ["B1", "S1", "W1", "W2"]
      },
      "tray": ["resistor-47-1w", "resistor-100-1w", "resistor-220", "resistor-470"],
      "budget": 3,
      "checks": [
        {
          "measure": "power",
          "at": "B1",
          "min": 0.3,
          "unit": "W"
        },
        {
          "measure": "voltage",
          "at": "B1",
          "min": 6,
          "unit": "V"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "cost": 2
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["S1", "B1"],
          "min": 94.01,
          "max": 162.39000000000001,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "power",
            "at": "B1",
            "max": 0.001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "B1",
            "max": 6
          },
          "misconception": null,
          "feedback": "fb.waste"
        },
        {
          "when": {
            "measure": "power",
            "at": "B1",
            "max": 0.3
          },
          "misconception": null,
          "feedback": "fb.low"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t5-sagging-battery-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t5-sagging-battery-001",
  "track": "electronics",
  "tier": 5,
  "concepts": [
    {
      "id": "internal-resistance",
      "role": "target"
    },
    {
      "id": "voltage-measurement",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "emf": 9,
    "r": 47,
    "label": 330,
    "designA": 0.02387,
    "designV": 7.878,
    "faultV": 4.5,
    "faultA": 0.09574,
    "weakEmf": 5.141,
    "weakA": 0.01364,
    "faultP": 0.4309
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The meter across the worn battery drops to {faultV|V} when R1 is connected. Is it the battery or R1? Find out with as few readings as you can."
      },
      "standard": {
        "prompt": "A worn 9 V battery (r = 47 Ω) drives R1, labelled {label|ohm}. The terminal voltage should be {designV|V} but reads {faultV|V}. Choose your readings, then name the fault."
      },
      "explain": "A smaller R1 and a weaker battery would both leave {faultV|V} at the terminals and across R1, so the voltages cannot tell them apart. The current can: {faultA|mA} flows, far more than the {designA|mA} that {label|ohm} should draw. So R1 is really about 47 Ω: I = {emf|V} ÷ (47 Ω + {r|ohm}), and I × r = {faultV|V} is lost inside the battery. A battery with a low EMF would push less current, not more. R1, a 0.25 W part, is taking {faultP|W}, so it is overheating too.",
      "hints": [
        {
          "level": 1,
          "text": "Two different faults could both pull the terminal voltage down. What would each do to the current?"
        },
        {
          "level": 2,
          "text": "A smaller R1 draws more current, and more is lost inside; a weaker battery pushes less current."
        },
        {
          "level": 3,
          "text": "Measure the current through R1."
        }
      ],
      "teach": {
        "ask": "Why do the voltage readings look the same for both faults?",
        "adultNote": "Both leave the same voltage at the terminals and across R1; only the current differs. Choosing the reading that separates the options is the skill here."
      },
      "strings": {
        "symptom": "With R1 connected, the terminal voltage sags to {faultV|V}.",
        "fault.small": "R1 is much smaller than its label",
        "fault.weak": "The battery's EMF has dropped",
        "fault.open": "R1 is broken (open)",
        "fb.weak": "A battery with a low EMF would push less current than {designA|mA}, not more. The current is the reading that tells.",
        "fb.open": "An open R1 would draw no current, so nothing would be lost inside: the battery would read the full {emf|V}."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t5-load.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v-worn",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "C14",
            "rotation": 0,
            "state": "closed"
          },
          {
            "ref": "R1",
            "part": "resistor-330",
            "at": "E16",
            "rotation": 90
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-14",
            "to": "A14"
          },
          {
            "ref": "W2",
            "from": "J16",
            "to": "bottom-minus-16"
          }
        ],
        "locked": ["B1", "S1", "R1", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "r1-small",
        "ref": "R1",
        "kind": "value",
        "value": 47
      },
      "faultOptions": [
        {
          "id": "r1-small",
          "text": "fault.small",
          "misconception": null
        },
        {
          "id": "emf-low",
          "text": "fault.weak",
          "misconception": "battery-fixed-voltage"
        },
        {
          "id": "r1-open",
          "text": "fault.open",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "R1",
          "cost": 2
        }
      ],
      "par": {
        "measurementCost": 2
      },
      "diagnostics": [
        {
          "when": {
            "option": "emf-low"
          },
          "misconception": "battery-fixed-voltage",
          "feedback": "fb.weak"
        },
        {
          "when": {
            "option": "r1-open"
          },
          "misconception": null,
          "feedback": "fb.open"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t5-sensor-loop-brief-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t5-sensor-loop-brief-001",
  "track": "electronics",
  "tier": 5,
  "concepts": [
    {
      "id": "kirchhoff-voltage-law",
      "role": "target"
    },
    {
      "id": "series-voltage-sharing",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "minV": 3.2,
    "maxV": 3.8,
    "budget": 2,
    "minR": 842.1,
    "maxR": 1188,
    "goodV": 3.5,
    "naiveV": 3.644,
    "trapV": 2.834
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "A sensor (R2, 1 kΩ) shares a loop with a red LED on 9 V. Fit the top resistor so the sensor gets {minV|V} to {maxV|V}. You have {budget} coins."
      },
      "standard": {
        "prompt": "Design brief: R2 (a 1 kΩ sensor) and a red LED are in one loop on 9 V. Choose the resistance in series with them so that R2 gets {minV|V} to {maxV|V}. Budget: {budget} coins."
      },
      "explain": "Round the loop (Kirchhoff's voltage law): 9 V = V(R1) + V(R2) + 2 V, so the two resistors share only 7 V. R2's voltage is 7 V × 1000 Ω ÷ (R1 + 1000 Ω), so R1 must be {minR|ohm} to {maxR|ohm}: a single 1 kΩ gives {goodV|V}. Forgetting the LED, 1 kΩ + 470 Ω looks right ({naiveV|V}), but it really gives only {trapV|V}.",
      "hints": [
        {
          "level": 1,
          "text": "Go once round the loop. Does the LED take a share of the 9 V?"
        },
        {
          "level": 2,
          "text": "The LED takes about 2 V, so R1 and R2 share 7 V in proportion to their resistances."
        },
        {
          "level": 3,
          "text": "R2's voltage = 7 V × 1000 Ω ÷ (R1 + 1000 Ω). Try each choice."
        }
      ],
      "teach": {
        "ask": "Why does adding an LED to a divider change its output voltage?",
        "adultNote": "The LED takes its own share of the loop, about 2 V, so the resistors divide less. Every part in the loop counts."
      },
      "strings": {
        "fb.none": "No current: the loop is not complete.",
        "fb.forgot": "R2 gets less than {minV|V}. Did you share the full 9 V between the resistors? The LED takes about 2 V of the loop.",
        "fb.low": "R2 gets less than {minV|V}: R1 takes too big a share. Use less resistance.",
        "fb.high": "R2 gets more than {maxV|V}: R1 takes too small a share. Use more resistance."
      }
    }
  },
  "stages": [
    {
      "mechanic": "design-brief",
      "schematicLayout": "layouts/elec-t5-sensor-loop-gap.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R2",
            "part": "resistor-1000",
            "at": "I5",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "G8",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J9",
            "to": "bottom-minus-9"
          }
        ],
        "locked": ["B1", "R2", "D1", "W1", "W2"]
      },
      "tray": ["resistor-470", "resistor-820", "resistor-1000", "resistor-10k"],
      "budget": 2,
      "checks": [
        {
          "measure": "voltage",
          "at": "R2",
          "min": 3.2,
          "max": 3.8,
          "unit": "V"
        }
      ],
      "par": {
        "cost": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "R2"],
          "min": 842.2,
          "max": 1188,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "voltage",
            "at": "R2",
            "max": 0.01
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "R2",
            "min": 2.6,
            "max": 3.2
          },
          "misconception": "whole-voltage-on-one-part",
          "feedback": "fb.forgot"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "R2",
            "max": 3.2
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "voltage",
            "at": "R2",
            "min": 3.8
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": ["battery-9v", "resistor-1000", "led-red", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t5-split-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t5-split-001",
  "track": "electronics",
  "tier": 5,
  "concepts": [
    {
      "id": "kirchhoff-current-law",
      "role": "target"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "minA": 0.012,
    "maxA": 0.016,
    "beforeV": 7.772,
    "naiveA": 0.01207,
    "goodV": 6.638,
    "goodA": 0.01375,
    "goodD1": 0.009868,
    "goodFeed": 0.02362,
    "trapA": 0.01027
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "R1 feeds a junction that splits to two LEDs. Fit D2’s resistor so the green LED carries {minA|mA} to {maxA|mA}."
      },
      "standard": {
        "prompt": "R1 (100 Ω) feeds junction X, which splits into D1’s branch (470 Ω, red) and D2’s branch (green). Fit D2’s resistor so that D2 carries {minA|mA} to {maxA|mA} from 9 V."
      },
      "explain": "At junction X, Kirchhoff's current law says I(R1) = I(D1) + I(D2). Before D2's branch is added, X sits at {beforeV|V}. D2's current also flows through R1, so adding it makes R1 drop more voltage and pulls X down. With 330 Ω, X settles at {goodV|V}: D2 carries {goodA|mA}, D1 {goodD1|mA}, and R1 their sum, {goodFeed|mA}. Working from {beforeV|V}, 470 Ω looks right ({naiveA|mA}), but it really gives only {trapA|mA}.",
      "hints": [
        {
          "level": 1,
          "text": "D2's current has to come through R1 as well. What does that do to the voltage at X?"
        },
        {
          "level": 2,
          "text": "I(R1) = I(D1) + I(D2), and the voltage at X is 9 V − I(R1) × 100 Ω."
        },
        {
          "level": 3,
          "text": "Guess X's voltage, work out both branch currents and R1's drop, and adjust until they agree."
        }
      ],
      "teach": {
        "ask": "Why does D1 get a little dimmer when D2’s branch is added?",
        "adultNote": "R1 carries both branches' current, so it drops more voltage and leaves less at X. A shared resistor couples the branches, just as a battery's internal resistance does."
      },
      "strings": {
        "fb.none": "D2 is dark: its branch is not complete. Fit a resistor from the junction wire to D2.",
        "fb.sag": "Just under {minA|mA}. Did you use the junction voltage from before D2's branch was added? D2's current flows through R1 too, which pulls the junction down.",
        "fb.low": "D2 carries less than {minA|mA}: use a smaller resistor.",
        "fb.high": "D2 carries more than {maxA|mA}: use a bigger resistor."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t5-split-gap.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-100",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "R2",
            "part": "resistor-470",
            "at": "I5",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "G8",
            "rotation": 0
          },
          {
            "ref": "D2",
            "part": "led-green",
            "at": "G15",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J9",
            "to": "bottom-minus-9"
          },
          {
            "ref": "W3",
            "from": "J5",
            "to": "J12"
          },
          {
            "ref": "W4",
            "from": "J16",
            "to": "bottom-minus-16"
          }
        ],
        "locked": ["B1", "R1", "R2", "D1", "D2", "W1", "W2", "W3", "W4"]
      },
      "tray": ["resistor-220", "resistor-330", "resistor-470", "resistor-1000"],
      "checks": [
        {
          "measure": "current",
          "at": "D2",
          "min": 0.012,
          "max": 0.016,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 1
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "current",
          "at": "D2",
          "min": 0.01375,
          "max": 0.01375,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D2",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "current",
            "at": "D2",
            "min": 0.0095,
            "max": 0.012
          },
          "misconception": null,
          "feedback": "fb.sag"
        },
        {
          "when": {
            "measure": "current",
            "at": "D2",
            "max": 0.012
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "D2",
            "min": 0.016
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "kit": [
    "battery-9v",
    "resistor-100",
    "resistor-470",
    "resistor-330",
    "led-red",
    "led-green",
    "jumper-wire"
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t5-status-panel-brief-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t5-status-panel-brief-001",
  "track": "electronics",
  "tier": 5,
  "concepts": [
    {
      "id": "kirchhoff-current-law",
      "role": "target"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "minA": 0.01,
    "maxA": 0.02,
    "maxTotal": 0.045,
    "budget": 3,
    "red": 0.01489,
    "green": 0.01468,
    "blue": 0.01277,
    "total": 0.04234,
    "blue330": 0.01818,
    "total330": 0.04776
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "A status panel: red, green and blue LEDs, each in its own branch from the 9 V battery. Each needs {minA|mA} to {maxA|mA}, and the battery must supply no more than {maxTotal|mA}. You have {budget} coins."
      },
      "standard": {
        "prompt": "Design brief: red, green and blue LEDs in parallel branches on 9 V, each with its own resistor. Each LED must carry {minA|mA} to {maxA|mA}, and the battery must supply at most {maxTotal|mA}. Budget: {budget} coins."
      },
      "explain": "Each branch has the full {supply|V}, so each LED's current is (9 V − its drop) ÷ R. With 470 Ω in every branch: red {red|mA}, green {green|mA}, blue {blue|mA}. Kirchhoff's current law says the battery supplies their sum, {total|mA}, inside the limit. A 330 Ω resistor would make the blue LED brighter ({blue330|mA}), but the total would be {total330|mA}: too much.",
      "hints": [
        {
          "level": 1,
          "text": "The battery supplies every branch at once. How do the branch currents combine?"
        },
        {
          "level": 2,
          "text": "Each branch: I = (9 V − LED drop) ÷ R. The battery's current is the sum."
        },
        {
          "level": 3,
          "text": "Find the three branch currents for each choice, then add them up."
        }
      ],
      "teach": {
        "ask": "Why does a panel with more lights need a bigger battery, even though each light is the same?",
        "adultNote": "Each branch adds its own current, and the battery must supply the total. Battery life falls as branches are added."
      },
      "strings": {
        "fb.none1": "The red LED is dark: its branch is not complete.",
        "fb.none2": "The green LED is dark: its branch is not complete.",
        "fb.none3": "The blue LED is dark: its branch is not complete.",
        "fb.total": "Every LED is in range, but the battery supplies more than {maxTotal|mA}: the branch currents add up. Use more resistance somewhere.",
        "fb.bright1": "The red LED carries more than {maxA|mA}, past its limit: use more resistance in its branch.",
        "fb.bright2": "The green LED carries more than {maxA|mA}, past its limit: use more resistance in its branch.",
        "fb.dim1": "The red LED carries less than {minA|mA}: use less resistance in its branch.",
        "fb.dim2": "The green LED carries less than {minA|mA}: use less resistance in its branch.",
        "fb.dim3": "The blue LED carries less than {minA|mA}: use less resistance in its branch."
      }
    }
  },
  "stages": [
    {
      "mechanic": "design-brief",
      "schematicLayout": "layouts/elec-t5-three-led-branches-gap.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "I5",
            "rotation": 0
          },
          {
            "ref": "D2",
            "part": "led-green",
            "at": "I10",
            "rotation": 0
          },
          {
            "ref": "D3",
            "part": "led-blue",
            "at": "I15",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J6",
            "to": "bottom-minus-6"
          },
          {
            "ref": "W3",
            "from": "top-plus-10",
            "to": "A10"
          },
          {
            "ref": "W4",
            "from": "J11",
            "to": "bottom-minus-11"
          },
          {
            "ref": "W5",
            "from": "top-plus-15",
            "to": "A15"
          },
          {
            "ref": "W6",
            "from": "J16",
            "to": "bottom-minus-16"
          }
        ],
        "locked": ["B1", "D1", "D2", "D3", "W1", "W2", "W3", "W4", "W5", "W6"]
      },
      "tray": ["resistor-330", "resistor-470", "resistor-1000"],
      "budget": 3,
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.01,
          "max": 0.02,
          "unit": "A"
        },
        {
          "measure": "current",
          "at": "D2",
          "min": 0.01,
          "max": 0.02,
          "unit": "A"
        },
        {
          "measure": "current",
          "at": "D3",
          "min": 0.01,
          "max": 0.02,
          "unit": "A"
        },
        {
          "measure": "current",
          "at": "B1",
          "max": 0.045,
          "unit": "A"
        }
      ],
      "par": {
        "cost": 3
      },
      "accepted": [
        {
          "measure": "current",
          "at": "B1",
          "min": 0.04234,
          "max": 0.04234,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none1"
        },
        {
          "when": {
            "measure": "current",
            "at": "D2",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none2"
        },
        {
          "when": {
            "measure": "current",
            "at": "D3",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none3"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.02
          },
          "misconception": null,
          "feedback": "fb.bright1"
        },
        {
          "when": {
            "measure": "current",
            "at": "D2",
            "min": 0.02
          },
          "misconception": null,
          "feedback": "fb.bright2"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.01
          },
          "misconception": null,
          "feedback": "fb.dim1"
        },
        {
          "when": {
            "measure": "current",
            "at": "D2",
            "max": 0.01
          },
          "misconception": null,
          "feedback": "fb.dim2"
        },
        {
          "when": {
            "measure": "current",
            "at": "D3",
            "max": 0.01
          },
          "misconception": null,
          "feedback": "fb.dim3"
        },
        {
          "when": {
            "measure": "current",
            "at": "B1",
            "min": 0.045
          },
          "misconception": null,
          "feedback": "fb.total"
        }
      ]
    }
  ],
  "kit": ["battery-9v", "led-red", "led-green", "led-blue", "resistor-470", "jumper-wire"],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t5-twin-lights-brief-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t5-twin-lights-brief-001",
  "track": "electronics",
  "tier": 5,
  "concepts": [
    {
      "id": "internal-resistance",
      "role": "target"
    },
    {
      "id": "kirchhoff-current-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "emf": 9,
    "r": 47,
    "minA": 0.014,
    "maxA": 0.018,
    "budget": 2,
    "oneA": 0.01857,
    "goodV": 7.448,
    "goodA": 0.01651,
    "totalA": 0.03302,
    "lostV": 1.552,
    "lowA": 0.01241
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Two red lights, each with its own resistor, on the worn 9 V battery (47 Ω inside). Each must carry {minA|mA} to {maxA|mA}. You have {budget} coins."
      },
      "standard": {
        "prompt": "Design brief: two red LEDs in parallel branches on the worn 9 V battery (r = 47 Ω), each with its own resistor. Each LED must carry {minA|mA} to {maxA|mA}. Budget: {budget} coins."
      },
      "explain": "Both branch currents flow through the battery's internal resistance, so each branch makes the terminal voltage sag for the other. With 330 Ω in each branch the battery supplies {totalA|mA}, loses {lostV|V} inside and leaves {goodV|V} at its terminals, so each LED gets ({goodV|V} − 2 V) ÷ 330 Ω = {goodA|mA}. On its own one branch would get {oneA|mA}. With 470 Ω in each, each LED gets only {lowA|mA}.",
      "hints": [
        {
          "level": 1,
          "text": "Both branches draw their current through the same battery. What does that do to its terminal voltage?"
        },
        {
          "level": 2,
          "text": "The battery current is the sum of the two branch currents, and all of it flows through r."
        },
        {
          "level": 3,
          "text": "Try a pair: guess the terminal voltage, work out both branch currents, then check how much r loses."
        }
      ],
      "teach": {
        "ask": "Why does adding a second branch make the first LED a little dimmer here?",
        "adultNote": "The extra current flows through the battery's 47 Ω too, so more voltage is lost inside and both branches get less. With a perfect battery, the branches would not affect each other at all."
      },
      "strings": {
        "fb.none1": "D1 is dark: its branch is not complete. Fit a resistor in it.",
        "fb.none2": "D2 is dark: its branch is not complete. Fit a resistor in it.",
        "fb.shared": "D1 carries just under {minA|mA}. Both branches' current flows through the battery's {r|ohm}, so more is lost inside than with one LED alone: use less resistance in its branch.",
        "fb.low": "D1 carries less than {minA|mA}: use less resistance in its branch.",
        "fb.high": "D1 carries more than {maxA|mA}: use more resistance in its branch.",
        "fb.uneven": "D1 is fine, but D2 carries less than {minA|mA}: use less resistance in its branch.",
        "fb.high2": "D1 is fine, but D2 carries more than {maxA|mA}: use more resistance in its branch."
      }
    }
  },
  "stages": [
    {
      "mechanic": "design-brief",
      "schematicLayout": "layouts/elec-t5-two-led-branches-gap.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v-worn",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "I5",
            "rotation": 0
          },
          {
            "ref": "D2",
            "part": "led-red",
            "at": "I10",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J6",
            "to": "bottom-minus-6"
          },
          {
            "ref": "W3",
            "from": "top-plus-10",
            "to": "A10"
          },
          {
            "ref": "W4",
            "from": "J11",
            "to": "bottom-minus-11"
          }
        ],
        "locked": ["B1", "D1", "D2", "W1", "W2", "W3", "W4"]
      },
      "tray": ["resistor-220", "resistor-330", "resistor-470", "resistor-1000"],
      "budget": 2,
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.014,
          "max": 0.018,
          "unit": "A"
        },
        {
          "measure": "current",
          "at": "D2",
          "min": 0.014,
          "max": 0.018,
          "unit": "A"
        }
      ],
      "par": {
        "cost": 2
      },
      "accepted": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.01651,
          "max": 0.01651,
          "unit": "A"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none1"
        },
        {
          "when": {
            "measure": "current",
            "at": "D2",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none2"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.0115,
            "max": 0.014
          },
          "misconception": "battery-fixed-voltage",
          "feedback": "fb.shared"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.014
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.018
          },
          "misconception": null,
          "feedback": "fb.high"
        },
        {
          "when": {
            "measure": "current",
            "at": "D2",
            "max": 0.014
          },
          "misconception": null,
          "feedback": "fb.uneven"
        },
        {
          "when": {
            "measure": "current",
            "at": "D2",
            "min": 0.018
          },
          "misconception": null,
          "feedback": "fb.high2"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t5-uneven-loop-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t5-uneven-loop-001",
  "track": "electronics",
  "tier": 5,
  "concepts": [
    {
      "id": "kirchhoff-voltage-law",
      "role": "target"
    },
    {
      "id": "series-voltage-sharing",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "supply": 9,
    "v1": 2.25,
    "v3": 4.5,
    "design": 3,
    "other": 3.375
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "Three resistors labelled 1 kΩ share 9 V, but R1 reads only {v1|V}, not 3 V. Find the faulty part with as few readings as you can."
      },
      "standard": {
        "prompt": "R1, R2 and R3, all labelled 1 kΩ, are in series on 9 V. Each should get 3 V, but R1 reads {v1|V}. Choose your readings, then name the fault."
      },
      "explain": "Kirchhoff's voltage law: V(R1) + V(R2) + V(R3) = 9 V. R3 reads {v3|V}, so R2 must have 9 V − {v1|V} − {v3|V} = {v1|V}, the same as R1. The same current flows through all three, so R1 and R2 are equal, and R3, taking twice their share, is bigger than its label: it is really 2 kΩ.",
      "hints": [
        {
          "level": 1,
          "text": "R1's share is too small. Which parts could be taking more than their share?"
        },
        {
          "level": 2,
          "text": "The three voltages must add up to 9 V. One reading may tell you the other."
        },
        {
          "level": 3,
          "text": "Measure across R3."
        }
      ],
      "teach": {
        "ask": "If you know two of the three voltages in a loop, do you need to measure the third?",
        "adultNote": "No: they add up to the EMF, so the third is what is left. Kirchhoff's voltage law saves a reading, as long as you trust the battery's voltage."
      },
      "strings": {
        "symptom": "R1 reads {v1|V} instead of 3 V.",
        "fault.r3": "R3 is bigger than its label",
        "fault.r2": "R2 is bigger than its label",
        "fault.r1": "R1 is smaller than its label",
        "fault.low": "The battery is low",
        "fb.r2": "If R2 were too big, R3 would read the same as R1 ({v1|V}). R3 reads {v3|V}.",
        "fb.r1": "If R1 were too small, R2 and R3 would share the rest equally: about {other|V} each.",
        "fb.low": "A low battery would leave all three equal, {v1|V} each. R3 reads {v3|V}."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t5-three-r-loop.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "R1",
            "part": "resistor-1000",
            "at": "E5",
            "rotation": 90
          },
          {
            "ref": "R2",
            "part": "resistor-1000",
            "at": "I5",
            "rotation": 0
          },
          {
            "ref": "R3",
            "part": "resistor-1000",
            "at": "G8",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-5",
            "to": "A5"
          },
          {
            "ref": "W2",
            "from": "J11",
            "to": "bottom-minus-11"
          }
        ],
        "locked": ["B1", "R1", "R2", "R3", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "r3-big",
        "ref": "R3",
        "kind": "value",
        "value": 2000
      },
      "faultOptions": [
        {
          "id": "r3-big",
          "text": "fault.r3",
          "misconception": null
        },
        {
          "id": "r2-big",
          "text": "fault.r2",
          "misconception": null
        },
        {
          "id": "r1-small",
          "text": "fault.r1",
          "misconception": null
        },
        {
          "id": "battery-low",
          "text": "fault.low",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "R2",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R3",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "R1",
          "cost": 2
        }
      ],
      "par": {
        "measurementCost": 1
      },
      "diagnostics": [
        {
          "when": {
            "option": "r2-big"
          },
          "misconception": null,
          "feedback": "fb.r2"
        },
        {
          "when": {
            "option": "r1-small"
          },
          "misconception": null,
          "feedback": "fb.r1"
        },
        {
          "when": {
            "option": "battery-low"
          },
          "misconception": null,
          "feedback": "fb.low"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t5-weak-load-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t5-weak-load-001",
  "track": "electronics",
  "tier": 5,
  "concepts": [
    {
      "id": "power-transfer",
      "role": "target"
    },
    {
      "id": "internal-resistance",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "emf": 9,
    "r": 47,
    "designP": 0.4309,
    "faultP": 0.1881,
    "faultV": 7.878,
    "faultA": 0.02387,
    "weakV": 2.973,
    "smallV": 1.122
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "The 47 Ω load should take about {designP|W} from the worn battery, but takes only {faultP|W}. Find out why with as few readings as you can."
      },
      "standard": {
        "prompt": "R1, labelled 47 Ω (1 W), is matched to the worn 9 V battery (r = 47 Ω) and should take {designP|W}, but takes only {faultP|W}. Choose your readings, then name the fault."
      },
      "explain": "A matched load leaves half the EMF, 4.5 V, at the terminals. Here they show {faultV|V}: far more, so very little current flows and very little is lost inside. R1 is too big for this battery: it is really 330 Ω, and I = {emf|V} ÷ 377 Ω = {faultA|mA} gives only P = I² × R = {faultP|W}. A weaker battery would leave less voltage (about {weakV|V}), and a too-small R1 much less (about {smallV|V}).",
      "hints": [
        {
          "level": 1,
          "text": "Three faults could cut the power. What would each do to the terminal voltage?"
        },
        {
          "level": 2,
          "text": "A matched load leaves half the EMF at the terminals. More means too little current; less means too much is lost inside."
        },
        {
          "level": 3,
          "text": "Measure across B1."
        }
      ],
      "teach": {
        "ask": "How does the terminal voltage tell you whether a load is matched?",
        "adultNote": "A matched load leaves exactly half the EMF. More than half: the load is too big. Less than half: too small, or the battery is weak."
      },
      "strings": {
        "symptom": "R1 takes only {faultP|W}.",
        "fault.big": "R1 is bigger than its label",
        "fault.weak": "The battery's EMF has dropped",
        "fault.small": "R1 is smaller than its label",
        "fb.weak": "A weaker battery would leave less voltage at the terminals, about {weakV|V}. They show {faultV|V}.",
        "fb.small": "A too-small R1 would draw lots of current and leave little voltage, about {smallV|V}. The terminals show {faultV|V}."
      }
    }
  },
  "stages": [
    {
      "mechanic": "diagnose",
      "schematicLayout": "layouts/elec-t5-load.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v-worn",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "S1",
            "part": "switch-slide",
            "at": "C14",
            "rotation": 0,
            "state": "closed"
          },
          {
            "ref": "R1",
            "part": "resistor-47-1w",
            "at": "E16",
            "rotation": 90
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "top-plus-14",
            "to": "A14"
          },
          {
            "ref": "W2",
            "from": "J16",
            "to": "bottom-minus-16"
          }
        ],
        "locked": ["B1", "S1", "R1", "W1", "W2"]
      },
      "symptom": "symptom",
      "fault": {
        "option": "r1-big",
        "ref": "R1",
        "kind": "value",
        "value": 330
      },
      "faultOptions": [
        {
          "id": "r1-big",
          "text": "fault.big",
          "misconception": null
        },
        {
          "id": "emf-low",
          "text": "fault.weak",
          "misconception": null
        },
        {
          "id": "r1-small",
          "text": "fault.small",
          "misconception": null
        }
      ],
      "measurements": [
        {
          "measure": "voltage",
          "at": "B1",
          "cost": 1
        },
        {
          "measure": "voltage",
          "at": "R1",
          "cost": 1
        },
        {
          "measure": "current",
          "at": "R1",
          "cost": 2
        }
      ],
      "par": {
        "measurementCost": 1
      },
      "diagnostics": [
        {
          "when": {
            "option": "emf-low"
          },
          "misconception": null,
          "feedback": "fb.weak"
        },
        {
          "when": {
            "option": "r1-small"
          },
          "misconception": null,
          "feedback": "fb.small"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/puzzles/elec-t5-worn-led-001.json":`{
  "schemaVersion": 1,
  "id": "elec-t5-worn-led-001",
  "track": "electronics",
  "tier": 5,
  "concepts": [
    {
      "id": "internal-resistance",
      "role": "target"
    },
    {
      "id": "ohms-law",
      "role": "uses"
    }
  ],
  "template": null,
  "variantOf": null,
  "params": {
    "emf": 9,
    "r": 47,
    "ledDrop": 2,
    "minA": 0.015,
    "maxA": 0.02,
    "minR": 303,
    "maxR": 419.7,
    "minTotal": 350,
    "maxTotal": 466.7,
    "goodA": 0.01857,
    "naiveA": 0.01489,
    "trapA": 0.01354,
    "naive330": 0.021212
  },
  "representation": "both",
  "text": {
    "en": {
      "junior": {
        "prompt": "This worn battery has 47 Ω of resistance inside it. Light the red LED at {minA|mA} to {maxA|mA}."
      },
      "standard": {
        "prompt": "Light the red LED at {minA|mA} to {maxA|mA} from the worn 9 V battery (internal resistance r = 47 Ω)."
      },
      "explain": "The LED takes about {ledDrop|V}, leaving 7 V for the resistor and the battery's internal resistance together: I = 7 V ÷ (R + {r|ohm}). For {minA|mA} to {maxA|mA}, R + {r|ohm} must be {minTotal|ohm} to {maxTotal|ohm}, so R must be {minR|ohm} to {maxR|ohm}. A 330 Ω resistor gives {goodA|mA}. Forgetting r, 330 Ω looks too small (7 V ÷ 330 Ω = {naive330|mA}, past the LED's limit) and 470 Ω looks nearer ({naiveA|mA}); in fact 470 Ω gives only {trapA|mA}.",
      "hints": [
        {
          "level": 1,
          "text": "Is the battery's own resistance part of the loop?"
        },
        {
          "level": 2,
          "text": "The current flows through R and r in series, and the LED takes {ledDrop|V}."
        },
        {
          "level": 3,
          "text": "I = ({emf|V} − {ledDrop|V}) ÷ (R + {r|ohm}). Try each resistor."
        }
      ],
      "teach": {
        "ask": "When does a battery's internal resistance matter most?",
        "adultNote": "When the rest of the loop has little resistance, so r is a big share of the total. Here 47 Ω is over a tenth of the loop's resistance."
      },
      "strings": {
        "fb.none": "No current: the loop is not complete, or the LED faces the wrong way.",
        "fb.forgot": "Just under {minA|mA}. Did you work R out from 7 V alone? The battery's own {r|ohm} is in the loop too, so less current flows than R by itself suggests.",
        "fb.low": "Less than {minA|mA}: too much resistance in the loop. Use a smaller resistor.",
        "fb.high": "More than {maxA|mA}, past the LED's limit. Use a bigger resistor."
      }
    }
  },
  "stages": [
    {
      "mechanic": "build-test",
      "schematicLayout": "layouts/elec-t5-led-gap.json",
      "model": "circuit-dc",
      "start": {
        "placed": [
          {
            "ref": "B1",
            "part": "battery-9v-worn",
            "at": "rail-left",
            "rotation": 0
          },
          {
            "ref": "D1",
            "part": "led-red",
            "at": "F12",
            "rotation": 0
          }
        ],
        "wires": [
          {
            "ref": "W1",
            "from": "J13",
            "to": "bottom-minus-13"
          }
        ],
        "locked": ["B1", "D1", "W1"]
      },
      "tray": ["resistor-220", "resistor-330", "resistor-470", "resistor-1000"],
      "checks": [
        {
          "measure": "current",
          "at": "D1",
          "min": 0.015,
          "max": 0.02,
          "unit": "A"
        }
      ],
      "constraints": {
        "maxAddedParts": 2
      },
      "par": {
        "addedParts": 1
      },
      "accepted": [
        {
          "measure": "seriesResistance",
          "between": ["B1", "D1"],
          "min": 303,
          "max": 419.59999999999997,
          "unit": "ohm"
        }
      ],
      "diagnostics": [
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.0001
          },
          "misconception": null,
          "feedback": "fb.none"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.0125,
            "max": 0.015
          },
          "misconception": "battery-fixed-voltage",
          "feedback": "fb.forgot"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "max": 0.015
          },
          "misconception": null,
          "feedback": "fb.low"
        },
        {
          "when": {
            "measure": "current",
            "at": "D1",
            "min": 0.02
          },
          "misconception": null,
          "feedback": "fb.high"
        }
      ]
    }
  ],
  "reviewed": true
}
`,"../../../content/registries/concepts.json":`{
  "schemaVersion": 1,
  "concepts": [
    {
      "id": "complete-circuit",
      "name": "concept.complete-circuit.name",
      "bigIdea": "concept.complete-circuit.bigIdea",
      "tier": 1,
      "gateway": true,
      "prerequisites": [],
      "tracks": ["electronics"]
    },
    {
      "id": "led-direction",
      "name": "concept.led-direction.name",
      "bigIdea": "concept.led-direction.bigIdea",
      "tier": 1,
      "gateway": false,
      "prerequisites": ["complete-circuit"],
      "tracks": ["electronics"]
    },
    {
      "id": "breadboard-strips",
      "name": "concept.breadboard-strips.name",
      "bigIdea": "concept.breadboard-strips.bigIdea",
      "tier": 1,
      "gateway": false,
      "prerequisites": ["complete-circuit"],
      "tracks": ["electronics"]
    },
    {
      "id": "series-and-parallel",
      "name": "concept.series-and-parallel.name",
      "bigIdea": "concept.series-and-parallel.bigIdea",
      "tier": 2,
      "gateway": true,
      "prerequisites": ["complete-circuit"],
      "tracks": ["electronics"]
    },
    {
      "id": "parallel-branches",
      "name": "concept.parallel-branches.name",
      "bigIdea": "concept.parallel-branches.bigIdea",
      "tier": 2,
      "gateway": false,
      "prerequisites": ["series-and-parallel"],
      "tracks": ["electronics"]
    },
    {
      "id": "open-and-short-faults",
      "name": "concept.open-and-short-faults.name",
      "bigIdea": "concept.open-and-short-faults.bigIdea",
      "tier": 2,
      "gateway": true,
      "prerequisites": ["complete-circuit"],
      "tracks": ["electronics"]
    },
    {
      "id": "voltage-measurement",
      "name": "concept.voltage-measurement.name",
      "bigIdea": "concept.voltage-measurement.bigIdea",
      "tier": 2,
      "gateway": false,
      "prerequisites": ["complete-circuit"],
      "tracks": ["electronics"]
    },
    {
      "id": "switches",
      "name": "concept.switches.name",
      "bigIdea": "concept.switches.bigIdea",
      "tier": 2,
      "gateway": false,
      "prerequisites": ["complete-circuit"],
      "tracks": ["electronics"]
    },
    {
      "id": "resistance",
      "name": "concept.resistance.name",
      "bigIdea": "concept.resistance.bigIdea",
      "tier": 2,
      "gateway": false,
      "prerequisites": ["complete-circuit"],
      "tracks": ["electronics"]
    },
    {
      "id": "ratio",
      "name": "concept.ratio.name",
      "bigIdea": "concept.ratio.bigIdea",
      "tier": 3,
      "gateway": false,
      "prerequisites": [],
      "tracks": ["electronics", "maths"]
    },
    {
      "id": "ohms-law",
      "name": "concept.ohms-law.name",
      "bigIdea": "concept.ohms-law.bigIdea",
      "tier": 3,
      "gateway": true,
      "prerequisites": ["ratio", "voltage-measurement", "resistance"],
      "tracks": ["electronics"]
    },
    {
      "id": "series-voltage-sharing",
      "name": "concept.series-voltage-sharing.name",
      "bigIdea": "concept.series-voltage-sharing.bigIdea",
      "tier": 3,
      "gateway": true,
      "prerequisites": ["series-and-parallel", "voltage-measurement"],
      "tracks": ["electronics"]
    },
    {
      "id": "series-resistance",
      "name": "concept.series-resistance.name",
      "bigIdea": "concept.series-resistance.bigIdea",
      "tier": 3,
      "gateway": false,
      "prerequisites": ["resistance"],
      "tracks": ["electronics"]
    },
    {
      "id": "ratings-and-margin",
      "name": "concept.ratings-and-margin.name",
      "bigIdea": "concept.ratings-and-margin.bigIdea",
      "tier": 3,
      "gateway": false,
      "prerequisites": ["ohms-law"],
      "tracks": ["electronics"]
    },
    {
      "id": "energy-and-battery-life",
      "name": "concept.energy-and-battery-life.name",
      "bigIdea": "concept.energy-and-battery-life.bigIdea",
      "tier": 3,
      "gateway": false,
      "prerequisites": ["ohms-law"],
      "tracks": ["electronics"]
    },
    {
      "id": "power",
      "name": "concept.power.name",
      "bigIdea": "concept.power.bigIdea",
      "tier": 4,
      "gateway": true,
      "prerequisites": ["ohms-law"],
      "tracks": ["electronics"]
    },
    {
      "id": "voltage-divider",
      "name": "concept.voltage-divider.name",
      "bigIdea": "concept.voltage-divider.bigIdea",
      "tier": 4,
      "gateway": true,
      "prerequisites": ["series-voltage-sharing", "ratio"],
      "tracks": ["electronics"]
    },
    {
      "id": "parallel-resistance",
      "name": "concept.parallel-resistance.name",
      "bigIdea": "concept.parallel-resistance.bigIdea",
      "tier": 4,
      "gateway": false,
      "prerequisites": ["series-resistance", "series-and-parallel"],
      "tracks": ["electronics"]
    },
    {
      "id": "logic-gates",
      "name": "concept.logic-gates.name",
      "bigIdea": "concept.logic-gates.bigIdea",
      "tier": 4,
      "gateway": true,
      "prerequisites": ["complete-circuit"],
      "tracks": ["electronics"]
    },
    {
      "id": "internal-resistance",
      "name": "concept.internal-resistance.name",
      "bigIdea": "concept.internal-resistance.bigIdea",
      "tier": 5,
      "gateway": false,
      "prerequisites": ["ohms-law", "series-voltage-sharing"],
      "tracks": ["electronics"]
    },
    {
      "id": "kirchhoff-current-law",
      "name": "concept.kirchhoff-current-law.name",
      "bigIdea": "concept.kirchhoff-current-law.bigIdea",
      "tier": 5,
      "gateway": false,
      "prerequisites": ["parallel-branches", "ohms-law"],
      "tracks": ["electronics"]
    },
    {
      "id": "kirchhoff-voltage-law",
      "name": "concept.kirchhoff-voltage-law.name",
      "bigIdea": "concept.kirchhoff-voltage-law.bigIdea",
      "tier": 5,
      "gateway": false,
      "prerequisites": ["series-voltage-sharing", "voltage-divider"],
      "tracks": ["electronics"]
    },
    {
      "id": "power-transfer",
      "name": "concept.power-transfer.name",
      "bigIdea": "concept.power-transfer.bigIdea",
      "tier": 5,
      "gateway": false,
      "prerequisites": ["power", "internal-resistance"],
      "tracks": ["electronics"]
    }
  ]
}
`,"../../../content/registries/misconceptions.json":`{
  "schemaVersion": 1,
  "misconceptions": [
    {
      "id": "whole-voltage-on-one-part",
      "statement": "misconception.whole-voltage-on-one-part.statement",
      "correction": "misconception.whole-voltage-on-one-part.correction"
    },
    {
      "id": "order-matters",
      "statement": "misconception.order-matters.statement",
      "correction": "misconception.order-matters.correction"
    },
    {
      "id": "open-has-no-voltage",
      "statement": "misconception.open-has-no-voltage.statement",
      "correction": "misconception.open-has-no-voltage.correction"
    },
    {
      "id": "current-used-up",
      "statement": "misconception.current-used-up.statement",
      "correction": "misconception.current-used-up.correction"
    },
    {
      "id": "parallel-branches-compete",
      "statement": "misconception.parallel-branches-compete.statement",
      "correction": "misconception.parallel-branches-compete.correction"
    },
    {
      "id": "one-dark-bulb-means-flat-battery",
      "statement": "misconception.one-dark-bulb-means-flat-battery.statement",
      "correction": "misconception.one-dark-bulb-means-flat-battery.correction"
    },
    {
      "id": "battery-lasts-regardless",
      "statement": "misconception.battery-lasts-regardless.statement",
      "correction": "misconception.battery-lasts-regardless.correction"
    },
    {
      "id": "one-wire-is-enough",
      "statement": "misconception.one-wire-is-enough.statement",
      "correction": "misconception.one-wire-is-enough.correction"
    },
    {
      "id": "and-gate-any-input",
      "statement": "misconception.and-gate-any-input.statement",
      "correction": "misconception.and-gate-any-input.correction"
    },
    {
      "id": "led-works-either-way",
      "statement": "misconception.led-works-either-way.statement",
      "correction": "misconception.led-works-either-way.correction"
    },
    {
      "id": "breadboard-rows-joined",
      "statement": "misconception.breadboard-rows-joined.statement",
      "correction": "misconception.breadboard-rows-joined.correction"
    },
    {
      "id": "bigger-resistor-brighter",
      "statement": "misconception.bigger-resistor-brighter.statement",
      "correction": "misconception.bigger-resistor-brighter.correction"
    },
    {
      "id": "short-changes-nothing",
      "statement": "misconception.short-changes-nothing.statement",
      "correction": "misconception.short-changes-nothing.correction"
    },
    {
      "id": "power-is-current",
      "statement": "misconception.power-is-current.statement",
      "correction": "misconception.power-is-current.correction"
    },
    {
      "id": "divider-share-backwards",
      "statement": "misconception.divider-share-backwards.statement",
      "correction": "misconception.divider-share-backwards.correction"
    },
    {
      "id": "parallel-adds-resistance",
      "statement": "misconception.parallel-adds-resistance.statement",
      "correction": "misconception.parallel-adds-resistance.correction"
    },
    {
      "id": "not-gate-follows-input",
      "statement": "misconception.not-gate-follows-input.statement",
      "correction": "misconception.not-gate-follows-input.correction"
    },
    {
      "id": "or-needs-both",
      "statement": "misconception.or-needs-both.statement",
      "correction": "misconception.or-needs-both.correction"
    },
    {
      "id": "battery-fixed-voltage",
      "statement": "misconception.battery-fixed-voltage.statement",
      "correction": "misconception.battery-fixed-voltage.correction"
    },
    {
      "id": "current-takes-easiest-path",
      "statement": "misconception.current-takes-easiest-path.statement",
      "correction": "misconception.current-takes-easiest-path.correction"
    },
    {
      "id": "max-current-max-power",
      "statement": "misconception.max-current-max-power.statement",
      "correction": "misconception.max-current-max-power.correction"
    }
  ]
}
`,"../../../content/registries/parts.json":`{
  "schemaVersion": 1,
  "parts": [
    {
      "id": "battery-2xaaa",
      "kind": "battery",
      "value": 3,
      "unit": "V",
      "cost": 2,
      "limits": {
        "capacity": 1000
      }
    },
    {
      "id": "battery-3xaa",
      "kind": "battery",
      "value": 4.5,
      "unit": "V",
      "cost": 2,
      "limits": {
        "capacity": 2000
      }
    },
    {
      "id": "battery-4xaa",
      "kind": "battery",
      "value": 6,
      "unit": "V",
      "cost": 3,
      "limits": {
        "capacity": 2000
      }
    },
    {
      "id": "battery-9v",
      "kind": "battery",
      "value": 9,
      "unit": "V",
      "cost": 3,
      "limits": {
        "capacity": 500
      }
    },
    {
      "id": "led-red",
      "kind": "led",
      "value": null,
      "unit": null,
      "cost": 1,
      "limits": {
        "forwardDrop": 2,
        "maxCurrent": 0.02
      },
      "color": "red"
    },
    {
      "id": "resistor-47",
      "kind": "resistor",
      "value": 47,
      "unit": "ohm",
      "cost": 1,
      "limits": {
        "maxPower": 0.25
      }
    },
    {
      "id": "resistor-47-1w",
      "kind": "resistor",
      "value": 47,
      "unit": "ohm",
      "cost": 3,
      "limits": {
        "maxPower": 1
      }
    },
    {
      "id": "resistor-68",
      "kind": "resistor",
      "value": 68,
      "unit": "ohm",
      "cost": 1,
      "limits": {
        "maxPower": 0.25
      }
    },
    {
      "id": "resistor-100",
      "kind": "resistor",
      "value": 100,
      "unit": "ohm",
      "cost": 1,
      "limits": {
        "maxPower": 0.25
      }
    },
    {
      "id": "resistor-100-1w",
      "kind": "resistor",
      "value": 100,
      "unit": "ohm",
      "cost": 3,
      "limits": {
        "maxPower": 1
      }
    },
    {
      "id": "resistor-220",
      "kind": "resistor",
      "value": 220,
      "unit": "ohm",
      "cost": 1,
      "limits": {
        "maxPower": 0.25
      }
    },
    {
      "id": "resistor-330",
      "kind": "resistor",
      "value": 330,
      "unit": "ohm",
      "cost": 1,
      "limits": {
        "maxPower": 0.25
      }
    },
    {
      "id": "resistor-470",
      "kind": "resistor",
      "value": 470,
      "unit": "ohm",
      "cost": 1,
      "limits": {
        "maxPower": 0.25
      }
    },
    {
      "id": "resistor-820",
      "kind": "resistor",
      "value": 820,
      "unit": "ohm",
      "cost": 1,
      "limits": {
        "maxPower": 0.25
      }
    },
    {
      "id": "resistor-1000",
      "kind": "resistor",
      "value": 1000,
      "unit": "ohm",
      "cost": 1,
      "limits": {
        "maxPower": 0.25
      }
    },
    {
      "id": "resistor-10k",
      "kind": "resistor",
      "value": 10000,
      "unit": "ohm",
      "cost": 1,
      "limits": {
        "maxPower": 0.25
      }
    },
    {
      "id": "bulb-small",
      "kind": "bulb",
      "value": 15,
      "unit": "ohm",
      "cost": 2,
      "limits": {
        "maxCurrent": 0.5
      }
    },
    {
      "id": "switch-slide",
      "kind": "switch",
      "value": null,
      "unit": null,
      "cost": 1,
      "limits": {}
    },
    {
      "id": "jumper-wire",
      "kind": "wire",
      "value": null,
      "unit": null,
      "cost": 0,
      "limits": {}
    },
    {
      "id": "gate-and",
      "kind": "gate-and",
      "value": null,
      "unit": null,
      "cost": 2,
      "limits": {}
    },
    {
      "id": "gate-or",
      "kind": "gate-or",
      "value": null,
      "unit": null,
      "cost": 2,
      "limits": {}
    },
    {
      "id": "gate-not",
      "kind": "gate-not",
      "value": null,
      "unit": null,
      "cost": 2,
      "limits": {}
    },
    {
      "id": "battery-1xaa",
      "kind": "battery",
      "value": 1.5,
      "unit": "V",
      "cost": 1,
      "limits": {
        "capacity": 2000
      }
    },
    {
      "id": "led-green",
      "kind": "led",
      "value": null,
      "unit": null,
      "cost": 1,
      "limits": {
        "forwardDrop": 2.1,
        "maxCurrent": 0.02
      },
      "color": "green"
    },
    {
      "id": "led-blue",
      "kind": "led",
      "value": null,
      "unit": null,
      "cost": 1,
      "limits": {
        "forwardDrop": 3,
        "maxCurrent": 0.02
      },
      "color": "blue"
    },
    {
      "id": "battery-9v-worn",
      "kind": "battery",
      "value": 9,
      "unit": "V",
      "cost": 3,
      "limits": {
        "capacity": 100,
        "internalResistance": 47
      }
    }
  ]
}
`,"../../../content/templates/bulb-dimmer.json":`{
  "schemaVersion": 1,
  "id": "bulb-dimmer",
  "mechanic": "build-test",
  "params": {
    "supply": {
      "choose": [3, 4.5, 6],
      "unit": "V"
    },
    "bulbR": {
      "choose": [15],
      "unit": "ohm"
    },
    "minA": {
      "choose": [0.02],
      "unit": "A"
    },
    "maxA": {
      "choose": [0.05],
      "unit": "A"
    }
  },
  "derived": {
    "fullA": "supply / bulbR",
    "minR": "supply / maxA - bulbR",
    "maxR": "supply / minA - bulbR"
  },
  "generate": {
    "tray": "e12Tray(4, inRange(minR, maxR))",
    "battery": "batteryFor(supply)"
  },
  "fill": {
    "stages[0].start.placed[0].part": "battery",
    "stages[0].tray": "tray",
    "stages[0].checks[0]": {
      "min": "minA",
      "max": "maxA"
    },
    "stages[0].accepted[0]": {
      "min": "minR",
      "max": "maxR"
    },
    "stages[0].diagnostics[1].when": {
      "max": "minA"
    },
    "stages[0].diagnostics[2].when": {
      "min": "maxA"
    }
  }
}
`,"../../../content/templates/divider-fraction.json":`{
  "schemaVersion": 1,
  "id": "divider-fraction",
  "mechanic": "build-test",
  "params": {
    "supply": {
      "choose": [4.5, 6, 9],
      "unit": "V"
    },
    "r2": {
      "choose": [1000],
      "unit": "ohm"
    }
  },
  "derived": {
    "minV": "supply * 0.6",
    "maxV": "supply * 0.7",
    "minR": "r2 * (supply / maxV - 1)",
    "maxR": "r2 * (supply / minV - 1)",
    "goodV": "supply * r2 / (goodR + r2)"
  },
  "generate": {
    "tray": "e12Tray(4, inRange(minR, maxR))",
    "goodR": "trayBelow(maxR * 1.001)",
    "battery": "batteryFor(supply)"
  },
  "fill": {
    "stages[0].start.placed[0].part": "battery",
    "stages[0].tray": "tray",
    "stages[0].checks[0]": {
      "min": "minV",
      "max": "maxV"
    },
    "stages[0].accepted[0]": {
      "min": "minR",
      "max": "maxR"
    },
    "stages[0].diagnostics[1].when": {
      "max": "minV"
    },
    "stages[0].diagnostics[2].when": {
      "min": "maxV"
    }
  }
}
`,"../../../content/templates/led-margin.json":`{
  "schemaVersion": 1,
  "id": "led-margin",
  "mechanic": "build-test",
  "params": {
    "supply": {
      "choose": [4.5, 6, 9],
      "unit": "V"
    },
    "ledDrop": {
      "choose": [2.0],
      "unit": "V"
    },
    "minA": {
      "choose": [0.008],
      "unit": "A"
    },
    "maxA": {
      "choose": [0.015],
      "unit": "A"
    }
  },
  "derived": {
    "resistorV": "supply - ledDrop",
    "minR": "resistorV / maxA",
    "maxR": "resistorV / minA",
    "trapLowA": "resistorV * minA / supply",
    "goodA": "resistorV / goodR"
  },
  "generate": {
    "tray": "e12Tray(4, inRange(minR, maxR))",
    "goodR": "trayBelow(maxR * 1.001)",
    "battery": "batteryFor(supply)"
  },
  "fill": {
    "stages[0].start.placed[0].part": "battery",
    "stages[0].tray": "tray",
    "stages[0].checks[0]": {
      "min": "minA",
      "max": "maxA"
    },
    "stages[0].accepted[0]": {
      "min": "minR",
      "max": "maxR"
    },
    "stages[0].diagnostics[1].when": {
      "min": "trapLowA",
      "max": "minA"
    },
    "stages[0].diagnostics[2].when": {
      "max": "minA"
    },
    "stages[0].diagnostics[3].when": {
      "min": "maxA"
    }
  }
}
`,"../../../content/templates/led-series-resistor.json":`{
  "schemaVersion": 1,
  "id": "led-series-resistor",
  "mechanic": "build-test",
  "params": {
    "supply": { "choose": [4.5, 6, 9], "unit": "V" },
    "ledDrop": { "choose": [2.0], "unit": "V" },
    "minA": { "choose": [0.01], "unit": "A" },
    "maxA": { "choose": [0.02], "unit": "A" }
  },
  "derived": {
    "resistorV": "supply - ledDrop",
    "minR": "resistorV / maxA",
    "maxR": "resistorV / minA",
    "trapLowA": "resistorV * minA / supply",
    "predictA": "resistorV / predictR",
    "wrongA": "supply / predictR"
  },
  "generate": {
    "tray": "e12Tray(4, inRange(minR, maxR), trap(maxR, supply / minA))",
    "predictR": "trayBelow(minR)",
    "battery": "batteryFor(supply)"
  },
  "fill": {
    "stages[0].start.placed[0].part": "battery",
    "stages[0].tray": "tray",
    "stages[0].checks[0]": { "min": "minA", "max": "maxA" },
    "stages[0].accepted[0]": { "min": "minR", "max": "maxR" },
    "stages[0].diagnostics[0].when": { "min": "trapLowA", "max": "minA" },
    "stages[0].diagnostics[1].when": { "min": "maxA" },
    "stages[0].diagnostics[2].when": { "max": "trapLowA" }
  }
}
`,"../../../content/text/en.json":`{
  "schemaVersion": 1,
  "language": "en",
  "strings": {
    "concept.complete-circuit.name": "Complete circuits",
    "concept.complete-circuit.bigIdea": "Current flows only around an unbroken loop from one side of the battery back to the other.",
    "concept.led-direction.name": "One-way parts",
    "concept.led-direction.bigIdea": "An LED lights only one way round: current must go in at its long (+) leg and come out of its short (−) leg.",
    "concept.breadboard-strips.name": "Reading a breadboard",
    "concept.breadboard-strips.bigIdea": "On a breadboard the five holes A to E of each column are joined into one strip, and so are F to J. Two legs are connected when they share a strip.",
    "concept.series-and-parallel.name": "Series and parallel",
    "concept.series-and-parallel.bigIdea": "Parts in series are one after the other on a single path; parts in parallel sit on separate paths between the same two points.",
    "concept.parallel-branches.name": "Parallel branches",
    "concept.parallel-branches.bigIdea": "Each branch joined straight across the battery gets the full battery voltage and carries its own current.",
    "concept.open-and-short-faults.name": "Open and short faults",
    "concept.open-and-short-faults.bigIdea": "An open is a break that stops current; a short is an easy path that lets current bypass a part.",
    "concept.voltage-measurement.name": "Measuring voltage",
    "concept.voltage-measurement.bigIdea": "A voltmeter connected across a part shows the voltage across it, the push that drives current through it.",
    "concept.switches.name": "Switches",
    "concept.switches.bigIdea": "A switch is a gap you can open and close. Closed, it completes the loop; open, it breaks the loop, wherever in the loop it sits.",
    "concept.resistance.name": "Resistance",
    "concept.resistance.bigIdea": "A resistor makes it harder for current to flow round the loop: the bigger its resistance, the smaller the current.",
    "concept.ratio.name": "Ratio",
    "concept.ratio.bigIdea": "Dividing one quantity by another tells you how many times bigger it is.",
    "concept.ohms-law.name": "Ohm's law",
    "concept.ohms-law.bigIdea": "For a resistor, current equals voltage divided by resistance: I = V ÷ R.",
    "concept.series-voltage-sharing.name": "Sharing voltage in series",
    "concept.series-voltage-sharing.bigIdea": "The voltages across parts in series add up to the supply voltage.",
    "concept.series-resistance.name": "Resistors in series",
    "concept.series-resistance.bigIdea": "Resistances in series add up: two resistors one after the other hold the current back as much as one resistor of their total value.",
    "concept.ratings-and-margin.name": "Ratings and safety margin",
    "concept.ratings-and-margin.bigIdea": "Every part has limits; a good design keeps it safely inside them.",
    "concept.energy-and-battery-life.name": "Battery life",
    "concept.energy-and-battery-life.bigIdea": "A battery holds a fixed charge, so its life is about its capacity divided by the current drawn.",
    "concept.power.name": "Power",
    "concept.power.bigIdea": "Power is the rate energy is transferred: P = V × I.",
    "concept.voltage-divider.name": "Voltage dividers",
    "concept.voltage-divider.bigIdea": "Two resistors in series share the supply in proportion to their resistances, so the bigger resistor gets the bigger share.",
    "concept.parallel-resistance.name": "Resistors in parallel",
    "concept.parallel-resistance.bigIdea": "Resistors side by side give the current more than one path, so together they resist less than the smallest of them on its own.",
    "concept.logic-gates.name": "Logic gates",
    "concept.logic-gates.bigIdea": "A logic gate sets its output high or low from its inputs by a fixed rule: an AND gate is high only when every input is high.",
    "misconception.whole-voltage-on-one-part.statement": "Each part in a series loop gets the battery's full voltage.",
    "misconception.whole-voltage-on-one-part.correction": "Parts in series share the battery's voltage: their voltages add up to the supply. A resistor in series with an LED gets only the voltage the LED leaves.",
    "misconception.order-matters.statement": "In a series loop, the order of the parts changes the current.",
    "misconception.order-matters.correction": "The current is the same at every point of a series loop, so swapping the order of series parts changes nothing.",
    "misconception.open-has-no-voltage.statement": "A broken (open) part has no voltage across it.",
    "misconception.open-has-no-voltage.correction": "With a break in a series loop no current flows, so no other part drops any voltage, and the whole supply voltage appears across the break.",
    "misconception.current-used-up.statement": "Current gets used up as it flows round a circuit.",
    "misconception.current-used-up.correction": "The same current leaves the battery and returns to it. The parts transfer energy; the current is not used up.",
    "misconception.parallel-branches-compete.statement": "Bulbs in parallel compete for current, so a bright bulb can starve a dim one.",
    "misconception.parallel-branches-compete.correction": "With a good battery, each parallel branch gets the full battery voltage on its own; one branch does not take current away from another.",
    "misconception.one-dark-bulb-means-flat-battery.statement": "If one bulb goes dark, the battery must be flat.",
    "misconception.one-dark-bulb-means-flat-battery.correction": "A flat battery would dim every bulb it feeds. If another bulb on the same battery is still bright, the fault is in the dark bulb's own path.",
    "misconception.battery-lasts-regardless.statement": "A battery lasts the same time whatever you connect to it.",
    "misconception.battery-lasts-regardless.correction": "A battery holds a fixed charge, given in mAh. The more current you draw, the sooner it runs out: life ≈ capacity ÷ current.",
    "misconception.one-wire-is-enough.statement": "One wire from the battery is enough to light a bulb.",
    "misconception.one-wire-is-enough.correction": "Current needs a complete loop: out of the battery's + side, through the bulb, and back into its − side. Joining the bulb to only one side of the battery, by one wire or two, leaves the loop open, so no current flows.",
    "misconception.and-gate-any-input.statement": "An AND gate's output turns on when any one of its inputs is on.",
    "misconception.and-gate-any-input.correction": "An AND gate's output is high only when all of its inputs are high. One input on its own is not enough; that is what an OR gate does.",
    "misconception.led-works-either-way.statement": "An LED works whichever way round it goes in.",
    "misconception.led-works-either-way.correction": "An LED lets current through one way only: in at its long (+) leg, out at its short (−) leg. Turned round, it stays dark and no current flows in its loop.",
    "misconception.breadboard-rows-joined.statement": "The holes along a row of a breadboard are joined.",
    "misconception.breadboard-rows-joined.correction": "On the main part of a breadboard, each column's five holes (A to E, or F to J) are joined. Holes side by side along a row are not. Only the long rails at the top and bottom are joined along their length.",
    "misconception.bigger-resistor-brighter.statement": "A bigger resistor lets more current through.",
    "misconception.bigger-resistor-brighter.correction": "Resistance holds current back. In the same loop, a bigger resistance means a smaller current, so a bulb with it gets dimmer.",
    "misconception.short-changes-nothing.statement": "A wire joined across a part makes no difference, because the part is still in the circuit.",
    "misconception.short-changes-nothing.correction": "A wire is a much easier path than the part, so the current goes through the wire and around the part. The part is bypassed (shorted) and gets no current.",
    "misconception.power-is-current.statement": "A part's power is the same as the current through it.",
    "misconception.power-is-current.correction": "Power is the rate energy is transferred: P = V × I. Both the voltage and the current matter, so 0.3 A at 4.5 V is 1.35 W.",
    "misconception.divider-share-backwards.statement": "In a voltage divider, the smaller resistor gets the bigger share of the voltage.",
    "misconception.divider-share-backwards.correction": "The same current flows through both resistors, so V = I × R gives the bigger resistor the bigger share.",
    "misconception.parallel-adds-resistance.statement": "Adding a resistor in parallel makes the total resistance bigger.",
    "misconception.parallel-adds-resistance.correction": "A resistor in parallel adds another path for the current, so the total resistance falls below the smallest resistor's value.",
    "misconception.not-gate-follows-input.statement": "A NOT gate's output follows its input.",
    "misconception.not-gate-follows-input.correction": "A NOT gate (an inverter) gives the opposite: a low input makes a high output, and a high input a low output.",
    "misconception.or-needs-both.statement": "An OR gate needs both inputs on before its output turns on.",
    "misconception.or-needs-both.correction": "An OR gate's output is high when at least one input is high. Needing every input is what an AND gate does.",
    "partKind.battery": "battery",
    "partKind.resistor": "resistor",
    "partKind.led": "LED",
    "partKind.bulb": "bulb",
    "partKind.switch": "switch",
    "partKind.wire": "wire",
    "partKind.gate-and": "AND gate",
    "partKind.gate-or": "OR gate",
    "partKind.gate-not": "NOT gate",
    "card.battery": "Pushes current round the loop. Its voltage is the push. In a circuit drawing, its long line is + and its short line is −.",
    "card.resistor": "Limits the current. Bigger resistance, smaller current. Its coloured bands also spell out its value.",
    "card.led": "A light that only works one way round: current goes in at the long leg (+). It needs a resistor in series or it burns out.",
    "card.bulb": "Glows when current flows through it. In this game it acts like a resistor with a fixed value; a real bulb resists more when it is hot.",
    "card.switch": "Opens or closes the loop. Open means no current anywhere in the loop; closed lets it flow.",
    "card.wire": "Joins two holes with almost no resistance. Never connect a wire straight across a battery.",
    "card.gate-and": "A logic chip. Its output is high only when both inputs are high.",
    "card.gate-or": "A logic chip. Its output is high when at least one input is high.",
    "card.gate-not": "A logic chip. Its output is the opposite of its input.",
    "concept.internal-resistance.name": "Internal resistance",
    "concept.internal-resistance.bigIdea": "A real battery has resistance inside it, so its terminal voltage falls as it supplies more current: V = EMF − I × r.",
    "concept.kirchhoff-current-law.name": "Kirchhoff's current law",
    "concept.kirchhoff-current-law.bigIdea": "At any junction, the current flowing in equals the current flowing out: charge is not stored or lost there.",
    "concept.kirchhoff-voltage-law.name": "Kirchhoff's voltage law",
    "concept.kirchhoff-voltage-law.bigIdea": "Going once round any closed loop, the voltage rises and falls cancel out, so the voltages across the parts add up to the EMF in that loop.",
    "concept.power-transfer.name": "Maximum power transfer",
    "concept.power-transfer.bigIdea": "A load takes the most power from a source when its resistance equals the source's internal resistance; then half the energy is lost inside the source.",
    "misconception.battery-fixed-voltage.statement": "A battery always gives its labelled voltage, whatever is connected to it.",
    "misconception.battery-fixed-voltage.correction": "A real battery has internal resistance. The more current it supplies, the more voltage it loses inside (I × r), so its terminal voltage falls under load.",
    "misconception.current-takes-easiest-path.statement": "All the current takes the path with the least resistance.",
    "misconception.current-takes-easiest-path.correction": "Each parallel path carries its own current, V ÷ R. The smallest resistance carries the most, but every path carries some, and the battery supplies the sum.",
    "misconception.max-current-max-power.statement": "A load gets the most power when it draws the most current.",
    "misconception.max-current-max-power.correction": "With internal resistance, a small load draws a big current but gets little voltage. A load gets the most power when its resistance equals the internal resistance."
  }
}
`})).map(([e,t])=>({path:e.replace(/^(?:\.\.\/)+/,``),text:t})),Z=`en`,Q=Bt(Ut),Wt=Q.ok?Q.content:null,Gt=Q.ok?[]:Q.errors.map(d),Kt=[`Spark`,`Tinkerer`,`Builder`,`Engineer`,`Specialist`,`Researcher`];function qt(e,t){return e.text.get(Z)?.get(t)??t}function Jt(e,t){let n=t.text[Z]??t.text.en;if(!n)throw Error(`${t.id} has no English text`);let{values:r}=it(t,t.template===null?void 0:e.templates.get(t.template)),i=e=>Me(e,r,Z);return{text:n,render:i,key:e=>i(n.strings[e]??e)}}function Yt(e,t){return e.render(t===`junior`?e.text.junior.prompt:e.text.standard.prompt)}function $(e){return H(e,e>=1e3?`kohm`:`ohm`,Z)}function Xt(e,t){let n=qt(e,Pt(t.kind));switch(t.kind){case`resistor`:{let e=t.limits.maxPower,r=e!==void 0&&e>.25?` (${H(e,`W`,Z)})`:``;return`${$(t.value??0)} ${n}${r}`}case`battery`:return`${H(t.value??0,`V`,Z)} ${n}${Qt(t)}`;case`led`:return t.color?`${t.color} ${n}`:n;case`bulb`:return`${n} (${$(t.value??0)})`;default:return n}}function Zt(e){switch(e.kind){case`resistor`:case`bulb`:return $(e.value??0);case`battery`:return`${H(e.value??0,`V`,Z)}${Qt(e)}`;case`led`:return e.color??``;default:return``}}function Qt(e){let t=e.limits.internalResistance;return t!==void 0&&t>0?` (r = ${$(t)})`:``}function $t(e,t){if(Number.isNaN(t))return`no reading`;switch(e){case`voltage`:return H(t,`V`,Z);case`current`:return H(t,Math.abs(t)<1?`mA`:`A`,Z);case`power`:return H(t,Math.abs(t)<1?`mW`:`W`,Z);case`batteryLife`:return Number.isFinite(t)?H(t,`h`,Z):`forever (no current flows)`}}var en={voltage:`Voltage across`,current:`Current through`,power:`Power in`,batteryLife:`Battery life of`};function tn(e){let t=t=>$t(e.measure,t);return e.min!==void 0&&e.max!==void 0?e.min===e.max?t(e.min):`${t(e.min)} to ${t(e.max)}`:e.min===void 0?e.max===void 0?`any value`:`at most ${t(e.max)}`:`at least ${t(e.min)}`}export{u as A,K as C,E as D,f as E,c as M,S as O,Ve as S,L as T,et as _,$t as a,Je as b,Yt as c,qt as d,Zt as f,rt as g,Ye as h,Gt as i,o as j,d as k,Xt as l,J as m,Kt as n,$ as o,Ht as p,Wt as r,tn as s,en as t,Jt as u,Ke as v,B as w,qe as x,Y as y};