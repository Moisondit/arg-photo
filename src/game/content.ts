export const PUBLIC_ARCHIVE_FILES = [
  { date: '2024-03-02', name: 'L_客厅镜头_修复前.mov' },
  { date: '2024-03-11', name: 'E_走带噪声_取样.wav' },
  { date: '2024-03-18', name: 'A_窗帘边缘_对齐.png' },
  { date: '2024-03-29', name: 'V_旧磁带_色阶记录.txt' },
  { date: '2024-04-03', name: 'E_客厅底噪_导出.log' },
  { date: '2024-04-17', name: 'I_第零帧_备注.md' },
  { date: '2024-04-24', name: 'T_样片损失_核对.csv' },
  { date: '2024-05-01', name: 'B_画面空白_备份.zip' },
  { date: '2024-05-16', name: 'L_未命名工程_只读.prproj' },
  { date: '2024-05-28', name: 'A_转码计数_暂停.json' },
  { date: '2024-06-08', name: 'N_旧硬盘_目录索引.txt' },
  { date: '2024-06-21', name: 'K_导出失败_请勿覆盖.log' },
] as const;

export const GUEST_CHAT_TRIGGER = '不要导出原片';
export const ARCHIVE_CLUE = 'UVZBSEkwNw==';

export const NOISE_REPLIES = [
  '记录正在回写，请不要关闭此页。',
  '原始文件不应被再次处理。',
  '导出队列：第 0 帧仍未确认。',
  '窗帘后的区域不属于修复范围。',
  '文件索引与上一次读取结果不一致。',
  '请保留无法确认的空白。',
  '这段回复不在原始留言中。',
  '有人正在替你补全这句话。',
] as const;
