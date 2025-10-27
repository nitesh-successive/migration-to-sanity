const deviceImages = {
  sanityType: 'deviceImages',
  fields: {
    Text: 'text',
    Title: 'title',
    Theme: 'theme',
    Image_XL: 'imageXL',
    Image_L: 'imageL',
    Image_M: 'imageM',
    Image_S: 'imageS',
    Links: 'links', // relation
    Video_XL: 'videoXL',
    Video_S: 'videoS',
    documentId: 'documentId',
  },
}
const relatedLink = {
  sanityType: 'relatedLink',
  fields: {
    Label: 'label',
    Links: 'links', // relation
    documentId: 'documentId',
  },
}
const news = {
  sanityType: 'news',
  fields: {
    Internal_Name: 'internalName',
    Code: 'code',
    Title: 'title',
    Author: 'author',
    Expiry_Date: 'expiryDate',
    Category: 'category', // relation
    Tags: 'tags', // relation
    Thumbnail: 'thumbnail',
    Slug: 'slug',
    Description: 'description',
    Visibility: 'visibility',
    documentId: 'documentId',
  },
}
const questionAnswer = {
  sanityType: 'questionAnswer',
  fields: {
    Code: 'code',
    Question: 'question',
    Answer: 'answer',
    documentId: 'documentId',
  },
}
const newsList = {
  sanityType: 'newsList',
  fields: {
    Categories: 'categories', // relation
    Pagination_Label: 'paginationLabel',
    Code: 'code',
    Title: 'title',
    Label: 'label',
    documentId: 'documentId',
  },
}
const formField = {
  sanityType: 'formField',
  fields: {
    Label: 'label',
    Placeholder_Label: 'placeholderLabel',
    Error_Description: 'errorDescription',
    Required_Error_Label: 'requiredErrorLabel',
    Max_Length_Error_Label: 'maxLengthErrorLabel',
    Code: 'code',
    Required_Label: 'requiredLabel', // relation with global label
    documentId: 'documentId',
  },
}
const items = {
  sanityType: 'item',
  fields: {
    Label: 'label',
    Code: 'code',
    documentId: 'documentId',
  },
}
const listItems = {
  sanityType: 'listItems',
  fields: {
    Title: 'title',
    Description: 'description',
    Links: 'links', // relation
    Images: 'images',
    Code: 'code',
    documentId: 'documentId',
  },
}
const itemWithImage = {
  sanityType: 'itemWithImage',
  fields: {
    Code: 'code',
    Label: 'label',
    Icon: 'icon',
    documentId: 'documentId',
  },
}
const reservations = {
  sanityType: 'reservations',
  fields: {
    Code: 'code',
    Internal_Name: 'internalName',
    Icon: 'icon',
    Tabs: 'tabs',
    Label: 'label',
    documentId: 'documentId',
  },
}
const richListItem = {
  sanityType: 'richListItem',
  fields: {
    Description: 'description',
    CTA: 'cta', // relation links
    Code: 'code',
    Label: 'label',
    documentId: 'documentId',
  },
}
const section = {
  sanityType: 'section',
  fields: {
    Label: 'label',
    Internal_Name: 'internalName',
    Code: 'code',
    Groups: 'groups', // relation
    documentId: 'documentId',
  },
}

const listSection = {
  sanityType: 'listSection',
  fields: {
    Code: 'code',
    Label: 'label',
    Title: 'title',
    Link: 'link', // relation
    Items: 'listItems',
    documentId: 'documentId',
  },
}

const gotoPassInformation = {
  sanityType: 'gotoPassInformation',
  fields: {
    Brand_Suite: 'brandSuite',
    Links: 'links', // relation
    Code: 'code',
    Background_Image: 'backgroundImage',
    Logo: 'logo',
    Overlay_Image: 'overlayImage',
    Description: 'description',
    documentId: 'documentId',
  },
}

