import { QUESTIONS } from './data/questions';

export const ASSET_KEYS = {
  backgrounds: {
    menu: 'background-world-map',
    quiz: 'background-quiz',
    result: 'background-result'
  },
  ui: {
    questionPanel: 'ui-question-panel',
    answerDefault: 'ui-answer-default',
    answerCorrect: 'ui-answer-correct',
    answerWrong: 'ui-answer-wrong',
    progressBg: 'ui-progress-bg',
    progressFill: 'ui-progress-fill',
    modalPanel: 'ui-modal-panel',
    topicCard: 'ui-topic-card'
  },
  icons: {
    plane: 'icon-plane',
    globe: 'icon-globe',
    suitcase: 'icon-suitcase',
    score: 'icon-score',
    star: 'icon-star',
    trophy: 'icon-trophy',
    timer: 'icon-timer',
    hint5050: 'icon-hint-5050',
    secondChance: 'icon-hint-second-chance',
    adReward: 'icon-ad-reward',
    settings: 'icon-settings',
    soundOn: 'icon-sound-on',
    soundOff: 'icon-sound-off',
    back: 'icon-back'
  },
  maps: {
    world: 'map-world',
    europe: 'map-europe',
    asia: 'map-asia'
  }
} as const;

export const IMAGE_ASSETS: Record<string, string> = {
  [ASSET_KEYS.backgrounds.menu]: 'assets/backgrounds/world_map_bg.png',
  [ASSET_KEYS.backgrounds.quiz]: 'assets/backgrounds/quiz_bg.png',
  [ASSET_KEYS.backgrounds.result]: 'assets/backgrounds/result_bg.png',
  [ASSET_KEYS.ui.questionPanel]: 'assets/ui/question_panel.png',
  [ASSET_KEYS.ui.answerDefault]: 'assets/ui/answer_button_default.png',
  [ASSET_KEYS.ui.answerCorrect]: 'assets/ui/answer_button_correct.png',
  [ASSET_KEYS.ui.answerWrong]: 'assets/ui/answer_button_wrong.png',
  [ASSET_KEYS.ui.progressBg]: 'assets/ui/progress_bar_bg.png',
  [ASSET_KEYS.ui.progressFill]: 'assets/ui/progress_bar_fill.png',
  [ASSET_KEYS.ui.modalPanel]: 'assets/ui/modal_panel.png',
  [ASSET_KEYS.ui.topicCard]: 'assets/ui/topic_card.png',
  [ASSET_KEYS.icons.plane]: 'assets/icons/plane_icon.png',
  [ASSET_KEYS.icons.globe]: 'assets/icons/globe_icon.png',
  [ASSET_KEYS.icons.suitcase]: 'assets/icons/suitcase_icon.png',
  [ASSET_KEYS.icons.score]: 'assets/icons/score_icon.png',
  [ASSET_KEYS.icons.star]: 'assets/icons/star_icon.png',
  [ASSET_KEYS.icons.trophy]: 'assets/icons/trophy_icon.png',
  [ASSET_KEYS.icons.timer]: 'assets/icons/timer_icon.png',
  [ASSET_KEYS.icons.hint5050]: 'assets/icons/hint_5050_icon.png',
  [ASSET_KEYS.icons.secondChance]: 'assets/icons/hint_second_chance_icon.png',
  [ASSET_KEYS.icons.adReward]: 'assets/icons/ad_reward_icon.png',
  [ASSET_KEYS.icons.settings]: 'assets/icons/settings_icon.png',
  [ASSET_KEYS.icons.soundOn]: 'assets/icons/sound_on_icon.png',
  [ASSET_KEYS.icons.soundOff]: 'assets/icons/sound_off_icon.png',
  [ASSET_KEYS.icons.back]: 'assets/icons/back_icon.png',
  [ASSET_KEYS.maps.world]: 'assets/maps/world_map_simplified.png',
  [ASSET_KEYS.maps.europe]: 'assets/maps/europe_map_simplified.png',
  [ASSET_KEYS.maps.asia]: 'assets/maps/asia_map_simplified.png'
};

export function assetKey(path: string): string {
  return `asset:${path}`;
}

export function getQuestionImageAssets(): string[] {
  return [...new Set(QUESTIONS.map((question) => question.image).filter((image): image is string => Boolean(image)))];
}
