class TSizracunavanje
{
    constructor(TS, traka)
    {
        if(ulazIzSigma(TS, traka))
        {
            this.TS=TS;
            this.niz=[]; //niz konfiguracija

            let k0 = {}; //prva konfiguracija
            k0.q = TS.pocetno; //pocetno stanje
            k0.n = 0; // n je pozicija glave, na pocetku je 0
            k0.t = traka;

            if(k0.t.length < 1)
            {
                k0.t.push(TS.praznina);
            }

            this.niz.push(k0);
        }
        else
        {
            this.error = ["Znakovi na traci nisu u Sigmi"];
        }
    }

    korak()
    {
        if(this.zadnji == undefined)
        {
            let kt = this.niz[this.niz.length-1]; //trenutna konfiguracija

            if(kt.q == this.TS.zavrsno)
            {
                this.zadnji = this.niz.length-1;
                return true;
            }
            else
            {
                let kn = {}; //nova konfiguracija
                
                let delt = TS.delta[TS.skupQ.indexOf(kt.q)][TS.Gama.indexOf(kt.t[kt.n])]; //evaluacija delta funkcije

                kn.q = delt.q;
                kn.t = kt.t.slice(); //slice kopira array, kopiramo staro stanje trake
                kn.t[kt.n] = delt.znak;
                kn.n = kt.n + delt.d;

                if(kn.n < 0) { kn.n=0; }
                if(kn.n >= kn.t.length) { kn.t.push(TS.praznina); } //ili while umjesto if

                this.niz.push(kn);

                return false;
            }
        }
        else
        {
            return true;
        }
    }

    koraci(broj)
    {
        while( this.niz.length<=broj && this.zadnji == undefined )
        {
            this.korak();
        }

        return this.niz.length-1;
    }

    zaboravi()
    {
        while( this.niz.length >10 )
        {
            while(this.niz[this.niz.length-1].t.length >0)
            {
                this.niz[this.niz.length-1].t.pop();
            }
            this.niz.pop();
        }
    }
}

// var izr = new TSizracunavanje(ts, traka);


//provjerava je li pocetno stanje trake u Sigma*
function ulazIzSigma (TS, traka)
{
    for(let i=0; i<traka.length; i++)
    {
        if(TS.Sigma.indexOf(traka[i])<0 && traka[i] != TS.praznina)
        {
            return false;
        }
    }

    return true;
}
