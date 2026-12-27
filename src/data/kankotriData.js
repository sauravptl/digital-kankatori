export const FEB_2027_CALENDAR = {
  monthTitle: 'February 2027',
  weddingCaption: 'Tuesday, February 2, 2027',
  weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  offset: 1,
  totalDays: 28,
  weddingDay: 2,
  days: Array.from({ length: 28 }, (_, index) => {
    const day = index + 1;
    return {
      day,
      label: String(day),
      isWeddingDay: day === 2,
    };
  }),
};

export const KANKOTRI_DATA = {
  title: 'Wedding Invitation',
  invocations: {
    ganesh: '|| Shree Ganeshay Namah ||',
    mhalsha: '|| Jai Mhalsha Devi ||',
    mahadev: '|| Jai Mahadev ||',
    sachidanand: '|| Jai Sachidanand ||',
  },
  couple: {
    bride: 'Drashti',
    groom: 'Dhruvin',
    connector: 'are getting married',
    weddingDate: 'Tuesday, February 2, 2027',
    weddingSubtitle: 'February 2, 2027 • Vyara',
    curtainDate: 'February 2, 2027 • Vyara',
  },
  invitation: {
    greetingPrefix: 'Dear Family & Friends,',
    poem: [
      'These rooms and courtyards, once alive with your morning cheer,',
      'Will now grow quiet as your footsteps part.',
      'Every sweet memory will draw a loving tear—',
      'Stay forever smiling; this home will always wait with open heart.',
    ],
    brideIntro:
      'With the divine blessings of our Kuldevi Mataji, we joyfully invite you to celebrate the wedding of',
    brideParents:
      'Eldest daughter of Mrs. Gayatriben & Mr. Vithoba Vamanrao Sonar, Vyara',
    groomParents:
      'Son of Mrs. Seemaben & Mr. Ghanshyam Kishansheth Soni, Vyara',
    muhuratParagraph:
      'On the auspicious occasion of Vikram Samvat 2083, Posh Vad Ekadashi, Tuesday, February 2, 2027, during the Goraj Muhurat. We warmly invite you and your family to bless the newlyweds and grace this joyous celebration with your presence.',
  },
  calendar: FEB_2027_CALENDAR,
  eventsHeading: 'Wedding Ceremonies',
  eventDays: [
    {
      date: '01-02-2027',
      dayTitle: 'Monday, February 1, 2027',
      tithi: 'Posh Vad Dashami',
      events: [
        {
          id: 'ganesh-sthapana',
          title: 'Ganesh Sthapana & Mandap Muhurat',
          dateLabel: 'Monday, February 1, 2027 • Posh Vad Dashami',
          time: '7:30 AM',
          note: '',
        },
        {
          id: 'haldi',
          title: 'Haldi',
          dateLabel: 'Monday, February 1, 2027 • Posh Vad Dashami',
          time: '11:00 AM',
          note: 'At Residence',
        },
        {
          id: 'sangeet',
          title: 'Sangeet Night',
          dateLabel: 'Monday, February 1, 2027 • Posh Vad Dashami',
          time: '9:00 PM',
          note: '',
        },
      ],
    },
    {
      date: '02-02-2027',
      dayTitle: 'Tuesday, February 2, 2027',
      tithi: 'Posh Vad Ekadashi',
      events: [
        {
          id: 'hast-melap',
          title: 'Hast Melap',
          dateLabel: 'Tuesday, February 2, 2027 • Posh Vad Ekadashi',
          time: '6:15 PM',
          note: '',
        },
        {
          id: 'bhojan',
          title: 'Wedding Dinner',
          dateLabel: 'Tuesday, February 2, 2027 • Posh Vad Ekadashi',
          time: '7:15 PM',
          note: '',
        },
      ],
    },
  ],
  family: {
    nimantrakTitle: 'Hosted By:',
    nimantrak: 'Mr. Vithoba Vamanrao Sonar & Family',
  },
  homeAddress: {
    title: 'Residence',
    lines: ['17, M.B. Park Society,', 'Chikhli Road, Vyara - 394650'],
    full: '17, M.B. Park Society, Chikhli Road, Vyara - 394650',
  },
  venue: {
    title: 'Wedding Venue',
    name: 'Shree Tathastu Residency',
    lines: [
      'Shree Tathastu Residency,',
      'Kanpura, Musa Canal Road,',
      'Opposite Dev Villa, Vyara - 394650',
    ],
    full: 'Shree Tathastu Residency, Kanpura, Musa Canal Road, Opposite Dev Villa, Vyara - 394650',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Shree+Tathastu+Residency+Kanpura+Musa+Canal+Road+Vyara+394650',
  },
  phones: ['9979986637', '9016413814'],
  sections: [
    { id: 'hero', label: 'Home' },
    { id: 'invitation', label: 'Our Invitation' },
    { id: 'save-the-date', label: 'Save the Date' },
    { id: 'events', label: 'Wedding Ceremonies' },
    { id: 'venue', label: 'Venue & RSVP' },
  ],
};
