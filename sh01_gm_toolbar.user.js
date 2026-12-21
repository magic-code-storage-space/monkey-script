// ==UserScript==
// @name         sh01_gm_toolbar
// @namespace    http://tampermonkey.net/
// @version      0.2.6
// @description  SH01-GM-页面工具
// @author       dong.luo@happyelements.com
// @include      /^http[s]*:\/\/.*\.happyelements\.net\/royal.*$/
// @include      /^http[s]*:\/\/.*\.happyelements\.net\/gm\/.*$/
// @include      /^http[s]*:\/\/.*\.sh-zero-one\.com.*$/
// @include      /^http[s]*:\/\/.*localhost.*$/
// @include      /^http[s]*:\/\/.*127\.0\.0\.1.*$/
// @require      https://apps.bdimg.com/libs/jquery/2.1.4/jquery.min.js
// @require      http://game.he/js/select2/select2.min.js
// @grant        none
// ==/UserScript==


(function() {
  'use strict';

  // select2 公共CDN资源
  // https://cdn.jsdelivr.net/npm/select2@4.0.13/dist/js/select2.min.js
  // https://cdn.jsdelivr.net/npm/select2@4.0.13/dist/css/select2.min.css

  //==========================================
  // var $ = window.jQuery;
  var $ = window.jQuery.noConflict(true);

  // 时间戳转换成时间
  handlerTimestampShow();

  // select2 改造规则：页面路径 -> 需要改造的 select 选择器
  var SELECT2_RULES = [
    {path: '/gm/newUserData/getUserData', selector: '#getUserData_modelName'}
    ,{path: '/gm/index', selector: '#selectEnv_envDesc'}
    ,{path: '/gm/selectEnv.action', selector: '#selectEnv_envDesc'}
  ];

  // 页面元素隐藏规则：页面路径 -> 需要隐藏的选择器
  var HIDE_RULES = [
    {path: '/gm/newUserData/getUserData', selector: '#fixFullLivesTimeByUidFile'}
  ];

  // 隐藏指定页面中的元素
  hidePageElements();

  // NewUserDataAction#modelDAOMap：模块名(key) -> Model 类名（不带 Model 后缀）
  var MODEL_NAME_MAP = {
    '用户帐号模块': 'UserAuth',
    '用户帐号扩展模块': 'UserAuthExtend',
    '用户模块': 'User',
    '用户通讯模块': 'UserCommunication',
    '用户通用活动模块': 'UserActivity',
    '用户扩展模块': 'UserExtend',
    '用户历史数据（多设备共享）': 'UserHistory',
    '用户资产': 'UserInventoryCas',
    '用户额外资产': 'UserInventory',
    '用户资产日志': 'UserInventoryLog',
    '关卡公共': 'UserLevelPublic',
    '关卡': 'UserLevel',
    '关卡日志': 'UserLevelLog',
    '关卡扩展': 'UserLevelExtra',
    '区域建造': 'UserArea',
    '循环任务': 'UserMadness',
    '公会': 'UserTeam',
    '公会体力': 'UserTeamHelp',
    '引导': 'UserGuide',
    '月卡': 'UserBattlePass',
    '用户匹配分组': 'UserMatchGroup',
    '用户匹配': 'UserMatch',
    '用户支付数据': 'UserPay',
    '用户支付历史': 'UserPayHistory',
    '用户礼包': 'Store',
    '用户礼包-玩家存档': 'StoreSingle',
    '客服系统': 'UserCustomer',
    '气球赛': 'UserParasailingDevice',
    '挖宝活动': 'UserDigGemDevice',
    '收集系统': 'UserAlbum',
    '个人信息系统': 'UserPersonalInfo',
    '荷气生财': 'UserElimination',
    '分享得体力': 'UserShareGainLifeInfo',
    '连续礼包': 'UserEndlessTreasure',
    '加十步': 'UserTenStep',
    '买量关': 'UserStoryLevel',
    'mission活动': 'UserMission',
    '邮件': 'UserMail',
    '兑换码': 'UserRedemption',
    '发射弹力球活动': 'UserBounceBall',
    '拼图活动': 'UserPuzzleBreak',
    '评分系统': 'UserJumpAppStore',
    '疾速挑战赛': 'UserSpaceMission',
    '投篮赛': 'UserBasketball',
    '投篮赛-多设备': 'UserBasketballDevice',
    '惊喜魔盒': 'UserMagicBox',
    '集卡活动': 'UserCardCollection',
    '小游戏平台任务': 'UserPlatformTask',
    '拯救小动物': 'UserAnimalRescue',
    '快艇竞赛（1v1）玩家匹配信息': 'UserSpeedboatDuelMatch',
    '快艇竞赛（1v1）': 'UserSpeedboatDuel',
    '一次性消息订阅（多设备共享）': 'UserSubscribeMsg',
    '二合活动': 'UserMergeChess',
    '微信平台功能（玩家多设备共享）': 'UserWxFeature',
    '微信平台功能（玩家多设备共享，他人可修改）': 'UserWxFeaturePublic',
    '广告': 'UserAdvert',
    '小黄鸭': 'UserDuckRace',
    '周年庆签到': 'UserAnniversaryCheckin',
    '美味二合': 'UserMergeDelicious',
    '动态关卡推理': 'UserDynamicLevel',
    '掘金礼包': 'UserCoinLevelPack',
    '掘金礼包-多设备': 'UserCoinLevelPackDevice',
    '挖宝优化': 'UserGemOptimize',
    '黑名单': 'UserRankBanned',
    '小动物优化': 'UserAnimalRescueOptimize',
    '每日签到': 'UserDailyCheckin',
    '充值返利': 'UserCoinBank',
    '满级赛-单设备': 'UserLeagueDevice',
    '奖杯赛（单设备数据）': 'UserTrophyContestDevice',
    '奖杯赛（多设备共享）': 'UserTrophyContestShared',
    '疾速挑战V2（单设备数据）': 'UserRacingChallengeDevice',
    '疾速挑战V2（多设备共享）': 'UserRacingChallengeShared',
    '火山夺宝（单设备数据）': 'UserLavaContestDevice',
    '火山夺宝（多设备共享）': 'UserLavaContestShared',
    '极限营救': 'UserLimitRescue',
    '二合三期': 'UserMergeFlower'
  };

  // 指定页面的 select 改造成 select2（带搜索的下拉框）
  initSelect2();

  // 时间戳转换成时间
  function handlerTimestampShow() {
    var pageUrl = window.location.pathname;
    if (pageUrl.indexOf("/newUserData/getUserData.action") == -1
        && pageUrl.indexOf("/bean/getData.action") == -1
        && pageUrl.indexOf("/userMatch/getUserData.action") == -1) {
      return;
    }

    // 插入样式
    doJsonFormatShow();

    const timerId = setInterval(function(){
      var $numbers = $(".number", $("#pre_json_show"));
      $numbers.each(function() {
        // 一个节点只处理一次
        var transFlag = $(this).attr('transFlag');
        if (transFlag == "1") {
          return;
        }
        $(this).attr('transFlag', '1'); // 设置已处理标识

        // 尝试将数字转换成时间戳
        var dateInfo = timestampFormat($(this).html());
        if (dateInfo) {
          $(this).after(dateInfo);
        }
      });

      // 所有数字节点均处理完毕（含页面无数字节点的情况）后停止定时器
      if ($numbers.length === 0
          || $numbers.filter(function() {
            return $(this).attr('transFlag') != "1";
          }).length === 0) {
        clearInterval(timerId);
      }
    }, 100);
  }
  function timestampFormat(timeInfo) {
    if (!timeInfo) {
      return "";
    }
    if (/[^\d]/.test(timeInfo)) {
      return "";
    }

    if (timeInfo.length == 5 && timeInfo >= 18262 && timeInfo <= 29220) {
      // 格式一：第N天
      // 18262  2020-01-01 00:00:00
      // 29220  2050-01-01 00:00:00
      timeInfo = timeInfo * 24 * 60 * 60 * 1000 - 28800000;

    }else if(timeInfo.length == 10 && timeInfo >= 1577808000 && timeInfo <= 2524579200) {
      // 格式二：时间戳（单位秒）
      // 1577808000 2020-01-01 00:00:00
      // 2524579200 2050-01-01 00:00:00
      timeInfo = timeInfo * 1000;
    }

    // 时间戳检查
    if (timeInfo < 1577808000000 || timeInfo > 2524579200000) {
      return "";
    }

    var dateInfo = timestampToTime(timeInfo);
    if (!dateInfo) {
      return "";
    }
    return ',<span style="padding-left:20px; color: #0366d6;">// '+dateInfo+'</span>';
  }
  function timestampToTime(timestamp) { // 毫秒 1533773345000
    const dateObj = new Date(+timestamp); // ps, 必须是数字类型，不能是字符串, +运算符把字符串转化为数字，更兼容
    const year = dateObj.getFullYear(); // 获取年，
    const month = pad(dateObj.getMonth() + 1); // 获取月，必须要加1，因为月份是从0开始计算的
    const date = pad(dateObj.getDate()); // 获取日，记得区分getDay()方法是获取星期几的。
    const hours = pad(dateObj.getHours()); // 获取时, pad函数用来补0
    const minutes = pad(dateObj.getMinutes()); // 获取分
    const seconds = pad(dateObj.getSeconds()); // 获取秒
    return year + '-' + month + '-' + date + ' ' + hours + ':' + minutes + ':' + seconds;
  }
  function pad(str) {
    return +str >= 10 ? str : '0' + str
  }


  function doJsonFormatShow() {
    var td = $("#originJsonData").parent("td");
    var oldHtmlCode = td.html();
    var jsonString = $("#originJsonData").val();
    td.html(genJsonFormatShowHtmlCode());

    if (jsonString) {
      try {
        var jsonObj = $.parseJSON(jsonString);
        var formattedJson = JSON.stringify(jsonObj, undefined, 2);
        $("#pre_json_show").html(buildFoldableJsonHtml(formattedJson));
      } catch (e) {
        // JSON解析失败时原样展示，避免异常中断后续的编辑区搬移和按钮绑定
        $("#pre_json_show").text(jsonString);
      }
    }
    $("#div_json_edit").html(oldHtmlCode);


    $("#a_json_show").click(function (){
      $("#div_json_show").css({"display":"block"});
      $("#div_json_edit, #setUserData_0").css({"display":"none"});
      return false;
    });
    $("#a_json_edit").click(function (){
      $("#div_json_show").css({"display":"none"});
      $("#div_json_edit, #setUserData_0").css({"display":"block"});
      return false;
    });

    // JSON对象/数组的折叠展开（事件委托，避免重新渲染后事件丢失）
    $("#pre_json_show").off('click.jsonfold').on('click.jsonfold', '.jfold', function (e) {
      e.preventDefault();
      e.stopPropagation();
      var $block = $(this).closest('.jblock');
      var collapsed = !$block.hasClass('collapsed');
      $block.toggleClass('collapsed', collapsed);
      $(this).text(collapsed ? '▸' : '▾');

      // 折叠时在块头尾部显示省略的行数
      var $summary = $block.children('.jfoldable').find('.jfold-summary');
      if (collapsed) {
        $summary.text(' … (' + $summary.attr('data-count') + ' 行，'
            + $summary.attr('data-elements') + ' 个元素)');
      } else {
        $summary.text('');
      }
    });

    $("#a_json_show").click();
  }

  function genJsonFormatShowHtmlCode() {
    var htmlCode = '<style>\n' +
        '.ld-toolbar .string {color: green;}\n' +
        '.ld-toolbar .number {color: darkorange;}\n' +
        '.ld-toolbar .boolean {color: blue;}\n' +
        '.ld-toolbar .null {color: magenta;}\n' +
        '.ld-toolbar .key {color: red;}\n' +
        '.ld-toolbar .nav{height: 30px; line-height: 100%; font-size: 16px;}\n' +
        '.ld-toolbar .nav a{padding:0 20px 30px 0;}\n' +
        '.ld-toolbar #pre_json_show{font-family: Monaco, Menlo, Consolas, "Courier New", monospace; line-height: 140%;}\n' +
        '.ld-toolbar .jline{display:block;}\n' +
        '.ld-toolbar .jline::before{content:""; display:inline-block; width:24px;}\n' +
        '.ld-toolbar .jfoldable::before{content:none;}\n' +
        '.ld-toolbar .jfold{cursor:pointer; user-select:none; display:inline-block; width:24px; color:#888; font-weight:bold; font-size:20px; line-height:1; vertical-align:middle;}\n' +
        '.ld-toolbar .jblock.collapsed > .jchildren{display:none;}\n' +
        '.ld-toolbar .jfold-summary{color:#999; font-style:italic;}\n' +
        '</style>\n' +
        '<div class="ld-toolbar">\n' +
        '  <div class="nav"><a id="a_json_show" href="#">查看</a><a id="a_json_edit" href="#">编辑</a></div>\n' +
        '  <div id="div_json_show" style="display:block;"><pre id="pre_json_show"></pre></div>\n' +
        '  <div id="div_json_edit" style="display:none;"></div>\n' +
        '</div>';
    return htmlCode;
  }

  // 把格式化后的 JSON 文本按行渲染为可折叠结构（对象/数组可折叠展开）
  function buildFoldableJsonHtml(json) {
    var lines = json.split('\n');
    var i = 0;

    function indentOf(s) {
      return s.length - s.replace(/^ */, '').length;
    }

    function renderBlock(headerIndent) {
      var line = lines[i++];
      var headerHtml = '<span class="jline jfoldable"><span class="jfold">▾</span>'
          + syntaxHighlight(line)
          + '<span class="jfold-summary"></span></span>';
      var childrenHtml = '<span class="jchildren">';
      var childCount = 0;
      var memberCount = 0;

      while (i < lines.length) {
        var l = lines[i];
        var ind = indentOf(l);
        var t = l.trim();
        // 匹配到与本块头同缩进的结束行
        if (ind === headerIndent && /^[}\]]/.test(t)) {
          childrenHtml += '<span class="jline">' + syntaxHighlight(l) + '</span>';
          i++;
          break;
        }
        // 块内直接成员行：缩进 = 块头缩进 + 2（JSON.stringify 2 空格缩进）
        if (ind === headerIndent + 2) {
          memberCount++;
        }
        if (/[{[]$/.test(t)) {
          childrenHtml += renderBlock(ind);   // 递归渲染子块
          childCount++;
        } else {
          childrenHtml += '<span class="jline">' + syntaxHighlight(l) + '</span>';
          i++;
        }
        childCount++;
      }

      headerHtml = headerHtml.replace('<span class="jfold-summary"></span>',
          '<span class="jfold-summary" data-count="' + childCount
          + '" data-elements="' + memberCount + '"></span>');
      childrenHtml += '</span>'; // 闭合 .jchildren
      return '<span class="jblock">' + headerHtml + childrenHtml + '</span>';
    }

    var result = '';
    while (i < lines.length) {
      var t = lines[i].trim();
      if (/[{[]$/.test(t)) {
        result += renderBlock(indentOf(lines[i]));
      } else {
        result += '<span class="jline">' + syntaxHighlight(lines[i]) + '</span>';
        i++;
      }
    }
    return result;
  }

  // 高亮显示JSON字符串
  function syntaxHighlight(json) {
    json = json.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return json.replace(
        /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,
        function(match) {
          var cls = 'number';
          if (/^"/.test(match)) {
            if (/:$/.test(match)) {
              cls = 'key';
            } else if(/^"(\d+)"$/.test(match)) {
              cls = 'number';
              match = getCleanValue(match);

            } else if (/^"(true|false)"$/.test(match)) {
              cls = 'boolean';
              match = getCleanValue(match);

            } else {
              cls = 'string';
            }
          } else if (/true|false/.test(match)) {
            cls = 'boolean';
          } else if (/null/.test(match)) {
            cls = 'null';
          }
          return '<span class="' + cls + '">' + match
              + '</span>';
        });
  }

  // 将指定页面中的 select 改造成 select2（带搜索的下拉框）
  function initSelect2() {
    var pageUrl = window.location.pathname;
    var selectors = [];
    SELECT2_RULES.forEach(function (rule) {
      if (pageUrl.indexOf(rule.path) != -1) {
        selectors.push(rule.selector);
      }
    });
    if (selectors.length === 0) {
      return;
    }
    if (!$.fn || !$.fn.select2) {
      // select2 资源加载失败（如 CDN 被拦截）时静默跳过，不影响原有功能
      return;
    }

    injectSelect2Resource();

    // 页面 DOM 未就绪时等 DOMContentLoaded 后再处理
    var $targets = $(selectors.join(','));
    if ($targets.length === 0 && document.readyState === 'loading') {
      $(function () {
        doInitSelect2($(selectors.join(',')));
      });
      return;
    }
    doInitSelect2($targets);
  }

  function injectSelect2Resource() {
    if (!document.getElementById('ld-select2-css')) {
      $('<link>', {
        id: 'ld-select2-css',
        rel: 'stylesheet',
        href: 'http://game.he/js/select2/select2.min.css'
      }).appendTo(document.head);
    }
    if (!document.getElementById('ld-select2-style')) {
      var style = document.createElement('style');
      style.id = 'ld-select2-style';
      style.textContent =
        '.select2-container{min-width:120px; max-width:500px;}' +
        '.select2-container--default .select2-selection--single{height:30px; line-height:28px;}' +
        '.select2-container--default .select2-selection--single .select2-selection__arrow{height:28px;}' +
        '.select2-results__option{font-size:14px;}' +
        '.select2-container .select2-results > .select2-results__options{max-height:500px !important;}' +
        '.ld-shortcut{font-size:12px; padding:5px 0;}' +
        '.ld-shortcut a{color:#0366d6; text-decoration:none; height:22px; line-height:22px;}' +
        '.ld-shortcut a:visited,.ld-shortcut a:link{color:#0366d6;}' +
        '.ld-shortcut a:hover{text-decoration:underline; color:#ff0000;}' +
        '.ld-shortcut .action span{padding:2px 5px;}' +
        '.ld-shortcut .list span{position:relative; text-align:center; display:inline-block; padding:2px 16px 2px 6px; margin:1px 2px; border:1px solid #c8e1ff; background-color:#f1f8ff;}' +
        '.ld-shortcut .shortcut-del-one{position:absolute; top:2px; right:2px; line-height:1; height:auto; font-size:12px; color:#999999; font-weight:bold;}' +
        '.ld-shortcut .shortcut-del-one:hover{color:#ff0000; text-decoration:none;}';
      document.head.appendChild(style);
    }
  }

  function doInitSelect2($targets) {
    $targets.each(function () {
      var $s = $(this);
      if ($s.data('select2')) {
        return; // 已初始化过，跳过
      }
      // 模块下拉框：option 文本改为 "ModelName - 原选项名"
      if ($s.is('#getUserData_modelName')) {
        enhanceModelNameOptions($s);
      }
      $s.select2({
        width: '100%',
        placeholder: '请选择',
        allowClear: false
      });
      // 下拉框快捷项（保存当前选项，后续点击快速选中）
      initShortcut($s);
    });
  }

  //=========================
  // 下拉框快捷项（移植自 clover-fc/datado.jsp 的 ld-shortcut 功能）
  function shortcutStorageKey($select) {
    return 'ld-shortcut-data:' + ($select.attr('id') || 'default');
  }

  function shortcutLoad($select) {
    try {
      var str = localStorage.getItem(shortcutStorageKey($select));
      var arr = str ? JSON.parse(str) : [];
      return $.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function shortcutSave($select, arr) {
    try {
      localStorage.setItem(shortcutStorageKey($select), JSON.stringify(arr));
    } catch (e) {
      // 存储不可用时忽略，不阻断页面
    }
  }

  function initShortcut($select) {
    if ($select.data('ld-shortcut-inited')) {
      return;
    }
    $select.data('ld-shortcut-inited', true);

    var $bar = $(
      '<div class="ld-shortcut">' +
        '<div class="action">' +
          '<span><a href="#" class="a-shortcut-add">添加快捷项</a></span>' +
          '<span><a href="#" class="a-shortcut-del">删除</a></span>' +
          '<span style="color:#999999;">（Tips：选中类型后，再添加为“快捷项”，可快速在多个类型间进行切换）</span>' +
        '</div>' +
        '<div class="list"></div>' +
      '</div>'
    );
    var $list = $bar.find('.list');

    // 插到 select2 容器后面（select 已被 select2 隐藏）
    var $anchor = $select.next('.select2-container');
    if (!$anchor.length) {
      $anchor = $select;
    }
    $anchor.after($bar);

    function genItemHtml(val) {
      var $opt = $select.find('option').filter(function () {
        return $(this).val() === val;
      }).first();
      if (!$opt.length) {
        return null; // 选项已不存在，跳过
      }
      var $span = $('<span>');
      $('<a href="#" class="shortcut-item">')
        .attr('data-val', val)
        .text($opt.text())
        .appendTo($span);
      $('<a href="#" class="shortcut-del-one" title="删除该快捷项">×</a>')
        .attr('data-val', val)
        .appendTo($span);
      return $span;
    }

    function refresh() {
      $list.empty();
      var arr = shortcutLoad($select);
      for (var i = 0; i < arr.length; i++) {
        var $item = genItemHtml(arr[i]);
        if ($item) {
          $list.prepend($item); // 与原版一致：后添加的显示在前面
        }
      }
    }

    // 添加
    $bar.on('click', '.a-shortcut-add', function (e) {
      e.preventDefault();
      var val = $select.val();
      if (!val || val === 'NONE') {
        return false;
      }
      var arr = shortcutLoad($select);
      if ($.inArray(val, arr) !== -1) {
        return false; // 防重复
      }
      arr.push(val);
      shortcutSave($select, arr);
      var $item = genItemHtml(val);
      if ($item) {
        $list.prepend($item);
      }
      return false;
    });

    // 删除（沿用原版语义：删除最后添加的一项）
    $bar.on('click', '.a-shortcut-del', function (e) {
      e.preventDefault();
      var arr = shortcutLoad($select);
      if (arr.length <= 0) {
        return false;
      }
      arr.pop();
      shortcutSave($select, arr);
      $list.children('span').eq(0).remove();
      return false;
    });

    // 点击快捷项：选中并通知 select2 / 页面
    $bar.on('click', '.shortcut-item', function (e) {
      e.preventDefault();
      var val = $(this).attr('data-val');
      $select.val(val).trigger('change');
      return false;
    });

    // 单项删除：点击快捷项后的 × 单独移除该项
    $bar.on('click', '.shortcut-del-one', function (e) {
      e.preventDefault();
      e.stopPropagation();
      var val = $(this).attr('data-val');
      var arr = shortcutLoad($select);
      var newArr = [];
      for (var i = 0; i < arr.length; i++) {
        if (arr[i] !== val) {
          newArr.push(arr[i]); // 按值过滤，兼容异常重复数据
        }
      }
      shortcutSave($select, newArr);
      $(this).closest('span').remove(); // 只移除当前这一项
      return false;
    });

    refresh();
  }

  // 隐藏指定页面中的元素
  function hidePageElements() {
    var pageUrl = window.location.pathname;
    var selectors = [];
    HIDE_RULES.forEach(function (rule) {
      if (pageUrl.indexOf(rule.path) != -1) {
        selectors.push(rule.selector);
      }
    });
    if (selectors.length === 0) {
      return;
    }

    var selector = selectors.join(',');
    var $targets = $(selector);
    if ($targets.length > 0) {
      $targets.hide();
    } else if (document.readyState === 'loading') {
      // DOM 未就绪时等加载完成再隐藏
      $(function () {
        $(selector).hide();
      });
    }
  }

  // 将 #getUserData_modelName 的 option 文本改为 "ModelName - 原选项名"
  function enhanceModelNameOptions($select) {
    $select.find('option').each(function () {
      var $o = $(this);
      var text = $.trim($o.text());
      var modelName = MODEL_NAME_MAP[text];
      if (modelName && text.indexOf(modelName + ' ') !== 0) {
        $o.text(modelName + ' ' + text);
      }
    });
  }

  // 删除带引号的字符串中的引号
  // 输入"abc"返回abc
  function getCleanValue(str) {
    const m = str.match(/^"([^"]+)"$/);
    if (m) {
      str = m[1];
    }
    return str;
  }

})();