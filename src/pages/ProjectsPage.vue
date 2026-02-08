<template>
  <div>
    <page-header>
      <header-inner>
        <back-link to="/"><i class="fas fa-arrow-left"></i><button-text>Home</button-text></back-link>
        <main-title>Projects</main-title>
        <paragraph>Things I've built and contributed to.</paragraph>
      </header-inner>
    </page-header>
    <page-content>
      <card
        v-for="(product, index) in products.featured" :key="'featured-' + index"
        v-bind:name="product.name"
        v-bind:medium="product.medium"
        v-bind:summary="product.summary"
        v-bind:copy="product.copy"
        v-bind:links="product.links"
        v-bind:images="product.images"
      />
      <minor-grid>
        <minor-card
          v-for="(product, index) in products.minor" :key="'minor-' + index"
          v-bind:name="product.name"
          v-bind:description="product.description"
          v-bind:link="product.link"
        />
      </minor-grid>
    </page-content>
  </div>
</template>

<script>
import styled from 'vue-styled-components'
import Card from '../components/Card.vue'
import MinorCard from '../components/MinorCard.vue'
import { MainTitle, Paragraph, ButtonText } from '../components/styles/Text.ts'
import baseData from '../data/fixtures.ts'

const PageHeader = styled.div`
  padding: 120px 0 60px 0;
  min-width: ${({theme}) => theme.screen.width.mobile}px;
`

const HeaderInner = styled.div`
  max-width: ${({theme}) => theme.screen.width.desktop}px;
  margin: auto;
  @media screen and (max-width: ${({theme}) => theme.screen.width.desktop}px) {
    width: ${({theme}) => theme.screen.width.tablet}px;
  }
  @media screen and (max-width: ${({theme}) => theme.screen.width.tablet}px) {
    width: ${({theme}) => theme.screen.width.mobile}px;
    padding: 0 ${({theme}) => theme.screen.padding.mobile}px;
    box-sizing: border-box;
  }
`

const BackLink = styled('router-link')`
  font-size: 0.7rem;
  letter-spacing: 0.75px;
  text-transform: uppercase;
  font-weight: 600;
  color: ${({theme}) => theme.color.link};
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 24px;
  transition: 0.2s opacity ease-out;
  &:hover {
    opacity: 0.7;
  }
`

const PageContent = styled.div`
  max-width: ${({theme}) => theme.screen.width.desktop + 96}px;
  margin: 0 auto 80px auto;
  @media screen and (max-width: ${({theme}) => theme.screen.width.desktop}px) {
    width: ${({theme}) => theme.screen.width.tablet}px;
  }
  @media screen and (max-width: ${({theme}) => theme.screen.width.tablet}px) {
    width: ${({theme}) => theme.screen.width.mobile}px;
  }
`

const MinorGrid = styled.div`
  margin: auto;
  width: ${({theme}) => theme.screen.width.desktop}px;
  display: flex;
  @media screen and (max-width: ${({theme}) => theme.screen.width.desktop}px) {
    width: ${({theme}) => theme.screen.width.tablet}px;
    flex-direction: column;
  }
  @media screen and (max-width: ${({theme}) => theme.screen.width.tablet}px) {
    width: ${({theme}) => theme.screen.width.mobile}px;
    flex-direction: column;
  }
  & > * {
    margin: 16px;
  }
  & > *:nth-child(3n+1) {
    margin-left: 0px;
  }
  & > *:nth-child(3n+0) {
    margin-right: 0px;
  }
  @media screen and (max-width: ${({theme}) => theme.screen.width.desktop}px) {
    & > * {
      margin: 16px 0px;
    }
    & > *:nth-child(3n+1) {
      margin: 16px 0px;
    }
    & > *:nth-child(3n+0) {
      margin: 16px 0px;
    }
  }
`

export default {
  components: {
    PageHeader,
    HeaderInner,
    BackLink,
    PageContent,
    Card,
    MinorCard,
    MinorGrid,
    MainTitle,
    Paragraph,
    ButtonText,
  },
  data: () => ({
    ...baseData,
  }),
}
</script>
