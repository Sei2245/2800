"use strict";
//以下に変数をまとめておく
//canvas用変数
let canvas,ctx;

//blueに関する変数
let img_blue; //画像用
let blue_x,blue_y; //x,y座標用
let blue_speed=1; //落下速度用
let blue_hp; //hp用
let blue_wait=30; //落下待ち時間用

//redに関する変数
let img_red; //画像用
let red_x,red_y; //x,y座標用
let red_speed=1; //落下速度用
let red_hp; //hp用
let red_wait=30; //落下待ち時間用

//Yellowに関する変数
let img_yellow; //画像用
let yellow_x,yellow_y; //x,y座標用
let yellow_speed=1; //落下速度用
let yellow_hp; //hp用
let yellow_wait=30; //落下待ち時間用

//blackに関する変数
let img_black; //画像用
let black_x,black_y; //x,y座標用
let black_speed=1; //落下速度用
let black_hp; //hp用
let black_wait=30; //落下待ち時間用

//playerに関する変数
let img_player; //画像用
let player_x,player_y; //x,y座標用
let player_speed=0; //現在の速度
let player_kasoku=0.3; //加速量
let player_gensoku=0.3; //原則量
let player_max_speed=10; //最高速度

//キー入力の初期化と押されたときと離されたときの状態
let keys=[]; //全キーを管理する配列
// キーが押された
window.addEventListener("keydown", (e) => {
    keys[e.code] = true;
});
// キーが離された
window.addEventListener("keyup", (e) => {
    keys[e.code] = false;
});

//得点表示のための変数
let score=0;

//タイム表示のための変数
let time=60;
let count=0;

//ゲームモードのための変数
let game_mode=0;

//効果音
let get_red=new Audio('kouka1.mp3');
let get_yellow=new Audio('kouka2.mp3');
let get_blue=new Audio('kouka3.mp3');
let get_boots=new Audio('kouka4.mp3');

//canvasに描画する関数
function redraw(){
    //canvasの画像を一旦クリア
    ctx.clearRect(0,0,canvas.width,canvas.height);
    //blueのhpが1ならcanvasにblueを描画
    if(blue_hp==1){
        ctx.drawImage(img_blue,blue_x,blue_y);
    }
    //redのhpが1ならcanvasにredを描画
    if(red_hp==1){
        ctx.drawImage(img_red,red_x,red_y);
    }
    //yellowのhpが1ならcanvasにyellowを描画
    if(yellow_hp==1){
        ctx.drawImage(img_yellow,yellow_x,yellow_y);
    }
    //blackのhpが1ならcanvasにblackを描画
    if(black_hp==1){
        ctx.drawImage(img_black,black_x,black_y);
    }
    //playerを描画
    ctx.drawImage(img_player,player_x,player_y);

    //得点を画面右上に表示する
    ctx.font="30px 'Hiragino Kaku Gothic ProN'"; //フォントサイズ、フォントの種類
    ctx.fillStyle="#fff"; //フォントの色は白
    ctx.textAlign="right"; 
    ctx.textBaseline="top";
    ctx.fillText(score,canvas.width-10,10); //画面の右上に表示

    //時間を画面左上に表示する
    ctx.font="30px 'Hiragino Kaku Gothic ProN'"; //フォントサイズ、フォントの種類
    ctx.fillStyle="#fff"; //フォントの色は白
    ctx.textAlign="left";
    ctx.textBaseline="top";
    ctx.fillText(time,110,10); //画面の左上に表示

    //「残り時間:」の表示
    let nokori_text="残り時間：";
    ctx.font="20px 'Hiragino Kaku Gothic ProN'";
    ctx.fillStyle="#fff";
    ctx.textAlign="left";
    ctx.textBaseline="top";
    ctx.fillText(nokori_text,10,15);
}

//blueの落下関数
function blue_drop(){
    blue_speed*=1.025; //落下速度を徐々に早くする
    //落下待ち時間が30でhpが1ならblueは落下する
    if(blue_wait==30 && blue_hp==1){
        blue_y+=blue_speed;
        //y座標がcanvasの高さ以下になったら
        //blueのy座標を-60（上辺よりも上の位置）にし、
        //hpも0にする（描画されない）
        if(blue_y>540){
            blue_x=Math.floor(Math.random()*610);
            blue_y=-60;
            blue_hp=0;
            blue_speed=1;
        }
    }
    //blueのhpが0になったら落下待ち時間を1ずつ減らす
    if(blue_hp==0){
        blue_wait--;
    }
    //落下待ち時間が0よりも小さくなったら
    //htを1にし、待ち時間も60に戻す
    if(blue_wait<0){
        blue_hp=1;
        blue_wait=30;
    }
}

