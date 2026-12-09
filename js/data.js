/* Données du site : modifiez ce fichier pour mettre à jour formations, documents et équipe. */
const DOM=[
 {n:"Sciences et Technologies",c:"ST",m:[
  {id:"AGRO",l:"L",t:"Sciences Agronomiques",p:["Élevage","Agriculture"]},
  {id:"TEMT",l:"L",t:"Techniques de l'Environnement Marin et Terrestre (TEMT)",p:["Sciences Marines","Géologie","Écotourisme","Environnement"]},
  {id:"TEMTM",l:"M",t:"TEMT",p:["Gestion Durable des Ressources Marines"]},
  {id:"GAM",l:"M",t:"Géosciences Appliquées et Mines (GAM)",p:["Géosciences et Génie Minier (GGM)","Hydrosciences et Géophysique Appliquée (HGA)"],pend:1}]},
 {n:"Sciences de l'Éducation",c:"SEd",m:[
  {id:"ENS",l:"L",t:"Sciences, Technologies et Éducation",p:["Physique-Chimie et Pratiques Didactiques","Mathématiques Appliquées et Pratiques Didactiques","Sciences Naturelles et Pratiques Didactiques"]}]},
 {n:"Sciences de la Société",c:"SSo",m:[
  {id:"DSP",l:"L",t:"Droit et Sciences politiques",p:["Droit privé","Sciences politiques"]},
  {id:"GME",l:"L",t:"Gestion et Management d'entreprise",p:["Finance et Comptabilité","Management d'entreprises et Commerce international"]}]}
];
const ALL=DOM.flatMap(d=>d.m);
const label=m=>(m.l==="M"?"Master ":"Licence ")+m.t;
const fold=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const slug=s=>fold(s).replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");

/* Pièces à fournir (liste cochable et document « Liste des pièces ») */
const PIECES=["Fiche de candidature remplie et signée","Copie certifiée conforme du diplôme du Baccalauréat (Licence) ou de la Licence (Master)","Copie certifiée du relevé de notes","Copie d'acte de naissance de moins de 6 mois","Certificat de résidence","4 photos d'identité récentes","Reçu de paiement des droits de candidature","2 enveloppes timbrées à l'adresse du candidat"];
/* Épreuves par mention (aperçu du programme) */
const PROG={AGRO:["Biologie et sciences de la vie","Chimie","Culture générale"],TEMT:["Sciences de la vie et de la Terre","Physique-Chimie","Culture générale"],TEMTM:["Étude de dossier","Entretien de motivation"],GAM:["Étude de dossier","Géologie générale","Entretien"],ENS:["Mathématiques","Physique-Chimie ou SVT selon le parcours","Français / aptitude pédagogique"],DSP:["Culture générale","Dissertation","Français"],GME:["Mathématiques","Économie générale","Français"]};

/* Documents du concours. f = "*" pour toutes les filières, sinon l'id de la mention.
   Le fichier est docs/<titre-sans-accents>.<format>, sauf si un champ file est donné. */
const DOCS=[
 {t:"Avis de concours d'entrée 2026-2027",k:"Avis",f:"*",fmt:"PDF",s:"420 Ko"},
 {t:"Fiche de candidature",k:"Formulaire",f:"*",fmt:"PDF",s:"180 Ko"},
 {t:"Fiche de candidature (version modifiable)",k:"Formulaire",f:"*",fmt:"DOCX",s:"60 Ko"},
 {t:"Liste des pièces à fournir",k:"Dossier",f:"*",fmt:"PDF",s:"95 Ko"},
 {t:"Règlement du concours",k:"Règlement",f:"*",fmt:"PDF",s:"240 Ko"},
 ...ALL.flatMap(m=>[
  {t:"Programme des épreuves : "+label(m),k:"Programme",f:m.id,fmt:"PDF",s:"150 Ko"},
  ...(m.l==="L"?[{t:"Sujets des concours précédents : "+m.t,k:"Annales",f:m.id,fmt:"PDF",s:"1,2 Mo"}]:[{t:"Dossier de candidature Master : "+m.t,k:"Dossier",f:m.id,fmt:"PDF",s:"210 Ko"}])
 ])
];
DOCS.forEach(d=>{d.file=d.file||"docs/"+slug(d.t)+"."+d.fmt.toLowerCase()});

/* Gouvernance */
const GOV=[
 ["Direction et gouvernance",[["Dr RABERINARY Daniel","Président de l'Université, Docteur en Océanographie, Maître de Conférences"],["Dr ANDRIANARIVELO Norbert","Représentant du Conseil d'Administration"],["Dr MASIMANA Gahidï Marenjaka","Président du Collège des Enseignants et du Conseil Scientifique"],["Mme RAFARANIRINA Jacqueline Odette","Secrétaire principale"]]],
 ["Responsables des domaines",[["Dr RAOLINANDRASANA Lalaoharisoa Odette","Sciences et Technologies (ST)"],["Dr RATSIMBATOHA Zo Andraina","Sciences de l'Éducation (SEd)"],["Dr MBOLA Mampiray","Sciences de la Société (SSo)"]]],
 ["Responsables des mentions",[["Dr TSIORISOA HAREMPAHASOAVANA","Géosciences Appliquées et Mines (GAM)"],["Dr RAOLINANDRASANA Lalaoharisoa Odette","Techniques de l'Environnement Marin et Terrestre (TEMT)"],["Dr RAMAHANDRY Rovaniaina Nantenaina","Sciences, Technologies et Éducation (ENS)"],["Dr SULLA Feyzine","Droit et Sciences politiques"],["Mme RAKOTOMALALA Soalifara Olga","Sciences Agronomiques"],["Dr Aina","Gestion et Management d'entreprise"]]],
 ["Services administratifs, financiers et techniques",[["Mme SIZAZAFY Hanitriniaina Bénédicte","Chef de service de la scolarité"],["Mme NOMESOA Gisèle · Mme ZAFIMIARISOA Haingonirina Anicette","Secrétaires de scolarité"],["Mme BAOVOLA Mamisoa Evenà Clara","Chef comptable"],["Mme HENGOSOA Lechrissian","Secrétaire comptable"],["Mr RAKOTOMALALA Miadanarivo","Secrétaire à la direction"],["Mme INDIZENY Bénédicte","Médecine préventive (infirmerie)"],["Mme MANOROVAO Jeannique","Responsable patrimoine"]]]
];
if(typeof module!=="undefined")module.exports={DOM,ALL,DOCS,PIECES,PROG,GOV,label};
