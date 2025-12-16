// 配置文件模板 - 部署时使用
window.CONFIG = {
    // API 配置
    API_BASE_URL: 'https://api.kie.ai/api/v1',
    API_KEY: 'YOUR_API_KEY_HERE', // 替换为实际的 API Key

    // 主题词汇库
    THEME_WORDS: {
        '超市': {
            core: ['shōu yín yuán 收银员', 'huò jià 货架', 'tuī chē 推车', 'shāng pǐn 商品'],
            items: ['píng guǒ 苹果', 'niú nǎi 牛奶', 'miàn bāo 面包', 'qiāo kè lì 巧克力', 'shuǐguǒ 水果', 'yǐn liào 饮料', 'shū cài 蔬菜', 'ròu 肉'],
            environment: ['chū kǒu 出口', 'rù kǒu 入口', 'dēng 灯', 'zhāo pái 招牌', 'jià gé 牌价']
        },
        '医院': {
            core: ['yī shēng 医生', 'hù shì 护士', 'bìng rén 病人', 'yàotí 药剂'],
            items: ['tǐ wēn jì 体温计', 'yàopiàn 药片', 'bēng dài 绷带', 'zhēn 针', 'yī yuàn 医院床', 'yī shǒu shǒu术刀', 'tīng zhěn 器听诊器', 'yàoshuǐ 药水'],
            environment: ['bing fáng 病房', 'guà hào 挂号', 'jí zhěn 急诊', 'yào jú 药局', 'děng hòu 等候']
        },
        '公园': {
            core: ['yóu lè yuán 游乐园', 'huā 花朵', 'shù 树木', 'cǎo 草地'],
            items: ['qiū qiān 秋千', 'huá tī 滑梯', 'mǎ 木马', 'yá yāo 遥遥椅', 'fēng zhēng 风筝', 'qí zì xíng chē 自行车', 'pí jiù 皮球', 'shuǐ chí 水池'],
            environment: ['cháng yí 长椅', 'lù dào 路道', 'guǎn zhì牌 标志牌', 'gōng gòng 厕所', 'tíng 车亭']
        },
        '动物园': {
            core: ['dà xióng māo 大熊猫', 'xī hóng shì 猴子', 'lǎo hǔ 老虎', 'cháng jǐng lù 长颈鹿'],
            items: ['dà xiàng 大象', 'shī zi 狮子', 'kǒng què 孔雀', 'hǎi bǎo 海豹', 'qí é 企鹅', 'zhū lù 斑马', 'hóu zi 猴子', 'shé 蛇'],
            environment: ['lóng zi 笼子', 'biāo zhì 牌', 'cān tīng 餐厅', 'jì niàn pǐn 纪念品', 'chū kǒu 出口']
        },
        '学校': {
            core: ['lǎo shī 老师', 'xué sheng 学生', 'jiǎng táng 讲堂', 'hēi bǎn 黑板'],
            items: ['shū bāo 书包', 'qiān bǐ 铅笔', 'zhuō zi 桌子', 'yǐ zi 椅子', 'shū 本书', 'wén jù hé 文具盒', 'xiàng pí 橡皮', 'chǐ 尺'],
            environment: ['jiào shì 教室', 'cāo chǎng 操场', 'tú shū guǎn 图书馆', 'shí táng 食堂', 'xué xiào mén 学校门']
        },
        '图书馆': {
            core: ['tú shū guǎn 图书馆', 'guǎn lǐ yuán 管理员', 'shū jià 书架', 'dú zhě 读者'],
            items: ['tóng huà shū 童话书', 'kē xué shū 科学书', 'bào zhì 杂志', 'bào zhǐ 报纸', 'cí diǎn 词典', 'diàn nǎo 电脑', 'yìn zhāng 印章', 'jiè shū zhèng 借书证'],
            environment: ['xí xí 区', 'xún wèn 台 询问台', 'fù yin jī 复印机', 'cān kǎo 室参考', 'xī bāo 洗手间']
        },
        '火车站': {
            core: ['huǒ chē 火车', 'zhàn zhǎng 站长', 'liè chē yuán 列车员', 'sī jī 司机'],
            items: ['piào 票', 'xíng li 行李', 'děng dài shì 候车室', 'děng dài 牌', 'guǎng bō 广播', 'zhàn tái 站台', 'shí kè 时刻表', 'wèn xún 问询'],
            environment: ['chū kǒu 出口', 'rù kǒu 入口', 'hòu chě shì 候车室', 'xíng li 行李', 'diàn tī 电梯', 'tíng chē 停车']
        },
        '机场': {
            core: ['fēi jī 飞机', 'fei xíng yuán 飞行员', 'chéng wù yuán 乘务员', 'kè zàijiān 客舱'],
            items: ['xíng li xiāng 行李箱', 'dēng jī pái 登机牌', 'hù zhào 护照', 'an quán jiǎn 安全检查', 'tuō yùn xiǎng 托运箱', 'yǐn擎 引擎', 'jī chǎng 机场', 'háng kōng 航空'],
            environment: ['hòu jī tīng 候机厅', 'dēng jī kǒu 登机口', 'xíng li chuán dài 行李传送带', 'jiǎn yí jiǎn 检查', 'guàng gǎo 广告', 'xiū xi qū 休息区']
        },
        '邮局': {
            core: ['yóu dì yuán 邮递员', 'yóu zhèng 邮政', 'xìn jiàn 信件', 'bāo guǒ 包裹'],
            items: ['yóu piào 邮票', 'xìn fēng 信封', 'míng míng 明信片', 'yǒu guì 邮柜', 'jiān yún 检云', 'chéng 称重', 'dàn 盒', 'bāo 装'],
            environment: ['yíng yè 营业', 'děng dài 等待', 'xūn wèn 询问', 'cún guì 柜台', 'dēng pái 灯牌', 'qíng jié 清洁']
        },
        '消防局': {
            core: ['xiāo fáng yuán 消防员', 'xiāo fáng chē 消防车', 'miè huǒ 灭火', 'jǐng jué 警觉'],
            items: ['shuǐ guǎn 水管', 'miè huǒ qì 灭火器', 'yún tī 云梯', 'tóu kuī 头盔', 'shǒu tào 手套', 'jǐng dí 警笛', 'duì 讲', 'shéng zi 绳子'],
            environment: ['chē kù 车库', 'xùn liàn 训练', 'jǐng bào 警报', 'tōng xùn 通讯', 'zhǐ huī 指挥', 'zhí bān 值班']
        },
        '菜市场': {
            core: ['cài fàn 农贩', 'mǎi tǔ 买土', 'cài shì chǎng 菜市场', 'shuǐ guǒ 水果'],
            items: ['bái cài 白菜', 'tǔ dòu 土豆', 'hú luó bo 胡萝卜', 'xī hóng shì 西红柿', 'huáng guā 黄瓜', 'ji 鸡', 'yú 鱼', 'ròu 肉'],
            environment: ['tǎn 摊', 'chèng 秤', 'lán zi 篮子', 'dài 袋子', 'qián 钱', 'zhāo pái 招牌']
        },
        '玩具店': {
            core: ['wán jù 玩具', 'diàn yuán 店员', 'gu gù 顾客', 'huò jià 货架'],
            items: ['jī mù 积木', 'wá wa 娃娃', 'qì chē 汽车', 'qí qiāo bǎn 七巧板', 'píng pāng qiú 乒乓球', 'zhū zhū 猪猪', 'xiǎo xióng 熊', 'qián bāo 钱包'],
            environment: ['chú chuāng 橱窗', 'zhāo pái 招牌', 'shōu yín tái 收银台', 'dēng 灯', 'yín zhī 音响', 'dì 地']
        },
        '水果店': {
            core: ['shuǐ guǒ diàn 水果店', 'diàn zhǔ 店主', 'gu kè 顾客', 'huò jià 货架'],
            items: ['píng guǒ 苹果', 'xiāng jiāo 香蕉', 'jú zi 橘子', 'yīng táo 樱桃', 'máng guǒ 芒果', 'liú lián 榴莲', 'cǎo méi 草莓', 'xī guā 西瓜'],
            environment: ['bīng xiāng 冰箱', 'chèng 秤', 'lán zi 篮子', 'dài 袋子', 'zhāo pái 招牌', 'qiá pái 价牌']
        },
        '面包店': {
            core: ['miàn bāo diàn 面包店', 'miàn bāo shī 面包师', 'kǎo lú 烤炉', 'diàn tái 店台'],
            items: ['miàn bāo 面包', 'dàn gāo 蛋糕', 'sù lā 酥拉', 'bǐ sà bǐng 比萨饼', 'mán tou 馒头', 'bǐng gān 饼干', 'tián tián 甜甜', 'liào kù 料库'],
            environment: ['kǎo xiāng 烤箱', 'jià gé 牌价', 'zhuō zi 桌子', 'yǐ zi 椅子', 'děng dài 等待', 'wén xiāng 香气']
        },
        '警察局': {
            core: ['jǐng chá 警察', 'jú zhǎng 局长', 'jǐng chē 警车', 'jǐng dí 警笛'],
            items: ['shǒu qiāng 手枪', 'shǒu kào 手铐', 'duì jiǎng 对讲机', 'jì lù qián 记录', 'wén jiàn 文件', 'dēng 灯', 'zhǐ huī 指挥', 'diàn nǎo 电脑'],
            environment: ['bàn gōng shì 办公室', 'jū liú 拘留', 'xún wèn 询问', 'děng dài 等待', 'chē kù 车库', 'dà mén 大门']
        }
    }
};