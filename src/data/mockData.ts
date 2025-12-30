import { LegalCase, WorkRecord, DocumentTemplate } from '@/types/case';

export const mockCases: LegalCase[] = [
  {
    id: '1',
    caseNumber: '(2024)沪0101民初1234号',
    caseName: '张三诉李四合同纠纷案',
    caseType: '民事',
    status: '进行中',
    stage: '一审',
    client: '张三',
    opposingParty: '李四',
    court: '上海市黄浦区人民法院',
    judge: '王法官',
    filingDate: '2024-01-15',
    lawyer: '陈律师',
    description: '原告张三与被告李四因买卖合同产生纠纷，涉及金额50万元。',
    createdAt: '2024-01-10',
    updatedAt: '2024-01-20',
  },
  {
    id: '2',
    caseNumber: '(2024)沪0101民初5678号',
    caseName: '某科技公司劳动争议案',
    caseType: '民事',
    status: '待受理',
    stage: '一审',
    client: '某科技有限公司',
    opposingParty: '赵某',
    court: '上海市浦东新区人民法院',
    judge: '待分配',
    filingDate: '2024-02-01',
    lawyer: '陈律师',
    description: '劳动合同解除纠纷，涉及经济补偿金计算争议。',
    createdAt: '2024-01-28',
    updatedAt: '2024-02-01',
  },
  {
    id: '3',
    caseNumber: '(2023)沪0115民初9999号',
    caseName: '房屋买卖合同纠纷',
    caseType: '民事',
    status: '已结案',
    stage: '二审',
    client: '刘某',
    opposingParty: '某房产公司',
    court: '上海市浦东新区人民法院',
    judge: '李法官',
    filingDate: '2023-06-15',
    lawyer: '陈律师',
    description: '二手房买卖过程中的违约责任认定。',
    createdAt: '2023-06-10',
    updatedAt: '2024-01-05',
  },
];

export const mockWorkRecords: WorkRecord[] = [
  {
    id: '1',
    caseId: '1',
    date: '2025-10-01',
    type: '协商',
    content: '当事人已同意，律师费 5000 元',
    duration: 1,
    createdAt: '2025-10-01',
  },
  {
    id: '2',
    caseId: '1',
    date: '2025-10-02',
    type: '合同',
    content: '当事人已签订合同，合同已交到律所归档',
    duration: 1,
    createdAt: '2025-10-02',
  },
  {
    id: '3',
    caseId: '1',
    date: '2025-10-04',
    type: '资料交接',
    content: '当事人提交了以下材料：身份证，合同',
    duration: 1,
    createdAt: '2025-10-04',
  },
  {
    id: '4',
    caseId: '1',
    date: '2025-10-10',
    type: '开庭',
    content: '第一次开庭审理，进行证据交换和质证。',
    duration: 4,
    createdAt: '2025-10-10',
  },
];

// 案件材料套件共享的变量
export const caseMaterialSuiteVariables = [
  '委托人姓名', '委托人身份证号', '律师姓名', '律师执业证号', 
  '律师事务所名称', '案件名称', '案号', '委托事项', '委托期限',
  '服务内容', '律师费', '支付方式', '开庭日期', '法院名称'
];

export const documentTemplates: DocumentTemplate[] = [
  {
    id: '1',
    name: '委托书',
    type: '委托书',
    description: '授权律师代理案件的正式委托书',
    variables: caseMaterialSuiteVariables,
  },
  {
    id: '2',
    name: '委托合同',
    type: '委托合同',
    description: '律师服务委托合同',
    variables: caseMaterialSuiteVariables,
  },
  {
    id: '3',
    name: '出庭证',
    type: '出庭证',
    description: '律师出庭证明文件',
    variables: caseMaterialSuiteVariables,
  },
  {
    id: '4',
    name: '系列案文档',
    type: '系列案',
    description: '批量生成系列案件相关文档',
    variables: ['系列案名称', '案件数量', '被告（直接把名字和信息复制粘贴进去就可以了）', '案由', '诉讼请求'],
  },
];
