import ClickOutside from '~/directives/click-outside';
import Focus from '~/directives/focus';
import Tooltip from '~/directives/tooltip';

export default defineNuxtPlugin((nuxtApp) => {
	nuxtApp.vueApp.directive('tooltip', Tooltip);
	nuxtApp.vueApp.directive('focus', Focus);
	nuxtApp.vueApp.directive('click-outside', ClickOutside);
});
