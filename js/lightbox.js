document.addEventListener('DOMContentLoaded', function () {
	var links = document.querySelectorAll('div.theme > a:first-child');
	if (!links.length) return;

	var dlg = document.createElement('dialog');
	dlg.className = 'lightbox';
	dlg.innerHTML = '<img alt=""><div class="lb-caption"></div>';
	document.body.appendChild(dlg);

	var img = dlg.querySelector('img');
	var cap = dlg.querySelector('.lb-caption');
	var index = 0;

	function show(i) {
		index = (i + links.length) % links.length;
		var a = links[index];
		img.src = a.href;
		img.alt = a.querySelector('img').alt;
		cap.textContent = img.alt;
	}

	links.forEach(function (a, i) {
		a.addEventListener('click', function (e) {
			e.preventDefault();
			show(i);
			dlg.showModal();
		});
	});

	// Click anywhere (picture or dark area) to close
	dlg.addEventListener('click', function () { dlg.close(); });

	// Left/Right arrow keys move between pictures
	document.addEventListener('keydown', function (e) {
		if (!dlg.open) return;
		if (e.key === 'ArrowRight') show(index + 1);
		if (e.key === 'ArrowLeft') show(index - 1);
	});
});
