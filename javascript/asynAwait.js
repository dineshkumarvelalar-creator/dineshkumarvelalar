/*async function asyncAwaitExample(){
    var promise= new Promise((asynAwait) =>{
        setInterval(()=>{
            asynAwait("good morning dears")
        },1000);
    });
    console.log(await promise);
}
asyncAwaitExample()*/
// kind of insta
var like=async()=>{
    let lik=true;
    return new Promise((likingPOst,unlikingPost)=>
    {
        if (lik) {
            likingPOst("your post is liked")
        }else{
            unlikingPost("your post is notlike")
        }
    });
    
};
var share=async()=>{
    let shar=true;
    return new Promise((likingshare,unlikingshare)=>
    {
        if (shar) {
            likingshare("your post is shared")
        }else{
            unlikingshare("your post is notshare")
        }
    });
    
};

var post=async() =>{
   let create=true
    let pos=new Promise((createPost,deletePost)=>{
        if (create){
            createPost("post created")
        }else{
            deletePost("post deleted")
        }
    });
    var [posting,liking,sharing]= await Promise.all([pos,like(),share()])
    console.log(posting);
    console.log(liking);
    console.log(sharing);
};
post();