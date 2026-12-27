// Data hero Mobile Legends: nama dan role. Tambahkan hero baru di sini; kunci jawaban juri ikut berubah.
// Role: T Tank, F Fighter, A Assassin, M Mage, K Marksman, S Support.
const DATA = `Aamon:A,Akai:T,Aldous:F,Alice:TM,Alpha:F,Alucard:FA,Angela:S,Argus:F,Arlott:FA,Atlas:T,Aulus:F,Aurora:M,Badang:F,Balmond:F,Bane:FM,Barats:TF,Baxia:T,Beatrix:K,Belerick:T,Benedetta:AF,Brody:K,Bruno:K,Carmilla:ST,Cecilion:M,Chang'e:M,Chip:ST,Chou:F,Cici:F,Claude:K,Clint:K,Cyclops:M,Diggie:S,Dori:M,Dyrroth:F,Edith:TK,Esmeralda:TM,Estes:S,Eudora:M,Fanny:A,Faramis:SM,Floryn:S,Franco:T,Fredrinn:TF,Freya:F,Gatotkaca:TF,Gloo:T,Gord:M,Granger:K,Grock:TF,Guinevere:F,Gusion:A,Hanabi:K,Hanzo:A,Harith:M,Harley:AM,Hayabusa:A,Helcurt:A,Hilda:FT,Hirara:A,Hylos:T,Irithel:K,Ixia:K,Jawhead:F,Johnson:TS,Joy:A,Julian:AF,Kadita:MA,Kagura:M,Kaja:S,Kalea:SF,Karina:A,Karrie:K,Khaleed:F,Khufra:T,Kimmy:KM,Lancelot:A,Lapu-Lapu:F,Layla:K,Leomord:F,Lesley:KA,Ling:A,Lolita:ST,Lukas:F,Lunox:M,Luo Yi:M,Lylia:M,Marcel:S,Martis:F,Masha:FT,Mathilda:SA,Melissa:K,Minotaur:TS,Minsitthar:F,Miya:K,Moskov:K,Nana:M,Natalia:A,Natan:K,Nolan:A,Novaria:M,Obsidia:K,Odette:M,Paquito:FA,Pharsa:M,Phoveus:F,Popol and Kupa:K,Rafaela:S,Roger:FK,Ruby:F,Saber:A,Selena:AM,Silvanna:F,Sora:FA,Sun:F,Suyou:AF,Terizla:FT,Thamuz:F,Tigreal:T,Uranus:T,Vale:M,Valentina:M,Valir:M,Vexana:M,Wanwan:K,X.Borg:F,Xavier:M,Yi Sun-shin:AK,Yin:FA,Yu Zhong:F,Yve:M,Zetian:M,Zhask:M,Zhuxin:M,Zilong:FA`;
export const HERO = Object.fromEntries(DATA.split(',').map((x) => x.split(':')));
const nama = Object.keys(HERO);
const role = (r) => nama.filter((n) => HERO[n].includes(r));
const huruf = (h) => nama.filter((n) => n.startsWith(h));
export const KUNCI_HERO = {
  'Sebutkan hero Tank': role('T'), 'Sebutkan hero Fighter': role('F'), 'Sebutkan hero Assassin': role('A'),
  'Sebutkan hero Mage': role('M'), 'Sebutkan hero Marksman': role('K'), 'Sebutkan hero Support': role('S'),
  'Sebutkan hero berawalan huruf A': huruf('A'), 'Sebutkan hero berawalan huruf L': huruf('L'),
  'Sebutkan hero berawalan huruf B': huruf('B'), 'Sebutkan hero berawalan huruf M': huruf('M'),
};
