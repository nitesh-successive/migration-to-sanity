import qs from 'qs'

const pagePopulate = {
  Body: {
    on: {
      'page-body.image-section': {
        populate: {Background_Image: {populate: '*'}, Images: {populate: '*'}},
      },
      'page-body.goto-pass': {
        populate: {
          Brand_Suite: {populate: '*'},
          Background_Image: {populate: '*'},
          Logo: {populate: '*'},
          Overlay_Image: {populate: '*'},
        },
      },
      'page-body.news-summary-section': {populate: '*'},
      'page-body.modal': {populate: {Close_Button_Icon: {populate: '*'}}},
      'page-body.device-images': {populate: '*'},
      'page-body.dynamic-list': {populate: {Background_Image: {populate: '*'}}},
      'page-body.list-items2': {populate: {Image: {populate: '*'}, Links: {populate: '*'}}},
      'page-body.help': {populate: '*'},
      'page-body.list-section': {populate: '*'},
      'page-body.point-service': {populate: '*'},
      'page-body.privacy-policy': {populate: '*'},
      'page-body.list-of-benefit': {
        populate: {Image: {populate: '*'}, Terms_And_Condition: {populate: '*'}},
      },
      'page-body.tab-content': {
        populate: {Icon: {populate: '*'}, Global_Labels: {populate: '*'}, Link: {populate: '*'}},
      },
      'page-body.point': {populate: {Icon: {populate: '*'}, Tabs: {populate: '*'}}},
      'page-body.company-information': {populate: '*'},
      'page-body.list': {populate: '*'},
      'page-body.faq': {populate: '*'},
      'page-body.pagination-cta': {populate: '*'},
      'page-body.form-field': {populate: '*'},
      'page-body.membership-withdrawal': {populate: '*'},
      'page-body.profile-section': {populate: '*'},
      'page-body.item': {populate: '*'},
      'page-body.coupon': {populate: '*'},
      'page-body.booking-reservation': {populate: '*'},
      'page-body.reservation': {populate: '*'},
      'page-body.point-exchange': {populate: '*'},
      'page-body.rich-list-section': {populate: '*'},
      'page-body.qr': {populate: '*'},
      'page-body.facility-list': {populate: '*'},
      'page-body.item-with-image': {populate: '*'},
      'page-body.update-mobile-modal': {populate: '*'},
      'page-body.rich-list-item': {populate: '*'},
      'shared.seo': {populate: '*'},
    },
  },
  Breadcrumbs: true,
}

const bonusCategoryPopulate = {
  Stage: true,
  Benefit_Detail: true,
}

const stagePopulate = {
  Logo: {populate: '*'},
  Benefit_Category: true,
}
const bonusDetailsPopulate = {
  Benefit_Category: true,
  Icon: {populate: '*'},
}
const faqPopulate = {
  Category: true,
}
const groupsPopulate = {
  Services: true,
}
const linkPopulate = {
  Page: true,
  service_groups: true,
  Icon: {populate: '*'},
}
const navItemPopulate = {
  Standalone_Link: true,
  Navigation_Links: true,
  Navigation_Items: true,
  Navigations: true,
}
const navPopulate = {
  Navigation_Items: true,
  Logo: {populate: '*'},
}
const newsPopulate = {
  Category: true,
  Tags: true,
  Thumbnail: {populate: '*'},
}
const newsListPopulate = {
  Categories: true,
}

const populateMap = {
  'bonus-categories': {
    ...bonusCategoryPopulate,
    localizations: {
      populate: bonusCategoryPopulate,
    },
  },
  stages: {
    ...stagePopulate,
    localizations: {
      populate: stagePopulate,
    },
  },
  'bonus-details': {
    ...bonusDetailsPopulate,
    localizations: {
      populate: bonusDetailsPopulate,
    },
  },
  categories: {
    Icon: {populate: '*'},
    localizations: true,
  },
  facilities: {
    populate: '*',
    localizations: true,
  },
  faqs: {
    ...faqPopulate,
    localizations: {
      populate: faqPopulate,
    },
  },
  'front-desk-facilities': {
    populate: '*',
    localizations: true,
  },
  globals: {
    populate: '*',
    localizations: true,
  },
  groups: {
    ...groupsPopulate,
    localizations: {
      populate: groupsPopulate,
    },
  },
  links: {
    ...linkPopulate,
    localizations: {
      populate: linkPopulate,
    },
  },
  'navigation-items': {
    ...navItemPopulate,
    localizations: {
      populate: navItemPopulate,
    },
  },
  navigations: {
    ...navPopulate,
    localizations: {
      populate: navPopulate,
    },
  },
  news: {
    ...newsPopulate,
    localizations: {
      populate: newsPopulate,
    },
  },
  list: {
    ...newsListPopulate,
    localizations: {
      populate: newsListPopulate,
    },
  },
  pages: {
    ...pagePopulate,
    localizations: {
      populate: pagePopulate,
    },
  },
  prefectures: {
    populate: '*',
    localizations: true,
  },
  'private-navigations': {
    Logo: {populate: '*'},
    localizations: true,
  },
  promotions: {
    Icon: {populate: '*'},
    localizations: true,
  },
  'pt-history-categories': {
    ...newsListPopulate,
    localizations: {
      populate: newsListPopulate,
    },
  },
  tags: {
    populate: '*',
    localizations: true,
  },
}

export const getCollectionQuery = (collectionName) => {
  return qs.stringify(
    {
      locale: 'ja-JP',
      // filters: {documentId: {$eq: 't5xf11brxeoyejj406xzxbiu'}},
      // filters: {documentId: {$eq: 'gmzwwjxe1fnbmyfanmwlhr6i'}},
      status: 'preview',
      populate: populateMap[collectionName] || {localizations: true},
      pagination: {start: 0, limit: 500},
    },
    {
      encodeValuesOnly: true,
    },
  )
}
