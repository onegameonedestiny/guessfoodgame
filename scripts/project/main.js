import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, runTransaction, set, onValue } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyA3Ecj9bNgARAhzrq6_BD4AeiegAku3wak",
    authDomain: "lineweb-24cc1.firebaseapp.com",
    databaseURL: "https://lineweb-24cc1-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "lineweb-24cc1",
    storageBucket: "lineweb-24cc1.firebasestorage.app",
    messagingSenderId: "97364985402",
    appId: "1:97364985402:web:e3f124780c76f522bd1703"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const stateRef = ref(db, 'game_state');

// ====================================================
// ★★★ C3 標準啟動入口 (runOnStartup) ★★★
// ====================================================
runOnStartup(async runtime => {
    
    console.log("🚀 [System] 搶答模組已掛載，等待指令...");

    // ------------------------------------------------
    // 1. 定義：啟動監聽 (對應你的 StartGame)
    // ------------------------------------------------
    runtime.JS_StartListener = () => {
        console.log("📡 [Firebase] 開始監聽...");
        
        onValue(stateRef, (snapshot) => {
            const d = snapshot.val();
            
            // 設定預設值 (防止資料庫是空的)
            let stage = 0;
            let winner = "";
            
            if (d) {
                stage = d.current_stage || 0;
                winner = d.winner_name || "";
            }

            // ★★★ 關鍵修改 ★★★
            // 不直接改變數，而是呼叫 C3 的 Function 把數值丟進去
            // 參數 1: 呼叫的 C3 方程式名稱 "OnFirebaseUpdate"
            // 參數 2: 關卡 (Number)
            // 參數 3: 贏家 (String)
            runtime.callFunction("OnFirebaseUpdate", stage, winner);
        });
    };

    // ------------------------------------------------
    // 2. 定義：玩家搶答 (對應你的 PlayerBuzz)
    // ------------------------------------------------
    runtime.JS_PlayerBuzz = (playerName) => {
        console.log(`⚡ [Firebase] 搶答嘗試: ${playerName}`);
        runTransaction(stateRef, (data) => {
            // 只有當贏家是空的，才允許寫入
            if (data && data.winner_name === "") {
                data.winner_name = playerName;
                return data;
            }
            return; // 否則什麼都不做
        });
    };

    // ------------------------------------------------
    // 3. 定義：主持人控制 (對應你的 HostControl)
    // ------------------------------------------------
    runtime.JS_HostControl = (stageNum) => {
        console.log(`🔧 [Firebase] 主持人設定關卡: ${stageNum}`);
        set(stateRef, {
            current_stage: stageNum,
            winner_name: "",           // 清空贏家
            reset_trigger: Date.now()  // 強制觸發更新
        });
    };
});