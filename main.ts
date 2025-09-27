export const prayerTimeLink = (period: string, zone: string) =>
    `https://www.e-solat.gov.my/index.php?r=esolatApi/TakwimSolat&period=${period}&zone=${zone}`;

export const  zones = {
    "JHR01": "JHR01 - Pulau Aur dan Pulau Pemanggil",
    "JHR02": "JHR02 - Johor Bahru, Kota Tinggi, Mersing, Kulai",
    "JHR03": "JHR03 - Kluang, Pontian",
    "JHR04": "JHR04 - Batu Pahat, Muar, Segamat, Gemas Johor, Tangkak",
    "KDH01": "KDH01 - Kota Setar, Kubang Pasu, Pokok Sena (Daerah Kecil)",
    "KDH02": "KDH02 - Kuala Muda, Yan, Pendang",
    "KDH03": "KDH03 - Padang Terap, Sik",
    "KDH04": "KDH04 - Baling",
    "KDH05": "KDH05 - Bandar Baharu, Kulim",
    "KDH06": "KDH06 - Langkawi",
    "KDH07": "KDH07 - Puncak Gunung Jerai",
    "KTN01": "KTN01 - Bachok, Kota Bharu, Machang, Pasir Mas, Pasir Puteh, Tanah Merah, Tumpat, Kuala Krai, Mukim Chiku",
    "KTN02": "KTN02 - Gua Musang (Daerah Galas Dan Bertam), Jeli, Jajahan Kecil Lojing",
    "MLK01": "MLK01 - SELURUH NEGERI MELAKA",
    "NGS01": "NGS01 - Tampin, Jempol",
    "NGS02": "NGS02 - Jelebu, Kuala Pilah, Rembau",
    "NGS03": "NGS03 - Port Dickson, Seremban",
    "PHG01": "PHG01 - Pulau Tioman",
    "PHG02": "PHG02 - Kuantan, Pekan, Muadzam Shah",
    "PHG03": "PHG03 - Jerantut, Temerloh, Maran, Bera, Chenor, Jengka",
    "PHG04": "PHG04 - Bentong, Lipis, Raub",
    "PHG05": "PHG05 - Genting Sempah, Janda Baik, Bukit Tinggi",
    "PHG06": "PHG06 - Cameron Highlands, Genting Higlands, Bukit Fraser",
    "PHG07": "PHG07 - Zon Khas Daerah Rompin, (Mukim Rompin, Mukim Endau, Mukim Pontian)",
    "PLS01": "PLS01 - Kangar, Padang Besar, Arau",
    "PNG01": "PNG01 - Seluruh Negeri Pulau Pinang",
    "PRK01": "PRK01 - Tapah, Slim River, Tanjung Malim",
    "PRK02": "PRK02 - Kuala Kangsar, Sg. Siput , Ipoh, Batu Gajah, Kampar",
    "PRK03": "PRK03 - Lenggong, Pengkalan Hulu, Grik",
    "PRK04": "PRK04 - Temengor, Belum",
    "PRK05": "PRK05 - Kg Gajah, Teluk Intan, Bagan Datuk, Seri Iskandar, Beruas, Parit, Lumut, Sitiawan, Pulau Pangkor",
    "PRK06": "PRK06 - Selama, Taiping, Bagan Serai, Parit Buntar",
    "PRK07": "PRK07 - Bukit Larut",
    "SBH01": "SBH01 - Bahagian Sandakan (Timur), Bukit Garam, Semawang, Temanggong, Tambisan, Bandar Sandakan, Sukau",
    "SBH02": "SBH02 - Beluran, Telupid, Pinangah, Terusan, Kuamut, Bahagian Sandakan (Barat)",
    "SBH03": "SBH03 - Lahad Datu, Silabukan, Kunak, Sahabat, Semporna, Tungku, Bahagian Tawau  (Timur)",
    "SBH04": "SBH04 - Bandar Tawau, Balong, Merotai, Kalabakan, Bahagian Tawau (Barat)",
    "SBH05": "SBH05 - Kudat, Kota Marudu, Pitas, Pulau Banggi, Bahagian Kudat",
    "SBH06": "SBH06 - Gunung Kinabalu",
    "SBH07": "SBH07 - Kota Kinabalu, Ranau, Kota Belud, Tuaran, Penampang, Papar, Putatan, Bahagian Pantai Barat",
    "SBH08": "SBH08 - Pensiangan, Keningau, Tambunan, Nabawan, Bahagian Pendalaman (Atas)",
    "SBH09": "SBH09 - Beaufort, Kuala Penyu, Sipitang, Tenom, Long Pasia, Membakut, Weston, Bahagian Pendalaman (Bawah)",
    "SGR01": "SGR01 - Gombak, Petaling, Sepang, Hulu Langat, Hulu Selangor, S.Alam",
    "SGR02": "SGR02 - Kuala Selangor, Sabak Bernam",
    "SGR03": "SGR03 - Klang, Kuala Langat",
    "SWK01": "SWK01 - Limbang, Lawas, Sundar, Trusan",
    "SWK02": "SWK02 - Miri, Niah, Bekenu, Sibuti, Marudi",
    "SWK03": "SWK03 - Pandan, Belaga, Suai, Tatau, Sebauh, Bintulu",
    "SWK04": "SWK04 - Sibu, Mukah, Dalat, Song, Igan, Oya, Balingian, Kanowit, Kapit",
    "SWK05": "SWK05 - Sarikei, Matu, Julau, Rajang, Daro, Bintangor, Belawai",
    "SWK06": "SWK06 - Lubok Antu, Sri Aman, Roban, Debak, Kabong, Lingga, Engkelili, Betong, Spaoh, Pusa, Saratok",
    "SWK07": "SWK07 - Serian, Simunjan, Samarahan, Sebuyau, Meludam",
    "SWK08": "SWK08 - Kuching, Bau, Lundu, Sematan",
    "SWK09": "SWK09 - Zon Khas (Kampung Patarikan)",
    "TRG01": "TRG01 - Kuala Terengganu, Marang, Kuala Nerus",
    "TRG02": "TRG02 - Besut, Setiu",
    "TRG03": "TRG03 - Hulu Terengganu",
    "TRG04": "TRG04 - Dungun, Kemaman",
    "WLY01": "WLY01 - Kuala Lumpur, Putrajaya",
    "WLY02": "WLY02 - Labuan"
};