export const migration = {
  logo: deviceImages,
  icon: deviceImages,
  backgroundImage: deviceImages,
  images: deviceImages,
  image: deviceImages,
  overlayImage: deviceImages,
  'device-images': deviceImages,
  thumbnail: deviceImages,
  deviceImages: deviceImages,
  // components
  membershipBenefits: {
    sanityType: 'membershipBenefits',
    fields: {
      ComponentHeading: 'componentHeading',
      MainHeading: 'mainHeading',
      code: 'code',
      internal_name: 'internalName',
      links: 'links',
      documentId: 'documentId',
    },
  },
  gotoPassBenefits: {
    sanityType: 'gotoPassBenefits',
    fields: {
      ComponentHeading: 'componentHeading',
      MainHeading: 'mainHeading',
      FollowUpHeading: 'followUpHeading',
      internal_name: 'internalName',
      code: 'code',
      images: 'images',
      HighlightedText: 'highlightedText',
      documentId: 'documentId',
    },
  },
  gotoPassFeature: {
    sanityType: 'gotoPassFeature',
    fields: {
      internal_name: 'internalName',
      ComponentHeading: 'componentHeading',
      MainHeading: 'mainHeading',
      images: 'images',
      links: 'links',
      HighlightedText: 'highlightedText',
      code: 'code',
      layout: 'layout',
      stepHeading: 'stepHeading',
      documentId: 'documentId',
    },
  },
  // images: {
  //   sanityType: 'images',
  //   fields: {
  //     image: 'image',
  //     title: 'title',
  //     overlayHeading: 'overlayHeading',
  //     overlayContent: 'overlayContent',
  //   },
  // },
  heroBanner: {
    sanityType: 'heroBanner',
    fields: {
      Hero_Banner: 'heroBanner',
      Code: 'code',
      Internal_Name: 'internalName',
      documentId: 'documentId',
    },
  },
  searchByPurpose: {
    sanityType: 'searchByPurpose',
    fields: {
      Component_Heading: 'componentHeading',
      Label: 'label',
      Background_Image: 'backgroundImage',
      Themes: 'themes',
      Code: 'code',
      documentId: 'documentId',
    },
  },
  reservations: reservations,
  'booking-reservation': reservations,
  'company-information': {
    sanityType: 'companyInformation',
    fields: {
      Internal_Name: 'internalName',
      Code: 'code',
      Label: 'label',
      Company_Information: 'companyInformation',
      Icon: 'icon',
      documentId: 'documentId',
    },
  },
  coupon: {
    sanityType: 'coupon',
    fields: {
      Code: 'code',
      Internal_Name: 'internalName',
      Label: 'label',
      Coupon_Title_Label: 'couponTitleLabel',
      Coupon_Description_Label: 'couponDescriptionLabel',
      icon: 'icon',
      Coupon_Image_Label: 'couponImageLabel',
      Coupon_Id_Label: 'couponIdLabel',
      Coupon_Type_Label: 'couponTypeLabel',
      Use_Period_Label: 'usePeriodLabel',
      Coupon_Discount_Details: 'couponDiscountDetails',
      Coupon_Usage_Conditions: 'couponUsageConditions',
      Coupon_Applicable_Conditions: 'couponApplicableConditions',
      Coupon_Code_Label: 'couponCodeLabel',
      CTA: 'cta', // relation links
      Pagination_Label: 'paginationLabel',
      Max_Discount_Label: 'maxDiscountLabel',
      documentId: 'documentId',
    },
  },
  'dynamic-list': {
    sanityType: 'dynamicListSection',
    fields: {
      Internal_Name: 'internalName',
      Code: 'code',
      Label: 'label',
      Title: 'title',
      Link: 'link', // relation
      Background_Image: 'backgroundImage',
      documentId: 'documentId',
    },
  },
  'facility-list': {
    sanityType: 'facilityList',
    fields: {
      Title: 'title',
      Icon: 'icon',
      Gps_Button_Label: 'gpsButtonLabel',
      Narrow_Down_Button_Label: 'narrowDownButtonLabel',
      Search_Button_Label: 'searchButtonLabel',
      Search_Area: 'searchArea',
      Code: 'code',
      Category_Label: 'categoryLabel',
      Prefecture_Label: 'prefectureLabel',
      Purpose_Label: 'purposeLabel',
      View_On_Map_Tab_Label: 'viewOnMapTabLabel',
      Display_In_List_Tab_Label: 'displayInListTabLabel',
      Maps_Tab_Label: 'mapsTabLabel',
      Reset_Button_Label: 'resetButtonLabel',
      Filter_Label_Collapsed: 'filterLabelCollapsed',
      Filter_Label_Expanded: 'filterLabelExpanded',
      Prefecture: 'prefecture', // relation to prefecture
      Maps_Helper_Description: 'mapsHelperDescription',
      Details_CTA_Label: 'detailsCTALabel',
      Reservation_CTA_Label: 'reservationCTALabel',
      documentId: 'documentId',
    },
  },
  searchArea: formField,
  faq: {
    sanityType: 'faqComponent',
    fields: {
      Label: 'label',
      Code: 'code',
      Footer_Helper_Label: 'footerHelperLabel',
      Footer_Secondary_Helper_Label: 'footerSecondaryHelperLabel',
      Categories: 'categories', // relation
      CTA: 'cta', // relation links
      Search_Input_Placeholder_Label: 'searchInputPlaceholderLabel',
      Search_Button_Label: 'searchButtonLabel',
      Icon: 'icon',
      documentId: 'documentId',
    },
  },
  formField: formField,
  formFields: formField,
  'form-field': formField,
  'goto-pass': gotoPassInformation,
  gotoPassInformation: gotoPassInformation,
  help: {
    sanityType: 'helpSection',
    fields: {
      Code: 'code',
      Label: 'label',
      Content: 'content',
      documentId: 'documentId',
    },
  },
  'image-section': {
    sanityType: 'imageSection',
    fields: {
      Internal_Name: 'internalName',
      Code: 'code',
      Label: 'label',
      Title: 'title',
      Background_Image: 'backgroundImage',
      Images: 'images',
      Link: 'link', // relation
      Emphasized_Text: 'emphasizedText',
      Secondary_Label: 'secondaryLabel',
      documentId: 'documentId',
    },
  },
  itemWithImage: itemWithImage,
  'item-with-image': itemWithImage,
  items: items,
  item: items,
  tabs: items,
  listItems: listItems,
  'list-items2': listItems,
  'list-of-benefit': {
    sanityType: 'listOfBenefit',
    fields: {
      Title: 'title',
      Label: 'label',
      Stages: 'stages', // relation
      Internal_Name: 'internalName',
      Code: 'code',
      Secondary_Label: 'secondaryLabel',
      Emphasized_Text: 'emphasizedText',
      Secondary_Description: 'secondaryDescription',
      Supplementary_Information: 'supplementaryInformation',
      Image: 'image',
      Terms_And_Condition: 'termsAndCondition',
      documentId: 'documentId',
    },
  },
  listSection: listSection,
  'list-section': listSection,
  newsList: newsList,
  'membership-withdrawal': {
    sanityType: 'membershipWithdrawal',
    fields: {
      Internal_Name: 'internalName',
      Code: 'code',
      Label: 'label',
      Description: 'description',
      Other_Content: 'otherContent',
      Secondary_Label: 'secondaryLabel',
      Secondary_Description: 'secondaryDescription',
      Reason_For_Withdrawal_Label: 'reasonForWithdrawalLabel',
      Reasons_For_Withdrawal: 'reasonsForWithdrawal',
      CTA: 'cta', // relation links
      Confirmation_Checkbox_Label: 'confirmationCheckboxLabel',
      Reason_For_Withdrawal_Error_Label: 'reasonForWithdrawalErrorLabel',
      Confirmation_Checkbox_Error_Label: 'confirmationCheckboxErrorLabel',
      Reason_For_Withdrawal_Required_Label: 'reasonForWithdrawalRequiredLabel',
      documentId: 'documentId',
    },
  },
  otherContent: formField,
  reasonsForWithdrawal: items,
  modal: {
    sanityType: 'modal',
    fields: {
      Title: 'title',
      Description: 'description',
      Content_Headiing: 'contentHeading',
      Close_Button_Text: 'closeButtonText',
      Close_Button_Icon: 'closeButtonIcon',
      Internal_Name: 'internalName',
      Code: 'code',
      Confirm_Button_Text: 'confirmButtonText',
      documentId: 'documentId',
    },
  },
  'news-summary-section': {
    sanityType: 'newsSummarySection',
    fields: {
      Internal_Name: 'internalName',
      Code: 'code',
      Title: 'title',
      Label: 'label',
      List: 'list', // relation to news
      Link: 'link', // relation
      documentId: 'documentId',
    },
  },
  'pagination-cta': {
    sanityType: 'paginationCTA',
    fields: {
      Pagination_Label_1: 'paginationLabel1',
      Pagination_Label_2: 'paginationLabel2',
      Link: 'link', // relation
      Code: 'code',
      documentId: 'documentId',
    },
  },
  'point-exchange': {
    sanityType: 'pointExchange',
    fields: {
      Code: 'code',
      Internal_Name: 'internalName',
      Label: 'label',
      GTP_Logo: 'gtpLogo',
      JAL_Logo: 'jalLogo',
      Description: 'description',
      Helping_Text: 'helpingText',
      InputFields: 'inputFields', // repeatable component
      Labels: 'labels', // relation to globalLabel
      Please_Confirm_Label: 'pleaseConfirmLabel',
      Confirmation_Checkbox_Label: 'confirmationCheckboxLabel',
      CTA: 'cta', // relation links
      JMB_Guidelines: 'jmbGuidelines',
      Secondary_Description: 'secondaryDescription',
      documentId: 'documentId',
    },
  },
  confirmationCheckboxLabel: items,
  inputFields: formField,
  'point-service': {
    sanityType: 'pointService',
    fields: {
      Title: 'title',
      Label: 'label',
      Internal_Name: 'internalName',
      Sections: 'sections', // repeatable component
      Links: 'links', // relation
      Code: 'code',
      documentId: 'documentId',
    },
  },
  point: {
    sanityType: 'point',
    fields: {
      Internal_Name: 'internalName',
      Code: 'code',
      Label: 'label',
      Pagination_Label: 'paginationLabel',
      Tabs: 'tabs', // relation
      Icon: 'icon',
      documentId: 'documentId',
    },
  },
  'privacy-policy': {
    sanityType: 'privacyPolicies',
    fields: {
      Links: 'links', // relation
      Content: 'content',
      documentId: 'documentId',
    },
  },
  'profile-section': {
    sanityType: 'profileSection',
    fields: {
      Label: 'label',
      Postal_Code_Helper_Text: 'postalCodeHelperText',
      Code: 'code',
      Internal_Name: 'internalName',
      Cancel_Button_Label: 'cancelButtonLabel',
      Change_Button_Label: 'changeButtonLabel',
      Postal_Code_Button_Label: 'postalCodeButtonLabel',
      Icon: 'icon',
      Form_Fields: 'formFields',
      Gender: 'gender',
      Request_For_Delivery: 'requestForDelivery',
      Link: 'link', // relation
      Update_Button_Label: 'updateButtonLabel',
      SNS: 'sns',
      documentId: 'documentId',
    },
  },
  gender: items,
  requestForDelivery: items,
  sns: itemWithImage,
  qr: {
    sanityType: 'qr',
    fields: {
      Code: 'code',
      Internal_Name: 'internalName',
      Label: 'label',
      Generate_Button_Label: 'generateButtonLabel',
      Clear_Button_Label: 'clearButtonLabel',
      Print_Button_Label: 'printButtonLabel',
      Form_Field: 'formField',
      Logo: 'logo',
      documentId: 'documentId',
    },
  },
  questionAnswer: questionAnswer,
  companyInformation: questionAnswer,
  relatedLink: relatedLink,
  brandSuite: relatedLink,
  reservation: {
    sanityType: 'reservationDetails',
    fields: {
      Code: 'code',
      Internal_Name: 'internalName',
      Labels: 'labels', // relation
      Links: 'links', // relation
      documentId: 'documentId',
    },
  },
  richListItem: richListItem,
  richListItems: richListItem,
  'rich-list-item': richListItem,
  content: richListItem,
  'rich-list-section': {
    sanityType: 'richListSection',
    fields: {
      Code: 'code',
      Label: 'label',
      Items: 'richListItems', // updated the key from existing "items" to "richListItems"
      CTA: 'cta', // relation
      documentId: 'documentId',
    },
  },
  section: section,
  sections: section,
  termsAndCondition: {
    sanityType: 'termsAndCondition',
    fields: {
      Label: 'label',
      Description: 'description',
      documentId: 'documentId',
    },
  },
  'tab-content': {
    sanityType: 'cardContent',
    fields: {
      Heading: 'heading',
      SubHeading: 'subHeading',
      Global_Labels: 'globalLabels', // relation
      Internal_Name: 'internalName',
      Code: 'code',
      Link: 'link', // relation
      Icon: 'icon',
      documentId: 'documentId',
    },
  },
  'update-mobile-modal': {
    sanityType: 'updateMobileModal',
    fields: {
      Title: 'title',
      Code: 'code',
      Primary_Description: 'primaryDescription',
      Links: 'links', // relation
      Icon: 'icon',
      Update_Available_Label: 'updateAvailableLabel',
      Not_Now_Label: 'notNowLabel',
      IsForcedUpdate: 'isForcedUpdate',
      Secondary_Description: 'secondaryDescription',
      Update_Now_Label: 'updateNowLabel',
      IsDisabled: 'isDisabled',
      documentId: 'documentId',
    },
  },
  pointHistoryCategory: {
    sanityType: 'pointHistoryCategory',
    fields: {
      internal_name: 'internalName',
      display_name: 'displayName',
      code: 'code',
      icon: 'icon',
      Colour: 'colour',
      documentId: 'documentId',
    },
  },
  pointHistory: {
    sanityType: 'pointHistory',
    fields: {
      MainHeading: 'mainHeading',
      description: 'description',
      documentId: 'documentId',
    },
  },
  program: {
    sanityType: 'program',
    fields: {
      ComponentHeading: 'componentHeading',
      MainHeading: 'mainHeading',
      internal_name: 'internalName',
      code: 'code',
      image: 'images',
      documentId: 'documentId',
    },
  },
  service: {
    sanityType: 'service',
    fields: {
      display_name: 'displayName',
      url: 'url',
      internal_name: 'internalName',
      code: 'code',
      open_in_new_window: 'openInNewWindow',
      isBold: 'isBold',
      type: 'type',
      documentId: 'documentId',
    },
  },
  metaSocial: {
    sanityType: 'metaSocial',
    fields: {
      socialNetwork: 'socialNetwork',
      title: 'title',
      description: 'description',
      image: 'image',
      documentId: 'documentId',
    },
  },
  seo: {
    sanityType: 'seo',
    fields: {
      metaTitle: 'metaTitle',
      metaDescription: 'metaDescription',
      metaImage: 'metaImage',
      metaSocial: 'metaSocial',
      keywords: 'keywords',
      metaRobots: 'metaRobots',
      structuredData: 'structuredData',
      metaViewport: 'metaViewport',
      canonicalURL: 'canonicalURL',
      documentId: 'documentId',
    },
  },
  //////////
  ////////

  ///collection
  'bonus-categories': {
    sanityType: 'bonusCategory', // Sanity schema type
    fields: {
      Internal_Name: 'internalName',
      Code: 'code',
      Label: 'label',
      Stage: 'stage', // can add relations later
      Benefit_Detail: 'bonusDetail', // can add relations later
      documentId: 'documentId',
    },
  },
  stages: {
    sanityType: 'stage',
    fields: {
      Label: 'label',
      Description: 'description',
      Title: 'title',
      Secondary_Description: 'secondaryDescription',
      Return_Rate: 'returnRate',
      Code: 'code',
      Logo: 'logo',
      documentId: 'documentId',
      Benefit_Category: 'benefitCategory', // relation
    },
  },
  'bonus-details': {
    sanityType: 'bonusDetail',
    fields: {
      Description: 'description',
      Emphasized_Text: 'emphasizedText',
      Internal_Name: 'internalName',
      Code: 'code',
      Icon: 'deviceImages', // changed from 'icon' to 'deviceImages'
      documentId: 'documentId',
      Benefit_Category: 'benefitCategory', // relation
    },
  },
  categories: {
    sanityType: 'category',
    fields: {
      Label: 'label',
      Internal_Name: 'internalName',
      Code: 'code',
      Color: 'color',
      Icon: 'icon',
      documentId: 'documentId',
    },
  },
  facilities: {
    sanityType: 'facility',
    fields: {
      Facility_ID: 'facilityId',
      Name: 'name',
      Image_Name: 'imageName',
      Alt_text: 'altText',
      URL: 'url',
      Category: 'category',
      Address: 'address',
      Prefecture: 'prefecture',
      Theme: 'theme',
      Latitude: 'latitude',
      Longitude: 'longitude',
      Prefecture_Code: 'prefectureCode',
      Brand: 'brand',
      Tripla_Code: 'triplaCode',
      documentId: 'documentId',
    },
  },
  faqs: {
    sanityType: 'faq',
    fields: {
      Internal_Name: 'internalName',
      Code: 'code',
      Category: 'category', // relation
      Question: 'question',
      Answer: 'answer',
      documentId: 'documentId',
    },
  },
  'front-desk-facilities': {
    sanityType: 'frontDeskFacility',
    fields: {
      Property_Name: 'propertyName',
      Property_ID: 'propertyId',
      documentId: 'documentId',
    },
  },
  globals: {
    sanityType: 'globalLabel',
    fields: {
      Content: 'content',
      Label: 'label',
      documentId: 'documentId',
    },
  },
  groups: {
    sanityType: 'group',
    fields: {
      Label: 'label',
      Internal_Name: 'internalName',
      Code: 'code',
      Services: 'services', // relation
      documentId: 'documentId',
    },
  },
  links: {
    sanityType: 'link',
    fields: {
      Internal_Name: 'internalName',
      Label: 'label',
      Code: 'code',
      External_Url: 'externalUrl',
      Open_In_New_Window: 'openInNewWindow',
      Icon: 'icon',
      Page: 'page', // relation
      Type: 'type',
      Button_Varient: 'buttonVariant',
      Bold: 'bold',
      service_groups: 'serviceGroups', // relation
      documentId: 'documentId',
    },
  },
  'navigation-items': {
    sanityType: 'navigationItem',
    fields: {
      Internal_Name: 'internalName',
      Label: 'label',
      Code: 'code',
      Standalone_Link: 'standaloneLink', // relation
      Navigation_Links: 'navigationLinks', // relation
      Navigation_Items: 'navigationItems', // relation
      Navigations: 'navigations', // relation
      documentId: 'documentId',
    },
  },
  navigations: {
    sanityType: 'navigation',
    fields: {
      Internal_Name: 'internalName',
      Label: 'label',
      Code: 'code',
      Brand_Suite: 'brandSuite',
      Privacy_Policy: 'privacyPolicy',
      Logo: 'logo',
      Navigation_Items: 'navigationItems', // relation
      documentId: 'documentId',
    },
  },
  news: news,
  list: newsList,
  pages: {
    sanityType: 'page',
    fields: {
      Internal_Name: 'internalName',
      Label: 'label',
      Code: 'code',
      Slug: 'slug',
      BreadcrumbLabel: 'breadcrumbLabel',
      Body: 'body',
      Breadcrumbs: 'breadcrumbs', // relation
      seo: 'seo',
      Exclude_From_Sitemap: 'excludeFromSitemap',
      documentId: 'documentId',
    },
  },
  prefectures: {
    sanityType: 'prefecture',
    fields: {
      Name: 'name',
      Code: 'code',
      Latitude: 'latitude',
      Longitude: 'longitude',
      Zoom_Level: 'zoomLevel',
      documentId: 'documentId',
    },
  },
  'private-navigations': {
    sanityType: 'privateNavigation',
    fields: {
      Navigation_Items: 'navigationItems',
      Internal_Name: 'internalName',
      Label: 'label',
      Code: 'code',
      Brand_Suite: 'brandSuite',
      Privacy_Policy: 'privacyPolicy',
      Logo: 'logo',
      documentId: 'documentId',
    },
  },
  promotions: {
    sanityType: 'promotion',
    fields: {
      Title: 'title',
      Code: 'code',
      Internal_Name: 'internalName',
      Description: 'description',
      Start_Date: 'startDate',
      End_Date: 'endDate',
      Icon: 'icon',
      documentId: 'documentId',
    },
  },
  'pt-history-categories': {
    sanityType: 'ptHistoryCategory',
    fields: {
      Internal_Name: 'internalName',
      Label: 'label',
      Code: 'code',
      Secondary_Label: 'secondaryLabel',
      Secondary_Description: 'secondaryDescription',
      Description: 'description',
      Categories: 'categories', // relation
      documentId: 'documentId',
    },
  },
  tags: {
    sanityType: 'tag',
    fields: {
      Internal_Name: 'internalName',
      Code: 'code',
      Label: 'label',
      Color: 'color',
      documentId: 'documentId',
    },
  },
  // Add other collections here
}

