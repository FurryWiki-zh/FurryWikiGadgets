import {type ClientLoginParams, api} from './api';
import {checkValid} from './util/checkValid';
import {clearWindows} from './dialogManager';
import {generateElements} from './util/generateElements';
import {getMessage} from './i18n';
import {oouiPrompt} from './util/oouiPrompt';
import {queryLoginToken} from './util/queryLoginToken';
import {redirectOriginLoginPage} from './util/redirectOriginLoginPage';
import {showError} from './util/showError';
import {toastify} from 'ext.gadget.Toastify';

const ajaxLogin = (toastifyInstance: ToastifyInstance, isAgreeTos: boolean = false): void => {
	const {state} = generateElements(isAgreeTos, {
		onSubmit: (): void => {
			void check();
		},
		onCancel: (): void => {
			toastifyInstance.hideToast();
			clearWindows();
		},
		// Intercept QQ login click: require ToS agreement before redirecting
		onQqClick: (event: MouseEvent): void => {
			if (!state.agreeTos) {
				event.preventDefault();
				toastifyInstance = toastify(
					{
						text: getMessage('AgreedOrNot'),
						duration: -1,
					},
					'info'
				);
			}
		},
	});

	let loginToken: string = '';
	const login = async ({loginContinue = false, retypePassword = false} = {}): Promise<void> => {
		try {
			if (!loginContinue) {
				({loginToken, toastifyInstance} = await queryLoginToken(toastifyInstance));
			}

			const params: ClientLoginParams = {
				action: 'clientlogin',
				format: 'json',
				formatversion: '2',
				logintoken: loginToken,
				loginreturnurl: location.href,
				username: state.username,
				password: state.password,
			};
			if (state.keepLogin) {
				params.rememberMe = true;
			}
			if (loginContinue || retypePassword) {
				clearWindows();
				delete params.loginreturnurl;
				delete params.username;
				delete params.password;
				params.logincontinue = true;

				const value: string | null = await oouiPrompt(retypePassword);

				toastifyInstance.hideToast();

				if (value === null) {
					toastify(
						{
							text: getMessage('Login cancelled'),
						},
						'info'
					);
					clearWindows();

					return;
				} else if (value === '') {
					if (retypePassword) {
						toastifyInstance = toastify(
							{
								text: getMessage('EmptyPassword'),
								duration: -1,
							},
							'warning'
						);
						void login({
							retypePassword: true,
						});
					} else {
						toastifyInstance = toastify(
							{
								text: getMessage('Empty2FA'),
								duration: -1,
							},
							'warning'
						);
						void login({
							loginContinue: true,
						});
					}

					return;
				}

				if (retypePassword) {
					params.password = value;
					params.retype = value;
				} else {
					params.OATHToken = value;
				}
			}

			toastifyInstance.hideToast();
			toastifyInstance = toastify(
				{
					text: getMessage('Logging in'),
				},
				'info'
			);

			const response = (await api.post(params)) as {
				clientlogin: {
					status?: string;
					messagecode?: string;
				};
			};

			toastifyInstance.hideToast();

			if (response['clientlogin']?.status === 'PASS') {
				toastify(
					{
						text: getMessage('Login succeed'),
					},
					'success'
				);
				location.reload();
			} else if (response['clientlogin']?.messagecode) {
				const {messagecode} = response['clientlogin'];
				switch (messagecode) {
					case 'login-throttled':
						toastifyInstance = toastify(
							{
								text: getMessage('TooFrequent'),
								duration: -1,
							},
							'error'
						);
						break;
					case 'oathauth-auth-ui':
						void login({
							loginContinue: true,
						});
						break;
					case 'oathauth-login-failed':
						toastifyInstance = toastify(
							{
								text: getMessage('Invalid 2FA verification code'),
								duration: -1,
							},
							'warning'
						);
						void login({
							loginContinue: true,
						});
						break;
					case 'resetpass-temp-emailed':
						toastifyInstance = toastify(
							{
								text: getMessage('New password is required'),
								duration: -1,
							},
							'warning'
						);
						void login({
							retypePassword: true,
						});
						break;
					case 'wrongpassword':
						toastifyInstance = toastify(
							{
								text: getMessage('Invalid username or password'),
								duration: -1,
							},
							'warning'
						);
						clearWindows();
						ajaxLogin(toastifyInstance);
						break;
					default:
						toastify(
							{
								text: getMessage('Unexpected API response').replace('$1', messagecode),
								close: true,
								duration: -1,
							},
							'error'
						);
						void redirectOriginLoginPage();
				}
			}
		} catch (error) {
			showError(error, toastifyInstance);
			void redirectOriginLoginPage();
		}
	};

	const check = async (): Promise<void> => {
		const {
			isValid,
			isAgreeTos: lastIsAgreeTos,
			toastifyInstance: lastToastifyInstance,
		} = await checkValid(state, toastifyInstance);

		toastifyInstance = lastToastifyInstance;

		if (isValid) {
			void login();
		} else {
			ajaxLogin(toastifyInstance, lastIsAgreeTos);
		}
	};
};

export {ajaxLogin};
