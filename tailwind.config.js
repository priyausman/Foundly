const v=n=>`rgb(var(--${n}) / <alpha-value>)`;
module.exports={darkMode:'class',content:['./app/**/*.js','./components/**/*.js'],theme:{extend:{
colors:{night:v('night'),card:v('card'),line:v('line'),ink:v('ink'),mute:v('mute'),brand:v('brand'),aqua:v('aqua')},
fontFamily:{display:['"Bricolage Grotesque"','system-ui','sans-serif'],sans:['"DM Sans"','system-ui','sans-serif']}}},plugins:[]};
