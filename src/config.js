// Edit your wedding details here. English and Sinhala are separate, full versions.

export const BASE = {
  dateISO: "2027-02-20T10:30:00+05:30",
  mapQuery: "Nelum Pavilion Colombo 07",
  // Paste your deployed Google Apps Script web-app URL here (see apps-script/Code.gs).
  // It saves RSVP replies to a Sheet and guest photos to a Drive folder.
  appsScriptUrl: "",
  maxPhotosPerPick: 10,
  // Guest photo upload stays locked until this moment, opens by itself and stays open afterwards.
  photosOpenISO: "2027-02-20T00:00:00+05:30",
};

// Files in /public/assets
export const SONG = "/assets/song.mp3";
export const COUPLE_IMG = "/assets/couple.jpg";

// Pre-shoot photos: copy your images into public/assets/preshoot/ and list the file names here.
// The 7 below are sample pictures, replace them with your own photos (4:5 portrait crops look best).
export const PRESHOOT = [
  "01.jpg",
  "02.jpg",
  "03.jpg",
  "04.jpg",
  "05.jpg",
  "06.jpg",
  "07.jpg",
];

export const CONTENT = {
  en: {
    code: "en",
    docTitle: "Kasun & Nethmi | Wedding Invitation",
    groom: "Kasun",
    bride: "Nethmi",
    names: "Kasun & Nethmi",
    initials: "K & N", // shown on the envelope
    and: "and",
    ui: {
      music: "Toggle background music",
      open: "Open the invitation",
      seal: "Open the envelope",
      language: "Language",
      close: "Close",
      prev: "Previous photo",
      next: "Next photo",
    },
    kicker: "A wedding invitation for you",
    hint: "Tap the seal to open",
    envSmall: "Wedding Invitation",
    envOf: "Wedding of",
    together: "Together with their families",
    lede: "request the pleasure of your company at their wedding",
    weekday: "Saturday",
    month: "Feb",
    day: "20",
    year: "2027",
    dateLong: "Saturday, 20 February 2027",
    dateShort: "20 · 02 · 2027",
    ceremonyAt: "Ceremony at 10:30 AM",
    scroll: "Scroll",
    heroCaption: "We are getting married",
    alt: "Illustration of the bride and groom in white and navy wedding attire holding a bouquet",
    story:
      "Two families, one celebration. We would love to have you beside us as we begin our life together.",
    // Sample text, replace with the real couple and family details.
    coupleSec: {
      eyebrow: "The couple",
      title: "Meet the bride and groom",
      people: [
        { role: "The Groom", name: "Kasun Perera" },
        { role: "The Bride", name: "Nethmi Silva" },
      ],
    },
    familySec: {
      eyebrow: "Our families",
      title: "With love from our families",
      groomTitle: "Groom’s family",
      groomLines: [
        "Son of Mr. Sunil Perera and Mrs. Kamani Perera",
        "Younger brother of Dinuka",
      ],
      brideTitle: "Bride’s family",
      brideLines: [
        "Daughter of Mr. Ranjith Silva and Mrs. Nilanthi Silva",
        "Elder sister of Sanduni",
      ],
      partyTitle: "Wedding party",
      party: [
        ["Best man", "Chamara Fernando"],
        ["Maid of honour", "Dilani Jayasinghe"],
        ["Flower girl", "Sithara"],
      ],
    },
    countdown: {
      eyebrow: "Counting down",
      title: "Until we say “I do”",
      units: ["Days", "Hours", "Minutes", "Seconds"],
      today: "Today is the day. See you there!",
    },
    venueSec: {
      eyebrow: "Save the date",
      title: "When and where",
      ceremony: {
        title: "Wedding Ceremony",
        time: "10:30 AM",
        place: "Garden Hall",
      },
      reception: {
        title: "Evening Reception",
        time: "6:30 PM",
        place: "Grand Ballroom",
      },
      name: "Nelum Pavilion",
      address: "42 Lotus Lane, Colombo 07, Sri Lanka",
      maps: "Open in Maps",
    },
    flowSec: {
      eyebrow: "The day",
      title: "How the day unfolds",
      items: [
        ["9:30 AM", "Guests arrive", "Welcome drinks in the garden"],
        ["10:30 AM", "Wedding ceremony", "Exchange of vows and rings"],
        ["11:45 AM", "Signing of the register", "Family photographs follow"],
        ["12:30 PM", "Wedding lunch", "Served in the Garden Hall"],
        ["6:30 PM", "Evening reception", "Grand entrance of the couple"],
        ["7:15 PM", "Cake cutting and toasts", "Words from both families"],
        ["8:00 PM", "Dinner and dancing", "Music until late"],
        ["10:30 PM", "Farewell", "Send-off under the lanterns"],
      ],
      dressLab: "Dress code",
      dress:
        "Lavender, lilac, ivory and silver tones. Formal western wear or Sri Lankan formal. The Nil Manel, our national flower, is the theme of the day.",
    },
    rsvp: {
      eyebrow: "Kindly reply by 20 January 2027",
      title: "Will you join us?",
      name: "Full name",
      phone: "Phone / WhatsApp",
      email: "Email (optional)",
      attend: "Attendance",
      yes: "Joyfully accept",
      no: "Regretfully decline",
      adults: "Adults",
      kids: "Children",
      fewer: "Fewer",
      more: "More",
      msg: "Wishes for the couple (optional)",
      ph: "Write a few words for Kasun and Nethmi",
      send: "Send reply",
      errName: "Please enter your name.",
      errPhone: "Please enter a phone or WhatsApp number we can reach.",
      errEmail: "That email address looks incomplete.",
      thanks: "Thank you",
      edit: "Edit reply",
      okYes: (n, t, d) =>
        `Thank you, ${n}. We have saved your reply for ${t} guest${t > 1 ? "s" : ""}. See you on ${d}.`,
      okNo: (n) =>
        `Thank you, ${n}. We will miss you and are grateful for your good wishes.`,
    },
    wishesSec: {
      eyebrow: "Guest book",
      title: "Wishes for the couple",
      name: "Your name",
      msg: "Your wish",
      ph: "May your life together bloom like the Nil Manel…",
      post: "Post wish",
      note: "The first three wishes are samples.",
      anon: "A friend",
      samples: [
        {
          n: "Aunty Malini",
          m: "May your marriage be as gentle and beautiful as the Nil Manel.",
        },
        {
          n: "Chaminda & Dilani",
          m: "So happy for you both. Cannot wait to dance with you!",
        },
        {
          n: "Sahan",
          m: "Wishing you a lifetime of laughter and love, machan.",
        },
      ],
    },
    preshootSec: {
      eyebrow: "Our moments",
      title: "Pre-shoot gallery",
      placeholder: "Your photo here",
      hint: "Swipe or tap a photo to explore",
      slide: (i, n) => `Photo ${i} of ${n}`,
    },
    photosSec: {
      eyebrow: "Memories",
      title: "Share your photos",
      locked: {
        title: "Opens on the wedding day",
        body: (d) =>
          `Photo uploads open by themselves on ${d} and stay open afterwards, so you can add pictures from the day and the days after.`,
        in: (d, h) =>
          d > 0
            ? `Opens in ${d} day${d > 1 ? "s" : ""}`
            : `Opens in ${h} hour${h > 1 ? "s" : ""}`,
      },
      desc: "Took pictures at the wedding? Add them here. Funny ones, candid ones, family ones, all welcome.",
      name: "Your name (optional)",
      pick: "Choose photos",
      busy: (i, n) => `Uploading ${i} of ${n}…`,
      done: "Thank you! Your photos were added.",
      saved:
        "Photos are shown here for now. They will be saved once the invitation is connected to Google Drive.",
      empty: "No photos yet. Be the first to add one.",
      err: "Please choose image files only.",
      gallery: "Guest photos",
      close: "Close",
    },
    footer: {
      text: "Thank you for being part of our story. We look forward to celebrating with you.",
      small: "Nil Manel · Nymphaea nouchali · the blue water lily of Sri Lanka",
    },
  },

  si: {
    code: "si",
    docTitle: "කසුන් සහ නෙත්මි | විවාහ ආරාධනා පත්‍රය",
    groom: "කසුන්",
    bride: "නෙත්මි",
    names: "කසුන් සහ නෙත්මි",
    initials: "ක & න",
    and: "සහ",
    ui: {
      music: "පසුබිම් සංගීතය",
      open: "ආරාධනා පත්‍රය විවෘත කරන්න",
      seal: "ලියුම් කවරය විවෘත කරන්න",
      language: "භාෂාව",
      close: "වසන්න",
      prev: "පෙර ඡායාරූපය",
      next: "ඊළඟ ඡායාරූපය",
    },
    kicker: "ඔබට විවාහ ආරාධනාවක්",
    hint: "විවෘත කිරීමට මුද්‍රාව ස්පර්ශ කරන්න",
    envSmall: "විවාහ ආරාධනා පත්‍රය",
    envOf: "විවාහ මංගල්‍යය",
    together: "දෙපාර්ශවයේ පවුල් සමඟ එක්ව",
    lede: "ඔවුන්ගේ විවාහ මංගල්‍යයට සහභාගී වී අපට ගෞරවයක් ලබා දෙන ලෙස ඔබෙන් කාරුණිකව ඉල්ලමු",
    weekday: "සෙනසුරාදා",
    month: "පෙබරවාරි",
    day: "20",
    year: "2027",
    dateLong: "2027 පෙබරවාරි 20, සෙනසුරාදා",
    dateShort: "2027 · 02 · 20",
    ceremonyAt: "මංගල අවස්ථාව පෙ.ව. 10:30 ට",
    scroll: "පහළට",
    heroCaption: "අපි විවාහ වෙනවා",
    alt: "සුදු සහ නිල් මංගල ඇඳුමින් සැරසුණු මනමාලිය සහ මනමාලයා මල් කළඹක් රැගෙන සිටින චිත්‍රයක්",
    story:
      "පවුල් දෙකක්, එක් සැමරුමක්. අපගේ නව ජීවිතය ආරම්භ කරන මේ මොහොතේ ඔබත් අප සමඟ සිටිනු දැකීමට අපි ආශා කරමු.",
    // නියැදි පෙළ. සැබෑ යුවළගේ සහ පවුල්වල විස්තර වලින් ප්‍රතිස්ථාපනය කරන්න.
    coupleSec: {
      eyebrow: "මනමාලයා සහ මනමාලිය",
      title: "යුවළ ගැන",
      people: [
        {
          role: "මනමාලයා",
          name: "කසුන් පෙරේරා",
          line: "කොළඹ සිට පැමිණෙන මෘදුකාංග ඉංජිනේරුවෙක්",
          bio: "සන්සුන්, කුතුහලයෙන් පිරුණු, සෑම ගමනකටම සූදානම් කෙනෙක්. නෙත්මිගේ ගෙදර ළඟ වැවෙන් ගත් නිල් මානෙල් මලකින් ඔහු ඇයට යෝජනා කළා.",
        },
        {
          role: "මනමාලිය",
          name: "නෙත්මි සිල්වා",
          line: "ගාල්ලේ සිට පැමිණෙන ප්‍රාථමික පාසල් ගුරුවරියක්",
          bio: "උණුසුම්, විහිළුකාර, සංගීතය වදින උද්‍යානයක ඉන්නකොට වඩාත්ම සතුටු කෙනෙක්. කසුන් ඇය මුණගැසුණේ මිතුරෙකුගේ මංගල උත්සවයකදී, අවුරුදු තුනකට පෙර.",
        },
      ],
    },
    familySec: {
      eyebrow: "අපගේ පවුල්",
      title: "පවුල්වල ආදරයෙන්",
      groomTitle: "මනමාලයාගේ පවුල",
      groomLines: [
        "සුනිල් පෙරේරා මහතාගේ සහ කමනී පෙරේරා මහත්මියගේ පුත්‍රයා",
        "දිනුකගේ බාල සහෝදරයා",
      ],
      brideTitle: "මනමාලියගේ පවුල",
      brideLines: [
        "රංජිත් සිල්වා මහතාගේ සහ නිලන්ති සිල්වා මහත්මියගේ දියණිය",
        "සඳුනිගේ වැඩිමහල් සහෝදරිය",
      ],
      partyTitle: "මංගල පිරිස",
      party: [
        ["මනමාලයාගේ හිතවතා", "චමර ප්‍රනාන්දු"],
        ["මනමාලියගේ සහායිකාව", "දිලානි ජයසිංහ"],
        ["මල් දැරිය", "සිතාරා"],
      ],
    },
    countdown: {
      eyebrow: "ඉතිරි කාලය",
      title: "අපි “ඔව්” කියන තෙක්",
      units: ["දින", "පැය", "මිනිත්තු", "තත්පර"],
      today: "අද තමයි ඒ දවස. ඔබව දකිමු!",
    },
    venueSec: {
      eyebrow: "දිනය සටහන් කරගන්න",
      title: "කවදාද? කොහේද?",
      ceremony: {
        title: "විවාහ මංගල්‍යය",
        time: "පෙ.ව. 10:30",
        place: "උද්‍යාන ශාලාව",
      },
      reception: {
        title: "සවස් සංග්‍රහය",
        time: "ප.ව. 6:30",
        place: "ප්‍රධාන ශාලාව",
      },
      name: "නෙළුම් මණ්ඩපය",
      address: "42, නෙළුම් පාර, කොළඹ 07, ශ්‍රී ලංකාව",
      maps: "සිතියමේ බලන්න",
    },
    flowSec: {
      eyebrow: "දවස",
      title: "දවස ගෙවී යන ආකාරය",
      items: [
        ["පෙ.ව. 9:30", "අමුත්තන් පැමිණීම", "උද්‍යානයේ පිළිගැනීමේ පානයන්"],
        ["පෙ.ව. 10:30", "මංගල අවස්ථාව", "පොරොන්දු සහ මුදු හුවමාරුව"],
        ["පෙ.ව. 11:45", "ලියාපදිංචි කිරීම", "පවුල් ඡායාරූප"],
        ["ප.ව. 12:30", "මංගල දිවා භෝජනය", "උද්‍යාන ශාලාවේදී"],
        ["ප.ව. 6:30", "සවස් සංග්‍රහය", "යුවළගේ ප්‍රවේශය"],
        ["ප.ව. 7:15", "කේක් කැපීම සහ සුභ පැතුම්", "දෙපාර්ශවයේ සුබ පැතුම්"],
        ["ප.ව. 8:00", "රාත්‍රී භෝජනය සහ නැටුම්", "රාත්‍රිය දක්වා සංගීතය"],
        ["ප.ව. 10:30", "සමුගැනීම", "පහන් කූඩු යට සමුගැනීම"],
      ],
      dressLab: "ඇඳුම් කොඩය",
      dress:
        "ලැවෙන්ඩර්, ලිලැක්, අයිවරි සහ රිදී වර්ණ. බටහිර විධිමත් හෝ ශ්‍රී ලාංකික විධිමත් ඇඳුම්. අපගේ ජාතික මලක් වන නිල් මානෙල් මෙදිනයේ තේමාවයි.",
    },
    rsvp: {
      eyebrow: "කරුණාකර 2027 ජනවාරි 20 ට පෙර පිළිතුරු දෙන්න",
      title: "ඔබත් අප සමඟ එක් වෙනවාද?",
      name: "සම්පූර්ණ නම",
      phone: "දුරකථන / WhatsApp",
      email: "විද්‍යුත් තැපෑල (අත්‍යවශ්‍ය නොවේ)",
      attend: "පැමිණීම",
      yes: "සතුටින් පැමිණෙමි",
      no: "කණගාටුවෙන් පැමිණීමට නොහැක",
      adults: "වැඩිහිටියන්",
      kids: "ළමයින්",
      fewer: "අඩු",
      more: "වැඩි",
      msg: "යුවළට සුභ පැතුම් (අත්‍යවශ්‍ය නොවේ)",
      ph: "කසුන් සහ නෙත්මිට වචන කිහිපයක් ලියන්න",
      send: "පිළිතුර යවන්න",
      errName: "කරුණාකර ඔබේ නම ඇතුළත් කරන්න.",
      errPhone: "අපට සම්බන්ධ විය හැකි දුරකථන / WhatsApp අංකයක් ඇතුළත් කරන්න.",
      errEmail: "විද්‍යුත් තැපැල් ලිපිනය සම්පූර්ණ නැත.",
      thanks: "ස්තූතියි",
      edit: "පිළිතුර වෙනස් කරන්න",
      okYes: (n, t, d) =>
        `ස්තූතියි ${n}. අමුත්තන් ${t} දෙනෙකු සඳහා ඔබේ පිළිතුර සටහන් කළා. ${d} දින හමුවෙමු.`,
      okNo: (n) =>
        `ස්තූතියි ${n}. ඔබව අපට මග හැරේවි. ඔබේ සුභ පැතුම්වලට ස්තූතියි.`,
    },
    wishesSec: {
      eyebrow: "අමුත්තන්ගේ පොත",
      title: "යුවළට සුභ පැතුම්",
      name: "ඔබේ නම",
      msg: "ඔබේ සුභ පැතුම",
      ph: "ඔබේ ජීවිතය නිල් මානෙල් මලක් සේ පිපී යාවා…",
      post: "සුභ පැතුම පළ කරන්න",
      note: "මුල් සුභ පැතුම් තුන ආදර්ශ පමණි.",
      anon: "මිතුරෙක්",
      samples: [
        {
          n: "මාලිනී නැන්දා",
          m: "ඔබේ විවාහ ජීවිතය නිල් මානෙල් මලක් සේ සිනිඳුවත් අලංකාරවත් වේවා.",
        },
        {
          n: "චමින්ද සහ දිලානි",
          m: "ඔබ දෙදෙනාගේ සතුටට අපිත් සතුටුයි. ඔබත් එක්ක නටන්න බලා ඉන්නවා!",
        },
        { n: "සහන්", m: "ජීවිත කාලයටම සිනහවත් ආදරයත් පැතුවා, මචං." },
      ],
    },
    preshootSec: {
      eyebrow: "අපගේ මොහොත",
      title: "ප්‍රී-ෂූට් ඡායාරූප",
      placeholder: "ඔබේ ඡායාරූපය මෙහි",
      hint: "ඡායාරූප බැලීමට ස්වයිප් කරන්න හෝ ස්පර්ශ කරන්න",
      slide: (i, n) => `ඡායාරූපය ${i} / ${n}`,
    },
    photosSec: {
      eyebrow: "මතක",
      title: "ඔබේ ඡායාරූප බෙදාගන්න",
      locked: {
        title: "මංගල දිනයේදී විවෘත වේ",
        body: (d) =>
          `${d} දින ඡායාරූප උඩුගත කිරීම ස්වයංක්‍රීයව විවෘත වන අතර පසුවත් විවෘතව පවතී. එදින සහ ඉන් පසු ගත් ඡායාරූප ඔබට එක් කළ හැක.`,
        in: (d, h) =>
          d > 0 ? `තව දින ${d}කින් විවෘත වේ` : `තව පැය ${h}කින් විවෘත වේ`,
      },
      desc: "මංගල දිනයේ ඡායාරූප ගත්තාද? ඒවා මෙහි එක් කරන්න. විහිළු ඒවා, හදිසියේ ගත් ඒවා, පවුලේ අය සමඟ ඒවා, සියල්ලටම සාදරයෙන් ඉඩ ඇත.",
      name: "ඔබේ නම (අත්‍යවශ්‍ය නොවේ)",
      pick: "ඡායාරූප තෝරන්න",
      busy: (i, n) => `උඩුගත කරමින්… ${i} / ${n}`,
      done: "ස්තූතියි! ඔබේ ඡායාරූප එක් කළා.",
      saved:
        "දැනට ඡායාරූප මෙහි පෙන්වයි. ආරාධනා පත්‍රය Google Drive සමඟ සම්බන්ධ කළ පසු ඒවා සුරැකෙනු ඇත.",
      empty: "තවම ඡායාරූප නැත. මුලින්ම එකතු කරන්නේ ඔබයි.",
      err: "කරුණාකර ඡායාරූප ගොනු පමණක් තෝරන්න.",
      gallery: "අමුත්තන්ගේ ඡායාරූප",
      close: "වසන්න",
    },
    footer: {
      text: "අපගේ කතාවේ කොටසක් වූ ඔබට ස්තූතියි. ඔබත් සමඟ සැමරීමට අපි බලා සිටිමු.",
      small: "නිල් මානෙල් · Nymphaea nouchali · ශ්‍රී ලංකාවේ ජාතික මලයි",
    },
  },
};
