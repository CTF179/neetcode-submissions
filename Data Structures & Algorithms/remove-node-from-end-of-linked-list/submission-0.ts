/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head: ListNode | null, n: number): ListNode {
              let dummy = {next:head, val:n}
      let frontrunner = dummy;
      let runner = dummy;
      let follower = dummy;

      for(let i = 0; i < n; i++){
        frontrunner = frontrunner.next;
      }

      while (frontrunner){
        follower = runner;
        runner = runner.next;
        frontrunner = frontrunner.next;
      }

      follower.next = follower.next.next

      return dummy.next;


    }
}
