

const scriptsInEvents = {

	async 答題_Event1_Act1(runtime, localVars)
	{

	},

	async 答題_Event4_Act3(runtime, localVars)
	{
		runtime.JS_PlayerBuzz(runtime.globalVars.MyName);
	},

	async 主控_Event2_Act2(runtime, localVars)
	{
		// 傳入關卡
		runtime.JS_HostControl(runtime.globalVars.ChangeStage);
	},

	async 主控_Event1_Act1(runtime, localVars)
	{
		// 啟動監聽器
		runtime.JS_StartListener();
	},

	async 等待_Event6_Act1(runtime, localVars)
	{
		// 啟動監聽器
		runtime.JS_StartListener();
	},

	async 主控_Event4_Act1(runtime, localVars)
	{
		// 傳入關卡
		runtime.JS_HostControl(99);
	}
};

globalThis.C3.JavaScriptInEvents = scriptsInEvents;
