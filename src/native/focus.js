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
