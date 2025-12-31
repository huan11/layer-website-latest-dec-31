export interface LegalCase {
  id: string;
  caseNumber: string;
  caseName: string;
  caseType: '民事' | '刑事' | '行政' | '仲裁' | '非诉' | '其他';
  status: '待受理' | '进行中' | '已结案' | '暂停';
  stage: '一审' | '二审' | '再审' | '执行' | '其他';
  client: string;
  opposingParty: string;
  court: string;
  judge: string;
  filingDate: string;
  lawyer: string;
  description: string;
  caseAmount?: number; // 案件/项目金额
  servicePeriod?: string;
  createdAt: string;
  updatedAt: string;
}

export interface WorkRecord {
  id: string;
  caseId: string;
  date: string;
  type: '会见' | '开庭' | '调解' | '取证' | '研究' | '协商' | '合同' | '资料交接' | '会议' | '文书起草' | '合同审查' | '咨询' | '立案' | '收款' | '判决' | '其他';
  content: string;
  duration: number; // in hours
  createdAt: string;
}

export interface DocumentTemplate {
  id: string;
  name: string;
  type: '委托书' | '委托合同' | '出庭证' | '系列案' | '套件';
  description: string;
  variables: string[];
}
