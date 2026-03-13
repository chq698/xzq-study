const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// 静态文件服务
app.use(express.static(path.join(__dirname)));

// 模拟数据
const resources = [
  {
    id: 1,
    title: 'Python编程入门',
    description: '零基础学习Python编程，从入门到精通',
    category: '编程开发',
    downloads: 1200,
    rating: 4.8,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=programming%20coding%20tutorial%20book%20cover&image_size=square'
  },
  {
    id: 2,
    title: '机器学习实战',
    description: '基于Python的机器学习算法实现与应用',
    category: '人工智能',
    downloads: 890,
    rating: 4.7,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=machine%20learning%20artificial%20intelligence%20book%20cover&image_size=square'
  },
  {
    id: 3,
    title: 'Web前端开发',
    description: 'HTML、CSS、JavaScript全栈开发教程',
    category: '编程开发',
    downloads: 1500,
    rating: 4.9,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=web%20development%20html%20css%20javascript%20book%20cover&image_size=square'
  },
  {
    id: 4,
    title: '数据库原理与应用',
    description: 'SQL数据库设计与管理实战指南',
    category: '编程开发',
    downloads: 750,
    rating: 4.6,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=database%20sql%20data%20management%20book%20cover&image_size=square'
  }
];

const categories = [
  {
    id: 1,
    name: '编程开发',
    icon: 'laptop-code',
    description: '包含各种编程语言、框架和开发工具的学习资料'
  },
  {
    id: 2,
    name: '人工智能',
    icon: 'brain',
    description: '机器学习、深度学习、神经网络等AI相关资料'
  },
  {
    id: 3,
    name: '数据分析',
    icon: 'chart-line',
    description: '数据处理、可视化、统计分析等相关资料'
  },
  {
    id: 4,
    name: '移动开发',
    icon: 'mobile-alt',
    description: 'iOS、Android、Flutter等移动应用开发资料'
  },
  {
    id: 5,
    name: '设计创意',
    icon: 'paint-brush',
    description: 'UI/UX设计、平面设计、创意设计等资料'
  },
  {
    id: 6,
    name: '职场技能',
    icon: 'briefcase',
    description: '办公软件、项目管理、沟通技巧等职场资料'
  }
];

// API路由
app.get('/api/resources', (req, res) => {
  res.json(resources);
});

app.get('/api/resources/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const resource = resources.find(r => r.id === id);
  if (resource) {
    res.json(resource);
  } else {
    res.status(404).json({ message: '资源不存在' });
  }
});

app.get('/api/categories', (req, res) => {
  res.json(categories);
});

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  if (name && email && message) {
    console.log('收到新的联系信息:', { name, email, message });
    res.json({ message: '感谢您的留言，我们会尽快与您联系！' });
  } else {
    res.status(400).json({ message: '请填写所有必填字段' });
  }
});

app.post('/api/search', (req, res) => {
  const { keyword } = req.body;
  if (keyword) {
    const results = resources.filter(r => 
      r.title.toLowerCase().includes(keyword.toLowerCase()) ||
      r.description.toLowerCase().includes(keyword.toLowerCase()) ||
      r.category.toLowerCase().includes(keyword.toLowerCase())
    );
    res.json(results);
  } else {
    res.status(400).json({ message: '请输入搜索关键词' });
  }
});

// 处理所有其他路由，返回index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// 启动服务器
app.listen(port, () => {
  console.log(`服务器运行在 http://localhost:${port}`);
});