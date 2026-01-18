// funkcija koja iz tekstualne tablice (txt) stvara objekt (TS)
// ako je sve u redu vraca se objekt koji predstavlja Turingov stroj
// inace, vraca se (neki) objekt koji ima element "error" koji sadrzi poruku o greskama
function txtTS(txt)
{
    let tTS= {};

    let tablica = txt.split('\n');
    let usklicnik = false;
    let poruka = []; //popis gresaka

    tTS.praznina="_";

    //tTS.Gama = tablica[0].trim().split(/[ ]+/);//ovo odvaja po razmacima
    tTS.Gama = tablica[0].trim().split(/\s+/); //ovo odvaja po svim prazninama

    let indexPraznina = tTS.Gama.indexOf(tTS.praznina);
    if(indexPraznina<0)
    {
        poruka.push("Znak za prazninu nije naveden u zaglavlju tablice");
        tTS.Sigma = tTS.Gama; //privremeno
    }
    else
    {
        tTS.Sigma = tTS.Gama.slice(0, tTS.Gama.indexOf('_'));
    }

    tTS.skupQ = [];
    tTS.delta = [];


    for(let i=1; i<tablica.length; i++)
    {
        let redak = tablica[i].trim().split(/[ ]+/);
        if(redak.length - 1 != tTS.Gama.length)
        {
            poruka.push("Redak "+(i-1)+" nije odgovarajuce duljine");
        }

        tTS.skupQ.push(redak[0]);

        let deltaRedak = [];

        for(let j=1; j<redak.length; j++)
        {
            let trojka = redak[j];

            let deltaTrojka = {};

            let ind = trojka.search(/[.!]/);
            let inx = trojka.search(/[+-]/);

            if(ind >=0)
            {
                if(inx >= 0 && inx<ind)
                {
                    deltaTrojka.znak = trojka.slice(0, inx);
                    deltaTrojka.d = Number(trojka[inx]+"1");
                }
                else
                {
                    deltaTrojka.znak = trojka.slice(0, ind);
                    deltaTrojka.d = Number(-1);
                }
                if(deltaTrojka.znak == ""){ deltaTrojka.znak = tTS.Gama[j-1];}

                deltaTrojka.q = trojka[ind];

                if(trojka[ind] == "!"){ usklicnik = true; }
            }
            else if(inx >=0)
            {
                deltaTrojka.znak = trojka.slice(0,inx);
                deltaTrojka.q = trojka.slice(inx+1);
                deltaTrojka.d = Number(trojka[inx]+"1");

                if(deltaTrojka.znak == ""){deltaTrojka.znak = tTS.Gama[j-1];}
                if(deltaTrojka.q == ""){deltaTrojka.q = redak[0];}
            }
            else
            {
                poruka.push("Krivi format: "+trojka+" ("+(i-1)+","+(j-1)+")")
            }

            deltaRedak.push(deltaTrojka);
        }

        tTS.delta.push(deltaRedak);
    }

    if(usklicnik)
    {
        tTS.skupQ.push("!");
        //tTS.stanjeGreske = "!"; // nadamo se da ovo nece trebati

        let deltaRedak = [];

        for(let i=0; i<tTS.Gama.length; i++)
        {
            let deltaTrojka = {};
            deltaTrojka.znak = tTS.Gama[i];
            deltaTrojka.q = "!";
            deltaTrojka.d = Number(-1);

            deltaRedak.push(deltaTrojka);
        }

        tTS.delta.push(deltaRedak);
    }

    //provjera
    for(let i=0; i<tTS.delta.length; i++)
    {
        for(let j=0; j<tTS.delta[i].length; j++)
        {
            let tq = tTS.delta[i][j].q;
            let tz = tTS.delta[i][j].znak

            if(tTS.skupQ.indexOf(tq)<0 && tq!=".")
            {
                poruka.push("Stanje "+tq+ " ("+i+","+j+") nije u Q")
            }

            if(tTS.Gama.indexOf(tz)<0)
            {
                poruka.push("Znak "+tz+" ("+i+","+j+") nije u Gami")
            }

        }
    }

    if(poruka.length > 0)
    {
        tTS.error = poruka;
    }

    tTS.pocetno=tTS.skupQ[0];
    tTS.zavrsno=".";
    tTS.skupQ.push(".");

    return tTS;
}

