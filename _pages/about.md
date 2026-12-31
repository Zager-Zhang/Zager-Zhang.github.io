---
permalink: /
author_profile: false
demo_videos: true
redirect_from: 
  - /about/
  - /about.html
---
<div class="about-intro" id="about">
    <div class="about-intro-hero">
        <h1 class="about-intro-name">Mingjie Zhang <span>(张明杰)</span></h1>
        <div class="about-intro-side">
            <img class="about-intro-avatar" src="{{ '/images/profile/zmj2.webp' | relative_url }}" alt="Mingjie Zhang profile photo" width="170" height="170">
            <strong class="about-robotics"><img src="{{ '/images/icons/robotics.svg' | relative_url }}" alt="" width="28" height="28"> Robotics</strong>
        </div>
        <div class="about-education">
            <div class="about-school">
                <img src="{{ '/images/icons/hkust-gz.png' | relative_url }}" alt="" width="77" height="119">
                <div>
                    <strong>The Hong Kong University of Science and Technology (Guangzhou)</strong>
                    <p>PhD student &middot; Advised by <a href="https://robotics-star.com/people">Prof. Boyu ZHOU</a> and <a href="https://personal.hkust-gz.edu.cn/junma/people-page.html">Prof. Jun MA</a></p>
                </div>
            </div>
            <div class="about-school">
                <img src="{{ '/images/icons/sustech.png' | relative_url }}" alt="" width="190" height="189">
                <div>
                    <strong>Southern University of Science and Technology</strong>
                    <p>Research Assistant &middot; <a href="https://robotics-star.com/people">STAR Robotics Lab</a></p>
                </div>
            </div>
            <div class="about-school">
                <img src="{{ '/images/icons/nwpu.png' | relative_url }}" alt="" width="63" height="63">
                <div>
                    <strong>Northwestern Polytechnical University</strong>
                    <p>Bachelor’s degree &middot; Football Robot Base &middot; Humanoid Group</p>
                </div>
            </div>
        </div>
    </div>

    <div class="about-details">
        <p>Current focus includes:</p>
        <ul class="about-focus-list">
            <li><span class="gray-bold">Robot Navigation</span></li>
            <li><span class="gray-bold">Spatial Intelligence</span></li>
            <li><span class="gray-bold">Mobile Manipulation</span></li>
            <li><span class="gray-bold">Agentic Systems</span></li>
        </ul>
        <p>Previous research includes <span class="gray-bold">Active Exploration/Reconstruction</span> and <span class="gray-bold">Swarm Intelligence</span>.</p>
        <p>For research opportunities or collaborations, feel free to contact me at <a href="mailto:zagerzhang@gmail.com">zagerzhang@gmail.com</a> or <a href="mailto:mzhang472@connect.hkust-gz.edu.cn">mzhang472@connect.hkust-gz.edu.cn</a>.</p>
    </div>

    <div class="about-intro-links">
        <a href="mailto:{{ site.author.email }}"><i class="fas fa-envelope" aria-hidden="true"></i><span>Email</span></a>
        <a href="{{ site.author.googlescholar }}"><i class="ai ai-google-scholar" aria-hidden="true"></i><span>Google Scholar</span></a>
        <a href="https://github.com/{{ site.author.github }}"><i class="fab fa-github" aria-hidden="true"></i><span>GitHub</span></a>
        <a href="https://space.bilibili.com/636020172?spm_id_from=333.1007.0.0"><img class="contact-icon" src="{{ '/images/icons/bilibili.svg' | relative_url }}" alt="" aria-hidden="true"><span>Bilibili</span></a>
        <a href="https://www.xiaohongshu.com/user/profile/5f182ca3000000000101d354">
            <img class="contact-icon" src="{{ '/images/icons/xiaohongshu.png' | relative_url }}" alt="" aria-hidden="true">
            <span>Rednote</span>
        </a>
    </div>
</div>

<div class="publication-heading" id="publications">
    <h2 class="about-section-title">Publications</h2>
    <div class="publication-note">
        <span><strong>*</strong> equal contribution</span>
        <span><strong>†</strong> corresponding author</span>
    </div>
</div>

