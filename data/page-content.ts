export interface PageDefinition {
  name: string;
  fields: Record<string, string>;
}

export const pageDefinitions: Record<string, PageDefinition> = {
  "home": {
    "name": "Homepage",
    "fields": {
      "searchTitle": "CHITHRIKA DIGITAL STUDIO | Life in Frames.",
      "searchDescription": "Premium photography studio serving Wanaparthy, Telangana and surrounding areas: weddings, pre-wedding, events, baby and newborn, maternity and family portraits, plus passport photos, printing, framing and albums.",
      "heading": "Your story,",
      "accent": "beautifully remembered.",
      "intro": "Weddings, families and milestones, captured with care."
    }
  },
  "services": {
    "name": "Life in Frames",
    "fields": {
      "searchTitle": "Life in Frames.",
      "searchDescription": "Explore wedding, pre-wedding, engagement, event, family and portrait photography from Chithrika Digital Studio.",
      "heading": "Life in Frames.",
      "intro": "Browse our photography by service, from weddings and family milestones to portraits and studio work."
    }
  },
  "weddings": {
    "name": "Weddings",
    "fields": {
      "searchTitle": "Wedding Photography & Cinematography in Wanaparthy",
      "searchDescription": "Wedding photography and cinematography for Telangana weddings: traditional ceremonies, candid family moments and cinematic storytelling, from Chithrika Digital Studio in Wanaparthy.",
      "heading": "The wedding,",
      "accent": "as it was felt.",
      "galleryTitle": "A wedding, in fragments.",
      "galleryIntro": "Photographs, set in ceremony order: the gathering, the vows, the family and the moments that linger after.",
      "enquiryTitle": "Tell us about your wedding.",
      "enquiryBody": "Share your dates, traditions and what matters most. We will take it from there."
    }
  },
  "pre-wedding": {
    "name": "Pre-Wedding",
    "fields": {
      "searchTitle": "Pre-Wedding Photography in Wanaparthy",
      "searchDescription": "Romantic pre-wedding photography in natural light and heritage locations by Chithrika Digital Studio in Wanaparthy, Telangana.",
      "heading": "Before the day,",
      "accent": "there is this.",
      "intro": "A quiet chapter just for the two of you. Unhurried, natural and made in the light you love.",
      "galleryTitle": "Before the day, together.",
      "galleryIntro": "A changing set of portraits from the places, clothes and small moments that feel like you.",
      "enquiryTitle": "Let's plan your session.",
      "enquiryBody": "Tell us a little about the two of you and the kind of light you love."
    }
  },
  "engagement": {
    "name": "Engagement",
    "fields": {
      "searchTitle": "Engagement Photography in Wanaparthy",
      "searchDescription": "Thoughtful engagement portraits for South Indian couples, photographed in Wanaparthy and across Telangana.",
      "heading": "Before forever,",
      "accent": "just us.",
      "intro": "A portrait session for this particular season: the excitement, the ease between you and the small details you will want to remember. Choose traditional dress, contemporary styling or a little of both.",
      "galleryTitle": "Keep this season close.",
      "galleryIntro": "A small collection of portraits shaped around the two of you, with a little direction and plenty of room to be yourselves.",
      "enquiryTitle": "Make this season a story.",
      "enquiryBody": "Tell us your date, where you would like to be photographed and how you want the session to feel."
    }
  },
  "events": {
    "name": "Events & Celebrations",
    "fields": {
      "searchTitle": "South Indian Ceremony & Event Photography in Wanaparthy",
      "searchDescription": "South Indian half-saree ceremonies and family functions photographed with care by Chithrika Digital Studio in Wanaparthy, Telangana.",
      "heading": "A day in silk,",
      "accent": "remembered.",
      "intro": "Half-saree ceremonies, milestones and family celebrations photographed with attention to the person and traditions at their heart.",
      "galleryTitle": "A milestone, held in color.",
      "galleryIntro": "Portraits that keep the celebration, the person at its heart and the family around them in view.",
      "enquiryTitle": "Planning a celebration?",
      "enquiryBody": "Tell us the occasion, the date and the place. We'll confirm availability and what the day needs."
    }
  },
  "baby-newborn": {
    "name": "Baby & Milestones",
    "fields": {
      "searchTitle": "Baby, Birthday & Milestone Photography in Wanaparthy",
      "searchDescription": "Outdoor baby, birthday and family milestone photography in natural light by Chithrika Digital Studio in Wanaparthy, Telangana.",
      "heading": "Little days,",
      "accent": "big memories.",
      "intro": "Outdoor portraits for birthdays and growing-up milestones, with time for movement, play and the people your child loves.",
      "galleryTitle": "Every new thing is a story.",
      "galleryIntro": "Portraits of the faces, first steps and family play that make this age yours.",
      "enquiryTitle": "Celebrate this age.",
      "enquiryBody": "Tell us your child’s age, the occasion and the kind of outdoor setting you have in mind."
    }
  },
  "maternity-family": {
    "name": "Maternity & Family",
    "fields": {
      "searchTitle": "Maternity & Family Photography in Wanaparthy",
      "searchDescription": "Natural-light maternity and family portraits by Chithrika Digital Studio in Wanaparthy, Telangana. Honest light, gentle direction and honest tones.",
      "heading": "A season of",
      "accent": "becoming.",
      "intro": "Maternity and family portraits with gentle direction, natural light and room to be together.",
      "galleryTitle": "A little life, already loved.",
      "galleryIntro": "Portraits from a quiet chapter before the family grows.",
      "enquiryTitle": "Let's make your portraits.",
      "enquiryBody": "Tell us who will be in the frame and what the occasion is."
    }
  },
  "solo-portraits": {
    "name": "Solo Portraits",
    "fields": {
      "searchTitle": "Solo & Individual Portrait Photography in Wanaparthy",
      "searchDescription": "Individual portrait sessions in Wanaparthy, from South Indian half-saree celebrations and milestones to personal portraits.",
      "heading": "A frame that",
      "accent": "feels like you.",
      "intro": "For a half-saree celebration, birthday, graduation, new chapter or simply for yourself. We build the session around your personality, your clothes and the kind of portrait you want to keep.",
      "galleryTitle": "A portrait with presence.",
      "galleryIntro": "Traditional styling, a favorite outfit or a personal milestone—photographed with room to feel like yourself.",
      "enquiryTitle": "Let's make a portrait of you.",
      "enquiryBody": "Share the occasion, your preferred style and any date or location you have in mind."
    }
  },
  "studio-services": {
    "name": "Studio Services",
    "fields": {
      "searchTitle": "Photo Studio Services in Wanaparthy | Prints, Scanning, Framing & Albums",
      "searchDescription": "In-studio services from Chithrika Digital Studio in Wanaparthy: passport and ID photographs, prints and enlargements, scanning, photocopying, retouching, lamination, framing and albums.",
      "heading": "Made to be",
      "accent": "held.",
      "intro": "Everyday studio services, from identity photographs and prints to scanning, retouching, lamination, frames and albums.",
      "galleryTitle": "Photographs made to keep.",
      "galleryIntro": "Explore portraits selected as examples for printed photographs, frames and albums.",
      "enquiryTitle": "Tell us what you need.",
      "enquiryBody": "Passport photos, printing, scanning, retouching, lamination, frames or albums. Send an enquiry and the studio will confirm availability and details."
    }
  },
  "about": {
    "name": "About",
    "fields": {
      "searchTitle": "About the Studio",
      "searchDescription": "Chithrika Digital Studio is a full-service photography studio in Wanaparthy, Telangana, built on patience, honesty and photographs made to be kept.",
      "heading": "Life,",
      "accent": "held in frames.",
      "intro": "We believe a photograph is how a life is held onto. Our work is to make that photograph beautiful, true and built to last.",
      "enquiryTitle": "Let's talk about your story.",
      "enquiryBody": "Tell us what you are planning and we will take it from there.",
      "owner": "Vamsi Krishna",
      "biography": "Based in Wanaparthy, Vamsi photographs weddings, portraits, family sessions and milestone celebrations. He looks for the honest gestures between posed moments, works with natural light and gentle direction, and helps families turn their favorite frames into prints and albums to keep."
    }
  },
  "contact": {
    "name": "Contact",
    "fields": {
      "searchTitle": "Contact & Book a Session",
      "searchDescription": "Enquire about wedding, pre-wedding, event, baby, maternity and family photography, or studio services, with Chithrika Digital Studio in Wanaparthy, Telangana.",
      "heading": "Let’s begin",
      "accent": "the conversation.",
      "intro": "Tell us about the occasion, the date and what you have in mind."
    }
  }
};
