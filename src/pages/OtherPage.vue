<template>
  <div>
    <page-header>
      <header-inner>
        <back-link to="/"><i class="fas fa-arrow-left"></i><button-text>Home</button-text></back-link>
        <main-title>About &amp; More</main-title>
        <paragraph>{{aboutMe.text}}</paragraph>
      </header-inner>
    </page-header>
    <page-content>
      <section-block>
        <section-title>Experience</section-title>
        <logo-row>
          <logo-card
            v-for="(logo, index) in logoSection.logos" :key="'logo-' + index"
            v-bind:src="logo.src"
            v-bind:url="logo.url"
            v-bind:alt="logo.alt"
          />
        </logo-row>
      </section-block>

      <section-block>
        <section-title>Connect</section-title>
        <link-list>
          <link-item v-for="(link, index) in footer.links" :key="'link-' + index">
            <social-link v-bind:href="link.url" target="_blank">
              <i :class="link.fa"></i>
              <span>{{link.name}}</span>
            </social-link>
          </link-item>
        </link-list>
      </section-block>
    </page-content>
  </div>
</template>

<script>
import styled from 'vue-styled-components'
import LogoCard from '../components/LogoCard.vue'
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
  max-width: ${({theme}) => theme.screen.width.desktop}px;
  margin: 0 auto 80px auto;
  @media screen and (max-width: ${({theme}) => theme.screen.width.desktop}px) {
    width: ${({theme}) => theme.screen.width.tablet}px;
  }
  @media screen and (max-width: ${({theme}) => theme.screen.width.tablet}px) {
    width: ${({theme}) => theme.screen.width.mobile}px;
  }
`

const SectionBlock = styled.div`
  margin-bottom: 48px;
`

const SectionTitle = styled.h2`
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 24px;
`

const LogoRow = styled.div`
  display: flex;
  gap: 24px;
  @media screen and (max-width: ${({theme}) => theme.screen.width.desktop}px) {
    flex-direction: column;
    align-items: flex-start;
  }
`

const LinkList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`

const LinkItem = styled.div``

const SocialLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: 0.95rem;
  font-weight: 500;
  color: ${({theme}) => theme.color.text};
  text-decoration: none;
  padding: 12px 20px;
  border-radius: 12px;
  background: ${({theme}) => theme.card.background};
  box-shadow: ${({theme}) => theme.card.boxShadow};
  transition: 0.3s transform ease-out;
  &:hover {
    transform: translateX(4px);
    transition: 0.2s transform ease-out;
  }
`

export default {
  components: {
    PageHeader,
    HeaderInner,
    BackLink,
    PageContent,
    MainTitle,
    Paragraph,
    ButtonText,
    LogoCard,
    SectionBlock,
    SectionTitle,
    LogoRow,
    LinkList,
    LinkItem,
    SocialLink,
  },
  data: () => ({
    ...baseData,
  }),
}
</script>
