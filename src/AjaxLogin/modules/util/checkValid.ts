import {type LoginFormState} from './generateElements';
import {clearWindows} from '../dialogManager';
import {getMessage} from '../i18n';
import {oouiConfirm} from './oouiConfirm';
import {toastify} from 'ext.gadget.Toastify';

const checkValid = async (
	state: LoginFormState,
	toastifyInstance: ToastifyInstance
): Promise<{
	isAgreeTos: boolean;
	isValid: boolean;
	toastifyInstance: ToastifyInstance;
}> => {
	let isAgreeTos: boolean = state.agreeTos;
	const isFill: boolean = ![state.username.trim(), state.password.trim()].includes('');

	toastifyInstance.hideToast();
	clearWindows();

	if (!isAgreeTos) {
		isAgreeTos = await oouiConfirm({
			message: getMessage('DoubleCheckAgreedOrNot'),
			acceptLabel: getMessage('I agree'),
			cancelLabel: getMessage('Cancel'),
		});

		if (!isAgreeTos) {
			toastifyInstance = toastify(
				{
					text: getMessage('AgreedOrNot'),
					duration: -1,
				},
				'info'
			);
		}
	} else if (!isFill) {
		toastifyInstance = toastify(
			{
				text: getMessage('EmptyUsernameOrPassword'),
				duration: -1,
			},
			'info'
		);
	}

	const isValid: boolean = isAgreeTos && isFill;

	return {
		isAgreeTos,
		isValid,
		toastifyInstance,
	};
};

export {checkValid};
