var main = document.getElementById("main");
var i1 = "https://imgs.search.brave.com/0T9mQqitysidgjbGtkJE_aUyvmNpvHjNgspIgL_zCXU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2Q4Lzhj/L2RhL2Q4OGNkYTY4/ODU3ODRhZmJmNDJl/ODA3YTI0MTA5NTg1/LmpwZw"

var i2 = "https://imgs.search.brave.com/QvNxyIAPKv8WifGp8CC-7LIw66-DdzcSRPHNu0q0R68/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzE5L2Nj/L2I0LzE5Y2NiNGYw/NmI5OTQ4ZGNmODdl/NTk3OTg2YzlhNjU1/LmpwZw "
var i3 = "https://imgs.search.brave.com/PNkpzlkkA8FwuruigQ_wReJSHvzEMh87EdAAlBT_dl8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2ViL2I0/LzM1L2ViYjQzNWI5/NTZhY2RjNzkwZjk2/YWRkYjUwZGRhOTZm/LmpwZw"
var i4 = "https://imgs.search.brave.com/Bq6teEgplfTLUfAeiU1so8nP_-3w9G0vv4i5_Mf5H0A/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2NkL2Vi/LzhjL2NkZWI4Yzcx/YzQ1MWY2ODk3MDU1/YTFkMjQ4ODAxY2Qx/LmpwZw"
var i5 = "https://imgs.search.brave.com/x9mkWUL8DDz7rZ57F6D8EELyFIbDuEPrMOcOiTu68Z8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vdmlk/ZW9zL3RodW1ibmFp/bHMvb3JpZ2luYWxz/LzUyLzU1Lzg0LzUy/NTU4NDRmYTdiM2Y4/OTUwMDg1M2M1MDIx/MmNiNjM3LjAwMDAw/MDAuanBn"
var i6 = "https://imgs.search.brave.com/Pqu-5fiFwz7FTrMJKJ0ajnzMJR1Y_9Rf30dFWphP9cA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzlkL2U0/LzJhLzlkZTQyYTNk/MjY0N2ZlZjMzYmIw/ZWVmZmE3ZTJhZDUw/LmpwZw"

var i7 = "https://imgs.search.brave.com/m8Z46QxK4D9nUzn35phjh12FQ4DBa6jtqhQY4UJg7ig/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzI4LzJk/L2YyLzI4MmRmMjlj/NTkyZmM4M2Y3MDk4/OTRkN2QxOTZjYjQ2/LmpwZw"
var i8 = "https://imgs.search.brave.com/lzOFooDvL0fZrvhJTmuURF831u6VgiaSLf08jT-ty8Q/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzczLzlk/LzU0LzczOWQ1NDRk/YTkzY2M0MjZhYWFl/NDdkYzAxOWRkNjVm/LmpwZw"

arr = [i1, i2, i3, i4, i5, i6, i7, i8];


var s = "";
for (let i = 0; i < 65; i++) {
    let r = Math.floor(8 * Math.random());
    s += ` <div class="card">
            <img src= ${arr[r]} alt="">
        </div>`;
}
main.innerHTML = s;