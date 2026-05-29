const Friend = ({friend,pos}) => {

    let styles="col-sm-4 p-1"

    /*прописываем стили*/
    if (pos === 9) {
        styles += " rounded-bottom-right"
    }else if(pos===7){
        styles += " rounded-top-left"
    }


    return (
        <img className={styles} src={friend} alt="Friend"/>
    );
};

export default Friend;