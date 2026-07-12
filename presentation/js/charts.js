window.addEventListener("DOMContentLoaded",()=>{

new Chart(document.getElementById("sentimentChart"),{

type:"doughnut",

data:{

labels:["Positive","Neutral","Negative"],

datasets:[{

data:[72,18,10],

backgroundColor:[

"#22C55E",

"#3B82F6",

"#EF4444"

],

borderWidth:0

}]

},

options:{

responsive:true,

plugins:{

legend:{

labels:{

color:"white"

}

}

}

}

});

new Chart(document.getElementById("themeChart"),{

type:"bar",

data:{

labels:[

"Appreciation",

"Criticism",

"Questions",

"Suggestions",

"Experience",

"Discussion"

],

datasets:[{

label:"Comments",

data:[340,90,170,110,160,120],

backgroundColor:"#00D8FF",

borderRadius:10

}]

},

options:{

responsive:true,

plugins:{

legend:{

display:false

}

},

scales:{

x:{

ticks:{color:"white"},

grid:{display:false}

},

y:{

ticks:{color:"white"},

grid:{color:"#333"}

}

}

}

});

new Chart(document.getElementById("timelineChart"),{

type:"line",

data:{

labels:["Day1","Day2","Day3","Day4","Day5","Day6","Day7"],

datasets:[{

label:"Comments",

data:[40,120,230,310,280,190,120],

borderColor:"#00D8FF",

backgroundColor:"rgba(0,216,255,.2)",

fill:true,

tension:.4

}]

},

options:{

responsive:true,

plugins:{

legend:{

labels:{color:"white"}

}

},

scales:{

x:{

ticks:{color:"white"}

},

y:{

ticks:{color:"white"}

}

}

}

});

});