function TStxt(TS, bp="!")
{
    let razmak="  "; //ovo povecati ili smanjiti po potrebi

    let tablica = [];

    let abc = [""].concat(TS.Gama); //prvi redak tekstne tablice

    let najveci = []; // sirina najsire celije u pojedinom stupcu
    for(let i=0; i<abc.length; i++)
    {
        najveci.push(abc[i].length);
    }

    tablica.push(abc);

    for(let i=0; i<TS.delta.length; i++)
    {
        let stanje = TS.skupQ[i];

        if(stanje.length>najveci[0])
        {
            najveci[0]=stanje.length;
        }

        if(stanje != bp)
        {
            let redak = [stanje];

            for(let j=0; j<TS.delta[i].length; j++)
            {
                let trojka = TS.delta[i][j];

                let celija = "";

                if(trojka == undefined || trojka.q == bp)
                {
                    celija+=bp
                }
                else
                {
                    if(trojka.znak!=undefined && trojka.znak!=TS.Gama[j])
                    {
                        celija += trojka.znak;
                    }

                    if(trojka.d==1){celija +="+";}
                    else if(trojka.q!=TS.zavrsno){celija +="-"}

                    if(trojka.q!=undefined && trojka.q!=TS.skupQ[i])
                    {
                        celija += trojka.q;
                    }
                }

                if(celija.length>najveci[j+1])
                {
                    najveci[j+1]=celija.length;
                }

                redak.push(celija);
            }

            tablica.push(redak);
        }
    }

    for(let i=0; i<tablica.length; i++)
    {
        for(let j=0; j<tablica[i].length; j++)
        {
            let temp = [];
            razlika = najveci[j] - tablica[i][j].length;

            for(let k=0; k<razlika; k++)
            {
                temp.push(" ");
            }

            tablica[i][j] += temp.join("");
        }

        tablica[i]=tablica[i].join(razmak);
    }

    return tablica.join("\n");


}

/*
// funkcija koja "normalizira" TS
// ne smije se zvati TStxt
function TSTXT(TS)
{
    var ttxt="";

    let indp=TS.skupQ.indexOf(TS.pocetno);
    let indz=TS.skupQ.indexOf(TS.zavrsno);
    let indr=TS.Gama.indexOf(TS.praznina);

    let GamaBezSigma=[];

    for(let i=0; i<TS.Gama.length; i++)
    {
        let gama=TS.Gama[i];
        if(TS.Sigma.includes(gama) == false)
        {
            GamaBezSigma.push(gama);
        }
    }

    let indR=GamaBezSigma.indexOf(TS.praznina);
    GamaBezSigma[indR]=GamaBezSigma[0];
    GamaBezSigma[0]=TS.praznina;

    let GamaZnakovi = [];
    let GamaBrojevi = [];

    GamaZnakovi = TS.Sigma.concat(GamaBezSigma);

    for(let i=0; i<GamaZnakovi.length; i++)
    {
        GamaBrojevi.push(TS.Gama.indexOf(GamaZnakovi[i]))
    }

    ttxt += GamaZnakovi.join(" ");

    // pocetno - zavrsno

    

    return ttxt
}
*/

//funkcija koja od stringa (txt) stvara niz ili array (Traka)
//za sad odvaja samo po razmacima
//mozda treba dodati da odvaja i po ostalim prazninama i/ili zarezima
//ili da ignorira zareze
function txtTraka(txt, Sigma = [])
{
    //var tTraka = txt.trim().split(/[ ]+/);

    if (txt == "" ) return [];

    let regularniSring = "";

    if(Sigma.length>0)
    {
        tempSigma = Sigma.slice();

        tempSigma.sort(dulja);

        regularniString = tempSigma.join("|");
        regularniString += "|\\S";
    }
    else
    {
        regularniString = "\\S";
    }

    let regularniIzraz = new RegExp(regularniString, "g");

    let tTraka = txt.match(regularniIzraz);

    if(tTraka == null) tTraka = [];

    return tTraka;
}

// radi obrnuto
// od niza radi string
// odvaja s razmacima, bez zareza
function Trakatxt(traka)
{
    let ttxt = traka.join(" ");

    return ttxt;
}

//pomocna funkcija za usporedbu duljina rijeci
function dulja(a, b)
{
    return b.length - a.length;
}
