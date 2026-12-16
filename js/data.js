// Data utama HeniVerse. Path foto mengikuti struktur folder project.
window.PORTFOLIO_DATA = {
  members: [
    {id:"gracie",name:"Gracie",fullName:"Grace Octaviani",team:"Love",color:"#e77aa6",soft:"#fff0f6",initial:"G",cardPhoto:"assets/images/members/gracie.jpg",photo:"assets/images/members/gracie_fc.jpg",bio:"Manis seperti gulali, imut seperti kelinci, xixixie Gracie. Halo semuanya, aku Gracie!."},
    {id:"lily",name:"Lily",fullName:"Hillary Abigail",team:"Love",color:"#e77aa6",soft:"#fff0f6",initial:"L",cardPhoto:"assets/images/members/lily.jpg",photo:"assets/images/members/lily_fc.jpg",bio:"Papipapipum! Aku akan mengejutkanmu dengan kehebatanku. Halo semuanya, aku Lily!."},
    {id:"ella",name:"Ella",fullName:"Gabriela Abigail",team:"Dream",color:"#269b70",soft:"#e8f7ef",initial:"E",cardPhoto:"assets/images/members/ella.jpg",photo:"assets/images/members/ella_fc.jpg",bio:"Ohayo! Konnichiwa! Oyasumi! Aku ingin ada di setiap harimu. Halo semuanya, aku Ella!."},
    {id:"gita",name:"Gita",fullName:"Gita Sekar Andarini",team:"Dream",color:"#269b70",soft:"#e8f7ef",initial:"G",cardPhoto:"assets/images/members/gita.jpg",photo:"assets/images/members/gita_fc.jpg",bio:"Diam bukan berarti tak memperhatikanmu. Aku Gita!."},
    {id:"erine",name:"Erine",fullName:"Catherina Valencia",team:"Passion",color:"#e98235",soft:"#fff1e5",initial:"E",cardPhoto:"assets/images/members/erine.jpg",photo:"assets/images/members/erine_fc.jpg",bio:"Hadir dengan seribu kejutan, Checkmate! Siap memenangkan hatimu. Halo semuanya, aku Erine!."}
  ],

  photos: [
    {member:"ella",title:"2-Shot Shonichi - Ella",date:"2024-06-27",description:"Kenangan 2-shot pertama kali Ella dan selama jeketian.",src:"assets/images/twoshot/ella-2024-06-27.jpg"},
    {member:"gracie",title:"2-Shot Shonichi - Gracie",date:"2025-07-09",description:"Kenangan 2-shot pertama kali G.",src:"assets/images/twoshot/gracie-2025-07-09.jpg"},
    {member:"lily",title:"2-Shot Shonichi - Lily",date:"2026-05-23",description:"Kenangan 2-shot pertama kali Lily.",src:"assets/images/twoshot/lily-2026-05-23.jpg"},
    {member:"gracie",title:"2-Shot Kedua - Gracie",date:"2026-06-28",description:"Momen 2-shot Gracie berikutnya.",src:"assets/images/twoshot/gracie-2026-06-28.jpg"}
  ],

  // Tambahkan event VC atau event lain di sini. Gunakan type: "vc" untuk Video Call.
  events: [],

  socials: [
    {label:"Hen Picasso",username:"@henabigaill",url:"https://www.tiktok.com/@henabigaill?is_from_webapp=1&sender_device=pc",description:"Akun pertama - Konten Khusus Ella."},
    {label:"Hen Octaviani",username:"@henxixie",url:"https://www.tiktok.com/@henxixie?is_from_webapp=1&sender_device=pc",description:"Akun kedua - Konten Khusus Gracie."}
  ],

  // Katalog saja, tidak ada pemutaran audio.
  songs: [
    {title:"RIVER",artist:"JKT48",note:"Energetic stage favorite",mood:"Energetic",symbol:"♫"},
    {title:"Seventeen",artist:"JKT48",note:"A song for special memories",mood:"Emotional",symbol:"♡"},
    {title:"Pesawat Kertas 365 Hari",artist:"JKT48",note:"A little reminder to keep going",mood:"Warm",symbol:"✈"},
    {title:"Fortune Cookie yang Mencinta",artist:"JKT48",note:"Bright and full of joy",mood:"Cheerful",symbol:"✦"}
  ],

  playlists: [
    {title:"My Favorite Stage Songs",type:"PERSONAL PLAYLIST",description:"Kumpulan lagu panggung yang selalu menyenangkan untuk dikenang.",songs:["RIVER","Seventeen","Kimi no Koto ga Suki Dakara"],color:"pink"},
    {title:"Comfort & Memories",type:"MOOD COLLECTION",description:"Lagu-lagu yang mengingatkan pada momen dan perjalanan tertentu.",songs:["Pesawat Kertas 365 Hari","Shonichi"],color:"purple"},
    {title:"High Energy Moments",type:"STAGE COLLECTION",description:"Pilihan lagu dengan energi yang selalu membangkitkan semangat.",songs:["Aitakatta","Fortune Cookie yang Mencinta"],color:"peach"}
  ],

  performances: [
    {title:"A memorable theater stage",category:"THEATER MEMORY",description:"Penampilan panggung yang meninggalkan kesan tersendiri.",date:"A favorite memory",symbol:"✦"},
    {title:"A favorite unit song",category:"UNIT PERFORMANCE",description:"Momen unit song yang selalu ingin ditonton kembali.",date:"Personal pick",symbol:"♫"},
    {title:"A special live moment",category:"LIVE PERFORMANCE",description:"Energi dan interaksi panggung yang terasa spesial.",date:"A little highlight",symbol:"♡"}
  ]
};
