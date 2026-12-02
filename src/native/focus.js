  // Match Lampa's selector contract without falling back to an arbitrary target.
  // Offscreen cards in a scroll container remain valid.
  function nativeFocusTarget(root,target){
    var node=target && (target.nodeType===1?target:target[0]);
    if(!root || !node || !node.isConnected || !root.contains(node))return null;
    var selector=node.closest(".selector");
    if(!selector || !root.contains(selector) || selector.offsetParent===null)return null;
    for(var el=selector;el;el=el.parentElement){
      if(el.hidden || el.classList.contains("hide") || el.getAttribute("aria-hidden")==="true" || el.hasAttribute("inert"))return null;
      if(el===root)break;
    }
    if(selector.disabled || selector.getAttribute("aria-disabled")==="true")return null;
    if(typeof window.getComputedStyle==="function" && window.getComputedStyle(selector).visibility==="hidden")return null;
    return selector;
  }
  function firstNativeFocus(root,container){
    if(!root || !container)return null;
    var direct=nativeFocusTarget(root,container);
    if(direct && container===direct)return direct;
    var nodes=container.querySelectorAll(".selector");
    for(var i=0;i<nodes.length;i++){
      var target=nativeFocusTarget(root,nodes[i]);
      if(target)return target;
    }
    return null;
  }
  function focusNativeTarget(root,target,reset){
    target=nativeFocusTarget(root,target);
    if(!target)return false;
    if(reset)Lampa.Controller.collectionSet(root,false,true);
    Lampa.Controller.collectionFocus(target,root,true);
    return true;
  }
  function nativeLeftOrMenu(){
    if(typeof Navigator!=="undefined" && typeof Navigator.canmove==="function" && Navigator.canmove("left"))return Navigator.move("left");
    return Lampa.Controller.toggle("menu");
  }
  function nextNativeFocusIndex(items,index,direction,eligible){
    if(direction!==1 && direction!==-1)return -1;
    for(var i=index+direction;i>=0 && i<items.length;i+=direction)if(eligible(items[i]))return i;
    return -1;
  }
  // Use the owning native items_line controller rather than registering a
  // second global controller for one button outside the horizontal scroll.
  function adaptCommentController(controller,root,item,getAction){
    var nativeToggle=controller.toggle,nativeUp=controller.up,nativeDown=controller.down,nativeLeft=controller.left,nativeRight=controller.right;
    function action(){return nativeFocusTarget(root,getAction());}
    function active(){return nativeFocusTarget(root,root.querySelector(".selector.focus")) || nativeFocusTarget(root,item.last);}
    function firstReview(){
      var add=action(),items=item.items || [];
      for(var i=0;i<items.length;i++){
        var row=nativeDetailItemNode(items[i]);
        if(row && row!==add){
          var target=firstNativeFocus(root,row);
          if(target && target!==add)return target;
        }
      }
      return null;
    }
    function focus(target,reset){
      if(!focusNativeTarget(root,target,reset))return false;
      item.last=target;return true;
    }
    controller.toggle=function(){
      var add=action(),target=nativeFocusTarget(root,item.last) || add || firstReview();
      if(target===add && target && focus(target,true)){item.emit("toggle");return;}
      if(target)item.last=target;
      return nativeToggle.apply(this,arguments);
    };
    controller.up=function(){
      var add=action();
      if(add && active()!==add && focus(add,true)){item.emit("toggle");return;}
      if(nativeUp)return nativeUp.apply(this,arguments);
    };
    controller.down=function(){
      var add=action();
      if(add && active()===add){
        var target=firstReview();
        if(target){
          item.last=target;
          // Rebuild the native horizontal collection before selecting a review.
          return nativeToggle.apply(this,arguments);
        }
      }
      if(nativeDown)return nativeDown.apply(this,arguments);
    };
    controller.left=function(){
      if(action() && active()===action())return item.emit("left");
      if(nativeLeft)return nativeLeft.apply(this,arguments);
    };
    controller.right=function(){
      if(action() && active()===action())return;
      if(nativeRight)return nativeRight.apply(this,arguments);
    };
    return controller;
  }
