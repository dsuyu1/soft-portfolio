<template>
  <background>
    <container>
      <text-container>
        <heading>{{author}}</heading>
        <subtitle>{{subtitle}}</subtitle>
        <paragraph>
          <span v-for="(line, index) in description" :key="index">{{line}}<br/></span>
        </paragraph>
        <nav-section v-if="navigation">
          <nav-button
            v-for="(nav, index) in navigation"
            :key="'nav-' + index"
            :to="nav.route"
          ><i :class="nav.icon"></i><button-text>{{nav.name}}</button-text></nav-button>
        </nav-section>
        <cta-section v-if="cta">
          <styled-button secondary :color="'#363636'" v-bind:href="'/#products'"><button-text>{{cta}}</button-text><i class="fas fa-arrow-down"></i></styled-button>
        </cta-section>
      </text-container>
    </container>
  </background>
</template>

<script>
import styled from 'vue-styled-components'
import { Subtitle, Paragraph, ButtonText } from './styles/Text.ts'
import { StyledButton } from './Card.vue'

const Background = styled.div`
  background: url(${({theme}) => theme.hero.background.image});
  background-size: cover;
  background-position: 50%;
  height: 800px;
  width: 100%;
  min-width: ${({theme}) => theme.screen.width.mobile}px;
  margin: auto;

  /* Responsive */
  height: 100vh;
  min-height: 600px;
  max-height: 1035px;
  @media screen and (max-width: ${({theme}) => theme.screen.width.desktop}px) {
    background-position: 60% -45px;
    background-size: inherit;
}
`

const Container = styled.div`
  max-width: ${({theme}) => theme.screen.width.desktop}px;
  margin: auto;

  /* Responsive */
  height: 100vh;
  min-height: 600px;
  max-height: 1035px;
  display: flex;
  flex-direction: column;
  justify-content: center;
`

const TextContainer = styled.div`
  /* TODO: CONFIGURABLE */
  width: 400px;
  margin: 10px;

  /* Responsive */
  margin-top: -20px;

  @media screen and (max-width: ${({theme}) => theme.screen.width.desktop}px) {
    width: ${({theme}) => theme.screen.width.mobile - theme.screen.padding.mobile * 2}px;
    margin: auto;
  }
`

const Heading = styled.h1`
  font-size: 5rem;
  margin: 32px auto;
  font-weight: 600;
  @media screen and (max-width: ${({theme}) => theme.screen.width.desktop}px) {
    font-size: 72px;
  }
`

const CtaSection = styled.div`
  margin: 36px 0px;
`

const NavSection = styled.div`
  display: flex;
  gap: 12px;
  margin: 36px 0px;
  flex-wrap: wrap;
`

const NavButton = styled('router-link')`
  font-size: 0.7rem;
  letter-spacing: 0.75px;
  text-transform: uppercase;
  padding: 0.7rem 1.4rem;
  font-weight: 600;
  border-radius: 24px;
  text-decoration: none;
  color: ${({theme}) => theme.card.button.text};
  background: ${({theme}) => theme.card.button.background};
  box-shadow: ${({theme}) => theme.card.button.boxShadow.secondary};
  transition: 0.3s transform ease-out, 0.3s box-shadow ease-out;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  &:hover {
    transform: translateY(-2px);
    transition: 0.2s transform ease-out;
  }
`

export default {
  components: {
    Background,
    Container,
    TextContainer,
    CtaSection,
    Heading,
    Subtitle,
    Paragraph,
    StyledButton,
    ButtonText,
    NavSection,
    NavButton
  },
  props: {
    author: String,
    cta: String,
    subtitle: String,
    description: Array,
    navigation: Array
  }
}
</script>