<div class="publication-list">
    <table class="publication-highlight" style="width:100%;border:0px;border-spacing:0px;border-collapse:separate;margin-right:auto;margin-left:auto;">
        <tr>
            <td style="padding:10px;width:25%;vertical-align:middle;border-left-style:none;border-bottom-style:none;border-top-style:none;border-right-style:none">
              {% include demo-video.html path="/images/publications/smart_exploration" label="SMART robot exploring a home and building scene memory" width=640 height=360 poster_extension=".jpg" %}
            </td>
            <td style="padding:10px;width:75%;vertical-align:middle;border-left-style:none;border-bottom-style:none;border-top-style:none;border-right-style:none">
                <papertitle class="papertitle--compact"><strong>SMART: Self-Refining Scene Memory toward Open-World Robot Autonomy</strong></papertitle>
                <br>
                <strong><u>Mingjie Zhang*</u></strong>, Tengkai Zhuang*, Xinlu Yan, Chengkai Wu, Guiyong Zheng, Jinni Zhou, Jie Mei, Jun Ma, Boyu Zhou†
                <br>
                <em>arXiv Preprint, 2026.</em><br>
                <a href="https://arxiv.org/abs/2612.09451"><img alt="Paper on arXiv" src="{{ '/images/icons/paper-arxiv.svg' | relative_url }}" width="87" height="20" /></a>
                <a href="https://github.com/Robotics-STAR-Lab/SMART"><img alt="SMART on GitHub" src="https://img.shields.io/github/stars/Robotics-STAR-Lab/SMART?style=flat&amp;logo=github&amp;label=GitHub&amp;labelColor=454d56"/></a>
                <a href="https://robotics-star.com/SMART/"><img alt="Project Page" src="https://img.shields.io/badge/Project-Page-4A90E2?logo=googlechrome&amp;logoColor=white"/></a>
                <a href="https://www.bilibili.com/video/BV1uoyfzLEkR/"><img alt="SMART overview on Bilibili" src="https://img.shields.io/badge/Video-Bilibili-FB7299?logo=bilibili&amp;logoColor=white"/></a>
                <a href="https://www.bilibili.com/video/BV1162mzVEED/"><img alt="SMART home demo on Bilibili" src="https://img.shields.io/badge/Home-Demo-FB7299?logo=bilibili&amp;logoColor=white"/></a>
                <br>
            </td>
        </tr>
    </table>
    <table style="width:100%;border:0px;border-spacing:0px;border-collapse:separate;margin-right:auto;margin-left:auto;">
        <tr>
            <td style="padding:10px;width:25%;vertical-align:middle;border-left-style:none;border-bottom-style:none;border-top-style:none;border-right-style:none">
              {% include demo-video.html path="/images/publications/hero_real_world" label="HERO robot exploring an underground parking garage" width=640 height=360 poster_extension=".jpg" %}
            </td>
            <td style="padding:10px;width:75%;vertical-align:middle;border-left-style:none;border-bottom-style:none;border-top-style:none;border-right-style:none">
                <papertitle class="papertitle--compact"><strong>HERO: Hierarchical Region-Aware Reinforcement Learning for Autonomous Exploration</strong>
                </papertitle>
                <br>
                Xulin Xiao, Shengyi Liang, <strong><u>Mingjie Zhang</u></strong>, Chengkai Wu, Chen Chen, Zhigang Li, Jinni Zhou, Jun Ma, Boyu Zhou†
                <br>
                <em>Submitted to ICRA 2027.</em><br>
                <a href="https://arxiv.org/abs/2611.30072"><img alt="Paper on arXiv" src="{{ '/images/icons/paper-arxiv.svg' | relative_url }}" width="87" height="20" /></a>
                <a href="https://www.bilibili.com/video/BV1tHaA6qEao/"><img alt="Bilibili" src="https://img.shields.io/badge/Video-Bilibili-FB7299?logo=bilibili&logoColor=white"/></a>
                <br>
            </td>
        </tr>
    </table>
    <table style="width:100%;border:0px;border-spacing:0px;border-collapse:separate;margin-right:auto;margin-left:auto;">
        <tr onmouseout="nightsight_stop()" onmouseover="nightsight_start()">
            <td style="padding:10px;width:25%;vertical-align:middle;border-left-style:none;border-bottom-style:none;border-top-style:none;border-right-style:none">
              {% include demo-video.html path="/images/publications/continuous_mobile_manipulation" label="Continuous Mobile Manipulation Demonstration" width=480 height=270 poster_extension=".webp" %}
            </td>
            <td style="padding:10px;width:75%;vertical-align:middle;border-left-style:none;border-bottom-style:none;border-top-style:none;border-right-style:none">
                <papertitle class="papertitle--compact"><strong>Synergizing Efficiency and Reliability for Continuous Mobile Manipulation</strong>
                </papertitle>
                <br>
                Chengkai Wu, Ruilin Wang*, Yixin Zeng*, Jiayuan Wang, <strong><u>Mingjie Zhang</u></strong>, Guiyong Zheng, Qun Niu, Juepeng Zheng, Jun Ma, Boyu Zhou†
                <br>
                <em>arXiv Preprint, 2026. </em><br>
                <a href="https://arxiv.org/abs/2604.05430"><img alt="Paper on arXiv" src="{{ '/images/icons/paper-arxiv.svg' | relative_url }}" width="87" height="20" /></a>
                <a href="https://www.youtube.com/playlist?list=PLP8ODnrItLYElLIj5ccyav-XfCGXY0pJf"><img alt="YouTube" src="https://img.shields.io/badge/Video-YouTube-FF0000?style=flat&logo=youtube&logoColor=white"/></a>
                <br>
            </td>
        </tr>
    </table>
    <table class="publication-highlight" style="width:100%;border:0px;border-spacing:0px;border-collapse:separate;margin-right:auto;margin-left:auto;">
        <tr onmouseout="nightsight_stop()" onmouseover="nightsight_start()">
            <td style="padding:10px;width:25%;vertical-align:middle;border-left-style:none;border-bottom-style:none;border-top-style:none;border-right-style:none">
              {% include demo-video.html path="/images/publications/c2_explorer_forest_demo" label="C²-Explorer Demonstration" width=600 height=338 poster_extension=".webp" %}
            </td>
            <td style="padding:10px;width:75%;vertical-align:middle;border-left-style:none;border-bottom-style:none;border-top-style:none;border-right-style:none">
                <papertitle class="papertitle--compact"><strong>C²-Explorer: Contiguity-Driven Task Allocation with Connectivity-Aware Task Representation for Decentralized Multi-UAV Exploration</strong>
                </papertitle>
                <br>
                Xinlu Yan*, <strong><u>Mingjie Zhang*</u></strong>, Yuhao Fang, Yanke Sun, Jun Ma, Youmin Gong, Boyu Zhou†, Jie Mei†
                <br>
                <em>IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS), 2026. </em><br>
                <a href="https://arxiv.org/abs/2603.07699"><img alt="Paper on arXiv" src="{{ '/images/icons/paper-arxiv.svg' | relative_url }}" width="87" height="20" /></a>
                <a href="https://github.com/Robotics-STAR-Lab/C2-Explorer">
                    <img alt="Code" src="https://img.shields.io/github/stars/Robotics-STAR-Lab/C2-Explorer?style=flat&amp;logo=github&amp;label=GitHub&amp;labelColor=454d56" />
                </a>
                <a href='https://robotics-star.com/C2-Explorer/'><img src='https://img.shields.io/badge/Project-Page-4A90E2?logo=googlechrome&logoColor=white' alt='Project Page'></a>
                <a href='https://www.bilibili.com/video/BV1U5N3zgE4p/'><img src='https://img.shields.io/badge/Video-Bilibili-FB7299?logo=bilibili&logoColor=white' alt='Video'></a>
                <br>
            </td>
        </tr>
    </table>
    <table style="width:100%;border:0px;border-spacing:0px;border-collapse:separate;margin-right:auto;margin-left:auto;">
        <tr onmouseout="nightsight_stop()" onmouseover="nightsight_start()">
            <td style="padding:10px;width:25%;vertical-align:middle;border-left-style:none;border-bottom-style:none;border-top-style:none;border-right-style:none">
              {% include demo-video.html path="/images/publications/onfly" label="OnFly Demonstration" width=600 height=338 poster_extension=".webp" %}
            </td>
            <td style="padding:10px;width:75%;vertical-align:middle;border-left-style:none;border-bottom-style:none;border-top-style:none;border-right-style:none">
                <papertitle><strong>OnFly: Onboard Zero-Shot Aerial Vision-Language Navigation toward Safety and Efficiency</strong>
                </papertitle>
                <br>
                Guiyong Zheng, Yueting Ban, <strong><u>Mingjie Zhang</u></strong>, Juepeng Zheng, Boyu Zhou†
                <br>
                <em>IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS), 2026. </em><br>
                <a href="http://arxiv.org/abs/2603.10682"><img alt="Paper on arXiv" src="{{ '/images/icons/paper-arxiv.svg' | relative_url }}" width="87" height="20" /></a>
                <a href="https://github.com/Robotics-STAR-Lab/OnFly">
                    <img alt="Code" src="https://img.shields.io/github/stars/Robotics-STAR-Lab/OnFly?style=flat&amp;logo=github&amp;label=GitHub&amp;labelColor=454d56" />
                </a>
                <a href='https://robotics-star.com/OnFly/'><img src='https://img.shields.io/badge/Project-Page-4A90E2?logo=googlechrome&logoColor=white' alt='Project Page'></a>
                <a href="https://www.bilibili.com/video/BV1QpwczVEZt/"><img alt="Bilibili" src="https://img.shields.io/badge/Video-Bilibili-FB7299?logo=bilibili&logoColor=white"/></a>
                <br>
            </td>
        </tr>
    </table>
    <table class="publication-highlight" style="width:100%;border:0px;border-spacing:0px;border-collapse:separate;margin-right:auto;margin-left:auto;">
        <tr onmouseout="nightsight_stop()" onmouseover="nightsight_start()">
            <td style="padding:10px;width:25%;vertical-align:middle;border-left-style:none;border-bottom-style:none;border-top-style:none;border-right-style:none">
              {% include demo-video.html path="/images/publications/apexnav_demo" label="ApexNav Demonstration" width=400 height=226 poster_extension=".webp" %}
            </td>
            <td style="padding:10px;width:75%;vertical-align:middle;border-left-style:none;border-bottom-style:none;border-top-style:none;border-right-style:none">
                <papertitle><strong>ApexNav: An Adaptive Exploration Strategy for Zero-Shot Object Navigation with Target-centric Semantic Fusion</strong>
                </papertitle>
                <br>
                <strong><u>Mingjie Zhang</u></strong>, Yuheng Du, Chengkai Wu, Jinni Zhou, Zhenchao Qi, Jun Ma, Boyu Zhou†
                <br>
                <em>IEEE Robotics and Automation Letters (RAL), 2025. <br>
                IEEE International Conference on Robotics and Automation (ICRA), 2026. </em><br>
                <a href="https://arxiv.org/abs/2504.14478"><img alt="Paper on arXiv" src="{{ '/images/icons/paper-arxiv.svg' | relative_url }}" width="87" height="20" /></a>
                <a href="https://ieeexplore.ieee.org/document/11150727"><img alt="IEEE" src="https://img.shields.io/badge/Paper-IEEE-003C71?style=flat&logo=ieee&logoColor=white"/></a>
                <a href="https://github.com/Robotics-STAR-Lab/ApexNav">
                    <img alt="Code" src="https://img.shields.io/github/stars/Robotics-STAR-Lab/ApexNav?style=flat&amp;logo=github&amp;label=GitHub&amp;labelColor=454d56" />
                </a>
                <a href='https://robotics-star.com/ApexNav'><img src='https://img.shields.io/badge/Project-Page-4A90E2?logo=googlechrome&logoColor=white' alt='Project Page'></a>
                <a href="https://www.bilibili.com/video/BV1tJVgz4EJT"><img alt="Bilibili" src="https://img.shields.io/badge/Video-Bilibili-FB7299?logo=bilibili&logoColor=white"/></a>
                <br>
            </td>
        </tr>
    </table>
    <table class="publication-highlight" style="width:100%;border:0px;border-spacing:0px;border-collapse:separate;margin-right:auto;margin-left:auto;">
        <tr onmouseout="nightsight_stop()" onmouseover="nightsight_start()">
            <td style="padding:10px;width:25%;vertical-align:middle;border-left-style:none;border-bottom-style:none;border-top-style:none;border-right-style:none">
              {% include demo-video.html path="/images/publications/pisa" label="SOAR Demonstration" width=600 height=338 poster_extension=".webp" %}
            </td>
            <td style="padding:10px;width:75%;vertical-align:middle;border-left-style:none;border-bottom-style:none;border-top-style:none;border-right-style:none">
                <papertitle><strong>SOAR: Simultaneous Exploration and Photographing with Heterogeneous UAVs for Fast Autonomous Reconstruction</strong>
                </papertitle>
                <br>
                <strong><u>Mingjie Zhang*</u></strong>, Chen Feng*, Zengzhi Li, Guiyong Zheng, Yiming Luo, Zhu Wang, Jinni Zhou, Shaojie Shen, and Boyu Zhou†
                <br>
                <em>IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS), 2024. <strong><font color="red">(Oral)</font></strong> </em><br>
                <a href="https://arxiv.org/abs/2409.02738"><img alt="Paper on arXiv" src="{{ '/images/icons/paper-arxiv.svg' | relative_url }}" width="87" height="20" /></a>
                <a href="https://ieeexplore.ieee.org/document/10801474"><img alt="IEEE" src="https://img.shields.io/badge/Paper-IEEE-003C71?style=flat&logo=ieee&logoColor=white"/></a>
                <a href="https://github.com/Robotics-STAR-Lab/SOAR">
                    <img alt="Code" src="https://img.shields.io/github/stars/Robotics-STAR-Lab/SOAR?style=flat&amp;logo=github&amp;label=GitHub&amp;labelColor=454d56" />
                </a>
                <a href='https://robotics-star.com/SOAR/'><img src='https://img.shields.io/badge/Project-Page-4A90E2?logo=googlechrome&logoColor=white' alt='Project Page'></a>
                <a href="https://www.bilibili.com/video/BV1G1421Q79m"><img alt="Bilibili" src="https://img.shields.io/badge/Video-Bilibili-FB7299?logo=bilibili&logoColor=white"/></a>
                <a href="https://www.bilibili.com/video/BV1wEyHYjEAq"><img alt="Bilibili" src="https://img.shields.io/badge/Talk-Bilibili-purple"/></a>
                <br>
            </td>
        </tr>
    </table>
    <table style="width:100%;border:0px;border-spacing:0px;border-collapse:separate;margin-right:auto;margin-left:auto;">
        <tr onmouseout="nightsight_stop()" onmouseover="nightsight_start()">
            <td style="padding:10px;width:25%;vertical-align:middle;border-left-style:none;border-bottom-style:none;border-top-style:none;border-right-style:none">
              {% include demo-video.html path="/images/publications/fc" label="FC-Planner Demonstration" width=600 height=388 poster_extension=".webp" %}
            </td>
            <td style="padding:10px;width:75%;vertical-align:middle;border-left-style:none;border-bottom-style:none;border-top-style:none;border-right-style:none">
                <papertitle><strong>FC-Planner: A Skeleton-guided Planning Framework for Fast Aerial Coverage of Complex 3D Scenes</strong>
                </papertitle>
                <br>
                Chen Feng, Haojia Li, <strong><u>Mingjie Zhang</u></strong>, Xinyi Chen, Boyu Zhou†, and Shaojie Shen
                <br>
                <em>IEEE International Conference on Robotics and Automation (ICRA), 2024. 
                <br>
                <strong><font color="red">(Best Paper Award on UAV Finalists)</font></strong></em><br>
                <a href='https://arxiv.org/pdf/2309.13882.pdf'>
                    <img alt="Paper on arXiv" src="{{ '/images/icons/paper-arxiv.svg' | relative_url }}" width="87" height="20" />
                </a>
                <a href="https://ieeexplore.ieee.org/document/10610621"><img alt="IEEE" src="https://img.shields.io/badge/Paper-IEEE-003C71?style=flat&logo=ieee&logoColor=white"/></a>
                <a href="https://github.com/HKUST-Aerial-Robotics/FC-Planner">
                    <img alt="Code" src="https://img.shields.io/github/stars/HKUST-Aerial-Robotics/FC-Planner?style=flat&amp;logo=github&amp;label=GitHub&amp;labelColor=454d56" />
                </a>
                <a href='https://hkust-aerial-robotics.github.io/FC-Planner/'>
                    <img src='https://img.shields.io/badge/Project-Page-4A90E2?logo=googlechrome&logoColor=white' alt='Project Page'>
                </a>
                <a href="https://www.youtube.com/watch?v=U-X4OddXI88">
                    <img alt="YouTube" src="https://img.shields.io/badge/Video-YouTube-FF0000?style=flat&logo=youtube&logoColor=white"/>
                </a>
                <a href="https://www.bilibili.com/video/BV1Fr421j7oC/?spm_id_from=333.999.0.0&vd_source=0af61c122e5e37c944053b57e313025a">
                    <img alt="Talk" src="https://img.shields.io/badge/Talk-BiliBili-purple"/>
                </a>
                <br>
            </td>
        </tr>
    </table>
    <table style="width:100%;border:0px;border-spacing:0px;border-collapse:separate;margin-right:auto;margin-left:auto;">
        <tr onmouseout="nightsight_stop()" onmouseover="nightsight_start()">
            <td style="padding:10px;width:25%;vertical-align:middle;border-left-style:none;border-bottom-style:none;border-top-style:none;border-right-style:none">
              <img src="{{ '/images/publications/CARIC.webp' | relative_url }}" alt="CARIC Demonstration" width="840" height="470" loading="lazy" decoding="async">
            </td>
            <td style="padding:10px;width:75%;vertical-align:middle;border-left-style:none;border-bottom-style:none;border-top-style:none;border-right-style:none">
                <papertitle><strong>Cooperative Aerial Robot Inspection Challenge: A Benchmark for Heterogeneous Multi-UAV Planning and Lessons Learned</strong>
                </papertitle>
                <br>
                Muqing Cao, Thien-Minh Nguyen, Shenghai Yuan, Andreas Anastasiou, Angelos Zacharia, Savvas Papaioannou, Panayiotis Kolios, Christos G Panayiotou, Marios M Polycarpou, Xinhang Xu, <strong><u>Mingjie Zhang</u></strong>, Fei Gao, Boyu Zhou, Ben M Chen, Lihua Xie
                <br>
                <em>IEEE Robotics Automation & Magazine (RAM), 2025. </em><br>
                <a href="https://arxiv.org/abs/2501.06566"><img alt="Paper on arXiv" src="{{ '/images/icons/paper-arxiv.svg' | relative_url }}" width="87" height="20" /></a>
                <a href="https://ieeexplore.ieee.org/document/11079769"><img alt="IEEE" src="https://img.shields.io/badge/Paper-IEEE-003C71?style=flat&logo=ieee&logoColor=white"/></a>
                <a href='https://ntu-aris.github.io/caric/'><img src='https://img.shields.io/badge/Project-Page-4A90E2?logo=googlechrome&logoColor=white' alt='Project Page'></a>
                <a href="https://www.youtube.com/watch?v=8u5hj2oZ-VY&t=66s"><img alt="Youtube" src="https://img.shields.io/badge/Video-YouTube-FF0000?style=flat&logo=youtube&logoColor=white"/></a>
                <br>
            </td>
        </tr>
    </table>
