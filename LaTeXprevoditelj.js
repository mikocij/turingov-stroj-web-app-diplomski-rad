


function konfigLaTeX(konfig, opcije = {})
{
    let string1 = konfig.t.slice(0, konfig.n).join("");
    let string2 = konfig.t[konfig.n];
    let string3 = konfig.t.slice(konfig.n+1).join("");

    if(opcije.stil == undefined)
    {
        opcije.stil = "\\znak";
    }

    if(opcije.stil != "")
    {
        if(string1)
        {
            string1 = opcije.stil + "{" + string1 + "}";
        }
        string2 = opcije.stil + "{" + string2 + "}";
        if(string3)
        {
            string3 = opcije.stil + "{" + string3 + "}";
        }
    }

    if(opcije.glava == undefined)
    {
        opcije.glava = "under";
    }

    if(opcije.glava == "under" || opcije.glava == "over")
    {
        string2 = "\\" + opcije.glava + "set{" + konfig.q + "}{" + string2 + "}";
    }

    if(opcije.glava == "in")
    {
        string2 = konfig.q + " " + string2;
    }

    if(opcije.box)
    {
        string2 = "\\boxed{" + string2 + "}"
    }

    if(opcije.glava == "out")
    {
        string2 = konfig.q + " " + string2;
    }

    return string1+string2+string3;
}

function izrLaTeX(izr)
{
    nizLaTeX = [];

    for(let i=0; i<izr.niz.length; i++)
    {
        nizLaTeX[i] = konfigLaTeX(izr.niz[i]);
    }

    return nizLaTeX.join(" \\leadsto ")
}