// Learn more at https://docs.deno.com/runtime/manual/examples/module_metadata#concepts
if (import.meta.main) {
    async function getPrayerTimes(period: string, zone: string) {
        try {
            const response = await fetch(prayerTimeLink(period, zone));
            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Error fetching prayer times:', error);
            return null;
        }
    }

    async function runInteractiveMode() {
        console.log('Prayer Times Fetcher');
        console.log('-------------------');

        const period = prompt('Enter period (example: today/month/year):') || '';
        console.log('\nAvailable zones:');
        console.table(Object.entries(zones).map(([code, name]) => ({code, name})));
        const zone = prompt('Enter zone code from the list above:') || '';
        if (period && zone) {
            console.log('\nFetching prayer times...');
            const result = await getPrayerTimes(period, zone);
            if (result) {
                console.log('\nPrayer Times:');
                console.table(result.prayerTime);
            }
        } else {
            console.log('Period and zone are required!');
        }
    }

    const args = Deno.args;
    const jsonFlag = args.includes('--json');
    const filteredArgs = args.filter(arg => arg !== '--json');

    if (filteredArgs.length === 2) {
        const [period, zone] = filteredArgs;
        const result = await getPrayerTimes(period, zone);
        if (result) {
            if (jsonFlag) {
                console.log(JSON.stringify(result.prayerTime, null, 2));
            } else {
                console.table(result.prayerTime);
            }
        }
    } else {
        await runInteractiveMode();
    }
}
