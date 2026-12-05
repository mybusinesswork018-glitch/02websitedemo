export type Language = 'en' | 'gu' | 'hi';

export interface LanguageOption {
  code: Language;
  nativeLabel: string;
  englishLabel: string;
  shortCode: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', nativeLabel: 'English', englishLabel: 'English', shortCode: 'EN' },
  { code: 'gu', nativeLabel: 'ગુજરાતી', englishLabel: 'Gujarati', shortCode: 'GU' },
  { code: 'hi', nativeLabel: 'हिन्दी', englishLabel: 'Hindi', shortCode: 'HI' },
];

export interface TranslationDictionary {
  meta: {
    pageTitle: string;
  };
  nav: {
    about: string;
    menu: string;
    showcase: string;
    gallery: string;
    contact: string;
    reserveTable: string;
    reserveYourTable: string;
    callLabel: string;
    languageLabel: string;
    openMenuAria: string;
    closeMenuAria: string;
  };
  hero: {
    headline: string;
    subheading: string;
    exploreMenu: string;
    reserveTable: string;
    locationLabel: string;
    hoursLabel: string;
    hoursValue: string;
    priceRangeValue: string;
    reviewsWord: string;
    directions: string;
    scrollPrompt: string;
    googleRatingLabel: string;
    googleProfileBtn: string;
    starsText: string;
    googleReviewsText: string;
    diningRangeLabel: string;
    openingHoursLabel: string;
    reservationsDeskLabel: string;
    slideAriaPrefix: string;
  };
  about: {
    eyebrow: string;
    headline: string;
    paragraph1Before: string;
    paragraph1Middle: string;
    paragraph1After: string;
    paragraph2Before: string;
    paragraph2After: string;
    pillars: Array<{
      index: string;
      title: string;
      text: string;
    }>;
    leftCaptionKicker: string;
    leftCaptionTitle: string;
    rightCaptionKicker: string;
    rightCaptionTitle: string;
  };
  showcase: {
    eyebrow: string;
    headline: string;
    note: string;
    inquireAt: string;
    cards: Array<{
      kicker: string;
      title: string;
      description: string;
    }>;
    bannerHours: string;
    bannerTitle: string;
    bannerDescription: string;
  };
  menu: {
    eyebrow: string;
    headline: string;
    subtitleBefore: string;
    subtitleMiddle: string;
    customizeBtn: string;
    callBtn: string;
    pendingTitle: string;
    pendingBodyBefore: string;
    pendingBodyMiddle: string;
    pendingBodyAfter: string;
    editableSlotsLabel: string;
    allSectionsTab: string;
    searchPlaceholder: string;
    searchAria: string;
    emptyTitle: string;
    emptyBody: string;
    resetFilter: string;
    entryPrefix: string;
    menuSlotBadge: string;
    defaultCategoryLabels: Record<string, { label: string; subtitle: string }>;
    defaultItemDefaults: {
      namePrefix: string;
      nameSuffix: string;
      description: string;
      price: string;
      note: string;
    };
    modal: {
      title: string;
      subtitle: string;
      closeAria: string;
      categoryLabelsHeading: string;
      dishEntriesHeading: string;
      addDishSlot: string;
      dishNameLabel: string;
      priceLabel: string;
      categoryLabel: string;
      descriptionLabel: string;
      resetTemplate: string;
      done: string;
      customDishSuffix: string;
      customDishDesc: string;
      customNote: string;
    };
  };
  gallery: {
    eyebrow: string;
    headline: string;
    subtitleBefore: string;
    subtitleAfter: string;
    filters: {
      all: string;
      interior: string;
      experience: string;
      food: string;
      tableSettings: string;
      ambience: string;
    };
    items: Record<
      string,
      {
        title: string;
        caption: string;
      }
    >;
    closeLightboxAria: string;
    prevAria: string;
    nextAria: string;
    prevShort: string;
    nextShort: string;
  };
  reviews: {
    eyebrow: string;
    googleReviewsCount: string;
    summaryBefore: string;
    summaryAfter: string;
    visitMapsBtn: string;
    visitBusinessProfileBtn: string;
    standingEyebrow: string;
    standingHeadline: string;
    facts: Array<{
      index: string;
      label: string;
      value: string;
      detail: string;
    }>;
  };
  reservation: {
    eyebrow: string;
    headline: string;
    introBefore: string;
    introMiddle: string;
    introAfter: string;
    noticeTitle: string;
    noticeBody: string;
    directDeskLabel: string;
    callBtn: string;
    whatsappDeskBtn: string;
    whatsappGeneralMessage: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      dateLabel: string;
      timeLabel: string;
      guestsLabel: string;
      requestsLabel: string;
      requestsPlaceholder: string;
      submitBtn: string;
      requiresConfirmationNote: string;
      guestOptions: string[];
      errorName: string;
      errorPhone: string;
      errorDate: string;
    };
    submitted: {
      statusLabel: string;
      thankYouPrefix: string;
      disclaimerBefore: string;
      disclaimerStrong: string;
      disclaimerAfter: string;
      mobileLabel: string;
      guestsLabel: string;
      dateLabel: string;
      timeLabel: string;
      requestsLabel: string;
      sendWhatsappBtn: string;
      callBtn: string;
      editBtn: string;
      whatsappHeader: string;
      whatsappIntro: string;
      whatsappFooter: string;
    };
  };
  contact: {
    eyebrow: string;
    addressLabel: string;
    contactLabel: string;
    hoursLabel: string;
    hoursValue: string;
    getDirections: string;
    clickToCall: string;
    whatsapp: string;
    instagram: string;
    openMaps: string;
    loadingMap: string;
    whatsappTouchMessage: string;
  };
  footer: {
    navigationHeading: string;
    hoursConnectHeading: string;
    googleMapsLink: string;
    googleProfileLink: string;
    rightsReserved: string;
    locationLine: string;
  };
}