//redの落下関数
function red_drop(){
    red_speed*=1.02; //落下速度を徐々に速くする
    //落下待ち時間が30でhpが1ならredは落下する
    if(red_wait==30&&red_hp==1){
        red_y+=red_speed;
        //y座標がcanvasの高さ以下になったら
        //redのy座標を-60（上辺よりも上の位置）にし、
        //hpも0にする（描画されない）
        if(red_y>540){
            red_x=Math.floor(Math.random()*610);
            red_y=-60;
            red_hp=0;
            red_speed=1;
        }
    }
    //redのhpが0になったら落下待ち時間を1ずつ減らす
    if(red_hp==0){
        red_wait--;
    }
    //落下待ち時間が0よりも小さくなったら
    //htを1にし、待ち時間も40に戻す
    if(red_wait<0){
        red_hp=1;
        red_wait=30;
    }
}

//yellowの落下関数
function yellow_drop(){
    yellow_speed*=1.015; //落下速度を徐々に速くする
    //落下待ち時間が30でhpが1ならredは落下する
    if(yellow_wait==30&&yellow_hp==1){
        yellow_y+=yellow_speed;
        //y座標がcanvasの高さ以下になったら
        //redのy座標を-60（上辺よりも上の位置）にし、
        //hpも0にする（描画されない）
        if(yellow_y>540){
            yellow_x=Math.floor(Math.random()*610);
            yellow_y=-60;
            yellow_hp=0;
            yellow_speed=1;
        }
    }
    //redのhpが0になったら落下待ち時間を1ずつ減らす
    if(yellow_hp==0){
        yellow_wait--;
    }
    //落下待ち時間が0よりも小さくなったら
    //htを1にし、待ち時間も40に戻す
    if(yellow_wait<0){
        yellow_hp=1;
        yellow_wait=30;
    }
}

//blackの落下関数
function black_drop(){
    black_speed*=1.02; //落下速度を徐々に速くする
    //落下待ち時間が30でhpが1ならredは落下する
    if(black_wait==30&&black_hp==1){
        black_y+=black_speed;
        //y座標がcanvasの高さ以下になったら
        //blackのy座標を-60（上辺よりも上の位置）にし、
        //hpも0にする（描画されない）
        if(black_y>540){
            black_x=Math.floor(Math.random()*610);
            black_y=-60;
            black_hp=0;
            black_speed=1;
        }
    }
    //blackのhpが0になったら落下待ち時間を1ずつ減らす
    if(black_hp==0){
        black_wait--;
    }
    //落下待ち時間が0よりも小さくなったら
    //hpを1にし、待ち時間も30に戻す
    if(black_wait<0){
        black_hp=1;
        black_wait=30;
    }
}

//playerの移動関数
function move_player(){
    //右矢印が押されたら右に加速しながら移動
    if(keys["ArrowRight"]){
        player_speed+=player_kasoku;
    }
    //左矢印が押されたら左に加速しながら移動
    if(keys["ArrowLeft"]){
        player_speed-=player_kasoku;
    }
    //右移動時の最高速度を10に固定
    if(player_speed>player_max_speed){
        player_speed=player_max_speed;
    }
    //左移動時の最高速度を-10に固定
    if(player_speed<-player_max_speed){
        player_speed=-player_max_speed;
    }
    //右矢印キーと左矢印キーの両方が押されていない場合は次第に減速
    if(!keys["ArrowRight"]&&!keys["ArrowLeft"]){
        //右移動時の減速
        if(player_speed>0){
            player_speed-=player_gensoku;
            //プレイヤーの速度が0より小さくなったら0にする
            if(player_speed<0){
                player_speed=0;
            }
        }
        //左移動時の減速
        if(player_speed<0){
            player_speed+=player_gensoku;
            //プレイヤーの速度が0よりも大きくなったら0にする
            if(player_speed>0){
                player_speed=0;
            }
        }
    }
    //プレイヤーの位置を更新する
    player_x+=player_speed;
    //プレイヤーがキャンバスの右端を超えたら左端から現れる
    if(player_x>canvas.width){
            player_x=0-img_player.width;
    }
    //プレイヤーがキャンバスの左端を超えたら右端から現れる
    if(player_x<0-img_player.width){
            player_x=canvas.width;
    }
}

//timeを減らす関数
function countdown(){
    //1秒間に画面が60回更新される
    //更新のたびにcountが1ずつ増えるので、
    //countが60以下になったらタイムを1減らす
    count++;
    if(count>=60){
        time--;
        count=0;
    }
    //タイムが0になったらゲームモードを2（結果）にする
    if(time<=0){
        time=0;
        game_mode=2;
    }
}

//当たり判定用関数
//2つの物体が当たっていればtrueの処理、当たっていなければfalseの処理
function hit_check(x1,y1,object1,x2,y2,object2){
    if(x1<=(x2+object2.width)&&x2<=(x1+object1.width)&&y1<=(y2+object2.height)&&y2<=(y1+object1.height)){
        return true;
    }else{
        return false;
    }
}

