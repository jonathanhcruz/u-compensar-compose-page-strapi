import type { Schema, Struct } from '@strapi/strapi';

export interface GeneralCommunity extends Struct.ComponentSchema {
  collectionName: 'components_general_communities';
  info: {
    displayName: 'community';
    icon: 'apps';
  };
  attributes: {
    card: Schema.Attribute.Component<'sub-components.card', true>;
    subTitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface GeneralCustomer extends Struct.ComponentSchema {
  collectionName: 'components_general_customers';
  info: {
    displayName: 'customer';
    icon: 'crown';
  };
  attributes: {
    blank: Schema.Attribute.Boolean;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    link: Schema.Attribute.String;
    linkText: Schema.Attribute.String;
    subTitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface GeneralHero extends Struct.ComponentSchema {
  collectionName: 'components_general_heroes';
  info: {
    displayName: 'hero';
    icon: 'chartBubble';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    subTitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SubComponentsCard extends Struct.ComponentSchema {
  collectionName: 'components_sub_components_cards';
  info: {
    displayName: 'card';
    icon: 'grid';
  };
  attributes: {
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'general.community': GeneralCommunity;
      'general.customer': GeneralCustomer;
      'general.hero': GeneralHero;
      'sub-components.card': SubComponentsCard;
    }
  }
}