export const COLLECTION_ORDER = [
  // 'stages',
  // 'bonus-categories',
  // 'bonus-details',
  // 'categories',
  // "facilities",
  // 'faqs',
  // 'front-desk-facilities',
  // 'globals',
  // 'groups',
  // 'links',
  // 'navigation-items',
  // 'navigations',
  // 'news',
  'pages',
  // 'prefectures',
  // 'private-navigations',
  // 'promotions',
  // 'pt-history-categories',
  // 'tags',
  // add more collection names here in desired order
]

export const relationSanitySchemaMap = {
  benefitCategory: 'bonusCategory',
  bonusDetail: 'bonusDetail',
  stage: 'stage',
  stages: 'stage',
  links: 'link',
  link: 'link',
  cta: 'link',
  services: 'link',
  standaloneLink: 'link',
  navigationLinks: 'link',
  navigationItems: 'navigationItem',
  navigations: 'navigation',
  tags: 'tag',
  category: 'category',
  categories: 'category',
  globals: 'globalLabel',
  labels: 'globalLabel',
  requiredLabel: 'globalLabel',
  globalLabels: 'globalLabel',
  groups: 'group',
  serviceGroups: 'group',
  list: 'news',
  pages: 'page',
  page: 'page',
  breadcrumbs: 'page',
  prefecture: 'prefecture',
  prefectures: 'prefecture',
  tabs: 'ptHistoryCategory',
}
