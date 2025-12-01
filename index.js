// import {tweetsData} from "./data.js";
// import {v4 as uuidv4} from "https://jspm.dev/uuid";


// const tweetInput = document.getElementById("tweet-input")
// const tweetBtn = document.getElementById("tweet-btn")


// tweetBtn.addEventListener("click",function(){
//     // console.log(tweetInput.value)
// })

// document.addEventListener("click",function(e){
//     // if(e.target.dataset.reply){
//     //     console.log(e.target.dataset.reply)
//     // }
//     if(e.target.dataset.like){
//         handleLikeClick(e.target.dataset.like);
//     }
//     else if(e.target.dataset.retweet){
//         handleRetweetClick(e.target.dataset.retweet);
//     }
//     else if(e.target.dataset.reply){
//         handleReplyClick(e.target.dataset.reply);
//     }
//     else if(e.target.id === "tweet-btn"){
//         // console.log("clicked")
//         handleTweetBtnClick();
//     }

// });

// function handleLikeClick(tweetId){
//     const targetTweetObject = tweetsData.filter(function(tweet){
//             return tweet.uuid === tweetId;
//       })[0];


//       targetTweetObject.isLiked = ! targetTweetObject.isLiked 
//       if(targetTweetObject.isLiked){
//         // targetTweetObject.isLiked = false
//         targetTweetObject.likes++;
//       }
//       else{
//         // targetTweetObject.isLiked = true
//         targetTweetObject.likes--;
//       }
      
//       render();
// }

// function handleRetweetClick(tweetId){
//     const targetTweetObject = tweetsData.filter(function(tweet){
//             return tweet.uuid === tweetId;
//       })[0];


//       targetTweetObject.isRetweeted = ! targetTweetObject.isRetweeted 
//       if(targetTweetObject.isRetweeted){
//         // targetTweetObject.isLiked = false
//         targetTweetObject.retweets++;
//       }
//       else{
//         // targetTweetObject.isLiked = true
//         targetTweetObject.retweets--;
//       }
      
//       render();
// }

// function handleReplyClick(replyId){
//     document.getElementById(`replies-${replyId}`).classList.toggle("hidden");
// }

// function handleTweetBtnClick(){

//       tweetsData.unshift({
//         handle: `@Muthu07 `,
//         profilePic: `images/troll.jpg`,
//         likes: 0,
//         retweets: 0,
//         tweetText: tweetInput.value,
//         replies: [],
//         isLiked: false,
//         isRetweeted: false,
//         uuid: uuidv4(),
//         }
//       );

// }



// function getFeedHtml(){
   
//     let feedHtml = "";

//     tweetsData.forEach(function(tweet){
//         // console.log(tweet)
//         // console.log(tweet.handle)
//         // console.log(tweet.likes)
//         // console.log(tweet.retweets)

//         let likeClass = ""
//         let retweetClass = ""
    
//         if(tweet.isLiked){
//              likeClass = "liked";
//         }
//         if(tweet.isRetweeted){
//             retweetClass = "retweeted";
//         }


//         let repliesHtml = ""

//         if(tweet.replies.length > 0){
           

//             tweet.replies.forEach(function(reply){

//                 repliesHtml += `<div class="tweet-reply">
//                    <div class="tweet-inner">
//                      <img src="${reply.profilePic}" class="profile-pic">
//                      <div>
//                         <p class="handle">
//                           ${reply.handle}
//                         </p>

//                         <p class="tweet-text">
//                            ${reply.tweetText}
//                         </p>
//                       </div>
//                    </div>
//                  </div>`

//             })
//         }


   

//         feedHtml +=`
//         <div class="tweet">
//         <div class="tweet-inner">
//         <img src="${tweet.profilePic}" class="profile-pic">
//         <div>
//             <p class="handle">
//                ${tweet.handle}
//             </p>
//             <p class="tweet-text">
//                ${tweet.tweetText}
//             </p>
//             <div class="tweet-details">

//                 <span class="tweet-detail">
//                       <i class="fa-regular fa-comment-dots" data-reply="${tweet.uuid}"></i>
//                       ${tweet.replies.length}
//                 </span>
    
//                 <span class="tweet-detail">
//                     <i class="fa-solid fa-heart ${likeClass}" data-like="${tweet.uuid}"></i>
//                     ${tweet.likes}
//                 </span>
//                 <span class="tweet-detail">
//                     <i class="fa-solid fa-retweet ${retweetClass}" data-retweet ="${tweet.uuid}"></i>
//                     ${tweet.retweets}
//                 </span>
//             </div>   
//         </div>     
//       </div>

//     <div id="replies-${tweet.uuid}">
//       ${repliesHtml}  
//     </div>

//      </div>`

//     });


//  return feedHtml
// }
//  // console.log(reply)


//  function render(){
//     const feed = document.getElementById("feed")
//     feed.innerHTML = getFeedHtml()

