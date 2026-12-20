<script setup lang="ts">
import {CdxButton, CdxIcon} from '@wikimedia/codex';
import {getMessage} from './i18n';

interface NoticeViewState {
	html: string;
	key: number;
	visible: boolean;
}

defineProps<{
	state: NoticeViewState;
	onDismiss: () => void;
	onNoticeHidden: () => void;
}>();

/**
 * SVG paths inlined from `@wikimedia/codex-icons` v2.8.0.
 *
 * MediaWiki does not ship a ResourceLoader module that bundles
 * `@wikimedia/codex-icons` (see https://www.mediawiki.org/wiki/Codex),
 * so the path data is copied here verbatim and rendered as inline SVG
 * to keep the gadget self-contained while still sourcing the icons
 * from `@wikimedia/codex-icons`.
 *
 * @see {@link https://doc.wikimedia.org/codex/latest/icons/}
 */

/** Path for `cdxIconClose`. */
const cdxIconClose = {
	path: 'M16.707 4.707 11.414 10l5.293 5.293-1.414 1.414L10 11.414l-5.293 5.293-1.414-1.414L8.586 10 3.293 4.707l1.414-1.414L10 8.586l5.293-5.293z',
};
</script>

<template>
	<div class="gadget-advanced_site_notices noprint">
		<div class="gadget-advanced_site_notices__title">{{ getMessage('Title') }}</div>
		<div class="gadget-advanced_site_notices__notice">
			<Transition name="asn-notice" mode="out-in" appear @after-leave="onNoticeHidden">
				<!-- eslint-disable vue/no-v-html -- parsed HTML is provided by the configured announcement template -->
				<div
					v-if="state.visible"
					:key="state.key"
					class="gadget-advanced_site_notices__notice__content center"
					role="status"
					aria-live="polite"
					aria-atomic="true"
					v-html="state.html"
				></div>
				<!-- eslint-enable vue/no-v-html -->
			</Transition>
		</div>
		<div class="gadget-advanced_site_notices__dismiss">
			<cdx-button
				weight="quiet"
				type="button"
				:aria-label="getMessage('Dismiss')"
				:title="getMessage('Dismiss')"
				@click="onDismiss"
			>
				<cdx-icon :icon="cdxIconClose" />
			</cdx-button>
		</div>
	</div>
</template>

<style scoped lang="less">
@import (reference) '../../mixins.less';
@import (reference) '../../variables.less';

@keyframes asn-content-refresh {
	from {
		opacity: 0.35;
		transform: translateY(7px);
	}

	55% {
		opacity: 1;
		transform: translateY(0);
	}

	to {
		opacity: 1;
		transform: translateY(0);
	}
}

@keyframes asn-content-sheen {
	0% {
		opacity: 0;
		transform: translateX(-130%);
	}

	30% {
		opacity: 1;
	}

	100% {
		opacity: 0;
		transform: translateX(130%);
	}
}

.gadget-advanced_site_notices {
	display: flex;
	min-height: 4em;
	align-items: center;
	padding: 0 0.5em;
	border: 1px solid @const-color-gray;
	border-left: 4px solid @color--primary;
	box-shadow: 0 2px 8px fade(#000, 14%);
	background: linear-gradient(90deg, fade(@color--primary, 14%) 0, @const-color-white 26px);
	color: @const-color-primary;
	line-height: 1.35;
	overflow-y: hidden;
	text-align: center;

	.client-darkmode &,
	html.skin-theme-clientpref-night & {
		border-color: #555;
		background: linear-gradient(90deg, fade(@color--primary, 28%) 0, #222 26px);
		color: #eee;
	}

	@media screen and (prefers-color-scheme: dark) {
		html.skin-theme-clientpref-os & {
			border-color: #555;
			background: linear-gradient(90deg, fade(@color--primary, 28%) 0, #222 26px);
			color: #eee;
		}
	}

	:deep(.asn-notice-enter-from),
	:deep(.asn-notice-appear-from),
	:deep(.asn-notice-leave-to) {
		opacity: 0;
	}

	:deep(.asn-notice-enter-active),
	:deep(.asn-notice-appear-active),
	:deep(.asn-notice-leave-active) {
		transition: opacity 0.22s ease-in-out;
	}

	@media (hover: hover) and (pointer: fine) {
		&:hover {
			.gadget-advanced_site_notices__notice__content::after {
				animation: asn-content-sheen 640ms ease-out 1 both;
			}
		}
	}

	@media (prefers-reduced-motion: reduce) {
		&:hover {
			.gadget-advanced_site_notices__notice__content::after {
				animation: none;
				opacity: 0;
			}
		}

		.gadget-advanced_site_notices__notice__content {
			animation: none;

			&::after {
				animation: none;
				opacity: 0;
			}
		}
	}

	.ve-activated-disabled('!important');
}

.gadget-advanced_site_notices__title {
	order: 1;
	padding: 0.2em 0.4em;
	border-radius: @border-radius--small;
	background: @color--primary;
	color: @const-color-white;
	font-size: 0.95em;
	font-weight: bold;
	letter-spacing: 0.02em;
	white-space: nowrap;
}

.gadget-advanced_site_notices__notice {
	width: 100%;
	order: 2;
	margin: 0.5em;
}

.gadget-advanced_site_notices__notice__content {
	position: relative;
	overflow: hidden;
	overflow-wrap: break-word;
	line-height: 1.45;
	will-change: opacity, transform;
	animation: asn-content-refresh 520ms cubic-bezier(0.2, 0.8, 0.2, 1) 1;

	&::after {
		content: '';
		position: absolute;
		inset: 0;
		pointer-events: none;
		opacity: 0;
		transform: translateX(-130%);
		background: linear-gradient(
			110deg,
			fade(@color--primary, 0%) 24%,
			fade(@color--primary, 18%) 50%,
			fade(@color--primary, 0%) 76%
		);
		will-change: opacity, transform;
		animation: asn-content-sheen 640ms ease-out 1 both;
	}
}

.gadget-advanced_site_notices__dismiss {
	min-width: 2em;
	order: 3;

	:deep(.cdx-button) {
		display: block;
		padding: 0.25em;
		color: @const-color-primary;

		&:hover {
			color: #36c;
		}

		&:focus-visible {
			outline: 2px solid @color--primary;
			outline-offset: 2px;
			border-radius: @border-radius--small;
		}
	}

	.client-darkmode &,
	html.skin-theme-clientpref-night & {
		:deep(.cdx-button) {
			color: #eee;

			&:hover {
				color: #6e9ef7;
			}
		}
	}

	@media screen and (prefers-color-scheme: dark) {
		html.skin-theme-clientpref-os & {
			:deep(.cdx-button) {
				color: #eee;

				&:hover {
					color: #6e9ef7;
				}
			}
		}
	}
}
</style>
