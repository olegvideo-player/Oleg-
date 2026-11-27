(function() {
  var st2 = document.createElement('style');
  st2.innerText = '.comm-tabs { display: flex; gap: 6px; margin: 12px 0; } .comm-tab { flex: 1; padding: 10px; border: 3px solid #000; border-radius: 12px; font-weight: bold; background: #e0e0e0; color: #000; } body.dark .comm-tab { border-color: #fff; background: #2c2c2c; color: #fff; } .comm-tab.act { background: #0026ff; color: #fff; } .post-pic { width: 100%; max-height: 240px; object-fit: cover; border: 2px solid #000; border-radius: 10px; margin: 8px 0; } body.dark .post-pic { border-color: #fff; }';
  document.head.appendChild(st2);

  var posts = JSON.parse(localStorage.getItem('oleg_posts_v1') || '[{"id":1,"text":"Привет, Олегончане! Теперь у нас есть вкладка Сообщество прямо в профиле!","img":"","likes":15,"dislikes":0,"date":"Сегодня","comments":[{"author":"Пацан_2007","text":"Топ обнова!"}]}]');

  function saveP() {
    localStorage.setItem('oleg_posts_v1', JSON.stringify(posts));
  }

  var tabsRow = document.createElement('div');
  tabsRow.className = 'comm-tabs';
  var btnTabV = document.createElement('button');
  btnTabV.className = 'comm-tab act';
  btnTabV.innerText = '🎬 Видео';
  var btnTabC = document.createElement('button');
  btnTabC.className = 'comm-tab';
  btnTabC.innerText = '💬 Сообщество';
  tabsRow.appendChild(btnTabV);
  tabsRow.appendChild(btnTabC);

  var commBox = document.createElement('div');
  commBox.style.display = 'none';

  var form = document.createElement('div');
  form.className = 'card';
  var lbl = document.createElement('b');
  lbl.innerText = 'Написать пост для Олегончан:';
  var txtIn = document.createElement('textarea');
  txtIn.className = 'inp-full';
  txtIn.rows = 3;
  txtIn.placeholder = 'Поделитесь новостью или мемом...';
  var imgIn = document.createElement('input');
  imgIn.className = 'inp-full';
  imgIn.type = 'file';
  imgIn.accept = 'image/*';
  var pubB = document.createElement('button');
  pubB.className = 'btn';
  pubB.style.width = '100%';
  pubB.innerText = 'Опубликовать пост';

  form.appendChild(lbl);
  form.appendChild(txtIn);
  form.appendChild(imgIn);
  form.appendChild(pubB);

  var feed = document.createElement('div');
  commBox.appendChild(form);
  commBox.appendChild(feed);

  function renderPosts() {
    feed.innerHTML = '';
    var authorName = localStorage.getItem('oleg_chan_name') || 'Алексей';
    posts.forEach(function(p, idx) {
      var c = document.createElement('div');
      c.className = 'card';

      var top = document.createElement('div');
      top.style.display = 'flex';
      top.style.justifyContent = 'space-between';
      top.style.alignItems = 'center';
      var bAuth = document.createElement('b');
      bAuth.innerText = authorName + ' • ' + (p.date || 'Сегодня');
      var bDel = document.createElement('button');
      bDel.className = 'btn-del';
      bDel.style.padding = '3px 8px';
      bDel.style.fontSize = '11px';
      bDel.innerText = 'Удалить';
      bDel.onclick = function() {
        if (confirm('Удалить пост?')) {
          posts.splice(idx, 1);
          saveP();
          renderPosts();
        }
      };
      top.appendChild(bAuth);
      top.appendChild(bDel);
      c.appendChild(top);

      var pTxt = document.createElement('p');
      pTxt.innerText = p.text;
      pTxt.style.margin = '6px 0';
      c.appendChild(pTxt);

      if (p.img) {
        var im = document.createElement('img');
        im.className = 'post-pic';
        im.src = p.img;
        c.appendChild(im);
      }

      var bar = document.createElement('div');
      var bL = document.createElement('button');
      bL.className = 'btn';
      bL.style.padding = '5px 10px';
      bL.innerText = '👍 ' + (p.likes || 0);
      bL.onclick = function() { p.likes = (p.likes || 0) + 1; saveP(); renderPosts(); };

      var bD = document.createElement('button');
      bD.className = 'btn';
      bD.style.padding = '5px 10px';
      bD.style.background = '#555';
      bD.innerText = '👎 ' + (p.dislikes || 0);
      bD.onclick = function() { p.dislikes = (p.dislikes || 0) + 1; saveP(); renderPosts(); };

      bar.appendChild(bL);
      bar.appendChild(bD);
      c.appendChild(bar);

      var cWrap = document.createElement('div');
      cWrap.style.marginTop = '8px';
      cWrap.style.borderTop = '1px solid #888';
      cWrap.style.paddingTop = '6px';

      var row = document.createElement('div');
      row.style.display = 'flex';
      row.style.gap = '5px';
      var inp = document.createElement('input');
      inp.placeholder = 'Комментарий к посту...';
      inp.style.flex = '1';
      inp.style.padding = '6px';
      inp.style.border = '2px solid #000';
      inp.style.borderRadius = '8px';
      var okB = document.createElement('button');
      okB.className = 'btn';
      okB.style.padding = '6px 10px';
      okB.innerText = 'Ок';
      okB.onclick = function() {
        var v = inp.value.trim();
        if (!v) return;
        if (typeof checkModeration === 'function') {
          var err = checkModeration(v);
          if (err) { alert(err); return; }
        }
        if (!p.comments) p.comments = [];
        p.comments.unshift({ author: authorName, text: v });
        saveP();
        renderPosts();
      };
      row.appendChild(inp);
      row.appendChild(okB);
      cWrap.appendChild(row);

      if (p.comments) {
        p.comments.forEach(function(cm) {
          var line = document.createElement('div');
          line.style.fontSize = '13px';
          line.style.marginTop = '4px';
          line.innerHTML = '<b>' + cm.author + ':</b> ' + cm.text;
          cWrap.appendChild(line);
        });
      }
      c.appendChild(cWrap);
      feed.appendChild(c);
    });
  }

  pubB.onclick = function() {
    var t = txtIn.value.trim();
    var f = imgIn.files.item(0);
    if (!t && !f) { alert('Напишите текст или выберите фото!'); return; }
    if (typeof checkModeration === 'function') {
      var err = checkModeration(t);
      if (err) { alert(err); return; }
    }
    function done(imgUrl) {
      posts.unshift({ id: Date.now(), text: t, img: imgUrl || '', likes: 1, dislikes: 0, date: 'Только что', comments: [] });
      saveP();
      txtIn.value = '';
      imgIn.value = '';
      renderPosts();
    }
    if (f) {
      var r = new FileReader();
      r.onload = function(e) { done(e.target.result); };
      r.readAsDataURL(f);
    } else done('');
  };

  function mountCommunity() {
    var heads = document.querySelectorAll('h3');
    for (var i = 0; i < heads.length; i++) {
      if (heads[i].innerText.indexOf('Мои загруженные видео') !== -1) {
        var targetH = heads[i];
        var targetList = targetH.nextElementSibling;
        var parent = targetH.parentNode;
        if (!parent.querySelector('.comm-tabs')) {
          parent.insertBefore(tabsRow, targetH);
          parent.appendChild(commBox);
          btnTabV.onclick = function() {
            btnTabV.classList.add('act');
            btnTabC.classList.remove('act');
            targetH.style.display = 'block';
            if (targetList) targetList.style.display = 'block';
            commBox.style.display = 'none';
          };
          btnTabC.onclick = function() {
            btnTabC.classList.add('act');
            btnTabV.classList.remove('act');
            targetH.style.display = 'none';
            if (targetList) targetList.style.display = 'none';
            commBox.style.display = 'block';
            renderPosts();
          };
        }
        return;
      }
    }
  }
  mountCommunity();
})();
setTimeout(mountCommunity, 300);
setTimeout(mountCommunity, 1000);
