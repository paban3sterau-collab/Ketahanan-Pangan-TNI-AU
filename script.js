document.addEventListener("DOMContentLoaded", () => {
    const lanudPerKodau = {
        "KODAU I": [
            "Lanud Halim Perdanakusuma",
            "Lanud Atang Sendjaja",
            "Lanud Roesmin Nurjadin",
            "Lanud Supadio",
            "Lanud R. Suryadi Suryadarma",
            "Lanud Sulaiman",
            "Lanud Husein Sastranegara",
            "Lanud Soewondo",
            "Lanud Raden Sadjad",
            "Lanud Sultan Iskandar Muda",
            "Lanud Sri Mulyono Herlambang",
            "Lanud Sultan Sjahrir",
            "Lanud Raja Haji Fisabilillah",
            "Lanud Wiriadinata",
            "Lanud Maimun Saleh",
            "Lanud H. Abdullah Sanusi Hanandjoeddin",
            "Lanud Pangeran M. Bun Yamin",
            "Lanud Harry Hadisoemantri",
            "Lanud Sukani",
            "Lanud Hang Nadim",
            "Lanud Iskandar",
            "Lanud Gorda",
            "Lanud Rumpin"
        ],
        "KODAU II": [
            "Lanud Iswahjudi",
            "Lanud Abdulrachman Saleh",
            "Lanud Sultan Hasanuddin",
            "Lanud Sam Ratulangi",
            "Lanud El Tari",
            "Lanud Adisutjipto",
            "Lanud Adi Soemarmo",
            "Lanud Anang Busra",
            "Lanud Muljono",
            "Lanud Dhomber",
            "Lanud I Gusti Ngurah Rai",
            "Lanud Tuan Guru KH. Muhammad Zainudin Abdul Madjid",
            "Lanud Sjamsuddin Noor",
            "Lanud Haluoleo",
            "Lanud Jenderal Besar Soedirman"
        ],
        "KODAU III": [
            "Lanud Manuhua",
            "Lanud Silas Papare",
            "Lanud Leo Wattimena",
            "Lanud Pattimura",
            "Lanud Johannes Abraham Dimara",
            "Lanud Yohanis Kapiyau",
            "Lanud Dumatubun",
            "Lanud IG Dewanto",
            "Lanud Corinus Krey Wamena"
        ]
    };

    // URL Cloudflare Worker yang sudah aktif
    const CLOUD_API_URL = "https://pangan-tniau-api.paban3sterau.workers.dev";
    const POLL_INTERVAL_MS = 5000;

    // Opsional: konfigurasi Firebase Realtime Database jika tidak memakai CLOUD_API_URL
    const firebaseConfig = {
        apiKey: "",
        authDomain: "",
        databaseURL: "",
        projectId: "",
        storageBucket: "",
        messagingSenderId: "",
        appId: ""
    };

    const STORAGE_KEY = "input_output_pangan_tniau_shared_v4";
    const DB_PATH = "ketahanan_pangan_tniau/records";

    let records = [];
    try {
        records = normalizeRecords(JSON.parse(localStorage.getItem(STORAGE_KEY)) || []);
    } catch (err) {
        console.warn("Gagal membaca localStorage:", err);
        records = [];
    }

    let editingId = null;
    let highlightedId = null;
    let dbRef = null;
    let isFirebaseActive = false;
    let isApplyingRemoteUpdate = false;
    let pendingCloudSave = null;
    let lastSerializedRecords = JSON.stringify(records);

    const statusSinkron = document.getElementById("status-sinkron");
    const btnRefreshSync = document.getElementById("btn-refresh-sync");
    const aktivitasBar = document.getElementById("aktivitas-terbaru");
    const kodauSelect = document.getElementById("kodau");
    const lanudSelect = document.getElementById("lanud");
    const tanggalInput = document.getElementById("tanggal");
    const sektorInput = document.getElementById("sektor");