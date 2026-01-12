/* console:javascriptにデフォルトで備わっている出力用オブジェクト */
for (let string = "#";string.length <= 7;string += "#"){
    console.log(string);
}

/* for(定義;条件;更新) */
for (let i = 1;i <= 100;i += 1){
    if (i % 3 === 0){
        console.log("Fizz");
    }
    else if (i % 5 === 0){
        console.log("Buzz");
    }
    else{
        console.log(i);
    }
}

for (let n = 1;n <= 8;n += 1){
    let string = "";

    if (n % 2 === 1){
        for (let i = 1;i <= 8;i += 1){
        
            if (i % 2 === 1){
                string += " ";
            }
            else if (i % 2 === 0){
                string += "#";
            }
        }
    }

    if (n % 2 === 0){
        for (let i = 1;i <= 8;i += 1){
        
            if (i % 2 === 1){
                string += "#";
            }
            else if (i % 2 === 0){
                string += " ";
            }
        }
    }
    string += "\n"
    console.log(string);
}