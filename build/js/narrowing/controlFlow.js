"use strict";
/*###################
Control Flow Analysis
###################*/
/*
# the analysis of code based on rechability is called control flow analysis.
# ts uses this flow analysis to narrow types as it encounters type guards and assignments. When a variable is analyzed, control flow can split off and re-merge over and over again.
*/
function example2() {
    let x;
    x = Math.random() < 0.5;
    console.log(x); //type: boolean
    if (Math.random() < 0.5) {
        x = "hello";
        console.log(x); //type: string
    }
    else {
        x = 100;
        console.log(x); //type: number
    }
    return x; //type: string | number
}
