// 排程資料只在固定時段內才有意義：太早會抓到盤中或隔天的數字，太晚（跨過午夜）
// 日期就對不上。不在時段內直接丟錯讓 job 失敗（會收到 GitHub 通知），不寫檔。
export function assertTaipeiWindow(label, start, end, now = new Date()) {
  // 台灣沒有日光節約時間，固定 UTC+8。
  const taipei = new Date(now.getTime() + 8 * 3600 * 1000);
  const day = taipei.getUTCDay();
  const hhmm = taipei.toISOString().slice(11, 16);
  if (day === 0 || day === 6 || hhmm < start || hhmm > end) {
    const stamp = taipei.toISOString().slice(0, 16).replace('T', ' ');
    throw new Error(`${label}只能在台北時間週一到週五 ${start}–${end} 執行，現在是 ${stamp}，不寫入資料`);
  }
}
