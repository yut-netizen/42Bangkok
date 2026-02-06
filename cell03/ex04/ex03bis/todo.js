function setcookie(cid, cvalue) {
    document.cookie = cid + '=' + cvalue;
    let date = new Date();
    date.setMonth(date.getMonth() + 3000);
    document.cookie += ('; expires=' + date.toUTCString());
}

function deletelist(cid) {
    document.cookie = cid + '=; expires=Wed, 31 Oct 2012 08:50:17 UTC;';
}

function addtask() {
    let data = prompt("กรอกหน่อยย!!!!!");
    let id = Date.now();
    if (data !== '' && data !== null) {
        addList(data, id);
        setcookie(id, data);
    }
}

function addList(value, id = 'None') {
    let $list = $('#ft_list');
    let $div = $('<div></div>').text(value).attr('id', id);

    if (value === '' && id === 'None') {
        alert('กรอกหน่อยยยยยยย!!!!');
    } else {
        $list.prepend($div);
    }

    $div.on('click', function () {
        if (confirm(`${this.id}`)) {
            deletelist(this.id);
            $(this).remove();
        }
    });
}

function checklist() {
    let data = document.cookie.split(";");
    if (!(data[0] === '' && data.length === 1)) {
        for (let i = 0; i < data.length; i++) {
            let part_cookie = data[i].split("=");
            addList(part_cookie[1], part_cookie[0]);
        }
    }
}

$(document).ready(function () {
    checklist();
    $('#newBtn').on('click', addtask);
});