//タイトル画面
function title(){
    //canvasをクリア
    ctx.clearRect(0,0,canvas.width,canvas.height);
    //タイトルの表示
    ctx.font="40px 'Hiragino kaku Gothic ProN'";
    ctx.textBaseline="middle";
    ctx.textAlign="center";
    ctx.fillStyle="#fff";
    let title_text="フルーツキャッチ!";
    ctx.fillText(title_text,canvas.width/2,canvas.height/2);
    let start_text="Push Space to Start";
    ctx.fillText(start_text,canvas.width/2,canvas.height/2+100);
    //スペースキーが押されたらゲームモードを1にする
    if(keys["Space"]){
        game_mode=1;
    }
}

//結果画面（得点表示）
function result(){
    //canvasをクリア
    ctx.clearRect(0,0,canvas.width,canvas.height);
    //タイムアップの表示
    ctx.font="40px 'Hiragino Kaku Gothic ProN'";
    ctx.textBaseline="middle";
    ctx.textAlign="center";
    ctx.fillStyle="#fff";
    let result_text="タイムアップ！"
    ctx.fillText(result_text,canvas.width/2,canvas.height/2-60);
    //得点の表示
    let tokuten_text="スコア:"+score;
    ctx.fillText(tokuten_text,canvas.width/2,canvas.height/2+40);
}

//メインループ（以下の処理が1秒間に60回繰り返される）
function main_Loop(){
    if(game_mode==0){
        title();
    }
    if(game_mode==1){
        redraw();
        blue_drop();
        red_drop();
        yellow_drop();
        black_drop();
        move_player();
        countdown();
        //playerとblueの当たり判定
        //当たっていればblueのhpを0にして得点を+20
        //blueはゲーム画面の上へ戻して落下速度を1に戻す
        if(hit_check(blue_x,blue_y,img_blue,player_x,player_y,img_player)){
            blue_hp=0;
            blue_x=Math.floor(Math.random()*610);
            blue_y=-60;
            blue_speed=1;
            score+=30;
            get_blue.play();
        }
        //playerとredの当たり判定
        //当たっていればredのhpを0にして得点を+10
        //redはゲーム画面の上へ戻す
        if(hit_check(red_x,red_y,img_red,player_x,player_y,img_player)){
            red_hp=0;
            red_x=Math.floor(Math.random()*610);
            red_y=-60;
            red_speed=1;
            score+=20;
            get_red.play();
        }
        //playerとyellowの当たり判定
        //当たっていればyellowのhpを0にして得点を+30
        //yellowはゲーム画面の上へ戻す
        if(hit_check(yellow_x,yellow_y,img_yellow,player_x,player_y,img_player)){
            yellow_hp=0;
            yellow_x=Math.floor(Math.random()*610);
            yellow_y=-60;
            yellow_speed=1;
            score+=10;
            get_yellow.play();
        }
        //playerとblackの当たり判定
        //当たっていればblackのhpを0にして得点を+30
        //blackはゲーム画面の上へ戻す
        if(hit_check(black_x,black_y,img_black,player_x,player_y,img_player)){
            black_hp=0;
            black_x=Math.floor(Math.random()*610);
            black_y=-60;
            black_speed=1;
            score-=30;
            get_boots.play();
        }
    }

    //ゲームモードが2になったら結果画面に切り替える
    if(game_mode==2){
        result();
    }

    //メインの処理をメインの中で繰り返す（無限ループ）
    window.requestAnimationFrame(main_Loop);
}

//indexの起動時の処理
window.onload=function(){
    //canvasに画像を読み込む準備
    canvas=document.getElementById("screen");
    ctx=canvas.getContext("2d");

    //blueを読み込む
    img_blue=document.getElementById("blue");
    //blueの発生位置
    blue_x=Math.floor(Math.random()*610);
    blue_y=-60;
    blue_hp=1;

    //redを読み込む
    img_red=document.getElementById("red");
    //redの発生位置
    red_x=Math.floor(Math.random()*610);
    red_y=-60;
    red_hp=1;
    
    //yellowを読み込む
    img_yellow=document.getElementById("yellow");
    //yellowの発生位置
    yellow_x=Math.floor(Math.random()*610);
    yellow_y=-60;
    yellow_hp=1;

    //blackを読み込む
    img_black=document.getElementById("black");
    //yellowの発生位置
    black_x=Math.floor(Math.random()*610);
    black_y=-60;
    black_hp=1;

    //playerを読み込む
    img_player=document.getElementById("player");
    //playerの初期位置
    player_x=canvas.width/2-img_player.width/2;
    player_y=canvas.height-img_player.height-20;

    //ゲーム起動時にメインループを読み込む
    main_Loop();
}