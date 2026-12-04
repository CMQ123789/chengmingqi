/**
 * 姓名：程茗琪 | 学号：24002120212 | 时间：2026-12-02 | 大模型：GLM-5.3-Flash
 * 说明：营地福利中心页交互（返回/收起任务/任务按钮/热门兑换）
 */
document.addEventListener('DOMContentLoaded', function () {
  /* 返回「我」页面 */
  document.getElementById('btnBack').addEventListener('click', function () { location.href = 'me.html'; });

  /* 任务列表收起 / 展开 */
  const btnFold = document.getElementById('btnFold');
  const taskList = document.getElementById('taskList');
  const arrow = document.getElementById('foldArrow');
  btnFold.addEventListener('click', function () {
    const folded = taskList.style.display === 'none';
    taskList.style.display = folded ? '' : 'none';
    arrow.style.transform = folded ? '' : 'rotate(180deg)';
    btnFold.firstChild.textContent = folded ? '收起 ' : '展开 ';
  });

  /* 任务按钮 */
  document.querySelectorAll('.cmq_wf-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.classList.contains('cmq_wf-btn-done')) {
        cmq_toast('「' + btn.getAttribute('data-task') + '」已完成，奖励已发放');
      } else {
        cmq_toast('去完成「' + btn.getAttribute('data-task') + '」任务开发中');
      }
    });
  });

  /* 营地币夺宝 */
  document.getElementById('btnTreasure').addEventListener('click', function () { cmq_toast('营地币夺宝开发中'); });

  /* 热门兑换按钮 */
  document.querySelectorAll('.cmq_wf-buy').forEach(function (btn) {
    btn.addEventListener('click', function () {
      cmq_toast('兑换「' + btn.getAttribute('data-name') + '」需要 ' + btn.textContent.trim() + ' 营地币');
    });
  });
});
