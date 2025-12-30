// Configuration des informations personnelles

const profileConfig = {
    // Informations de base


    name: "محلات Jardin des princesses",
    bio: "مرحبا بكم ",
    profileImage: "https://scontent.falg7-6.fna.fbcdn.net/v/t39.30808-6/540327764_1253657306802078_7883052277868858070_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=110&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=vYK-t_3HFhgQ7kNvwEQuFdm&_nc_oc=AdlRnoJd00a0Rgiq7pCAV-ESmQxr7zxSDQS_TbrZb-dQIwp5SQ3puXr5N-_hx141QEo&_nc_zt=23&_nc_ht=scontent.falg7-6.fna&_nc_gid=5kPSOi-3YINJ3tWjd7rxbg&oh=00_AfkSjKzKiqunlzWWd0bpfBknynKh1z21QruyYev1ejUm7w&oe=6959AF72",
    





    // Réseaux sociaux
    socialLinks: {
        facebook: "https://www.facebook.com/share/1D12bpuavh/",
        instagram: "https://www.instagram.com/jardin_des.princesses?igsh=MXhxcHk3Zzd4eWIyMw==",
        tiktok: "https://www.tiktok.com/@jardin.des.princesses1?_r=1&_t=ZS-92NUdWNzWDQ",
        whatsapp: "+213655740203",
        telegram: "+213 655 74 02 03",
        linkedin: "daisyparkhouse",
        snapchat: "https://www.snapchat.com/@sheikh_tidiane?sender_web_id=792b2a4d-05d3-4e8f-a5e0-1aeb89eba722&device_type=desktop&is_copy_url=true",
        email: "pubcom.alger@gmail.com",
        website: "https://www.youtube.com/",
        maps: "https://maps.app.goo.gl/S7f5jkUm3MaSwuiS7?g_st=aw",
        phone: "+2130655740203"
    },
    






    // Activation des icônes (mettre true pour afficher, false pour masquer)
    enabledIcons: {
        facebook: true,      // Afficher Facebook
        instagram: true,     // Afficher Instagram
        tiktok: true,        // Afficher TikTok
        whatsapp: true,      // Afficher WhatsApp
        telegram: false,      // Afficher Telegram
        linkedin: false,     // Afficher LinkedIn (mettre true pour l'activer)
        website: false,       // Afficher Site Web
        maps: true,          // Afficher Maps
        phone: true,         // Afficher Téléphone
        snapchat: false,      // Afficher Snapchat
        email: false,         // Afficher Email
    },
    
};



























// Ne pas modifier ci-dessous
if (typeof module !== 'undefined' && module.exports) {
    module.exports = profileConfig;
} else {
    window.profileConfig = profileConfig;
}