</div>


<h2 class="about-section-title" id="service">Service</h2>

<ul class="service-list">
    <li>
        <span class="service-label">Conference Reviewer</span>
        <span class="service-meta">ICRA, IROS</span>
    </li>
    <li>
        <span class="service-label">Journal Reviewer</span>
        <span class="service-meta">RA-L, T-RO, JFR, TASE</span>
    </li>
</ul>

<h2 class="about-section-title" id="honors">Selected Honors</h2>

<ul class="selected-honors">
    <li class="honor-featured">
        <span class="honor-title">IEEE ICRA Best Paper Award on UAV Finalists</span>
        <span class="honor-meta">2024 | IEEE Robotics & Automation Society</span>
    </li>
    <li class="honor-featured">
        <span class="honor-title">National Scholarship</span>
        <span class="honor-meta">2022 & 2023 | Ministry of Education of P.R. China</span>
    </li>
</ul>

<details class="honors-more">
    <summary><span class="honors-toggle-open">Show more honors</span><span class="honors-toggle-close">Hide extra honors</span></summary>

    <ul class="selected-honors selected-honors--extra">
    <li>
        <span class="honor-title">Outstanding Graduate</span>
        <span class="honor-meta">2024 | Northwestern Polytechnical University</span>
    </li>
    <li>
        <span class="honor-title">Outstanding Student</span>
        <span class="honor-meta">2021, 2022 & 2023 | Northwestern Polytechnical University</span>
    </li>
    <li>
        <span class="honor-title">Cooperative Aerial Robots Inspection Challenge 3rd Place</span>
        <span class="honor-meta">2023 | IEEE Conference on Decision and Control (CDC)</span>
    </li>
    <li>
        <span class="honor-title">Yat-sen Challenge of Intelligent Cooperative Robots 1st Prize</span>
        <span class="honor-meta">2023 | Sun Yat-sen University</span>
    </li>
    <li>
        <span class="honor-title">National Robot Championship Competition First Prize</span>
        <span class="honor-meta">2021 & 2022 | CAAI</span>
    </li>
    <li>
        <span class="honor-title">International Underwater Robot Competition First Prize</span>
        <span class="honor-meta">2021 | Organizing Committee of IURC</span>
    </li>
    </ul>
</details>
