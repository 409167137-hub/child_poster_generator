// 主要 JavaScript 逻辑
class PosterGenerator {
    constructor() {
        this.currentTaskId = null;
        this.pollInterval = null;
        this.retryCount = 0;
        this.maxRetries = 3;
        this.init();
    }

    init() {
        // 检查是否已有 API Key
        this.checkApiKey();
    }

    // 检查并加载 API Key
    checkApiKey() {
        const savedApiKey = localStorage.getItem('nano_banana_api_key');

        if (savedApiKey) {
            // 已有 API Key，直接使用
            CONFIG.API_KEY = savedApiKey;
            this.showMainContent();
        } else {
            // 没有 API Key，显示输入界面
            this.showApiKeySection();
        }
    }

    // 显示 API Key 输入界面
    showApiKeySection() {
        document.getElementById('apiKeySection').style.display = 'block';
        document.getElementById('mainContent').style.display = 'none';

        // 绑定保存按钮事件
        document.getElementById('saveApiKey').addEventListener('click', () => {
            this.saveApiKey();
        });

        // 绑定回车键保存
        document.getElementById('apiKeyInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.saveApiKey();
            }
        });
    }

    // 保存 API Key
    saveApiKey() {
        const apiKey = document.getElementById('apiKeyInput').value.trim();

        if (!apiKey) {
            alert('请输入 API Key');
            return;
        }

        // 验证 API Key 格式（简单检查长度）
        if (apiKey.length < 20) {
            alert('API Key 格式不正确，请检查');
            return;
        }

        // 保存到 localStorage
        localStorage.setItem('nano_banana_api_key', apiKey);
        CONFIG.API_KEY = apiKey;

        // 显示成功提示
        alert('API Key 已保存！');

        // 显示主内容
        this.showMainContent();
    }

    // 显示主内容
    showMainContent() {
        document.getElementById('apiKeySection').style.display = 'none';
        document.getElementById('mainContent').style.display = 'block';

        // 初始化表单
        this.initForm();

        // 添加重新设置 API Key 的选项
        this.addApiKeyResetOption();
    }

    // 初始化表单
    initForm() {
        // 绑定表单提交事件
        document.getElementById('posterForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.generatePoster();
        });

        // 绑定主题选择事件
        document.getElementById('theme').addEventListener('change', (e) => {
            const customThemeInput = document.getElementById('customTheme');
            if (e.target.value === '') {
                customThemeInput.style.display = 'block';
                customThemeInput.required = true;
            } else {
                customThemeInput.style.display = 'none';
                customThemeInput.required = false;
                customThemeInput.value = '';
            }
        });

        // 绑定示例卡片点击事件
        document.querySelectorAll('.example-card').forEach(card => {
            card.addEventListener('click', () => {
                const theme = card.dataset.theme;
                const title = card.dataset.title;
                document.getElementById('theme').value = theme;
                document.getElementById('title').value = title;
                // 滚动到表单
                document.querySelector('.input-section').scrollIntoView({ behavior: 'smooth' });
            });
        });
    }

    // 添加重新设置 API Key 的选项
    addApiKeyResetOption() {
        const header = document.querySelector('header');
        const resetBtn = document.createElement('button');
        resetBtn.className = 'reset-api-key-btn';
        resetBtn.innerHTML = '🔑 更换 API Key';
        resetBtn.onclick = () => {
            if (confirm('确定要更换 API Key 吗？')) {
                localStorage.removeItem('nano_banana_api_key');
                CONFIG.API_KEY = '';
                location.reload();
            }
        };
        header.appendChild(resetBtn);
    }

    // 生成提示词
    generatePrompt(theme, title) {
        // 获取主题相关词汇
        const themeWords = CONFIG.THEME_WORDS[theme] || this.generateDefaultWords(theme);

        return `请生成一张儿童识字小报《${theme}》，竖版 A4，学习小报版式，适合 5–9 岁孩子 认字与看图识物。

# 一、小报标题区（顶部）

**顶部居中大标题**：《${title}》
* **风格**：十字小报 / 儿童学习报感
* **文本要求**：大字、醒目、卡通手写体、彩色描边
* **装饰**：周围添加与 ${theme} 相关的贴纸风装饰，颜色鲜艳

# 二、小报主体（中间主画面）

画面中心是一幅 **卡通插画风的「${theme}」场景**：
* **整体气氛**：明亮、温暖、积极
* **构图**：物体边界清晰，方便对应文字，不要过于拥挤。

**场景分区与核心内容**
1.  **核心区域 A（主要对象）**：表现 ${theme} 的核心活动。
2.  **核心区域 B（配套设施）**：展示相关的工具或物品。
3.  **核心区域 C（环境背景）**：体现环境特征（如墙面、指示牌等）。

**主题人物**
* **角色**：1 位可爱卡通人物（职业/身份：与 ${theme} 匹配）。
* **动作**：正在进行与场景相关的自然互动。

# 三、必画物体与识字清单（Generated Content）

**请务必在画面中清晰绘制以下物体，并为其预留贴标签的位置：**

**1. 核心角色与设施：**
${themeWords.core.map(word => `- ${word}`).join('\n')}

**2. 常见物品/工具：**
${themeWords.items.map(word => `- ${word}`).join('\n')}

**3. 环境与装饰：**
${themeWords.environment.map(word => `- ${word}`).join('\n')}

*(注意：画面中的物体数量不限于此，但以上列表必须作为重点描绘对象)*

# 四、识字标注规则

对上述清单中的物体，贴上中文识字标签：
* **格式**：两行制（第一行拼音带声调，第二行简体汉字）。
* **样式**：彩色小贴纸风格，白底黑字或深色字，清晰可读。
* **排版**：标签靠近对应的物体，不遮挡主体。

# 五、画风参数
* **风格**：儿童绘本风 + 识字小报风
* **色彩**：高饱和、明快、温暖 (High Saturation, Warm Tone)
* **质量**：8k resolution, high detail, vector illustration style, clean lines.`;
    }

    // 生成默认词汇（针对未预设的主题）
    generateDefaultWords(theme) {
        return {
            core: [`${theme}场景`, '人物', '设施'],
            items: ['物品1', '物品2', '物品3', '物品4', '物品5'],
            environment: ['环境1', '环境2', '环境3']
        };
    }

    // 生成海报
    async generatePoster() {
        const form = document.getElementById('posterForm');
        const formData = new FormData(form);

        // 获取主题
        let theme = formData.get('theme');
        if (!theme) {
            theme = document.getElementById('customTheme').value;
        }

        const title = formData.get('title');
        const aspectRatio = formData.get('aspectRatio');

        if (!theme || !title) {
            alert('请填写所有必填字段');
            return;
        }

        // API Key 已在 checkApiKey() 中验证

        // 生成提示词
        const prompt = this.generatePrompt(theme, title);

        // 显示结果区域
        document.getElementById('resultSection').style.display = 'block';
        document.getElementById('posterResult').innerHTML = '';

        // 显示进度条
        document.querySelector('.progress-container').style.display = 'block';
        document.querySelector('.progress-text').textContent = '正在提交任务...';

        // 禁用生成按钮
        const generateBtn = document.querySelector('.generate-btn');
        generateBtn.disabled = true;
        document.querySelector('.btn-text').style.display = 'none';
        document.querySelector('.loading').style.display = 'inline-block';

        try {
            // 打印请求信息用于调试
            console.log('API Key (前8位):', CONFIG.API_KEY.substring(0, 8) + '...');
            console.log('请求URL:', `${CONFIG.API_BASE_URL}/jobs/createTask`);

            // 创建任务
            const taskResponse = await fetch(`${CONFIG.API_BASE_URL}/jobs/createTask`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${CONFIG.API_KEY}`
                },
                body: JSON.stringify({
                    model: 'nano-banana-pro',
                    input: {
                        prompt: prompt,
                        aspect_ratio: aspectRatio,
                        resolution: '4K',
                        output_format: 'png'
                    }
                })
            });

            console.log('响应状态:', taskResponse.status, taskResponse.statusText);

            // 检查响应状态
            if (!taskResponse.ok) {
                const errorText = await taskResponse.text();
                throw new Error(`API请求失败: ${taskResponse.status} - ${errorText}`);
            }

            const taskData = await taskResponse.json();
            console.log('任务创建响应:', taskData);

            if (taskData.code !== 200) {
                // 详细的错误信息
                const errorMsg = taskData.msg || '创建任务失败';
                console.error('API错误:', taskData);
                throw new Error(`API错误 (${taskData.code}): ${errorMsg}`);
            }

            this.currentTaskId = taskData.data.taskId;
            console.log('任务ID:', this.currentTaskId);
            document.querySelector('.progress-text').textContent = '任务已提交，正在生成海报...';

            // 开始轮询任务状态
            this.pollTaskStatus();

        } catch (error) {
            console.error('生成失败:', error);
            this.showError(`生成失败: ${error.message}`);
            this.resetButton();
        }
    }

    // 轮询任务状态
    async pollTaskStatus() {
        if (!this.currentTaskId) return;

        try {
            console.log('查询任务状态:', this.currentTaskId);
            const response = await fetch(`${CONFIG.API_BASE_URL}/jobs/recordInfo?taskId=${this.currentTaskId}`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${CONFIG.API_KEY}`
                }
            });

            console.log('查询响应状态:', response.status);

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`查询失败: ${response.status} - ${errorText}`);
            }

            const data = await response.json();
            console.log('任务状态响应:', data);

            if (data.code !== 200) {
                throw new Error(`API错误 (${data.code}): ${data.msg || '查询任务状态失败'}`);
            }

            const state = data.data.state;
            console.log('当前状态:', state);

            if (state === 'success') {
                // 任务成功，获取结果
                const result = JSON.parse(data.data.resultJson);
                console.log('生成结果:', result);
                this.displayResult(result.resultUrls[0]);
                this.resetButton();
            } else if (state === 'fail') {
                // 任务失败
                const failCode = data.data.failCode || 'UNKNOWN';
                const failMsg = data.data.failMsg || '生成失败';

                // 如果是 500 错误且还有重试次数
                if (failCode === '500' && this.retryCount < this.maxRetries) {
                    this.retryCount++;
                    document.querySelector('.progress-text').textContent = `生成失败，正在重试... (${this.retryCount}/${this.maxRetries})`;
                    console.log(`第${this.retryCount}次重试...`);

                    // 5秒后重新提交任务
                    setTimeout(() => {
                        this.generatePoster();
                    }, 5000);
                    return;
                }

                throw new Error(`生成失败 (${failCode}): ${failMsg}`);
            } else {
                // 继续等待
                const waitTime = new Date().toLocaleTimeString();
                document.querySelector('.progress-text').textContent = `正在生成海报... (状态: ${state} - ${waitTime})`;
                // 增加等待时间到3秒，减少频繁请求
                setTimeout(() => this.pollTaskStatus(), 3000);
            }

        } catch (error) {
            console.error('查询状态失败:', error);
            this.showError(`查询状态失败: ${error.message}`);
            this.resetButton();
        }
    }

    // 显示结果
    displayResult(imageUrl) {
        document.querySelector('.progress-container').style.display = 'none';

        const resultDiv = document.getElementById('posterResult');
        resultDiv.innerHTML = `
            <h3>✨ 海报生成成功！</h3>
            <img src="${imageUrl}" alt="生成的识字海报" />
            <a href="${imageUrl}" download="识字海报.png" class="download-btn">
                下载海报
            </a>
        `;

        // 滚动到结果区域
        document.getElementById('resultSection').scrollIntoView({ behavior: 'smooth' });
    }

    // 显示错误
    showError(message) {
        document.querySelector('.progress-container').style.display = 'none';
        const resultDiv = document.getElementById('posterResult');
        resultDiv.innerHTML = `
            <div class="error-message">
                <h3>❌ 生成失败</h3>
                <p>${message}</p>
            </div>
        `;
    }

    // 重置按钮状态
    resetButton() {
        const generateBtn = document.querySelector('.generate-btn');
        generateBtn.disabled = false;
        document.querySelector('.btn-text').style.display = 'inline-block';
        document.querySelector('.loading').style.display = 'none';
    }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    new PosterGenerator();
});