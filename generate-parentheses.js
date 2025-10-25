/**
 * @param {number} n
 * @return {string[]}
 */
var generateParenthesis = function(n) {
    let output = [];
    let cont = 0;
    let abertosUsados = 0;
    let fechadosUsados = 0;
    let stringAtual = "";
    function sol(abertosUsados, fechadosUsados, stringAtual) {

        if (stringAtual.length === n * 2) {
            output.push(stringAtual);
            return;
        }

        if (abertosUsados < n) {
            sol(abertosUsados + 1, fechadosUsados, stringAtual + "(");
        }
        if (fechadosUsados < abertosUsados) {
            sol(abertosUsados, fechadosUsados + 1, stringAtual + ")");
        }
    }
    sol(0,0,"");
    return output;
};