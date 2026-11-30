import {clearWindows} from '../dialogManager';
import {delay} from 'ext.gadget.Util';

const redirectOriginLoginPage = async (): Promise<void> => {
	clearWindows();
	await delay(3 * 1000);
	location.href = mw.util.getUrl('Special:Userlogin');
};

export {redirectOriginLoginPage};
