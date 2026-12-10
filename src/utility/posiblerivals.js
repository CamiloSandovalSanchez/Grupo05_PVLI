import Beast from "../combat/beast.js";
import Pentagon from "../combat/pentagon.js";
import EntityManager from "../managers/entitymanager.js";
import Element from "./element.js";
import RivalInfo from "./rivalinfo.js";

export default class PosibleRivals
{
    

constructor(scene){
        // Jefe provisional: tier, líder y bestias en las posiciones 1, 2, 3, 4 y 5.
        // Cambia estos nombres para preparar el equipo del último combate.
        this.JefeFinal = new RivalInfo(scene, 3, "T3Enemy1", "Apolo", "Atlas", "Apolo", "Seth", "Arcangel");

        this.Tier1Rivals = [
            [new RivalInfo(scene, 1, "T1Enemy1", "LavaSlime", "LightningSpirit", "LavaSlime", "SmokePuff", "AquaBlob"), true],
            [new RivalInfo(scene, 1, "T1Enemy2", "LavaSlime", "LavaSlime", "LavaSlime", "AquaBlob", "Golem"), true],
            [new RivalInfo(scene, 1, "T1Enemy3", "LightningSpirit", "LightningSpirit", "LightningSpirit", "AquaBlob", "SmokePuff"), true],
            [new RivalInfo(scene, 1, "T1Enemy4", "Golem", "LightningSpirit", "LavaSlime", "AquaBlob", "SmokePuff"), true],
            [new RivalInfo(scene, 1, "T1Enemy5", "AquaBlob", "Sirena", "AquaBlob", "AquaBlob", "AquaBlob"), true],
            [new RivalInfo(scene, 1, "T1Enemy6", "Golem", "AquaBlob", "SmokePuff", "AquaBlob", "SmokePuff"), true],
            [new RivalInfo(scene, 1, "T1Enemy1", "AquaBlob", "AquaBlob", "AquaBlob", "AquaBlob", "AquaBlob"), true],
            [new RivalInfo(scene, 1, "T1Enemy2", "SmokePuff", "SmokePuff", "SmokePuff", "AquaBlob", "AquaBlob"), true],
            [new RivalInfo(scene, 1, "T1Enemy3", "Golem", "Golem", "SmokePuff", "AquaBlob", "SmokePuff"), true],
            [new RivalInfo(scene, 1, "T1Enemy4", "SmokePuff", "AquaBlob", "SmokePuff", "AquaBlob", "SmokePuff"), true]
        ];

        this.Tier2Rivals = [
            [new RivalInfo(scene, 2, "T2Enemy1", "Cerbero", "Ifrit", "Apolo", "LeonDeFuego", "Gaia"), true],
            [new RivalInfo(scene, 2, "T2Enemy2", "OvejaDePiedra", "Tifon", "GargolaDePiedra", "Atlas", "Gaia"), true],
            [new RivalInfo(scene, 2, "T2Enemy3", "Kraken", "Sirena", "HorrorAbisal", "BarcoPirata", "EsponjaDeMar"), true],
            [new RivalInfo(scene, 2, "T2Enemy4", "Djinn", "Torbellino", "Pegaso", "Hada", "SmokePuff"), true],
            [new RivalInfo(scene, 2, "T2Enemy1", "Baihu", "Cerbero", "Fenrir", "Atlas", "Ninfa"), true],
            [new RivalInfo(scene, 2, "T2Enemy2", "ElHorno", "ArbolSabio", "Leshen", "Hada", "BestiaEnredadera"), true],
            [new RivalInfo(scene, 2, "T2Enemy3", "Apolo", "Hecatonquiros", "AquaBlob", "MaestroDeLasBaratijas", "Gaia"), true],
            [new RivalInfo(scene, 2, "T2Enemy4", "Taurox", "Medusa", "Chispas", "Gaia", "LightningSpirit"), true],
            [new RivalInfo(scene, 2, "T2Enemy1", "Golem", "ElefanteElectrico", "Chispas", "RelojeroMaestro", "LightningSpirit"), true],
            [new RivalInfo(scene, 2, "T2Enemy2", "Grifo", "Golem", "Grifo", "Querubin", "SmokePuff"), true]
        ];

        this.Tier3Rivals = [
            [new RivalInfo(scene, 3, "T3Enemy1", "Seth", "AceleradorDeParticulas", "ElefanteElectrico", "RelojeroMaestro", "Chispas"), true],
           // [new RivalInfo(scene, 3, "T3Enemy2", "Aracne", "Wendigo", "Grifo", "Gaia", "Ninfa"), true],
            [new RivalInfo(scene, 3, "T3Enemy2", "Aracne", "Seth", "Grifo", "Gaia", "Ninfa"), true],
            [new RivalInfo(scene, 3, "T3Enemy3", "Torbellino", "Arcangel", "Pegaso", "Hada", "AveFenix"), true],
            [new RivalInfo(scene, 3, "T3Enemy4", "Leshen", "Hades", "Hydra", "Bloodbath", "Ninfa"), true],
            [new RivalInfo(scene, 3, "T3Enemy5", "Leviathan", "Kraken", "Sirena", "BarcoPirata", "OraculoDeLasMareas"), true]
        ];

        this.RivalsArray = [
            this.Tier1Rivals,
            this.Tier2Rivals,
            this.Tier3Rivals
        ];
    }

    
    getNTierArray(nTier = 1){
        if(nTier <= 0) nTier = 1;
        return this.RivalsArray[nTier - 1];
    }
    getRivalArray(){
        return this.RivalsArray;
    }
    
    getLeaderName(nTier = 1, subIndice){
        return this.RivalsArray[nTier - 1][subIndice][0].getLeaderName();
    }
    
    setNewRival(nTier = 1, rival){

        if(!(rival instanceof RivalInfo)){ throw new TypeError("Se ha llamado al método 'setNewRival' pasando por parámetro algo distinto de 'RivalInfo'");}

        if(nTier <= 0) nTier = 1;

        let newPos = this.RivalsArray[nTier - 1].length;
        this.RivalsArray[nTier - 1][newPos] = rival;
    }
    
}