//  }

// render();










/*
Challenge:
1. Put all of the data in its own file called
   data.js, and export it back into index.js. 
   Make any changes to index.html that are
   necessary to make this work.
2. console Log tweetsData.
*/

import {tweetsData} from "./data.js";
import {v4 as uuidv4} from "https://jspm.dev/uuid"
// console.log (tweetsData)

const tweetInput = document.getElementById("tweet-input");
const tweetBtn = document.getElementById("tweet-btn")

// tweetBtn.addEventListener("click", function(){
   
// })



document.addEventListener("click",function(e){

    // if(e.target.dataset.reply){
    //     console.log(e.target.dataset.reply)
    // }
    if(e.target.dataset.like){
        handleLikeClick(e.target.dataset.like)
    }
    else if(e.target.dataset.tweet){
        handleRetweetClick(e.target.dataset.tweet)
    }
    else if(e.target.id === "tweet-btn"){
        // console.log("clicked")
        handleBtnTweetClick()
    }
    else if(e.target.dataset.reply){
        // console.log("comment icon clicked")
        handleReplyClick(e.target.dataset.reply)

    }
})

function handleReplyClick(replyId){
    document.getElementById(`replies-${replyId}`).classList.toggle("hidden")
}

function handleBtnTweetClick(){
// console.log(tweetInput.value)
let clear = ""
tweetsData.unshift(
    {
        handle: `@Sreekanth01`,
        profilePic: `/images/untitled Project.jpg`,
        likes: 0,
        retweets: 0,
        tweetText: tweetInput.value ,
        replies: [],
        isLiked: false,
        isRetweeted: false,
        uuid: uuidv4()
    },
)
render()
tweetInput.value = clear


}

function handleLikeClick(tweetId){
    const targetTweetObj = tweetsData.filter(function(tweet){
        return tweet.uuid === tweetId;

    })[0];
    // targetTweetObj.likes = targetTweetObj.likes + 1;

targetTweetObj.isLiked = ! targetTweetObj.isLiked
    if(targetTweetObj.isLiked){
       
        targetTweetObj.likes++
    }else{
      
         targetTweetObj.likes--
    }


    // if(targetTweetObj.isLiked){
    //     targetTweetObj.isLiked = false;
    //     targetTweetObj.likes--
    // }else{
    //     targetTweetObj.isLiked = true;
    //     targetTweetObj.likes++
    // }
    render();
}

function handleRetweetClick(tweetId){
    const targetTweetObj = tweetsData.filter(function(tweet){
        return tweet.uuid === tweetId;

    })[0];

    
targetTweetObj.isRetweeted = !targetTweetObj.isRetweeted
if(targetTweetObj.isRetweeted){
   
    targetTweetObj.retweets++
}else{
    
    targetTweetObj.retweets--
}
render();
}


function getFeedHtml(){
   let feedHtml = "";
   tweetsData.forEach(function(tweet){

    // console.log(tweet)

    let likeIconClass = ""

    if(tweet.isLiked){
        likeIconClass = "liked"
    }

    let retweetIconClass = ""

    if(tweet.isRetweeted){
        retweetIconClass = "retweeted"
    }



    let repliesHtml = "";

    if(tweet.replies.length > 0){
       tweet.replies.forEach(function(reply){
        repliesHtml += 
    
        `<div class="tweet-reply">
    <div class="tweet-inner">
    <img src="${reply.profilePic}" class="profile-pic">
    <div>
        <P class="handle"> ${reply.handle} </P>
        <p class="tweet-text"> ${reply.tweetText}</p>
    </div>

    </div>




    </div>`
       })
    }

    




    feedHtml += `<div class="tweet">
    <div class="tweet-inner">
        <img src="${tweet.profilePic}" class="profile-pic">
        <div>
            <p class="handle">${tweet.handle}</p>
            <p class="tweet-text">${tweet.tweetText}</p>
            <div class="tweet-details">
                <span class="tweet-detail">
                <i class="fa-regular fa-comment-dots" data-reply="${tweet.uuid}"></i>
                    ${tweet.replies.length}
                </span>
                <span class="tweet-detail">
                <i class="fa-solid fa-heart ${likeIconClass}" data-like="${tweet.uuid}"></i>
                     ${tweet.likes}
                </span>
                <span class="tweet-detail">
                <i class="fa-solid fa-retweet ${retweetIconClass}" data-tweet="${tweet.uuid}"></i>
                    ${tweet.retweets}
                </span>
            </div>   
        </div>            
    </div>

    <div class="hidden" id="replies-${tweet.uuid}">
    ${repliesHtml}
    </div>

</div>`

   })

//    document.getElementById("feed").innerHTML = feedHtml
   return feedHtml
}



// getFeedHtml()

function render(){
    document.getElementById("feed").innerHTML = getFeedHtml()
    
    
}



render()
